'use strict';

/*
 * Stripe id of a Customer. The core Customer is generic: integrations keep
 * their ids in Customer.external_ids (loopar.api('Customer')), Stripe under "stripe".
 */

import { loopar } from 'loopar';

export const STRIPE_SOURCE = 'stripe';

/** Stripe customer id of `customerName`, or null. */
export const stripeIdOf = async (customerName?) => (customerName ? await (await loopar.api('Customer')).externalId(customerName, STRIPE_SOURCE) : null);

/** Stores the Stripe customer id of `customerName`. */
export const setStripeId = async (customerName?, id?) => (await loopar.api('Customer')).setExternalId(customerName, STRIPE_SOURCE, id);

/** Customer whose Stripe id is `id`, or null. */
export const customerOfStripeId = async (id?) => (await loopar.api('Customer')).customerByExternalId(STRIPE_SOURCE, id);
