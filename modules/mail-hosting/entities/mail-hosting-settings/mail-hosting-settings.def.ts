// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type MailHostingSettings from "./mail-hosting-settings.ts";

declare global { interface LooparDocuments { "Mail Hosting Settings": MailHostingSettings } }

export default defineEntity({
  name: "Mail Hosting Settings",
  module: "mail-hosting",
  default_list_view: "List",
  is_single: 1,
  is_static: 0,
  is_virtual: 0,
  include_in_installer: 0,
  is_child: 0,
  is_builder: 0,
  enable_history: 1,
  enable_comments: 0,
  require_login_to_comment: 0,
  search_fields: "",
  title_fields: "",
  naming_series: "",
  resources: [],
  __ENTITY__: "Entity",
  doc_structure: [
    {
      node: "mhs_6",
      element: PANEL,
      data: {
        label: "Migadu",
        title: "Migadu",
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
          node: "mhs_3",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "mhs_4",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mhs_1",
                  element: INPUT,
                  data: {
                    name: "migadu_user",
                    label: "Migadu user",
                    description: "The admin email you log in to Migadu with.",
                  },
                },
              ],
            },
            {
              node: "mhs_5",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mhs_2",
                  element: PASSWORD,
                  data: { name: "migadu_api_key", label: "Migadu API key", description: "Migadu → My Account → API Keys." },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "mhs_8",
      element: PANEL,
      data: {
        label: "Cloudflare",
        title: "Cloudflare",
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
          node: "mhs_7",
          element: PASSWORD,
          data: {
            name: "cloudflare_api_token",
            label: "Cloudflare API token",
            description: "Custom token with Zone → DNS → Edit on the client zones (All zones or specific ones).",
          },
        },
      ],
    },
    {
      node: "mhs_14",
      element: PANEL,
      data: {
        label: "Mail policy",
        title: "Mail policy",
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
          node: "mhs_9",
          element: CONNECTION,
          data: {
            name: "default_mail_policy",
            label: "Default policy",
            options: "Mail Policy",
            description: "SPF and DMARC rules for domains without their own policy. Empty = only add what Migadu needs and keep the rest.",
          },
        },
      ],
    },
    {
      node: "mhs_30",
      element: PANEL,
      data: {
        label: "Email Connect",
        title: "Email Connect",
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
          node: "mhs_31",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "mhs_32",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mhs_33",
                  element: INPUT,
                  data: {
                    name: "sender_local_part",
                    label: "Sender",
                    placeholder: "noreply",
                    description: "Send-only identity created on each client domain (noreply@<domain>). Workspaces send as it through this control plane's Email Settings.",
                  },
                },
              ],
            },
            {
              node: "mhs_34",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mhs_35",
                  element: INPUT,
                  data: {
                    name: "mailbox_local_part",
                    label: "Mailbox",
                    placeholder: "info",
                    description: "Client mailbox the sender belongs to (info@<domain>), created when missing. Replies go here. A workspace notification address on the same domain takes its place.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "mhs_20",
      element: PANEL,
      data: {
        label: "Customer portal",
        title: "Customer portal",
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
          node: "mhs_17",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "mhs_18",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mhs_15",
                  element: INPUT,
                  data: {
                    name: "webmail_url",
                    label: "Webmail URL",
                    default_value: "https://webmail.migadu.com",
                    description: "Where \"Open my email\" sends customers.",
                  },
                },
              ],
            },
            {
              node: "mhs_19",
              element: COL,
              data: {},
              elements: [
                {
                  node: "mhs_16",
                  element: INPUT,
                  data: {
                    name: "default_mailbox_limit",
                    label: "Default mailbox limit",
                    format: "int",
                    default_value: "0",
                    description: "Active mailboxes per domain when the plan sets none (Stripe product metadata \"mailboxes\"). 0 = no limit.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
