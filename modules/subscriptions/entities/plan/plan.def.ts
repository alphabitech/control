// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type Plan from "./plan.ts";

declare global { interface LooparDocuments { "Plan": Plan } }

export default defineEntity({
  name: "Plan",
  module: "subscriptions",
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
  doc_structure: [
    {
      node: "plan_07",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "plan_05",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_01",
              element: INPUT,
              data: {
                name: "name",
                label: "ID",
                type: "VARCHAR",
                required: 1,
                unique: 1,
                searchable: 1,
                write_policy: "create_only",
                description: "Stripe product id, e.g. cloud-pro. It can't be changed later.",
              },
            },
            {
              node: "plan_02",
              element: INPUT,
              data: {
                name: "plan_name",
                label: "Name",
                required: 1,
                in_list_view: 1,
                searchable: 1,
                description: "Shown to customers on the pricing page, checkout and invoices.",
              },
            },
          ],
        },
        {
          node: "plan_06",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_03",
              element: SELECT,
              data: {
                name: "category",
                label: "Category",
                required: 1,
                in_list_view: 1,
                options: `cloud:Cloud (self-serve workspace)
service:Service (done for you)
donation:Donation`,
                description: "Which pricing tab offers this plan.",
                searchable: 1,
              },
            },
            {
              node: "plan_04",
              element: SWITCH,
              data: {
                name: "active",
                label: "Active",
                in_list_view: 1,
                default_value: 1,
                description: "Inactive plans are hidden from the pricing page; current subscribers are not affected.",
              },
            },
            {
              node: "plan_mode",
              element: SELECT,
              data: {
                name: "mode",
                label: "Stripe mode",
                in_list_view: 1,
                options: `live:Live
test:Test`,
                write_policy: "create_only",
                description: "Test: prepare and review the plan without touching real billing, then publish it to live. Empty on a new plan: the mode billing runs in.",
                searchable: 1,
              },
            },
          ],
        },
      ],
    },
    {
      node: "plan_14",
      element: ROW,
      data: { layout: "[33,33,33]" },
      elements: [
        {
          node: "plan_11",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_08",
              element: INPUT,
              data: {
                name: "price",
                label: "Price",
                format: "currency",
                in_list_view: 1,
                description: "Changing it creates a new Stripe price for new customers; current subscribers keep theirs.",
              },
            },
          ],
        },
        {
          node: "plan_12",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_09",
              element: INPUT,
              data: {
                name: "currency",
                label: "Currency",
                in_list_view: 1,
                default_value: "usd",
                description: "3-letter code: usd, eur…",
              },
            },
          ],
        },
        {
          node: "plan_13",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_10",
              element: SELECT,
              data: {
                name: "interval",
                label: "Billed",
                in_list_view: 1,
                options: `month:Monthly
year:Yearly
one_time:One time`,
                default_value: "month",
              },
            },
          ],
        },
      ],
    },
    {
      node: "plan_22",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "plan_20",
          element: COL,
          data: {},
          elements: [
            { node: "plan_15", element: TEXTAREA, data: { name: "description", label: "Description" } },
            {
              node: "plan_16",
              element: TEXTAREA,
              data: {
                name: "features",
                label: "Features",
                description: "One per line; shown as bullets on the plan card.",
              },
            },
          ],
        },
        {
          node: "plan_21",
          element: COL,
          data: {},
          elements: [
            {
              node: "plan_17",
              element: INPUT,
              data: {
                name: "order",
                label: "Order",
                format: "int",
                description: "Position on the pricing page (lower first).",
              },
            },
            {
              node: "plan_users",
              element: INPUT,
              data: {
                name: "users",
                label: "Users included",
                format: "int",
                description: "Active desk users the workspace may have. Empty: unlimited. Portal (web) users never count.",
              },
            },
            {
              node: "plan_18",
              element: INPUT,
              data: {
                name: "mailboxes",
                label: "Mailboxes included",
                format: "int",
                description: "Email addresses the plan includes. Empty: the default in Mail Hosting Settings.",
              },
            },
            {
              node: "plan_custom_domain",
              element: SWITCH,
              data: {
                name: "custom_domain",
                label: "Custom domain",
                default_value: 1,
                description: "Off: the workspace keeps to the cloud's own subdomain and can't add a domain of its own. A workspace that already has one keeps it.",
              },
            },
            {
              node: "plan_19",
              element: INPUT,
              data: {
                name: "stripe_price_id",
                label: "Stripe price",
                write_policy: "display_only",
                description: "Current price in Stripe.",
              },
            },
          ],
        },
      ],
    },
  ],
  search_fields: "name,plan_name",
  title_fields: "plan_name",
  resources: [],
  __ENTITY__: "Entity",
});
