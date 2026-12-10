'use strict';

import { BaseController, loopar } from 'loopar';
import {
  fail, now, targetDoc, configureDns, checkAndActivate, importAll, DOMAIN,
} from '../../mail-service.ts';
import { startJob, getJob, canSeeJob, publicJob, jobLog, jobProgress, jobStep } from 'loopar/core/jobs/jobs';

export default class MailDomainController extends BaseController {
  static postOnlyActions = ['previewDns', 'configureDns', 'checkDomain', 'importAll', 'emailConnect', 'emailConnectAll'];
  static jobKey = 'email-connect-all';

  constructor(props) {
    super(props);
  }

  async #dns(dryRun?) {
    const doc = await targetDoc(this);
    if (doc.dns_provider === 'Manual') fail('This domain uses manual DNS. Copy the records from Migadu into the DNS provider.');
    const res = await configureDns(doc.name, { dryRun });
    await doc.setSystem({ dns_report: res.report, cloudflare_zone: res.zone?.name || '', last_checked: now() });
    return res;
  }

  async actionPreviewDns() {
    const res = await this.#dns(true);
    const changes = res.ops.filter((o) => o.op !== 'keep').length;
    return await this.success(changes ? `${changes} change(s) needed — see the DNS report.` : 'DNS already has every record Migadu needs.', { refresh: 'soft' });
  }

  /**
   * Writes the records, then (when nothing failed) asks Migadu to activate
   * right away: one click usually finishes the setup. When Migadu does not
   * see the records yet, "Check & activate" retries later.
   */
  async actionConfigureDns() {
    const res = await this.#dns(false);
    const changes = res.ops.filter((o) => o.op !== 'keep' && !o.error).length;
    if (res.errors.length) {
      return await this.success(`${changes} change(s) applied, ${res.errors.length} failed — see the DNS report.`, { refresh: 'soft' });
    }

    const doc = await targetDoc(this);
    await doc.setSystem({ dns_configured_at: now() });
    const applied = changes ? `${changes} DNS change(s) applied.` : 'DNS already had every record.';

    let check;
    try {
      check = await this.#activate(doc);
    } catch (e) {
      return await this.success(`${applied} Could not check Migadu (${e.message}). Use "Check & activate" in a few minutes.`, { refresh: 'soft' });
    }
    const tail = check.status === 'Active'
      ? (check.activated ? 'Domain activated in Migadu.' : 'Domain is active.')
      : 'Migadu does not see the records yet (DNS can take a few minutes): use "Check & activate" later.';
    return await this.success(`${applied} ${tail}`, { refresh: 'soft' });
  }

  async #activate(doc?) {
    const res = await checkAndActivate(doc.name);
    await doc.setSystem({
      status: res.status,
      activated_at: res.activatedAt || doc.activated_at || '',
      check_report: res.report,
      last_checked: now(),
    });
    // Became active while Email Connect was waiting for DNS: finish it now.
    if (res.status === 'Active' && doc.tenant_name && doc.email_status !== 'Connected') await doc.connectEmail();
    return res;
  }

  async actionCheckDomain() {
    const doc = await targetDoc(this);
    const res = await this.#activate(doc);
    return await this.success(res.message, { refresh: 'soft' });
  }

  /** Connects (or reconnects, rotating the password) and sends a test message. */
  async actionEmailConnect() {
    const doc = await targetDoc(this);
    if (!doc.tenant_name) fail('Set the Workspace of this domain first.');
    const res = await doc.connectEmail({ sendTest: true });
    const head = { Connected: `Connected: ${res.sender}.`, 'Waiting for DNS': 'Sender ready; it starts sending once the domain is active.' }[res.status]
      || `Email Connect: ${res.status} — see the report.`;
    return await this.success(head, { refresh: 'soft' });
  }

  /**
   * Every domain with a workspace that isn't connected yet (all of them with
   * `all=1`, which also rotates every password), as a background job: one
   * domain at a time (Migadu's API is rate limited), each independent — a
   * failure is logged and the job goes on.
   */
  async actionEmailConnectAll() {
    const all = [1, '1', true, 'true'].includes(this.query?.all ?? this.body?.all ?? this.data?.all);
    const rows = await loopar.db.getAll(DOMAIN, ['name', 'tenant_name', 'email_status']);
    const todo = rows.filter((r) => r.tenant_name && (all || r.email_status !== 'Connected')).map((r) => r.name);
    if (!todo.length) return await this.success('Every domain with a workspace is already connected.');

    const job = startJob({
      kind: 'email-connect',
      title: `Email Connect: ${todo.length} domain${todo.length > 1 ? 's' : ''}`,
      key: MailDomainController.jobKey,
      run: async () => {
        const count: Record<string, any> = {};
        for (const [i, name] of todo.entries()) {
          jobProgress(i, todo.length, name);
          try {
            const doc = await loopar.getDocument(DOMAIN, name);
            const res = await doc.connectEmail();
            count[res.status] = (count[res.status] || 0) + 1;
            jobLog(`${name}: ${res.status}${res.sender ? ` (${res.sender})` : ''}`, res.status === 'Error' ? 'error' : 'info');
          } catch (e) {
            count.Error = (count.Error || 0) + 1;
            jobLog(`${name}: ${e?.message || e}`, 'error');
          }
        }
        jobProgress(todo.length, todo.length);
        const summary = Object.entries(count).map(([k, v]) => `${v} ${k}`).join(' · ');
        jobStep(`Done: ${summary}`, 100);
        return { count };
      },
    });
    return { job };
  }

  /** A background job of this tenant: its owner or the Administrator may follow it. */
  async actionJob() {
    const job = getJob(this.query?.id || this.body?.id);
    if (!canSeeJob(job)) loopar.throw({ code: 404, title: 'Job', message: 'This job is no longer available.' });
    return { job: publicJob(job) };
  }

  async actionImportAll() {
    const summary = await importAll();
    return await this.success(summary.length ? `Imported: ${summary.join(' · ')}` : 'Migadu has no domains yet.', { refresh: 'soft' });
  }
}
