import { defineArrayMember, defineField, defineType } from "sanity";

/** Must match the palettes in PixelBall.tsx. */
export const BALL_COLORS = ["red", "yellow", "blue", "green", "purple", "pink"] as const;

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
    defineField({ name: "ballColor", title: "Ball colour", description: "Picked automatically if empty.", type: "string", options: { list: [...BALL_COLORS] } }),
    // Old field: the site now draws the balls itself. Kept so existing pictures are not reported as unknown.
    defineField({ name: "ballImage", title: "Ball picture (no longer used)", type: "image", hidden: true }),
    defineField({ name: "order", title: "Position", description: "Lower numbers come first.", type: "number", initialValue: 100, validation: (r) => r.required().integer() }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "status", media: "screenshot" } },
});
