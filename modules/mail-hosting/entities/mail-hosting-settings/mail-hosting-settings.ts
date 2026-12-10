'use strict';

import { BaseDocument } from 'loopar';
import { fail, isEmail, normalizeLocalPart } from '../../mail-service.ts';
import type definition from './mail-hosting-settings.def.ts';

/** Credentials for Migadu and Cloudflare, the default mail policy and portal options. */
export default interface MailHostingSettings extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], MailHostingSettings> {} }

export default class MailHostingSettings extends BaseDocument {
  constructor(props) {
    super(props);
  }

  async beforeSave() {
    this.migadu_user = String(this.migadu_user || '').trim();
    if (this.migadu_user && !isEmail(this.migadu_user)) fail('The Migadu user is the email you log in to Migadu with.');
    for (const f of ['sender_local_part', 'mailbox_local_part']) {
      this[f] = this[f] ? normalizeLocalPart(this[f]) : '';
    }
    if (this.sender_local_part && this.sender_local_part === (this.mailbox_local_part || 'info')) {
      fail('The Email Connect sender and its mailbox must be different addresses.');
    }
  }
}
