'use strict';

import { BaseDocument, loopar, tenant } from 'loopar';
import {
  DOMAIN, fail, truthy, normalizeDomain, ensureRemoteDomain, domainStatus, isFromRemote,
} from '../../mail-service.ts';
import { emailConnect } from '../../email-connect.ts';
import type definition from './mail-domain.def.ts';

/** Maintained by the actions (readonly in the form). */
const SYSTEM_FIELDS = [
  'status', 'activated_at', 'dns_configured_at', 'cloudflare_zone', 'last_checked', 'dns_report', 'check_report',
  'email_status', 'email_sender', 'email_connected_at', 'email_report',
];

/**
 * A client domain hosted in Migadu. Creating it here creates it in Migadu
 * (or adopts it when it already exists there). Migadu's API cannot delete
 * domains: deleting the record only removes it from Loopar.
 */
export default interface MailDomain extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], MailDomain> {} }

export default class MailDomain extends BaseDocument {
  /** Workspace before this save (null = new record). */
  #previousTenant = null;

  constructor(props) {
    super(props);
  }

  async beforeSave() {
    if (!isFromRemote(this)) await this.#linkWorkspace();

    if (this.__IS_NEW__) {
      this.name = normalizeDomain(this.name);
      if (isFromRemote(this)) return;

      const exists = await loopar.db.getAll(DOMAIN, ['name'], { name: this.name });
      if (exists.length) fail(`${this.name} is already registered.`);
      // Validate before Migadu is touched, so a local failure can't leave an orphan remote domain.
      await this.validate();

      const remote = await ensureRemoteDomain(this.name, {
        createDefaultAddresses: this.create_default_addresses == null || this.create_default_addresses === '' || truthy(this.create_default_addresses),
      });
      this.status = domainStatus(remote);
      this.activated_at = remote?.activated_at || '';
      return;
    }

    if (isFromRemote(this)) return;
    const row = await loopar.db.getRow(DOMAIN, this.__DOCUMENT_NAME__ || this.name, [...SYSTEM_FIELDS, 'tenant_name']);
    if (row) {
      for (const f of SYSTEM_FIELDS) this[f] = row[f];
      this.#previousTenant = String(row.tenant_name || '').trim().toLowerCase();
    }
  }

  /**
   * Email Connect runs by itself: when the domain gets a workspace, changes
   * workspace, or isn't connected yet. A connected domain is left alone on
   * ordinary saves (its password is only rotated by running it again).
   */
  async afterSave() {
    if (isFromRemote(this)) return;
    const moved = this.#previousTenant && this.#previousTenant !== this.tenant_name;
    if (moved) await this.#disconnect(this.#previousTenant);
    if (!this.tenant_name) {
      if (moved) await this.setSystem({ email_status: 'Not connected', email_sender: '', email_connected_at: '', email_report: '' });
      return;
    }
    if (moved || this.email_status !== 'Connected') await this.connectEmail();
  }

  /** Runs Email Connect and records the outcome on this domain. */
  async connectEmail({ sendTest = false }: Record<string, any> = {}) {
    const res = await emailConnect(this, { sendTest });
    await this.setSystem({
      email_status: res.status,
      email_sender: res.sender || this.email_sender || '',
      email_connected_at: res.connectedAt || this.email_connected_at || '',
      email_report: res.report,
    });
    return res;
  }

  /** The workspace no longer sends as this domain. */
  async #disconnect(tenantName?) {
    if (!tenant.readTenant(tenantName)) return;
    await tenant.saveTenant({ name: tenantName, mail: { senders: { [this.name]: null } } });
  }

  /**
   * The workspace (tenant) whose plan includes this email: it must exist,
   * and when no customer is set it brings the customer of its subscription.
   */
  async #linkWorkspace() {
    this.tenant_name = String(this.tenant_name || '').trim().toLowerCase();
    if (!this.tenant_name) return;
    if (!tenant.readTenant(this.tenant_name)) fail(`Workspace "${this.tenant_name}" does not exist.`);
    if (this.customer) return;
    const subs = await loopar.db.getAll('Subscription', ['customer'], { tenant_name: this.tenant_name });
    const customer = subs.map((r) => r.customer).find(Boolean);
    if (customer) this.customer = customer;
  }

  /** Writes fields the actions maintain, without running the form hooks. */
  async setSystem(values?) {
    await loopar.db.updateRow(DOMAIN, this.__DOCUMENT_NAME__ || this.name, values);
    Object.assign(this, values);
  }
}
