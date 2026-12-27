import { defineArrayMember, defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", type: "string", validation: (r) => r.required().max(40) }),
    defineField({ name: "status", title: "Status", type: "string", options: { list: ["Pending", "In Progress", "Completed"], layout: "radio" }, validation: (r) => r.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "techStack", title: "Tech stack", type: "array", of: [defineArrayMember({ type: "string" })], options: { layout: "tags" } }),
    defineField({ name: "codeUrl", title: "Code link", type: "url", validation: (r) => r.uri({ scheme: ["https"] }) }),
    defineField({ name: "demoUrl", title: "Demo link", type: "url", validation: (r) => r.uri({ scheme: ["https"] }) }),
    defineField({ name: "screenshot", title: "Screenshot", type: "image" }),
    defineField({ name: "ballImage", title: "Pokéball picture", description: "The closed ball shown on the shelf.", type: "image", validation: (r) => r.required().assetRequired() }),
    defineField({ name: "order", title: "Position", description: "Lower numbers come first.", type: "number", initialValue: 100, validation: (r) => r.required().integer() }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "status", media: "ballImage" } },
});
