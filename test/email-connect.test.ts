import { test } from "node:test";
import assert from "node:assert/strict";
import "loopar";
import { parentMailbox, identityBody, IDENTITY_FLAGS, randomPassword } from "../modules/mail-hosting/email-connect.ts";

test("parent mailbox: the notification address when it is on the domain, else info@", () => {
  assert.equal(parentMailbox("client.com"), "info");
  assert.equal(parentMailbox("client.com", { notifyTo: "sales@client.com" }), "sales");
  assert.equal(parentMailbox("client.com", { notifyTo: "me@gmail.com" }), "info");
  assert.equal(parentMailbox("client.com", { mailboxLocalPart: "hello" }), "hello");
});

test("identity: own password, never a mailbox login", () => {
  const b = identityBody({ localPart: "noreply", name: "client.com", password: "x" });
  assert.equal(b.password_use, "custom");
  assert.equal(b.password, "x");
  assert.equal(IDENTITY_FLAGS.may_send, true);
  assert.equal(IDENTITY_FLAGS.may_access_imap, false);
  assert.equal(IDENTITY_FLAGS.may_access_pop3, false);
  assert.equal(IDENTITY_FLAGS.may_access_managesieve, false);
});

test("random password: long and different each time", () => {
  const a = randomPassword();
  assert.ok(a.length >= 30);
  assert.notEqual(a, randomPassword());
});
