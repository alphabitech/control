// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud Templates",
  module: "subscriptions",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "ct_010",
      element: SECTION,
      data: { label: "Templates hero", class: "pt-12 pb-4 md:pt-20", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ct_011",
          element: DIV,
          data: { tag: "div", class: "text-center mx-auto max-w-3xl mb-10 md:mb-14" },
          elements: [
            {
              node: "ct_012",
              element: DIV,
              data: {
                tag: "p",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-3",
                text: "Templates",
              },
            },
            {
              node: "ct_013",
              element: DIV,
              data: {
                tag: "h1",
                class: "text-4xl md:text-6xl font-bold tracking-tight leading-tight",
                text: "Start from a website made for your trade",
              },
            },
            {
              node: "ct_014",
              element: DIV,
              data: {
                tag: "p",
                class: "text-lg text-muted-foreground leading-relaxed mt-4 mx-auto",
                text: "Each template is a complete site with pages, services and a quote form. Open the live demo, pick the one that fits, and we set it up with your name, logo and content.",
              },
            },
          ],
        },
      ],
    },
    {
      node: "ct_020",
      element: SECTION,
      data: { label: "Templates", class: "pb-16 md:pb-24", padding_y: "none", gap: "0" },
      elements: [
        { node: "ct_021", element: SLOT, data: { label: "Templates", name: "templates" } },
      ],
    },
    {
      node: "ct_030",
      element: SECTION,
      data: { label: "Templates CTA", class: "pb-16 md:pb-24", padding_y: "none", gap: "0" },
      elements: [
        {
          node: "ct_031",
          element: DIV,
          data: { tag: "div", class: "rounded-2xl border border-border bg-card p-8 md:p-12 text-center" },
          elements: [
            {
              node: "ct_032",
              element: DIV,
              data: { tag: "h2", class: "text-2xl md:text-3xl font-bold tracking-tight", text: "Don’t see your trade?" },
            },
            {
              node: "ct_033",
              element: DIV,
              data: {
                tag: "p",
                class: "mt-3 text-muted-foreground max-w-2xl mx-auto",
                text: "We build custom sites too. Tell us about your business and we’ll suggest the best starting point.",
              },
            },
            {
              node: "ct_034",
              element: DIV,
              data: { tag: "div", class: "mt-6 flex flex-wrap justify-center gap-3" },
              elements: [
                {
                  node: "ct_035",
                  element: LINK,
                  data: { label: "Talk to us", to: "/contact", variant: "default", class: "h-11 px-6" },
                },
                {
                  node: "ct_036",
                  element: LINK,
                  data: { label: "See plans", to: "/pricing", variant: "secondary", class: "h-11 px-6" },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Website templates — Loopar Cloud\",\"description\":\"Start from a ready-made website for your trade: construction, cleaning or flooring. See each one live, then make it yours.\"}",
});
