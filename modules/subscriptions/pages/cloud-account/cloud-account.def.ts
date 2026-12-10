// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud Account",
  module: "subscriptions",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "cac_2",
      element: SECTION,
      data: { label: "Cloud Account", class: "py-0" },
      elements: [
        { node: "cac_1", element: SLOT, data: { label: "Cloud Account", name: "account" } },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Your account — Loopar Cloud\",\"noindex\":1}",
});
