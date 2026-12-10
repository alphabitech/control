// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud Home",
  module: "subscriptions",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "ch_014",
      element: SECTION,
      data: { label: "Hero", class: "pt-12 pb-16 md:pt-20 md:pb-24", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ch_013",
          element: DIV,
          data: { tag: "div", class: "grid gap-12 lg:grid-cols-2 items-center" },
          elements: [
            {
              node: "ch_011",
              element: DIV,
              data: { tag: "div", class: "flex flex-col" },
              elements: [
                {
                  node: "ch_001",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "inline-flex w-fit items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6",
                    text: "Loopar Cloud",
                  },
                },
                {
                  node: "ch_002",
                  element: DIV,
                  data: {
                    tag: "h1",
                    class: "text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]",
                    text: "Your website, email and business tools. One account.",
                  },
                },
                {
                  node: "ch_003",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl",
                    text: "We build it for you, or you build it yourself. Either way it runs on Loopar Cloud: your own domain, professional email and one place to manage your plan.",
                  },
                },
                {
                  node: "ch_006",
                  element: DIV,
                  data: { tag: "div", class: "mt-8 flex flex-wrap gap-3" },
                  elements: [
                    {
                      node: "ch_004",
                      element: LINK,
                      data: { label: "See plans", to: "/pricing", variant: "default", class: "h-11 px-6" },
                    },
                    {
                      node: "ch_005",
                      element: LINK,
                      data: { label: "Talk to us", to: "/contact", variant: "secondary", class: "h-11 px-6" },
                    },
                  ],
                },
                {
                  node: "ch_010",
                  element: DIV,
                  data: { tag: "div", class: "mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground" },
                  elements: [
                    { node: "ch_007", element: DIV, data: { tag: "span", class: "", text: "✓ Your own domain" } },
                    { node: "ch_008", element: DIV, data: { tag: "span", class: "", text: "✓ Email on your domain" } },
                    { node: "ch_009", element: DIV, data: { tag: "span", class: "", text: "✓ Cancel anytime" } },
                  ],
                },
              ],
            },
            {
              node: "ch_012",
              element: IMAGE,
              data: {
                background_image: [
                  { name: "cloud-hero.svg", type: "image", src: "/assets/public/cloud-hero.svg" },
                ],
                background_size: "contain",
                class: "w-full max-w-xl mx-auto",
                aspect_ratio: "4:3",
              },
            },
          ],
        },
      ],
    },
    {
      node: "ch_043",
      element: SECTION,
      data: { label: "Two ways", class: "py-16 md:py-24", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ch_018",
          element: DIV,
          data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
          elements: [
            {
              node: "ch_015",
              element: DIV,
              data: {
                tag: "p",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3",
                text: "Two ways to start",
              },
            },
            {
              node: "ch_016",
              element: DIV,
              data: {
                tag: "h2",
                class: "text-3xl md:text-4xl font-bold tracking-tight leading-tight",
                text: "Pick how much you want to do yourself",
              },
            },
            {
              node: "ch_017",
              element: DIV,
              data: {
                tag: "p",
                class: "text-lg text-muted-foreground leading-relaxed mt-4 mx-auto",
                text: "Both run on the same platform, so you can start one way and switch later.",
              },
            },
          ],
        },
        {
          node: "ch_039",
          element: DIV,
          data: { tag: "div", class: "grid gap-6 md:grid-cols-2" },
          elements: [
            {
              node: "ch_028",
              element: DIV,
              data: {
                tag: "div",
                class: "rounded-2xl border border-border bg-card p-6 h-full flex flex-col gap-3 md:p-8",
              },
              elements: [
                {
                  node: "ch_020",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center",
                  },
                  elements: [
                    { node: "ch_019", element: ICON, data: { icon: "Handshake", class: "h-5 w-5" } },
                  ],
                },
                {
                  node: "ch_021",
                  element: DIV,
                  data: { tag: "h3", class: "text-lg font-semibold", text: "Done for you" },
                },
                {
                  node: "ch_022",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "text-muted-foreground leading-relaxed",
                    text: "Tell us what your business needs. We design your website, set up your email and build the tools you run your business with, then keep everything running.",
                  },
                },
                {
                  node: "ch_027",
                  element: DIV,
                  data: { tag: "ul", class: "mt-1 space-y-2 text-sm" },
                  elements: [
                    {
                      node: "ch_023",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  A website designed for your business" },
                    },
                    {
                      node: "ch_024",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  Email addresses on your domain" },
                    },
                    {
                      node: "ch_025",
                      element: DIV,
                      data: {
                        tag: "li",
                        class: "text-foreground/90",
                        text: "✓  Custom tools: quotes, bookings, members, invoices",
                      },
                    },
                    {
                      node: "ch_026",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  Changes and support from our team" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_038",
              element: DIV,
              data: {
                tag: "div",
                class: "rounded-2xl border border-border bg-card p-6 h-full flex flex-col gap-3 md:p-8",
              },
              elements: [
                {
                  node: "ch_030",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center",
                  },
                  elements: [
                    { node: "ch_029", element: ICON, data: { icon: "Rocket", class: "h-5 w-5" } },
                  ],
                },
                {
                  node: "ch_031",
                  element: DIV,
                  data: { tag: "h3", class: "text-lg font-semibold", text: "Build it yourself" },
                },
                {
                  node: "ch_032",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "text-muted-foreground leading-relaxed",
                    text: "Get your own Loopar workspace and build pages, forms, data and workflows with a visual designer. Hosting and updates are handled for you.",
                  },
                },
                {
                  node: "ch_037",
                  element: DIV,
                  data: { tag: "ul", class: "mt-1 space-y-2 text-sm" },
                  elements: [
                    {
                      node: "ch_033",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  Your workspace ready in minutes" },
                    },
                    {
                      node: "ch_034",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  Visual page and form designer" },
                    },
                    {
                      node: "ch_035",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  Your own apps, roles and permissions" },
                    },
                    {
                      node: "ch_036",
                      element: DIV,
                      data: { tag: "li", class: "text-foreground/90", text: "✓  Upgrade or cancel from your account" },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "ch_042",
          element: DIV,
          data: { tag: "div", class: "mt-8 flex flex-wrap justify-center gap-3" },
          elements: [
            {
              node: "ch_040",
              element: LINK,
              data: { label: "Get a quote", to: "/contact", variant: "secondary", class: "h-11 px-6" },
            },
            {
              node: "ch_041",
              element: LINK,
              data: { label: "Start a workspace", to: "/pricing", variant: "default", class: "h-11 px-6" },
            },
          ],
        },
      ],
    },
    {
      node: "ch_069",
      element: DIV,
      data: { tag: "div", class: "bg-muted/40 border-y border-border" },
      elements: [
        {
          node: "ch_068",
          element: SECTION,
          data: { label: "Included", class: "py-16 md:py-24", padding_y: "none", gap: "0" },
          elements: [
            {
              node: "ch_046",
              element: DIV,
              data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
              elements: [
                {
                  node: "ch_044",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3",
                    text: "Everything in one place",
                  },
                },
                {
                  node: "ch_045",
                  element: DIV,
                  data: {
                    tag: "h2",
                    class: "text-3xl md:text-4xl font-bold tracking-tight leading-tight",
                    text: "What comes with Loopar Cloud",
                  },
                },
              ],
            },
            {
              node: "ch_067",
              element: DIV,
              data: { tag: "div", class: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4" },
              elements: [
                {
                  node: "ch_051",
                  element: FEATURE_CARD,
                  data: {
                    text: "Fast pages on your own domain, with contact forms protected from spam.",
                    icon: "Globe",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    title: "Website",
                  },
                },
                {
                  node: "ch_056",
                  element: FEATURE_CARD,
                  data: {
                    text: "Addresses like you@yourbusiness.com that work in the browser and on your phone.",
                    icon: "Mail",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    title: "Business email",
                  },
                },
                {
                  node: "ch_061",
                  element: FEATURE_CARD,
                  data: {
                    text: "Apps built around how you work: customers, quotes, schedules, payments.",
                    icon: "LayoutDashboard",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    title: "Business tools",
                  },
                },
                {
                  node: "ch_066",
                  element: FEATURE_CARD,
                  data: {
                    text: "Manage your plan, payment method, website and mailboxes from one page.",
                    icon: "UserRound",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    title: "Your account",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ch_086",
      element: SECTION,
      data: { label: "How it works", class: "py-16 md:py-24", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ch_072",
          element: DIV,
          data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
          elements: [
            {
              node: "ch_070",
              element: DIV,
              data: {
                tag: "p",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3",
                text: "How it works",
              },
            },
            {
              node: "ch_071",
              element: DIV,
              data: {
                tag: "h2",
                class: "text-3xl md:text-4xl font-bold tracking-tight leading-tight",
                text: "From sign-up to online in three steps",
              },
            },
          ],
        },
        {
          node: "ch_085",
          element: DIV,
          data: { tag: "div", class: "grid gap-6 md:grid-cols-3" },
          elements: [
            {
              node: "ch_076",
              element: DIV,
              data: { tag: "div", class: "relative rounded-2xl border border-border bg-card p-6 h-full" },
              elements: [
                {
                  node: "ch_073",
                  element: DIV,
                  data: {
                    tag: "span",
                    class: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4",
                    text: "1",
                  },
                },
                {
                  node: "ch_074",
                  element: DIV,
                  data: { tag: "h3", class: "text-lg font-semibold", text: "Choose your path" },
                },
                {
                  node: "ch_075",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-2 text-muted-foreground leading-relaxed",
                    text: "Pick a workspace plan, or tell us about your project and we send you a proposal.",
                  },
                },
              ],
            },
            {
              node: "ch_080",
              element: DIV,
              data: { tag: "div", class: "relative rounded-2xl border border-border bg-card p-6 h-full" },
              elements: [
                {
                  node: "ch_077",
                  element: DIV,
                  data: {
                    tag: "span",
                    class: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4",
                    text: "2",
                  },
                },
                {
                  node: "ch_078",
                  element: DIV,
                  data: { tag: "h3", class: "text-lg font-semibold", text: "We set it up" },
                },
                {
                  node: "ch_079",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-2 text-muted-foreground leading-relaxed",
                    text: "Your workspace, domain and email are configured for you. Self-service workspaces are created automatically.",
                  },
                },
              ],
            },
            {
              node: "ch_084",
              element: DIV,
              data: { tag: "div", class: "relative rounded-2xl border border-border bg-card p-6 h-full" },
              elements: [
                {
                  node: "ch_081",
                  element: DIV,
                  data: {
                    tag: "span",
                    class: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4",
                    text: "3",
                  },
                },
                {
                  node: "ch_082",
                  element: DIV,
                  data: { tag: "h3", class: "text-lg font-semibold", text: "Manage it yourself" },
                },
                {
                  node: "ch_083",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-2 text-muted-foreground leading-relaxed",
                    text: "Sign in to your account to change your card, add mailboxes or open your website and desk.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ch_092",
      element: SECTION,
      data: { label: "Open source", class: "pb-8", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ch_091",
          element: DIV,
          data: {
            tag: "div",
            class: "rounded-2xl border border-border p-6 md:p-10 grid gap-6 md:grid-cols-[1fr_auto] items-center",
          },
          elements: [
            {
              node: "ch_089",
              element: DIV,
              data: { tag: "div", class: "" },
              elements: [
                {
                  node: "ch_087",
                  element: DIV,
                  data: {
                    tag: "h3",
                    class: "text-xl md:text-2xl font-semibold",
                    text: "Built on Loopar, an open-source framework",
                  },
                },
                {
                  node: "ch_088",
                  element: DIV,
                  data: {
                    tag: "p",
                    class: "mt-2 text-muted-foreground leading-relaxed max-w-2xl",
                    text: "Loopar Cloud runs Loopar. Your apps are not locked into a closed product: the framework behind them is open source.",
                  },
                },
              ],
            },
            {
              node: "ch_090",
              element: LINK,
              data: {
                label: "About Loopar ↗",
                to: "https://loopar.build",
                variant: "secondary",
                class: "h-11 px-6",
                _target: "_blank",
              },
            },
          ],
        },
      ],
    },
    {
      node: "ch_103",
      element: SECTION,
      data: { label: "Call to action", class: "py-16 md:py-20", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ch_102",
          element: DIV,
          data: {
            tag: "div",
            class: "rounded-3xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground px-6 py-12 md:px-12 md:py-16 text-center",
          },
          elements: [
            {
              node: "ch_097",
              element: DIV,
              data: {
                tag: "h2",
                class: "text-3xl md:text-4xl font-bold tracking-tight",
                text: "Ready to get your business online?",
              },
            },
            {
              node: "ch_098",
              element: DIV,
              data: {
                tag: "p",
                class: "mt-4 text-lg opacity-90 max-w-2xl mx-auto",
                text: "See the plans, or tell us what you need and we will send you a proposal.",
              },
            },
            {
              node: "ch_101",
              element: DIV,
              data: { tag: "div", class: "mt-8 flex flex-wrap justify-center gap-3" },
              elements: [
                {
                  node: "ch_099",
                  element: LINK,
                  data: { label: "See plans", to: "/pricing", variant: "secondary", class: "h-11 px-6" },
                },
                {
                  node: "ch_100",
                  element: LINK,
                  data: {
                    label: "Talk to us",
                    to: "/contact",
                    variant: "ghost",
                    class: "h-11 px-6 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground border border-white/30",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Loopar Cloud — Website, email and business tools\",\"description\":\"Get a website, email on your domain and custom business tools, built for you or by you, and manage it all from one account.\"}",
});
