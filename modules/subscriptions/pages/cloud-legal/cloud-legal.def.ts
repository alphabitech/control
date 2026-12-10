// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Cloud Legal",
  module: "subscriptions",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "cl_001",
      element: COLLECTION_VIEW,
      data: { label: "Legal notice", options: "Legal Notice" },
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Terms and privacy — Loopar Cloud\",\"description\":\"Legal notices for Loopar Cloud: the terms and policies that apply to accounts, websites and email.\"}",
});
