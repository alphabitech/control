// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud Contact",
  module: "subscriptions",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "cc_031",
      element: SECTION,
      data: { label: "Contact", class: "pt-12 pb-16 md:pt-20 md:pb-24", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "cc_030",
          element: DIV,
          data: { tag: "div", class: "grid gap-10 lg:grid-cols-[1fr_1.1fr] items-start" },
          elements: [
            {
              node: "cc_026",
              element: DIV,
              data: { tag: "div", class: "flex flex-col gap-6" },
              elements: [
                {
                  node: "cc_008",
                  element: DIV,
                  data: { tag: "div", class: "max-w-3xl mb-10 md:mb-14" },
                  elements: [
                    {
                      node: "cc_005",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "Contact",
                      },
                    },
                    {
                      node: "cc_006",
                      element: DIV,
                      data: {
                        tag: "h1",
                        class: "text-4xl md:text-6xl font-bold tracking-tight leading-tight",
                        text: "Let’s talk about your business",
                      },
                    },
                    {
                      node: "cc_007",
                      element: DIV,
                      data: {
                        tag: "p",
                        class: "text-lg text-muted-foreground leading-relaxed mt-4",
                        text: "Tell us what you need: a new website, email for your team, a custom tool, or help with your account.",
                      },
                    },
                  ],
                },
                {
                  node: "cc_024",
                  element: DIV,
                  data: { tag: "div", class: "grid gap-4" },
                  elements: [
                    {
                      node: "cc_013",
                      element: FEATURE_CARD,
                      data: {
                        text: "Describe your business and what you want to get done. We reply with questions or a proposal.",
                        icon: "Handshake",
                        icon_size: "lg",
                        icon_opacity: "medium",
                        variant: "elevated",
                        image_height: "h-44",
                        align: "start",
                        title: "A new project",
                      },
                    },
                    {
                      node: "cc_018",
                      element: FEATURE_CARD,
                      data: {
                        text: "Include your website address or the email you use with us so we can find your account.",
                        icon: "LifeBuoy",
                        icon_size: "lg",
                        icon_opacity: "medium",
                        variant: "elevated",
                        image_height: "h-44",
                        align: "start",
                        title: "Help with your account",
                      },
                    },
                    {
                      node: "cc_023",
                      element: FEATURE_CARD,
                      data: {
                        text: "Most changes, like your card or your mailboxes, you can make yourself from your account.",
                        icon: "UserRound",
                        icon_size: "lg",
                        icon_opacity: "medium",
                        variant: "elevated",
                        image_height: "h-44",
                        align: "start",
                        title: "Already a customer?",
                      },
                    },
                  ],
                },
                {
                  node: "cc_025",
                  element: LINK,
                  data: {
                    label: "Open my account",
                    to: "/portal/Cloud Account/view",
                    variant: "secondary",
                    class: "h-11 px-6 w-fit",
                  },
                },
              ],
            },
            {
              node: "cc_029",
              element: DIV,
              data: { tag: "div", class: "rounded-2xl border border-border bg-card p-6 md:p-8" },
              elements: [
                {
                  node: "cc_027",
                  element: DIV,
                  data: { tag: "h2", class: "text-xl font-semibold mb-4", text: "Send us a message" },
                },
                { node: "cc_028", element: CONTACT_FORM, data: { entity: "Contact Form" } },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Contact — Loopar Cloud\",\"description\":\"Tell us about your project or ask for help with your Loopar Cloud account.\"}",
});
