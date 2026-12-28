import { defineField, defineType } from "sanity";
import { ImageWithLink } from "../components/ImageWithLink";

/** Pictures that are not shown on the site by themselves, such as posters and logos. */
export const libraryImage = defineType({
  name: "libraryImage",
  title: "Image",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", description: "Only used to find the image here.", type: "string", validation: (r) => r.required().max(80) }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      validation: (r) => r.required().assetRequired(),
      components: { input: ImageWithLink },
    }),
  ],
  preview: { select: { title: "title", media: "image" } },
});
