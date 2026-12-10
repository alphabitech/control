'use strict';

import { BaseDocument } from 'loopar';
import { syncSubscriptions } from '../../subscription-sync.ts';
import type definition from './subscription.def.ts';

export default interface Subscription extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], Subscription> {} }

export default class Subscription extends BaseDocument {
  constructor(props) {
    super(props);
  }

  /** Lists show Stripe's current state (synced at most once a minute). */
  async getList(...args) {
    await syncSubscriptions();
    return await super.getList(...args);
  }
}
