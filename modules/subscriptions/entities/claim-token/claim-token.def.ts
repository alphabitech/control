// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type ClaimToken from "./claim-token.ts";

declare global { interface LooparDocuments { "Claim Token": ClaimToken } }

export default defineEntity({
  id: null,
  name: "Claim Token",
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
                label: "JTI",
                key: "name",
                id: "name",
                type: "text",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                description: "JWT id — unique random identifier for this claim token.",
                write_policy: "create_only",
              },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_target", key: "row_target", layout: "[50,50]" },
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
        {
          element: COL,
          data: { name: "col_email" },
          elements: [
            {
              element: INPUT,
              data: { name: "email", label: "Email", key: "email", id: "email", format: "email", in_list_view: 1 },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_tenant", key: "row_tenant", layout: "[50,50]" },
      elements: [
        {
          element: COL,
          data: { name: "col_tenant" },
          elements: [
            {
              element: INPUT,
              data: {
                name: "tenant_name",
                label: "Tenant",
                key: "tenant_name",
                id: "tenant_name",
                type: "text",
                in_list_view: 1,
                searchable: 1,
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
                options: `pending
consumed
expired
revoked`,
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
              data: { name: "expires_at", label: "Expires At", key: "expires_at", id: "expires_at" },
            },
          ],
        },
        {
          element: COL,
          data: { name: "col_consumed" },
          elements: [
            {
              element: DATE_TIME,
              data: { name: "consumed_at", label: "Consumed At", key: "consumed_at", id: "consumed_at" },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_verifier", key: "row_verifier", layout: "[50,50]" },
      elements: [
        {
          element: COL,
          data: { name: "col_verifier" },
          elements: [
            {
              element: PASSWORD,
              data: {
                name: "verifier_token",
                label: "Verifier Token",
                key: "verifier_token",
                id: "verifier_token",
                description: "Server-to-server shared secret. Must match the tenant's CLOUD_VERIFIER_TOKEN env var.",
              },
            },
          ],
        },
        {
          element: COL,
          data: { name: "col_ip" },
          elements: [
            {
              element: INPUT,
              data: {
                name: "claimed_from_ip",
                label: "Claimed From IP",
                key: "claimed_from_ip",
                id: "claimed_from_ip",
                type: "text",
              },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "name_and_status_container", key: "name_and_status_container", layout: "[50,50]" },
      elements: [],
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
