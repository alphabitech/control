// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type SiteTemplate from "./site-template.ts";

declare global { interface LooparDocuments { "Site Template": SiteTemplate } }

export default defineEntity({
  name: "Site Template",
  module: "subscriptions",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  is_virtual: 0,
  include_in_installer: 1,
  is_child: 0,
  is_builder: 0,
  enable_history: 0,
  enable_comments: 0,
  require_login_to_comment: 0,
  search_fields: "name,title,sector",
  title_fields: "title",
  resources: [],
  doc_structure: [
    {
      node: "st_row_identity",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "st_row_identity_c0",
          element: COL,
          data: {},
          elements: [
            {
              node: "name",
              element: INPUT,
              data: {
                name: "name",
                label: "Template app",
                type: "VARCHAR",
                required: 1,
                unique: 1,
                in_list_view: 1,
                searchable: 1,
                description: "Template app name (e.g. construction-site).",
                write_policy: "create_only",
              },
            },
          ],
        },
        {
          node: "st_row_identity_c1",
          element: COL,
          data: {},
          elements: [
            {
              node: "title",
              element: INPUT,
              data: { name: "title", label: "Title", required: 1, in_list_view: 1, searchable: 1 },
            },
            {
              node: "sector",
              element: INPUT,
              data: { name: "sector", label: "Sector", in_list_view: 1, searchable: 1 },
            },
          ],
        },
      ],
    },
    {
      node: "st_row_state",
      element: ROW,
      data: { layout: "[50,50]" },
      elements: [
        {
          node: "st_row_state_c0",
          element: COL,
          data: {},
          elements: [
            {
              node: "published",
              element: SWITCH,
              data: { name: "published", label: "Published", in_list_view: 1 },
            },
          ],
        },
        {
          node: "st_row_state_c1",
          element: COL,
          data: {},
          elements: [
            { node: "order", element: INPUT, data: { name: "order", label: "Order", format: "int" } },
          ],
        },
      ],
    },
    {
      node: "st_row_content",
      element: ROW,
      data: { layout: "[100]" },
      elements: [
        {
          node: "st_row_content_c0",
          element: COL,
          data: {},
          elements: [
            { node: "summary", element: TEXTAREA, data: { name: "summary", label: "Summary" } },
            {
              node: "features",
              element: TEXTAREA,
              data: { name: "features", label: "Features", description: "One feature per line." },
            },
            {
              node: "demo_url",
              element: INPUT,
              data: {
                name: "demo_url",
                label: "Live demo URL",
                description: "Public site of the demo (only the website, neutral content).",
              },
            },
            {
              node: "cover_image",
              element: IMAGE_INPUT,
              data: { name: "cover_image", label: "Cover image", accept: "image/*" },
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Entity",
});
