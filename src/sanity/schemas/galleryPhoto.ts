import { defineField, defineType } from "sanity";

export const galleryPhoto = defineType({
  name: "galleryPhoto",
  title: "Gallery photo",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required().max(40) }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "date", title: "Date", description: "Only the month and year are shown. Newest photos come first.", type: "date", validation: (r) => r.required() }),
    defineField({
      name: "image",
      title: "Photo",
      description: "Click the crop icon to choose which part stays visible on the wall.",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required().assetRequired(),
      fields: [
        defineField({
          name: "alt",
          title: "What the photo shows",
          description: "Read aloud to visitors who cannot see the photo.",
          type: "string",
          validation: (r) => r.required(),
        }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
