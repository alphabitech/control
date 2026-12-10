
'use strict';

import {BaseDocument} from 'loopar';
import type definition from './portal-link.def.ts';

export default interface PortalLink extends FieldsOf<typeof definition> {}

export default class PortalLink extends BaseDocument {
    constructor(props){
        super(props);
    }
}
