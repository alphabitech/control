// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type Subscription from "./subscription.ts";

declare global { interface LooparDocuments { "Subscription": Subscription } }

export default defineEntity({
  name: "Subscription",
  module: "subscriptions",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  is_virtual: 0,
  read_only: 1,
  include_in_installer: 0,
  is_child: 0,
  is_builder: 0,
  enable_history: 0,
  enable_comments: 0,
  require_login_to_comment: 0,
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
                animation_duration: 1000,
                label: "Name",
                name: "name",
                required: 1,
                unique: 1,
                write_policy: "create_only",
                searchable: 1,
                type: "VARCHAR",
                set_only_time: 1,
              },
            },
          ],
        },
      ],
    },
    {
      node: "row_customer_plan",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "col_customer",
          element: COL,
          data: {},
          elements: [
            {
              node: "customer",
              element: CONNECTION,
              data: { name: "customer", label: "Customer", options: "Customer", required: 1, in_list_view: 1 },
            },
          ],
        },
        {
          node: "col_plan_name",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_name",
              element: INPUT,
              data: {
                name: "plan_name",
                label: "Plan",
                type: "text",
                in_list_view: 1,
                description: "Denormalized plan name from Stripe (for display).",
              },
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
                animation_duration: 1000,
                label: "Status",
                name: "status",
                in_list_view: 1,
                searchable: 1,
                options: `pending
trialing
active
past_due
canceled
unpaid`,
              },
            },
          ],
        },
        {
          node: "col_period",
          element: COL,
          data: {},
          elements: [
            {
              node: "current_period_end",
              element: INPUT,
              data: { name: "current_period_end", label: "Current Period End", type: "text" },
            },
          ],
        },
      ],
    },
    {
      node: "row_tenant",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "col_tenant",
          element: COL,
          data: {},
          elements: [
            {
              node: "tenant_name",
              element: INPUT,
              data: { name: "tenant_name", label: "Tenant Name", type: "text", in_list_view: 1, searchable: 1 },
            },
            {
              node: "template",
              element: INPUT,
              data: {
                name: "template",
                label: "Website Template",
                type: "text",
                description: "Template app the workspace site is created from (Site Template), if any.",
              },
            },
          ],
        },
        {
          node: "col_port",
          element: COL,
          data: {},
          elements: [
            { node: "port", element: INPUT, data: { name: "port", label: "Port", format: "int" } },
          ],
        },
      ],
    },
    {
      node: "row_provisioning",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "col_provisioned",
          element: COL,
          data: {},
          elements: [
            {
              node: "tenant_provisioned",
              element: SWITCH,
              data: {
                animation_duration: 1000,
                label: "Tenant Provisioned",
                name: "tenant_provisioned",
                description: "1 once the tenant has been auto-provisioned by Fase 4 worker.",
                in_list_view: 1,
                searchable: 1,
              },
            },
          ],
        },
        {
          node: "col_step",
          element: COL,
          data: {},
          elements: [
            {
              node: "provisioning_step",
              element: INPUT,
              data: {
                name: "provisioning_step",
                label: "Provisioning Step",
                type: "text",
                description: "Last reported step (allocating / saving / caddy / pm2 / ready).",
              },
            },
          ],
        },
      ],
    },
    {
      node: "row_stripe",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "col_price",
          element: COL,
          data: {},
          elements: [
            {
              node: "stripe_price_id",
              element: INPUT,
              data: {
                name: "stripe_price_id",
                label: "Stripe Price ID",
                type: "text",
                in_list_view: 1,
                description: "Stripe Price id this Subscription was created against.",
              },
            },
          ],
        },
        {
          node: "col_ssid",
          element: COL,
          data: {},
          elements: [
            {
              node: "stripe_subscription_id",
              element: INPUT,
              data: { name: "stripe_subscription_id", label: "Stripe Subscription ID", type: "text", in_list_view: 1 },
            },
          ],
        },
      ],
    },
    {
      node: "row_lifecycle",
      element: ROW,
      data: { layout: "[33,33,34]" },
      elements: [
        {
          node: "col_canceled_at",
          element: COL,
          data: {},
          elements: [
            {
              node: "canceled_at",
              element: DATE_TIME,
              data: {
                name: "canceled_at",
                label: "Canceled At",
                description: "When the Subscription was canceled (final).",
              },
            },
            {
              node: "ended_at",
              element: DATE_TIME,
              data: {
                name: "ended_at",
                label: "Ended At",
                description: "When Stripe ended the subscription (end of the paid period for a cancel at period end). Deletion counts from here.",
                write_policy: "display_only",
              },
            },
          ],
        },
        {
          node: "col_suspended_at",
          element: COL,
          data: {},
          elements: [
            {
              node: "suspended_at",
              element: DATE_TIME,
              data: {
                name: "suspended_at",
                label: "Suspended At",
                description: "When the tenant was suspended (past_due or canceled). Cleared on resume.",
              },
            },
          ],
        },
        {
          node: "col_delete_after",
          element: COL,
          data: {},
          elements: [
            {
              node: "delete_after",
              element: DATE_TIME,
              data: {
                name: "delete_after",
                label: "Delete After",
                description: "Planned deletion: Ended At (or Canceled At) + Cloud Settings' days. Shown for reference; the cleanup recomputes it.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "row_provisioning_retry",
      element: ROW,
      data: { layout: "[25,25,50]" },
      elements: [
        {
          node: "col_provisioning_attempts",
          element: COL,
          data: {},
          elements: [
            {
              node: "provisioning_attempts",
              element: INPUT,
              data: {
                name: "provisioning_attempts",
                label: "Provisioning Attempts",
                format: "int",
                description: "How many times provisionTenant has been attempted for this Sub. Cleared on success after a permanent failure mark.",
              },
            },
          ],
        },
        {
          node: "col_provisioning_retry_after",
          element: COL,
          data: {},
          elements: [
            {
              node: "provisioning_retry_after",
              element: DATE_TIME,
              data: {
                name: "provisioning_retry_after",
                label: "Retry After",
                description: "When the next provisioning attempt is eligible. NULL when no retry is pending.",
              },
            },
          ],
        },
        {
          node: "col_provisioning_last_error",
          element: COL,
          data: {},
          elements: [
            {
              node: "provisioning_last_error",
              element: TEXTAREA,
              data: {
                name: "provisioning_last_error",
                label: "Last Provisioning Error",
                description: "Truncated message from the most recent provisionTenant failure.",
              },
            },
          ],
        },
      ],
    },
  ],
  search_fields: "",
  title_fields: "",
  naming_series: "",
  resources: [],
  __ENTITY__: "Entity",
});
