'use strict';

/*
 * Email Connect — lets a client workspace send mail as its own domain with
 * the control plane's SMTP server, without anyone knowing (or asking for)
 * the client's mailbox password.
 *
 *   1. The parent mailbox exists in Migadu (the notification address when it
 *      is on this domain, else info@<domain>); created when missing.
 *   2. A send-only identity (noreply@<domain>) of that mailbox gets a fresh
 *      random password: it can send (and receive into the parent mailbox),
 *      but can't sign in to IMAP/POP3/ManageSieve, so a leaked credential
 *      never opens the client's mail.
 *   3. The credential is encrypted with the WORKSPACE's own secret key and
 *      written to sites/<tenant>/config.json (mail.senders[domain]). The
 *      workspace's core/email.ts sends with it over THIS control plane's
 *      Email Settings (host, port, encryption, limits) — recorded as `source`.
 *   4. The SMTP login is verified; a real test message is sent only when
 *      asked for (or to the workspace's notification address while testing).
 *
 * Running it again is safe: the identity is updated and its password rotated.
 */

import crypto from 'node:crypto';
import { loopar, tenant } from 'loopar';
import { migadu, remote, settings, isEmail, splitAddress, forgetMail, now, fail } from './mail-service.ts';

export const DEFAULT_SENDER_LOCAL_PART = 'noreply';
export const DEFAULT_MAILBOX_LOCAL_PART = 'info';

/** A password Migadu accepts and nobody has to type. */
export const randomPassword = () => crypto.randomBytes(24).toString('base64url');

/**
 * Where the sender identity lives: the workspace's notification address when
 * it belongs to this domain, else <mailbox local part>@<domain>.
 */
export function parentMailbox(domain?, { notifyTo = '', mailboxLocalPart = DEFAULT_MAILBOX_LOCAL_PART }: Record<string, any> = {}) {
  const at = splitAddress(notifyTo);
  if (at && at.domain === domain) return at.localPart;
  return mailboxLocalPart || DEFAULT_MAILBOX_LOCAL_PART;
}

/** Body of the identity: own password, sends, receives into the parent mailbox, no sign-in. */
export function identityBody({ localPart, name, password }: Record<string, any>) {
  return {
    local_part: localPart,
    name: name || localPart,
    password_use: 'custom',
    password,
  };
}

export const IDENTITY_FLAGS = Object.freeze({
  may_send: true,
  may_receive: true,
  may_access_imap: false,
  may_access_pop3: false,
  may_access_managesieve: false,
});

/** The email Migadu sends the new-mailbox invitation to: the workspace's customer, if known. */
async function ownerEmail(doc?, tenantData?) {
  const fromCloud = tenantData?.cloud?.customerEmail;
  if (isEmail(fromCloud)) return String(fromCloud).trim().toLowerCase();
  if (!doc.customer) return '';
  try {
    const row = (await loopar.db.getAll('Customer', ['email'], { name: doc.customer }))[0];
    return isEmail(row?.email) ? String(row.email).trim().toLowerCase() : '';
  } catch {
    return '';
  }
}

/** The control plane's Email Settings: the server every connected workspace sends through. */
async function transport() {
  const s = await loopar.getDocument('Email Settings');
  if (!String(s.host || '').trim()) {
    fail('Set the SMTP server in Email Settings of this control plane first: connected workspaces send through it.');
  }
  return s;
}

/** Settings to log in as the identity over the control plane's server. */
function senderSettings(base, { user, password, name }: Record<string, any>) {
  return {
    host: base.host,
    port: base.port,
    secure: base.secure,
    auth_enabled: 1,
    user,
    password,
    timeout: base.timeout,
    from_name: name || user,
    from_email: user,
  };
}

/**
 * Connects one Mail Domain. Returns { status, sender, report, mailboxCreated }
 * — status: Connected | Waiting for DNS | Error. Never throws for provider or
 * SMTP problems: they land in the report, so a save is never blocked by them.
 */
