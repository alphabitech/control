
'use strict';

import {BaseDocument} from 'loopar';
import type definition from './provisioned-tenant.def.ts';

export default interface ProvisionedTenant extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], ProvisionedTenant> {} }

export default class ProvisionedTenant extends BaseDocument {
    constructor(props){
        super(props);
    }
}