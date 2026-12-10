// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type Mailbox from "./mailbox.ts";

declare global { interface LooparDocuments { "Mailbox": Mailbox } }

export default defineEntity({
  name: "Mailbox",
  module: "mail-hosting",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  is_virtual: 1,
  include_in_installer: 0,
  is_child: 0,
  is_builder: 0,
  enable_history: 0,
  enable_comments: 0,
  require_login_to_comment: 0,
  search_fields: "name,display_name,domain",
  title_fields: "address",
  naming_series: "",
  resources: [],
  __ENTITY__: "Entity",
  doc_structure: [
    {
      node: "mbx_1",
      element: ROW,
      data: { name: "name_and_status_container" },
      elements: [
        {
          node: "mbx_2",
          element: INPUT,
          data: {
            name: "name",
            label: "Address",
            type: "VARCHAR",
            required: 1,
            unique: 1,
            searchable: 1,
            hidden: 1,
            write_policy: "create_only",
          },
        },
      ],
    },
    {
      node: "mbx_6",
      element: ROW,
      data: { layout: "[35,35,30]" },
      elements: [
        {
          node: "mbx_7",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_3",
              element: INPUT,
              data: {
                name: "local_part",
                label: "User",
                required: 1,
                description: "The part before the @ (e.g. ana).",
                write_policy: "create_only",
              },
            },
          ],
        },
        {
          node: "mbx_8",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_4",
              element: CONNECTION,
              data: {
                name: "domain",
                label: "Domain",
                options: "Mail Domain",
                required: 1,
                in_list_view: 1,
                searchable: 1,
                write_policy: "create_only",
              },
            },
          ],
        },
        {
          node: "mbx_9",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_5",
              element: INPUT,
              data: {
                name: "address",
                label: "Address",
                in_list_view: 1,
                searchable: 1,
                description: "Login. IMAP imap.migadu.com:993 · SMTP smtp.migadu.com:465 · webmail.migadu.com",
                write_policy: "display_only",
              },
            },
          ],
        },
      ],
    },
    {
      node: "mbx_12",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "mbx_13",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_10",
              element: INPUT,
              data: { name: "display_name", label: "Display name", in_list_view: 1, searchable: 1 },
            },
            {
              node: "mailbox_status",
              element: INPUT,
              data: {
                name: "status",
                label: "Status",
                in_list_view: 1,
                write_policy: "display_only",
                description: "Inactive: it can't send, receive or sign in. Its mail is kept.",
              },
            },
          ],
        },
        {
          node: "mbx_14",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_11",
              element: INPUT,
              data: {
                name: "recovery_email",
                label: "Invitation / recovery email",
                format: "email",
                description: "Migadu sends here the link to set the password. Must be another address.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "mbx_19",
      element: ROW,
      data: { layout: "[25,25,25,25]" },
      elements: [
        {
          node: "mbx_20",
          element: COL,
          data: {},
          elements: [
            { node: "mbx_15", element: SWITCH, data: { name: "may_send", label: "Can send", default_value: 1 } },
          ],
        },
        {
          node: "mbx_21",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_16",
              element: SWITCH,
              data: { name: "may_receive", label: "Can receive", default_value: 1 },
            },
          ],
        },
        {
          node: "mbx_22",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_17",
              element: SWITCH,
              data: { name: "may_access_imap", label: "IMAP access", default_value: 1 },
            },
          ],
        },
        {
          node: "mbx_23",
          element: COL,
          data: {},
          elements: [
            {
              node: "mbx_18",
              element: SWITCH,
              data: {
                name: "is_internal",
                label: "Internal only",
                default_value: 0,
                description: "Receives only from your own domains.",
                write_policy: "create_only",
              },
            },
          ],
        },
      ],
    },
  ],
});
