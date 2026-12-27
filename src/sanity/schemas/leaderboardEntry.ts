import { defineField, defineType } from "sanity";

export const LEADERBOARD_GROUPS = [
  { title: "FFCS", value: "ffcs" },
  { title: "Non-FFCS", value: "non-ffcs" },
];

export const leaderboardEntry = defineType({
  name: "leaderboardEntry",
  title: "Leaderboard entry",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Member name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "points", title: "Points", description: "Ranks, ties and medals are worked out by the site.", type: "number", validation: (r) => r.required().min(0) }),
    defineField({ name: "group", title: "Group", type: "string", options: { list: LEADERBOARD_GROUPS, layout: "radio" }, validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Most points", name: "points", by: [{ field: "points", direction: "desc" }] }],
  preview: {
    select: { title: "name", points: "points", group: "group" },
    prepare: ({ title, points, group }) => ({ title, subtitle: `${points ?? 0} points · ${group === "ffcs" ? "FFCS" : "Non-FFCS"}` }),
  },
});
