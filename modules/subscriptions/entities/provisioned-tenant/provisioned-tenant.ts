
'use strict';

import {BaseDocument} from 'loopar';
import type definition from './provisioned-tenant.def.ts';

export default interface ProvisionedTenant extends FieldsOf<typeof definition> {}

export default class ProvisionedTenant extends BaseDocument {
    constructor(props){
        super(props);
    }
}