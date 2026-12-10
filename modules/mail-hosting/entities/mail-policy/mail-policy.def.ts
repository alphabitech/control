// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type MailPolicy from "./mail-policy.ts";

declare global { interface LooparDocuments { "Mail Policy": MailPolicy } }

export default defineEntity({
  name: "Mail Policy",
  module: "mail-hosting",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  is_virtual: 0,
  include_in_installer: 0,
  is_child: 0,
  is_builder: 0,
  enable_history: 1,
  enable_comments: 0,
  require_login_to_comment: 0,
  search_fields: "name",
  title_fields: "name",
  naming_series: "",
  resources: [],
  __ENTITY__: "Entity",
  doc_structure: [
    {
      node: "mpo_02",
      element: ROW,
      data: { layout: "[100]" },
      elements: [
        {
          node: "mpo_03",
          element: COL,
          data: {},
          elements: [
            {
              node: "mpo_01",
              element: INPUT,
              data: {
                name: "name",
                label: "Policy name",
                type: "VARCHAR",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                description: "e.g. Recommended, Google senders, Strict.",
                write_policy: "create_only",
              },
            },
          ],
        },
      ],
    },
    {
      node: "mpo_27",
      element: PANEL,
      data: {
        label: "SPF — who may send email as the domain",
        title: "SPF — who may send email as the domain",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        {
          node: "mpo_06",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "mpo_07",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_04",
                  element: SELECT,
                  data: {
                    name: "spf_mode",
                    label: "Mode",
                    in_list_view: 1,
                    default_value: "strict",
                    options: `strict:Only Migadu and the services checked below (recommended)
merge:Keep what the domain has and add Migadu`,
                    description: "Strict replaces the record, removing old providers. Merge never removes anything.",
                  },
                },
              ],
            },
            {
              node: "mpo_08",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_05",
                  element: SELECT,
                  data: {
                    name: "spf_all",
                    label: "Everyone else",
                    default_value: "-all",
                    options: `-all:Reject (recommended)
~all:Mark as suspicious`,
                  },
                },
              ],
            },
          ],
        },
        {
          node: "mpo_13",
          element: ROW,
          data: { layout: "[25,25,25,25]" },
          elements: [
            {
              node: "mpo_14",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_09",
                  element: SWITCH,
                  data: { name: "sender_google", label: "Google (Workspace / Gmail SMTP)" },
                },
              ],
            },
            {
              node: "mpo_15",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_10",
                  element: SWITCH,
                  data: { name: "sender_microsoft", label: "Microsoft 365 / Outlook" },
                },
              ],
            },
            {
              node: "mpo_16",
              element: COL,
              data: {},
              elements: [
                { node: "mpo_11", element: SWITCH, data: { name: "sender_amazon_ses", label: "Amazon SES" } },
              ],
            },
            {
              node: "mpo_17",
              element: COL,
              data: {},
              elements: [
                { node: "mpo_12", element: SWITCH, data: { name: "sender_sendgrid", label: "SendGrid" } },
              ],
            },
          ],
        },
        {
          node: "mpo_22",
          element: ROW,
          data: { layout: "[25,25,25,25]" },
          elements: [
            {
              node: "mpo_23",
              element: COL,
              data: {},
              elements: [
                { node: "mpo_18", element: SWITCH, data: { name: "sender_mailgun", label: "Mailgun" } },
              ],
            },
            {
              node: "mpo_24",
              element: COL,
              data: {},
              elements: [
                { node: "mpo_19", element: SWITCH, data: { name: "sender_brevo", label: "Brevo" } },
              ],
            },
            {
              node: "mpo_25",
              element: COL,
              data: {},
              elements: [
                { node: "mpo_20", element: SWITCH, data: { name: "sender_zoho", label: "Zoho Mail" } },
              ],
            },
            {
              node: "mpo_26",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_21",
                  element: TEXTAREA,
                  data: {
                    name: "spf_custom",
                    label: "Other senders",
                    description: "SPF entries or domains, one per line: include:_spf.example.com, ip4:203.0.113.5, or just example.com.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "mpo_38",
      element: PANEL,
      data: {
        label: "DMARC — what receivers do with mail that fails SPF and DKIM",
        title: "DMARC — what receivers do with mail that fails SPF and DKIM",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        {
          node: "mpo_30",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "mpo_31",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_28",
                  element: SELECT,
                  data: {
                    name: "dmarc_policy",
                    label: "Policy",
                    in_list_view: 1,
                    default_value: "quarantine",
                    options: `quarantine:Quarantine — send to spam (recommended)
reject:Reject — refuse it
none:None — deliver, only report
keep:Keep the domain's current policy`,
                  },
                },
              ],
            },
            {
              node: "mpo_32",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_29",
                  element: SELECT,
                  data: {
                    name: "dmarc_subdomain",
                    label: "Subdomains",
                    default_value: "inherit",
                    options: `inherit:Same as the domain
quarantine:Quarantine
reject:Reject
none:None`,
                  },
                },
              ],
            },
          ],
        },
        {
          node: "mpo_35",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "mpo_36",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_33",
                  element: SELECT,
                  data: {
                    name: "dmarc_reports",
                    label: "Daily reports",
                    default_value: "keep",
                    options: `keep:Keep the domain's current address
custom:Send to this address
none:No reports`,
                  },
                },
              ],
            },
            {
              node: "mpo_37",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mpo_34",
                  element: INPUT,
                  data: {
                    name: "dmarc_rua",
                    label: "Report address",
                    format: "email",
                    display_on: "dmarc_reports='custom'",
                    description: "Receives the aggregate DMARC reports (rua).",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    { node: "mpo_39", element: TEXTAREA, data: { name: "notes", label: "Notes" } },
  ],
});
