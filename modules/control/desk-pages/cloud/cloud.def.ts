// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud",
  module: "control",
  icon: "Cloud",
  is_home: 1,
  doc_structure: [
    {
      node: "cld_09",
      element: ROW,
      data: { layout: "[25,25,25,25]" },
      elements: [
        {
          node: "cld_05",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_01",
              element: SHORTCUT,
              data: {
                label: "Subscriptions",
                description: "Plans, billing status and their workspace",
                target: "Subscription",
                action: "list",
                icon: "CreditCard",
                featured: 1,
                show_count: 1,
              },
            },
          ],
        },
        {
          node: "cld_06",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_02",
              element: SHORTCUT,
              data: {
                label: "Customers",
                description: "Who pays — portal access and contacts",
                target: "Customer",
                action: "list",
                icon: "Users",
                show_count: 1,
              },
            },
          ],
        },
        {
          node: "cld_07",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_03",
              element: SHORTCUT,
              data: {
                label: "Workspaces",
                description: "Every tenant on this server",
                target: "Tenant Manager",
                action: "list",
                icon: "Server",
                show_count: 1,
              },
            },
          ],
        },
        {
          node: "cld_08",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_04",
              element: SHORTCUT,
              data: {
                label: "Mail hosting",
                description: "Domains, mailboxes and aliases",
                url: "/desk/Mail Hosting/view",
                icon: "Mail",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cld_18",
      element: ROW,
      data: { layout: "[25,25,25,25]" },
      elements: [
        {
          node: "cld_14",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_10",
              element: NUMBER_CARD,
              data: {
                label: "Active",
                entity: "Subscription",
                aggregate: "count",
                filter: "{\"status\": \"active\"}",
                icon: "CircleCheck",
              },
            },
          ],
        },
        {
          node: "cld_15",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_11",
              element: NUMBER_CARD,
              data: {
                label: "In trial",
                entity: "Subscription",
                aggregate: "count",
                filter: "{\"status\": \"trialing\"}",
                icon: "Hourglass",
              },
            },
          ],
        },
        {
          node: "cld_16",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_12",
              element: NUMBER_CARD,
              data: {
                label: "Past due",
                entity: "Subscription",
                aggregate: "count",
                filter: "{\"status\": \"past_due\"}",
                icon: "TriangleAlert",
              },
            },
          ],
        },
        {
          node: "cld_17",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_13",
              element: NUMBER_CARD,
              data: {
                label: "Canceled",
                entity: "Subscription",
                aggregate: "count",
                filter: "{\"status\": \"canceled\"}",
                icon: "CircleX",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cld_23",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "cld_21",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_19",
              element: CHART,
              data: { label: "Subscriptions by status", chart: "Cloud subscriptions by status", chart_type: "donut" },
            },
          ],
        },
        {
          node: "cld_22",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_20",
              element: CHART,
              data: { label: "New subscriptions", chart: "Cloud new subscriptions", chart_type: "bar" },
            },
          ],
        },
      ],
    },
    {
      node: "cld_28",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "cld_26",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_24",
              element: QUICK_LIST,
              data: {
                label: "Needs attention",
                entity: "Subscription",
                filter: "{\"status\": \"past_due\"}",
                fields: "tenant_name, customer, plan_name",
                limit: 5,
                empty_message: "No payment problems.",
              },
            },
          ],
        },
        {
          node: "cld_27",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_25",
              element: QUICK_LIST,
              data: {
                label: "Not provisioned",
                entity: "Subscription",
                filter: "{\"status\": \"active\", \"tenant_provisioned\": 0}",
                fields: "tenant_name, provisioning_step, provisioning_last_error",
                limit: 5,
                empty_message: "Every active subscription has its workspace.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cld_33",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "cld_31",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_29",
              element: QUICK_LIST,
              data: {
                label: "Latest subscriptions",
                entity: "Subscription",
                fields: "tenant_name, status, plan_name",
                limit: 5,
              },
            },
          ],
        },
        {
          node: "cld_32",
          element: COL,
          data: {},
          elements: [
            {
              node: "cld_30",
              element: QUICK_LIST,
              data: {
                label: "Latest Stripe events",
                entity: "Webhook Event",
                fields: "type, status",
                limit: 5,
                empty_message: "No Stripe events received yet.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cld_36",
      element: TABS,
      data: { label: "Guide" },
      elements: [
        {
          node: "cld_35",
          element: TAB,
          data: { label: "How it works" },
          elements: [
            {
              node: "cld_34",
              element: MARKDOWN,
              data: {
                label: "How it works",
                value: `## What this app does

**Loopar Cloud** sells and runs workspaces. Everything a paying customer has hangs from one **Subscription**:

| Record | What it is | Who writes it |
|---|---|---|
| **Customer** | The person or company that pays. Can sign in to the customer portal. | Checkout, or you |
| **Subscription** | The plan they pay in Stripe, linked to **one workspace** (tenant). | Stripe Checkout / *New for existing tenant* + Stripe webhooks |
| **Workspace** | The tenant: its own site, desk and database. | Provisioning (paid self-serve) or you (Tenant Manager) |
| **Mail domain** | The customer's email, included in the subscription. | You (Mail hosting) |

## The flows

1. **Self-serve** — the customer picks a plan on the website and pays in Stripe Checkout. The Stripe webhook activates the Subscription and provisions the workspace; the customer gets a sign-in link.
2. **Done for you** — you create the workspace by hand (Tenant Manager), then [Subscriptions](</desk/Subscription/list>) → *New for existing tenant* bills it (checkout link, trial or a scheduled start, with an optional setup fee).
3. **Lifecycle** — Stripe is the source of truth. Payment problems move a subscription to *past due* and suspend its workspace; paying again resumes it; canceling suspends it.
4. **Customer portal** — customers sign in at [/portal/Cloud Account/view](</portal/Cloud Account/view>) to change their card, cancel or reactivate, manage their mailboxes and open their site.

## Day to day

- **Needs attention** lists subscriptions with failed payments: Stripe keeps retrying; reach out if it lasts.
- **Not provisioned** should stay empty: an active subscription without a workspace means provisioning failed (see its last error).
- **Latest Stripe events** shows what Stripe sent; *received* on an event type the app doesn't act on is normal.
`,
              },
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Desk Page Builder",
});
