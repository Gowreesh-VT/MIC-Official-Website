import { defineField, defineType } from "sanity";

/** Titles were renamed later; the stored values stay, so existing members keep their group. */
export const TEAM_GROUPS = [
  { title: "Core", value: "board" },
  { title: "Board", value: "cabinet" },
  { title: "Department Leads", value: "departments" },
];

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role or department", type: "string", validation: (r) => r.required().max(30) }),
    defineField({ name: "group", title: "Group", type: "string", options: { list: TEAM_GROUPS, layout: "radio" }, validation: (r) => r.required() }),
    defineField({
      name: "tenure",
      title: "Tenure",
      description: "The site opens on the current tenure (see Site settings). Visitors can pick past ones; a later one stays hidden until it becomes current.",
      type: "string",
      validation: (r) => r.required().regex(/^\d{4}-\d{4}$/, { name: "tenure like 2026-2027" }),
    }),
    defineField({ name: "photo", title: "Photo", description: "Without a photo the card shows the member's initials.", type: "image", options: { hotspot: true } }),
    defineField({
      name: "linkedin",
      title: "LinkedIn",
      description: "Full link to their profile. Leave empty to show no LinkedIn button.",
      type: "url",
      validation: (r) =>
        r.uri({ scheme: ["https"] }).custom((url) => !url || /^https:\/\/([\w-]+\.)?linkedin\.com\//.test(url) || "Use a link that starts with https://www.linkedin.com/"),
    }),
    defineField({ name: "order", title: "Position", description: "Lower numbers come first within the group.", type: "number", initialValue: 100, validation: (r) => r.required().integer() }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", role: "role", tenure: "tenure", media: "photo" },
    prepare: ({ title, role, tenure, media }) => ({ title, subtitle: `${role} · ${tenure}`, media }),
  },
});
