import { defineArrayMember, defineField, defineType } from "sanity";

const isPage = (document: { _id?: string } | undefined, id: string) =>
  document?._id?.replace(/^drafts\./, "") === id;

export const page = defineType({
  name: "page",
  title: "Page text",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Heading", type: "string", validation: (r) => r.required().max(24) }),
    defineField({ name: "seoDescription", title: "Description for search results", type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({
      name: "intro",
      title: "Helper line",
      description: "The short line under the heading.",
      type: "string",
      hidden: ({ document }) => !isPage(document, "page-projects") && !isPage(document, "page-connect"),
    }),
    defineField({
      name: "emptyTitle",
      title: "Heading when there is nothing to show",
      type: "string",
      hidden: ({ document }) => isPage(document, "page-about") || isPage(document, "page-connect"),
    }),
    defineField({
      name: "emptyText",
      title: "Text when there is nothing to show",
      type: "string",
      hidden: ({ document }) => isPage(document, "page-about") || isPage(document, "page-connect"),
    }),
    defineField({
      name: "contactTitle",
      title: "Contact box heading",
      type: "string",
      hidden: ({ document }) => !isPage(document, "page-about"),
    }),
    defineField({
      name: "cards",
      title: "Cards",
      type: "array",
      hidden: ({ document }) => !isPage(document, "page-about"),
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "card",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required().max(24) }),
            defineField({ name: "text", title: "Text", type: "text", rows: 5, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title", subtitle: "seoDescription" } },
});
