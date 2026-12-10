// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Mail Hosting",
  module: "mail-hosting",
  icon: "Mail",
  is_home: 0,
  __ENTITY__: "Desk Page Builder",
  doc_structure: [
    {
      node: "mhp_05",
      element: ROW,
      data: { layout: "[25,25,25,25]" },
      elements: [
        {
          node: "mhp_06",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_01",
              element: SHORTCUT,
              data: {
                label: "Domains",
                description: "Client domains and their status",
                target: "Mail Domain",
                action: "list",
                icon: "Globe",
                featured: 1,
                show_count: 1,
              },
            },
          ],
        },
        {
          node: "mhp_07",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_02",
              element: SHORTCUT,
              data: {
                label: "New mailbox",
                description: "Create an address for a person",
                target: "Mailbox",
                action: "create",
                icon: "MailPlus",
              },
            },
          ],
        },
        {
          node: "mhp_08",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_03",
              element: SHORTCUT,
              data: {
                label: "Aliases",
                description: "Forwarding addresses",
                target: "Mail Alias",
                action: "list",
                icon: "Forward",
              },
            },
          ],
        },
        {
          node: "mhp_09",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_04",
              element: SHORTCUT,
              data: {
                label: "Settings",
                description: "Migadu and Cloudflare credentials",
                target: "Mail Hosting Settings",
                action: "update",
                icon: "Settings",
              },
            },
          ],
        },
      ],
    },
    {
      node: "mhp_14",
      element: ROW,
      data: { layout: "[25,25,25,25]" },
      elements: [
        {
          node: "mhp_15",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_10",
              element: NUMBER_CARD,
              data: {
                label: "Active domains",
                entity: "Mail Domain",
                aggregate: "count",
                filter: "{\"status\": \"Active\"}",
                icon: "CircleCheck",
              },
            },
          ],
        },
        {
          node: "mhp_16",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_11",
              element: NUMBER_CARD,
              data: {
                label: "Pending DNS",
                entity: "Mail Domain",
                aggregate: "count",
                filter: "{\"status\": \"Pending\"}",
                icon: "CircleDashed",
              },
            },
          ],
        },
        {
          node: "mhp_17",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_12",
              element: NUMBER_CARD,
              data: { label: "Mailboxes", entity: "Mailbox", aggregate: "count", icon: "Inbox" },
            },
          ],
        },
        {
          node: "mhp_18",
          element: COL,
          data: {},
          elements: [
            {
              node: "mhp_13",
              element: NUMBER_CARD,
              data: { label: "Aliases", entity: "Mail Alias", aggregate: "count", icon: "Forward" },
            },
          ],
        },
      ],
    },
    {
      node: "mhp_19",
      element: TABS,
      data: { label: "Help" },
      elements: [
        {
          node: "mhp_20",
          element: TAB,
          data: { label: "Getting started" },
          elements: [
            {
              node: "mhp_21",
              element: MARKDOWN,
              data: {
                label: "Getting started",
                value: `## How it works

Loopar manages your clients' email through **Migadu** (the mailboxes) and **Cloudflare** (the DNS). Every change you make here is sent to them; you never need to open their panels for day-to-day work.

1. **Settings, once** — open [Mail Hosting Settings](</desk/Mail Hosting Settings/update>) and enter your Migadu admin email, a Migadu API key (*Migadu → My Account → API Keys*) and a Cloudflare API token with *Zone → DNS → Edit*.
2. **Add the client's domain** — [Mail Domain → New](</desk/Mail Domain/create>). Type the domain (e.g. \`client.com\`) and pick the customer. Saving creates it in Migadu, or adopts it if it already exists there. Domains you already had in Migadu come in with **Import from Migadu** on the list.
3. **Mail policy** — pick how strict SPF and DMARC must be in [Mail Policy](</desk/Mail Policy/list>) (*Recommended* is installed) and set it as the default in the settings, or per domain. Options, not DNS records.
4. **DNS + activation** — the domain shows three steps and highlights the button for the next one. **Configure DNS** writes the records in Cloudflare (MX, SPF, DKIM, DMARC and the verification record) following the policy, and then asks Migadu to activate: usually the status turns **Active** in the same click. **Preview DNS** (optional) shows what would change without touching anything.
5. **If it is still Pending** — DNS can take a few minutes: press **Check & activate** later (it only checks and activates, it never changes DNS). With **DNS = Manual** this is the only step after copying the records.
6. **Mailboxes** — create one per person ([Mailbox → New](</desk/Mailbox/create>)). See the *Give a client an email* tab.
7. **Aliases** — addresses that forward to mailboxes of the same domain, e.g. \`sales@\` → \`ana@\`, \`luis@\` ([Mail Alias](</desk/Mail Alias/list>)).

> The *DNS report* and *Migadu check* fields on each domain keep the result of the last run.
`,
              },
            },
          ],
        },
        {
          node: "mhp_22",
          element: TAB,
          data: { label: "Give a client an email" },
          elements: [
            {
              node: "mhp_23",
              element: MARKDOWN,
              data: {
                label: "Give a client an email",
                value: `## Create the mailbox

1. [Mailbox → New](</desk/Mailbox/create>).
2. **User**: the part before the @ (\`mercedes\`). **Domain**: the client's domain. **Display name**: the name people see (\`Mercedes López\`).
3. **Invitation / recovery email**: the person's **personal** email (Gmail, iCloud…). It must be a different address than the new mailbox.
4. Save. Migadu emails that personal address a link to **choose the password**. Loopar never knows it.

## What the client does

1. Opens the invitation email from Migadu and sets the password.
2. Uses the mailbox in any of these ways:

| Where | How |
|---|---|
| Browser | **webmail.migadu.com** — user: the full address, the password they chose |
| iPhone / Mac Mail | *Add account → Other → Mail*. Usually the address and password are enough (auto-configuration) |
| Outlook / Android / others | IMAP **imap.migadu.com** port **993** (SSL) · SMTP **smtp.migadu.com** port **465** (SSL) · user: the full address |

## When something goes wrong

- **The invitation didn't arrive** — check the spam folder, then use **Send invitation** on the mailbox (you can change the address there).
- **They forgot the password** — **Send invitation** again; they choose a new one.
- **You need to set it yourself** — **Set password** (at least 10 characters). It goes to Migadu only; give it to the person through a safe channel.
- **A person leaves** — turn off *Can send* / *Can receive*, or delete the mailbox. **Deleting deletes the mail in Migadu.**
`,
              },
            },
          ],
        },
        {
          node: "mhp_24",
          element: TAB,
          data: { label: "Mail apps" },
          elements: [
            {
              node: "mhp_25",
              element: MARKDOWN,
              data: {
                label: "Mail apps",
                value: `## Which app to use

Every app below works with Migadu (IMAP + SMTP). If the person already uses a mail app, add the new account there: it changes their routine the least.

| Device | Recommended | Alternative |
|---|---|---|
| **iPhone / iPad** | **Apple Mail** — built in, notifications, usually configures itself | Gmail or Outlook, if they already use them |
| **Android** | **Gmail app** — *Add account → Other (IMAP)* | **Thunderbird for Android**, free and connects directly |
| **Mac** | **Apple Mail** | Thunderbird |
| **Windows** | **Thunderbird** — free, connects directly to Migadu | Outlook, if the company already uses it |
| **No install** | **webmail.migadu.com** | — |

## Settings

| | Server | Port | Security |
|---|---|---|---|
| Incoming (IMAP) | imap.migadu.com | 993 | SSL/TLS |
| Outgoing (SMTP) | smtp.migadu.com | 465 (or 587) | SSL/TLS (or STARTTLS) |

User: the **full address** for both; same password.

## Good to know

- **Webmail** is enough for people who check mail now and then; it has no notifications and the session expires.
- **Outlook** (new desktop and mobile) syncs IMAP accounts through Microsoft's servers, which keep the password. For privacy-sensitive clients prefer Apple Mail or Thunderbird.
- Don't set up Gmail **web** to "check mail from other accounts" (POP): Google announced it is retiring it. The Gmail **app** with IMAP is different and keeps working.
`,
              },
            },
          ],
        },
        {
          node: "mhp_26",
          element: TAB,
          data: { label: "DNS explained" },
          elements: [
            {
              node: "mhp_27",
              element: MARKDOWN,
              data: {
                label: "DNS explained",
                value: `## The records and why

| Record | What it does |
|---|---|
| **MX** \`aspmx1/2.migadu.com\` | Tells the world where to deliver the domain's mail. MX of other providers (e.g. Cloudflare Email Routing) are removed so mail isn't split. |
| **SPF** (TXT \`v=spf1 …\`) | Which servers may send as the domain. Only **one** SPF is allowed. With a *strict* policy it becomes exactly Migadu plus the services checked in the policy; with *merge* the existing one keeps its entries and gets \`include:spf.migadu.com\`. |
| **DKIM** (3 CNAME \`key1..3._domainkey\`) | Signs outgoing mail. They must be **DNS only** (grey cloud), never proxied. |
| **DMARC** (TXT \`_dmarc\`) | What receivers do with mail that fails SPF/DKIM. The policy sets *p* (quarantine, reject…), subdomains and the report address; other tags of the current record (e.g. Cloudflare's report address) are kept. |
| **Verification** (TXT \`hosted-email-verify=…\`) | Proves to Migadu the domain is yours. |

## Mail policies

A policy is a set of options applied to one or many domains:

- **SPF mode** — *Strict* (recommended for new domains) removes old providers such as a previous host; *Merge* never removes anything.
- **Senders** — switches for Google, Microsoft 365, Amazon SES, SendGrid, Mailgun, Brevo and Zoho, plus a free field for others. Check every service that sends email *as the domain* (contact forms, invoices, newsletters), or that mail will fail SPF.
- **DMARC** — *Quarantine* to start; move to *Reject* once reports show only legitimate mail.

Changing a policy changes nothing by itself: run **Configure DNS** on each domain (Preview first).

## Manual DNS

When a domain's DNS is not on Cloudflare (e.g. GoDaddy), set **DNS = Manual** on the domain, copy the records from Migadu's panel into that provider, then use **Check & activate**.

## Checking delivery

Send a message to a Gmail account and open *Show original*: **SPF**, **DKIM** and **DMARC** should say **PASS**.
`,
              },
            },
          ],
        },
        {
          node: "mhp_28",
          element: TAB,
          data: { label: "Limits & tips" },
          elements: [
            {
              node: "mhp_29",
              element: MARKDOWN,
              data: {
                label: "Limits & tips",
                value: `## Your Migadu plan

- Sending and receiving limits are **per Migadu account**, shared by **all** your clients' domains. One client sending too much affects the others.
- **Your own sites can send through a mailbox here.** Create one (e.g. \`no-reply@loopar.build\`), give it a password with **Set password**, and use it in **Email Settings** (host \`smtp.migadu.com\`, port 465 SSL, user = the full address). For a second website of the same tenant, add an **Email Account** for its web app, so it sends as \`@thatsite.com\`. Contact forms already reply to the visitor.
- That is fine for contact forms and occasional notices. Bulk or high-volume mail (newsletters, many sign-up emails) should go through a transactional service (SES, Resend, Postmark), not through these mailboxes.

## Good to know

- Migadu's API can't delete a domain: deleting a **Mail Domain** here only removes it from Loopar. Remove it in Migadu's panel.
- Mailboxes and aliases are read live from Migadu: changes made directly there show up here at once. **Import from Migadu** (on the domain list) registers domains created there. Nothing is deleted by a sync.
- If Migadu fails while deleting a mailbox, the record is removed from Loopar and the mail stays untouched; a sync brings it back.
`,
              },
            },
          ],
        },
      ],
    },
  ],
});
