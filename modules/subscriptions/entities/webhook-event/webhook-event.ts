'use strict';

import { BaseDocument } from 'loopar';
import type definition from './webhook-event.def.ts';

export default interface WebhookEvent extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], WebhookEvent> {} }

export default class WebhookEvent extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