export async function emailConnect(doc?, { sendTest = false }: Record<string, any> = {}): Promise<Record<string, any>> {
  const domain = doc.name;
  const lines = [`Email Connect for ${domain} — ${now()}`];
  const done = (status?, extra: Record<string, any> = {}) => ({ status, report: lines.join('\n'), ...extra });

  const tenantName = String(doc.tenant_name || '').trim().toLowerCase();
  const tenantData = tenantName ? tenant.readTenant(tenantName) : null;
  if (!tenantData) {
    lines.push('No workspace: set the Workspace of this domain first.');
    return done('Not connected');
  }

  try {
    const cfg = await settings();
    const base = await transport();
    const api = await migadu();
    const notifyTo = tenantData.mail?.notifyTo || '';
    const mailboxLp = parentMailbox(domain, { notifyTo, mailboxLocalPart: cfg.mailbox_local_part });
    const senderLp = cfg.sender_local_part || DEFAULT_SENDER_LOCAL_PART;
    const parent = `${mailboxLp}@${domain}`;
    const user = `${senderLp}@${domain}`;
    if (senderLp === mailboxLp) fail(`The sender (${user}) can't be the mailbox it belongs to.`);

    // 1. Parent mailbox.
    let mailboxCreated = false;
    if (!(await remote(() => api.getMailbox(domain, mailboxLp)))) {
      if (await remote(() => api.getAlias(domain, mailboxLp))) fail(`${parent} is an alias: Email Connect needs it to be a mailbox.`);
      const invite = await ownerEmail(doc, tenantData);
      await remote(() => api.createMailbox(domain, {
        local_part: mailboxLp,
        name: mailboxLp,
        ...(invite && invite !== parent
          ? { password_method: 'invitation', password_recovery_email: invite }
          : { password: randomPassword() }),
      }));
      mailboxCreated = true;
      lines.push(invite && invite !== parent
        ? `Created mailbox ${parent}: Migadu emailed ${invite} to choose its password.`
        : `Created mailbox ${parent} with a random password (no owner email known): send the invitation from its Mailbox form.`);
      forgetMail(domain);
    } else {
      lines.push(`Mailbox ${parent} exists.`);
    }

    // 2. Send-only identity with a fresh password.
    if (await remote(() => api.getMailbox(domain, senderLp))) fail(`${user} is already a mailbox: rename it or change the sender in Mail Hosting Settings.`);
    if (await remote(() => api.getAlias(domain, senderLp))) fail(`${user} is already an alias: remove it or change the sender in Mail Hosting Settings.`);

    // The display name of each message is set by the workspace when it sends.
    const password = randomPassword();
    const body = identityBody({ localPart: senderLp, name: domain, password });
    const existing = await remote(() => api.getIdentity(domain, mailboxLp, senderLp));
    if (existing) {
      const { local_part, ...update } = body;
      await remote(() => api.updateIdentity(domain, mailboxLp, senderLp, { ...update, ...IDENTITY_FLAGS }));
      lines.push(`Identity ${user} updated (password rotated).`);
    } else {
      await remote(() => api.createIdentity(domain, mailboxLp, body));
      // The create call may ignore the permission flags: apply them after,
      // and never leave an identity that can sign in to the mailbox.
      try {
        await api.updateIdentity(domain, mailboxLp, senderLp, IDENTITY_FLAGS);
      } catch (e) {
        await api.deleteIdentity(domain, mailboxLp, senderLp).catch(() => null);
        fail(`The identity could not be restricted to sending, so it was removed: ${e.message}`);
      }
      lines.push(`Identity ${user} created in ${parent} (send only, no IMAP/POP3).`);
    }

    // 3. Credential to the workspace, encrypted with its own key.
    const connectedAt = now();
    await tenant.saveTenant({
      name: tenantName,
      mail: {
        senders: {
          [domain]: {
            user,
            password: await tenant.encryptForTenant(tenantName, password),
            replyTo: parent,
            connectedAt,
            // This control plane: the workspace sends through ITS Email Settings
            // (a server may have several control planes, with different servers).
            source: loopar.tenantId,
          },
        },
      },
    });
    lines.push(`Credential saved in workspace ${tenantName} (encrypted).`);

    // 4. Verify (and test when asked or while testing with a notification address).
    if (doc.status !== 'Active') {
      lines.push('The domain is not active in Migadu yet: sending starts once DNS is verified (Check & activate).');
      return done('Waiting for DNS', { sender: user, connectedAt, mailboxCreated });
    }

    const smtp = senderSettings(base, { user, password, name: domain });
    const verify = await loopar.mail.testConnection(smtp);
    if (!verify.success) {
      lines.push(`SMTP login failed: ${verify.error}`);
      return done('Error', { sender: user, connectedAt, mailboxCreated });
    }
    lines.push(`SMTP login OK through ${base.host}.`);

    if (sendTest || notifyTo) {
      const to = notifyTo || parent;
      const sent = await loopar.mail.sendTest(smtp, to);
      if (!sent.success) {
        lines.push(`Test message to ${to} failed: ${sent.error}`);
        return done('Error', { sender: user, connectedAt, mailboxCreated });
      }
      lines.push(`Test message sent to ${to}.`);
    }

    return done('Connected', { sender: user, connectedAt, mailboxCreated });
  } catch (e) {
    lines.push(`Error: ${e?.message || e}`);
    return done('Error');
  }
}

