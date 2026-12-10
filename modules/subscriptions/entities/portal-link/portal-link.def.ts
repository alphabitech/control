// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type PortalLink from "./portal-link.ts";

declare global { interface LooparDocuments { "Portal Link": PortalLink } }

export default defineEntity({
  id: null,
  name: "Portal Link",
  module: "subscriptions",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  include_in_installer: 0,
  is_child: 0,
  is_builder: 0,
  __document_status__: "Active",
  doc_structure: [
    {
      element: ROW,
      data: { name: "row_name", key: "row_name", layout: "[100]" },
      elements: [
        {
          element: COL,
          data: { name: "col_name", key: "col_name" },
          elements: [
            {
              element: INPUT,
              data: {
                name: "name",
                label: "Token",
                key: "name",
                id: "name",
                type: "text",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                description: "Random token embedded in the activation/portal email link.",
                write_policy: "create_only",
              },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_target", key: "row_target", layout: "[100]" },
      elements: [
        {
          element: COL,
          data: { name: "col_subscription" },
          elements: [
            {
              element: CONNECTION,
              data: {
                name: "subscription",
                label: "Subscription",
                key: "subscription",
                id: "subscription",
                options: "Subscription",
                required: 1,
                in_list_view: 1,
              },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_times", key: "row_times", layout: "[50,50]" },
      elements: [
        {
          element: COL,
          data: { name: "col_expires" },
          elements: [
            {
              element: DATE_TIME,
              data: {
                name: "expires_at",
                label: "Expires At",
                key: "expires_at",
                id: "expires_at",
                required: 1,
                in_list_view: 1,
                description: "Usually mirrors current_period_end of the Stripe Subscription.",
              },
            },
          ],
        },
        {
          element: COL,
          data: { name: "col_used" },
          elements: [
            {
              element: DATE_TIME,
              data: {
                name: "used_at",
                label: "First Used At",
                key: "used_at",
                id: "used_at",
                in_list_view: 1,
                description: "Audit timestamp of first click; reuse within the validity window is still allowed.",
              },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_revoke", key: "row_revoke", layout: "[50,50]" },
      elements: [
        {
          element: COL,
          data: { name: "col_revoked" },
          elements: [
            {
              element: DATE_TIME,
              data: {
                name: "revoked_at",
                label: "Revoked At",
                key: "revoked_at",
                id: "revoked_at",
                in_list_view: 1,
                description: "Set when a newer token replaces this one (operator resends activation email).",
              },
            },
          ],
        },
        {
          element: COL,
          data: { name: "col_status" },
          elements: [
            {
              element: SELECT,
              data: {
                name: "status",
                label: "Status",
                key: "status",
                id: "status",
                options: `active
used
expired
revoked`,
                in_list_view: 1,
                description: "Denormalized convenience field for list views. Source of truth is the timestamps.",
              },
            },
          ],
        },
      ],
    },
  ],
  resources: [],
  deleted_at: null,
  __created_at__: null,
  __updated_at__: null,
  __deleted_at__: null,
  __ENTITY__: "Entity",
  read_only: 1,
});
