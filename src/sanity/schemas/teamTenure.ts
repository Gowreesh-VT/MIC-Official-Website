import { defineField, defineType } from "sanity";
import { apiVersion } from "../env";

/** One year of the club's team. Members point at it by its years, e.g. "2026-2027". */
export const teamTenure = defineType({
  name: "teamTenure",
  title: "Tenure",
  type: "document",
  fields: [
    defineField({
      name: "years",
      title: "Years",
      description: "Like 2026-2027. Press Publish, and this tenure opens with its Core, Board and Department Leads ready for new people.",
      type: "string",
      validation: (r) => [
        r.required(),
        r.custom(async (years, { document, getClient }) => {
          if (!years) return true;
          const [, from, to] = years.match(/^(\d{4})-(\d{4})$/) ?? [];
          if (!from || Number(to) !== Number(from) + 1) return "Use two years in a row, like 2026-2027.";

          const id = document?._id.replace(/^drafts\./, "") ?? "";
          const { taken, before } = await getClient({ apiVersion }).fetch<{ taken: boolean; before: { years: string; people: number } | null }>(
            `{
              "taken": count(*[_type == "teamTenure" && years == $years && !(_id in [$id, "drafts." + $id])]) > 0,
              "before": *[_id == $id][0]{ years, "people": count(*[_type == "teamMember" && tenure == ^.years]) }
            }`,
            { years, id },
          );
          if (taken) return "This tenure already exists.";
          if (before && before.years !== years && before.people > 0) return `People are still listed under ${before.years}. Create a new tenure instead of renaming this one.`;
          return true;
        }),
      ],
    }),
  ],
  orderings: [{ title: "Oldest first", name: "years", by: [{ field: "years", direction: "asc" }] }],
  preview: { select: { title: "years" } },
});
