// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud FAQ",
  module: "subscriptions",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "cq_009",
      element: SECTION,
      data: { label: "FAQ hero", class: "pt-12 pb-4 md:pt-20", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cq_008",
          element: DIV,
          data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
          elements: [
            {
              node: "cq_005",
              element: DIV,
              data: { tag: "p", class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3", text: "FAQ" },
            },
            {
              node: "cq_006",
              element: DIV,
              data: {
                tag: "h1",
                class: "text-4xl md:text-6xl font-bold tracking-tight leading-tight",
                text: "Questions and answers",
              },
            },
            {
              node: "cq_007",
              element: DIV,
              data: {
                tag: "p",
                class: "text-lg text-muted-foreground leading-relaxed mt-4 mx-auto",
                text: "Can’t find what you are looking for? Write to us from the contact page.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cq_031",
      element: SECTION,
      data: { label: "Plans and billing", class: "py-8", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cq_030",
          element: DIV,
          data: { tag: "div", class: "max-w-3xl mx-auto w-full" },
          elements: [
            {
              node: "cq_010",
              element: DIV,
              data: { tag: "h2", class: "text-2xl font-semibold mb-4", text: "Plans and billing" },
            },
            {
              node: "cq_029",
              element: DIV,
              data: { tag: "div", class: "space-y-3" },
              elements: [
                {
                  node: "cq_013",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_011",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "What is Loopar Cloud?",
                      },
                    },
                    {
                      node: "cq_012",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "A platform for your website, your business email and the tools you run your business with, managed from one account. We can build it for you, or you can build it yourself on your own workspace.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_016",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_014",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Which path is right for me?",
                      },
                    },
                    {
                      node: "cq_015",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "If you want a finished website, email and tools without doing the work, choose “Done for you” and tell us about your project. If you like to build and want a platform ready to use, choose “Build it yourself” and start a workspace.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_019",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_017",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "How do I pay?",
                      },
                    },
                    {
                      node: "cq_018",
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
                  node: "cq_022",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_020",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "How do I change my card or download an invoice?",
                      },
                    },
                    {
                      node: "cq_021",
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
                  node: "cq_025",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_023",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Can I cancel anytime?",
                      },
                    },
                    {
                      node: "cq_024",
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
                  node: "cq_028",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_026",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "What happens to my website if I cancel or a payment fails?",
                      },
                    },
                    {
                      node: "cq_027",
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
          ],
        },
      ],
    },
    {
      node: "cq_047",
      element: SECTION,
      data: { label: "Email", class: "py-8", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cq_046",
          element: DIV,
          data: { tag: "div", class: "max-w-3xl mx-auto w-full" },
          elements: [
            {
              node: "cq_032",
              element: DIV,
              data: { tag: "h2", class: "text-2xl font-semibold mb-4", text: "Email" },
            },
            {
              node: "cq_045",
              element: DIV,
              data: { tag: "div", class: "space-y-3" },
              elements: [
                {
                  node: "cq_035",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_033",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Where do I read my email?",
                      },
                    },
                    {
                      node: "cq_034",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "Open your account and choose “Open my email”, then sign in with your full address and its password. You can also add the account to the mail app on your phone or computer.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_038",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_036",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "How do I add a mailbox for someone on my team?",
                      },
                    },
                    {
                      node: "cq_037",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "In your account, go to Email and choose “New mailbox”. We email that person a link to choose their own password.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_041",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_039",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Someone forgot their email password. What do I do?",
                      },
                    },
                    {
                      node: "cq_040",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "In your account, open the mailbox menu and choose “Send password link”, or set a new password yourself.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_044",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_042",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Someone left the company. Can I keep their mail?",
                      },
                    },
                    {
                      node: "cq_043",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "Yes. Deactivate the mailbox: it stops sending and receiving and nobody can sign in, but the mail is kept. You can turn it back on later.",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "cq_063",
      element: SECTION,
      data: { label: "Websites and workspaces", class: "py-8", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cq_062",
          element: DIV,
          data: { tag: "div", class: "max-w-3xl mx-auto w-full" },
          elements: [
            {
              node: "cq_048",
              element: DIV,
              data: { tag: "h2", class: "text-2xl font-semibold mb-4", text: "Websites and workspaces" },
            },
            {
              node: "cq_061",
              element: DIV,
              data: { tag: "div", class: "space-y-3" },
              elements: [
                {
                  node: "cq_051",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_049",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Can I use the domain I already have?",
                      },
                    },
                    {
                      node: "cq_050",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "Yes. We connect your existing domain to your website and email, or help you register a new one.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_054",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_052",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Do I need to know how to code?",
                      },
                    },
                    {
                      node: "cq_053",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "No. Pages and forms are edited with a visual designer. If you need something custom, we can build it for you.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_057",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_055",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "Who owns my content and data?",
                      },
                    },
                    {
                      node: "cq_056",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "You do. Loopar Cloud runs Loopar, an open-source framework, so your apps are not tied to a closed product.",
                      },
                    },
                  ],
                },
                {
                  node: "cq_060",
                  element: DIV,
                  data: { tag: "details", class: "group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm" },
                  elements: [
                    {
                      node: "cq_058",
                      element: DIV,
                      data: {
                        tag: "summary",
                        class: "cursor-pointer list-none font-medium flex items-center justify-between gap-4 marker:hidden after:content-['+'] after:text-xl after:text-muted-foreground group-open:after:content-['−']",
                        text: "How do I get help?",
                      },
                    },
                    {
                      node: "cq_059",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "mt-3 text-muted-foreground leading-relaxed",
                        text: "Write to us from the contact page and tell us what you need. Include your website address so we can find your account faster.",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "cq_069",
      element: SECTION,
      data: { label: "Call to action", class: "py-16 md:py-20", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cq_068",
          element: DIV,
          data: {
            tag: "div",
            class: "rounded-3xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground px-6 py-12 md:px-12 md:py-16 text-center",
          },
          elements: [
            {
              node: "cq_064",
              element: DIV,
              data: {
                tag: "h2",
                class: "text-3xl md:text-4xl font-bold tracking-tight",
                text: "Still have a question?",
              },
            },
            {
              node: "cq_065",
              element: DIV,
              data: {
                tag: "p",
                class: "mt-4 text-lg opacity-90 max-w-2xl mx-auto",
                text: "Tell us what you need and we get back to you.",
              },
            },
            {
              node: "cq_067",
              element: DIV,
              data: { tag: "div", class: "mt-8 flex flex-wrap justify-center gap-3" },
              elements: [
                {
                  node: "cq_066",
                  element: LINK,
                  data: { label: "Contact us", to: "/contact", variant: "secondary", class: "h-11 px-6" },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"FAQ — Loopar Cloud\",\"description\":\"Answers about plans, billing, email, websites and workspaces on Loopar Cloud.\"}",
});
