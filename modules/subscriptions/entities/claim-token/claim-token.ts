
'use strict';

import {BaseDocument} from 'loopar';
import type definition from './claim-token.def.ts';

export default interface ClaimToken extends FieldsOf<typeof definition> {}

export default class ClaimToken extends BaseDocument {
    constructor(props){
        super(props);
    }
}