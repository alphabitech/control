// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type WebhookEvent from "./webhook-event.ts";

declare global { interface LooparDocuments { "Webhook Event": WebhookEvent } }

export default defineEntity({
  name: "Webhook Event",
  module: "subscriptions",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  include_in_installer: 0,
  is_child: 0,
  is_builder: 0,
  doc_structure: [
    {
      node: "row_name",
      element: ROW,
      data: { layout: "[100]" },
      elements: [
        {
          node: "col_name",
          element: COL,
          data: {},
          elements: [
            {
              node: "name",
              element: INPUT,
              data: {
                name: "name",
                label: "Name",
                type: "VARCHAR",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                write_policy: "create_only",
              },
            },
          ],
        },
      ],
    },
    {
      node: "row_event",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "col_evid",
          element: COL,
          data: {},
          elements: [
            {
              node: "stripe_event_id",
              element: INPUT,
              data: {
                name: "stripe_event_id",
                label: "Stripe Event ID",
                type: "text",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
              },
            },
          ],
        },
        {
          node: "col_type",
          element: COL,
          data: {},
          elements: [
            {
              node: "type",
              element: INPUT,
              data: { name: "type", label: "Type", type: "text", in_list_view: 1, searchable: 1 },
            },
          ],
        },
      ],
    },
    {
      node: "row_state",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "col_status",
          element: COL,
          data: {},
          elements: [
            {
              node: "status",
              element: SELECT,
              data: {
                name: "status",
                label: "Status",
                options: `received
processed
failed`,
                in_list_view: 1,
              },
            },
          ],
        },
        {
          node: "col_pat",
          element: COL,
          data: {},
          elements: [
            {
              node: "processed_at",
              element: INPUT,
              data: { name: "processed_at", label: "Processed At", type: "text" },
            },
          ],
        },
      ],
    },
    {
      node: "row_payload",
      element: ROW,
      data: { layout: "[100]" },
      elements: [
        {
          node: "col_payload",
          element: COL,
          data: {},
          elements: [
            {
              node: "payload",
              element: TEXTAREA,
              data: { name: "payload", label: "Payload", format: "text", description: "Raw Stripe event JSON" },
            },
          ],
        },
      ],
    },
  ],
  search_fields: "",
  title_fields: "",
  resources: [],
  __ENTITY__: "Entity",
  read_only: 1,
});
