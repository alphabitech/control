// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type MailAlias from "./mail-alias.ts";

declare global { interface LooparDocuments { "Mail Alias": MailAlias } }

export default defineEntity({
  name: "Mail Alias",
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
  search_fields: "name,destinations",
  title_fields: "address",
  naming_series: "",
  resources: [],
  __ENTITY__: "Entity",
  doc_structure: [
    {
      node: "mal_1",
      element: ROW,
      data: { name: "name_and_status_container" },
      elements: [
        {
          node: "mal_2",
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
      node: "mal_6",
      element: ROW,
      data: { layout: "[35,35,30]" },
      elements: [
        {
          node: "mal_7",
          element: COL,
          data: {},
          elements: [
            {
              node: "mal_3",
              element: INPUT,
              data: {
                name: "local_part",
                label: "Alias",
                required: 1,
                description: "e.g. ventas",
                write_policy: "create_only",
              },
            },
          ],
        },
        {
          node: "mal_8",
          element: COL,
          data: {},
          elements: [
            {
              node: "mal_4",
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
          node: "mal_9",
          element: COL,
          data: {},
          elements: [
            {
              node: "mal_5",
              element: INPUT,
              data: { name: "address", label: "Address", in_list_view: 1, searchable: 1, write_policy: "display_only" },
            },
          ],
        },
      ],
    },
    {
      node: "mal_10",
      element: TEXTAREA,
      data: {
        name: "destinations",
        label: "Delivers to",
        in_list_view: 1,
        description: "One address per line, of the same domain.",
      },
    },
    {
      node: "mal_11",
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
});
