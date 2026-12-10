// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type MailDomain from "./mail-domain.ts";

declare global { interface LooparDocuments { "Mail Domain": MailDomain } }

export default defineEntity({
  name: "Mail Domain",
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
  search_fields: "name,customer",
  title_fields: "name",
  naming_series: "",
  resources: [],
  __ENTITY__: "Entity",
  doc_structure: [
    { node: "mdm_31", element: SLOT, data: { name: "setup_steps" } },
    {
      node: "mdm_4",
      element: ROW,
      data: { layout: "[40,30,30]" },
      elements: [
        {
          node: "mdm_5",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_1",
              element: INPUT,
              data: {
                name: "name",
                label: "Domain",
                type: "VARCHAR",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                description: "e.g. client.com — created in Migadu on save (or adopted if it already exists).",
                write_policy: "create_only",
              },
            },
          ],
        },
        {
          node: "mdm_6",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_2",
              element: CONNECTION,
              data: { name: "customer", label: "Customer", options: "Customer", in_list_view: 1, searchable: 1 },
            },
          ],
        },
        {
          node: "mdm_7",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_3",
              element: SELECT,
              data: {
                name: "status",
                label: "Status",
                options: `Pending
Active
Inactive`,
                default_value: "Pending",
                in_list_view: 1,
                write_policy: "display_only",
              },
            },
          ],
        },
      ],
    },
    {
      node: "mdm_11",
      element: ROW,
      data: { layout: "[25,25,25,25]" },
      elements: [
        {
          node: "mdm_24",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_23",
              element: INPUT,
              data: {
                name: "tenant_name",
                label: "Workspace",
                in_list_view: 1,
                searchable: 1,
                description: "Tenant whose plan includes this email. Sets the mailbox limit and the customer.",
              },
            },
          ],
        },
        {
          node: "mdm_12",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_8",
              element: SELECT,
              data: {
                name: "dns_provider",
                label: "DNS",
                options: `Cloudflare
Manual`,
                default_value: "Cloudflare",
                description: "Cloudflare: the records are written for you. Manual: copy them from Migadu.",
              },
            },
          ],
        },
        {
          node: "mdm_13",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_9",
              element: SWITCH,
              data: {
                name: "create_default_addresses",
                label: "Create admin@, postmaster@, abuse@",
                default_value: 1,
                write_policy: "create_only",
              },
            },
          ],
        },
        {
          node: "mdm_14",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_10",
              element: INPUT,
              data: { name: "cloudflare_zone", label: "Cloudflare zone", write_policy: "display_only" },
            },
          ],
        },
      ],
    },
    {
      node: "mdm_26",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "mdm_27",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_25",
              element: CONNECTION,
              data: {
                name: "mail_policy",
                label: "Mail policy",
                options: "Mail Policy",
                in_list_view: 1,
                description: "SPF and DMARC rules written by Configure DNS. Empty = the default policy in Mail Hosting Settings.",
              },
            },
          ],
        },
        { node: "mdm_28", element: COL, data: {}, elements: [] },
      ],
    },
    {
      node: "mdm_17",
      element: ROW,
      data: { layout: "[33,33,34]" },
      elements: [
        {
          node: "mdm_30",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_29",
              element: INPUT,
              data: {
                name: "dns_configured_at",
                label: "DNS configured at",
                description: "Set when Configure DNS writes every record without errors.",
                write_policy: "display_only",
              },
            },
          ],
        },
        {
          node: "mdm_18",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_15",
              element: INPUT,
              data: { name: "activated_at", label: "Activated at", write_policy: "display_only" },
            },
          ],
        },
        {
          node: "mdm_19",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_16",
              element: INPUT,
              data: { name: "last_checked", label: "Last checked", write_policy: "display_only" },
            },
          ],
        },
      ],
    },
    {
      node: "mdm_20",
      element: TEXTAREA,
      data: {
        name: "dns_report",
        label: "DNS report",
        description: "+ create · ~ update · - delete · = already correct",
        write_policy: "display_only",
      },
    },
    {
      node: "mdm_21",
      element: TEXTAREA,
      data: { name: "check_report", label: "Migadu check", write_policy: "display_only" },
    },
    {
      node: "mdm_40",
      element: ROW,
      data: { layout: "[33,33,34]" },
      elements: [
        {
          node: "mdm_41",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_42",
              element: SELECT,
              data: {
                name: "email_status",
                label: "Email Connect",
                options: `Not connected
Waiting for DNS
Connected
Error`,
                default_value: "Not connected",
                in_list_view: 1,
                write_policy: "display_only",
                description: "Whether the workspace sends as this domain through the control plane (runs on save when a Workspace is set).",
              },
            },
          ],
        },
        {
          node: "mdm_43",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_44",
              element: INPUT,
              data: { name: "email_sender", label: "Sender", write_policy: "display_only" },
            },
          ],
        },
        {
          node: "mdm_45",
          element: COL,
          data: {},
          elements: [
            {
              node: "mdm_46",
              element: INPUT,
              data: { name: "email_connected_at", label: "Connected at", write_policy: "display_only" },
            },
          ],
        },
      ],
    },
    {
      node: "mdm_47",
      element: TEXTAREA,
      data: { name: "email_report", label: "Email Connect report", write_policy: "display_only" },
    },
    { node: "mdm_22", element: TEXTAREA, data: { name: "notes", label: "Notes" } },
  ],
});
