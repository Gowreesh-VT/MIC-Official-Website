import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { FIXED_TYPES, schemaTypes } from "./src/sanity/schemas";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "mic-website",
  title: "MIC Website",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !FIXED_TYPES.has(schemaType)),
      ...["teamMember", "leaderboardEntry"].map((schemaType) => ({
        id: `${schemaType}-in-group`,
        title: "New in this group",
        schemaType,
        parameters: [{ name: "group", type: "string" }],
        value: ({ group }: { group: string }) => ({ group }),
      })),
    ],
  },
  document: {
    // Pages and settings always exist, so they cannot be deleted, copied or unpublished by accident.
    actions: (actions, { schemaType }) =>
      FIXED_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
});
