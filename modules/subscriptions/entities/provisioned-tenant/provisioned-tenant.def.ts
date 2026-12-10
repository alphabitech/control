// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type ProvisionedTenant from "./provisioned-tenant.ts";

declare global { interface LooparDocuments { "Provisioned Tenant": ProvisionedTenant } }

export default defineEntity({
  id: null,
  name: "Provisioned Tenant",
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
                label: "Tenant Name",
                key: "name",
                id: "name",
                type: "text",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                description: "The tenant this record governs (matches sites/<name>/).",
                write_policy: "create_only",
              },
            },
          ],
        },
      ],
    },
    {
      element: ROW,
      data: { name: "row_secret", key: "row_secret", layout: "[50,50]" },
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
                description: "Per-tenant server-to-server shared secret. Matches the tenant CLOUD_VERIFIER_TOKEN env.",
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
              data: {
                name: "customer_email",
                label: "Customer Email",
                key: "customer_email",
                id: "customer_email",
                format: "email",
                in_list_view: 1,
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
