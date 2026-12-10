// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar Pricing",
  module: "subscriptions",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "cp_009",
      element: SECTION,
      data: { label: "Pricing hero", class: "pt-12 pb-2 md:pt-20", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cp_008",
          element: DIV,
          data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
          elements: [
            {
              node: "cp_005",
              element: DIV,
              data: {
                tag: "p",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3",
                text: "Pricing",
              },
            },
            {
              node: "cp_006",
              element: DIV,
              data: {
                tag: "h1",
                class: "text-4xl md:text-6xl font-bold tracking-tight leading-tight",
                text: "Simple plans, no surprises",
              },
            },
            {
              node: "cp_007",
              element: DIV,
              data: {
                tag: "p",
                class: "text-lg text-muted-foreground leading-relaxed mt-4 mx-auto",
                text: "Build it yourself on your own workspace, or let us build it for you. Cancel anytime from your account.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cp_017",
      element: SECTION,
      data: { label: "Plans", class: "pb-12", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cp_016",
          element: TABS,
          data: { label: "Plan types" },
          elements: [
            {
              node: "cp_011",
              element: TAB,
              data: { label: "Build it yourself" },
              elements: [
                {
                  node: "cp_010",
                  element: "stripe_plans",
                  data: { label: "Build it yourself plans", category: "cloud", group_by: "product" },
                },
              ],
            },
            {
              node: "cp_013",
              element: TAB,
              data: { label: "Done for you" },
              elements: [
                {
                  node: "cp_012",
                  element: "stripe_plans",
                  data: { label: "Done for you plans", category: "service", group_by: "product" },
                },
              ],
            },
            {
              node: "cp_015",
              element: TAB,
              data: { label: "Support Loopar" },
              elements: [
                {
                  node: "cp_014",
                  element: "stripe_plans",
                  data: { label: "Support Loopar plans", category: "donation", group_by: "product" },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "cp_023",
      element: SECTION,
      data: { label: "Custom project", class: "pb-4", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cp_022",
          element: DIV,
          data: {
            tag: "div",
            class: "rounded-2xl border border-border bg-card p-6 md:p-10 grid gap-6 md:grid-cols-[1fr_auto] items-center",
          },
          elements: [
            {
              node: "cp_020",
              element: DIV,
              data: { tag: "div", class: "" },
              elements: [
                {
                  node: "cp_018",
                  element: DIV,
                  data: { tag: "h3", class: "text-xl md:text-2xl font-semibold", text: "Need something specific?" },
                },
                {
                  node: "cp_019",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-2 text-muted-foreground leading-relaxed max-w-2xl",
                    text: "Tell us about your business and we will send you a proposal for your website, email and the tools you need.",
                  },
                },
              ],
            },
            {
              node: "cp_021",
              element: LINK,
              data: { label: "Get a quote", to: "/contact", variant: "default", class: "h-11 px-6" },
            },
          ],
        },
      ],
    },
    {
      node: "cp_041",
      element: SECTION,
      data: { label: "Pricing FAQ", class: "py-16", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cp_025",
          element: DIV,
          data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
          elements: [
            {
              node: "cp_024",
              element: DIV,
              data: {
                tag: "h2",
                class: "text-3xl md:text-4xl font-bold tracking-tight leading-tight",
                text: "Billing questions",
              },
            },
          ],
        },
        {
          node: "cp_038",
          element: DIV,
          data: { tag: "div", class: "max-w-3xl mx-auto w-full space-y-3" },
          elements: [
            {
              node: "cp_028",
              element: DIV,
              data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
              elements: [
                {
                  node: "cp_026",
                  element: DIV,
                  data: {
                    tag: "summary",
                    class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                    text: "How do I pay?",
                  },
                },
                {
                  node: "cp_027",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-3 text-muted-foreground leading-relaxed",
                    text: "With a credit or debit card, through Stripe. Your card details go to Stripe; we never see or store them.",
                  },
                },
              ],
            },
            {
              node: "cp_031",
              element: DIV,
              data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
              elements: [
                {
                  node: "cp_029",
                  element: DIV,
                  data: {
                    tag: "summary",
                    class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                    text: "How do I change my card or download an invoice?",
                  },
                },
                {
                  node: "cp_030",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-3 text-muted-foreground leading-relaxed",
                    text: "Sign in to your account and choose “Manage billing”. From there you can update your payment method and download every invoice.",
                  },
                },
              ],
            },
            {
              node: "cp_034",
              element: DIV,
              data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
              elements: [
                {
                  node: "cp_032",
                  element: DIV,
                  data: {
                    tag: "summary",
                    class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                    text: "Can I cancel anytime?",
                  },
                },
                {
                  node: "cp_033",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-3 text-muted-foreground leading-relaxed",
                    text: "Yes. Cancel from “Manage billing” in your account. You can also undo a scheduled cancellation there before it takes effect.",
                  },
                },
              ],
            },
            {
              node: "cp_037",
              element: DIV,
              data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
              elements: [
                {
                  node: "cp_035",
                  element: DIV,
                  data: {
                    tag: "summary",
                    class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                    text: "What happens to my website if I cancel or a payment fails?",
                  },
                },
                {
                  node: "cp_036",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-3 text-muted-foreground leading-relaxed",
                    text: "When a plan ends or stays unpaid, the workspace is suspended, not deleted right away. Contact us if you want to reactivate it or get a copy of your data.",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "cp_040",
          element: DIV,
          data: { tag: "p", class: "text-center text-muted-foreground mt-8" },
          elements: [
            {
              node: "cp_039",
              element: LINK,
              data: { label: "See all questions →", to: "/faq", variant: "ghost", class: "" },
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Pricing — Loopar Cloud\",\"description\":\"Plans for a workspace you build yourself, and services where we build your website, email and tools for you.\"}",
});
