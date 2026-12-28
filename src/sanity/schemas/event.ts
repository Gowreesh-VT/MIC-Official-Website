import { defineField, defineType } from "sanity";

export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", type: "string", validation: (r) => r.required().max(40) }),
    defineField({ name: "summary", title: "Summary", description: "One sentence, shown on the card.", type: "text", rows: 2, validation: (r) => r.required().max(200) }),
    defineField({ name: "details", title: "Details", description: "The full write-up, shown when the card is opened.", type: "text", rows: 8, validation: (r) => r.required() }),
    defineField({
      name: "startDate",
      title: "First day",
      description: "Upcoming, Live and Past labels are worked out from the dates.",
      type: "date",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "endDate",
      title: "Last day",
      description: "Leave empty for a one-day event.",
      type: "date",
      validation: (r) => r.min(r.valueOfField("startDate")),
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "startDate", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "startDate" } },
});
