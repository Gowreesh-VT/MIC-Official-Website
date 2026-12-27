import type { StructureResolver } from "sanity/structure";
import { apiVersion } from "./env";
import { PAGES } from "./schemas";
import { LEADERBOARD_GROUPS } from "./schemas/leaderboardEntry";
import { TEAM_GROUPS } from "./schemas/teamMember";

export const structure: StructureResolver = (S) => {
  const grouped = (type: string, title: string, groups: { title: string; value: string }[]) =>
    S.listItem()
      .title(title)
      .schemaType(type)
      .child(
        S.list()
          .title(title)
          .items(
            groups.map((g) =>
              S.listItem()
                .id(g.value)
                .title(g.title)
                .schemaType(type)
                .child(
                  S.documentTypeList(type)
                    .title(g.title)
                    .apiVersion(apiVersion)
                    .filter("_type == $type && group == $group")
                    .params({ type, group: g.value })
                    // "Create new" inside a group starts with that group filled in.
                    .initialValueTemplates([S.initialValueTemplateItem(`${type}-in-group`, { group: g.value })]),
                ),
            ),
          ),
      );

  return S.list()
    .title("MIC website")
    .items([
      S.documentTypeListItem("event").title("Events"),
      S.documentTypeListItem("galleryPhoto").title("Gallery"),
      grouped("teamMember", "Team", TEAM_GROUPS),
      S.documentTypeListItem("project").title("Projects"),
      grouped("leaderboardEntry", "Leaderboard", LEADERBOARD_GROUPS),
      S.divider(),
      S.listItem()
        .title("Page text")
        .child(
          S.list()
            .title("Page text")
            .items(
              PAGES.map((p) =>
                S.listItem().id(p.id).title(p.title).child(S.document().schemaType("page").documentId(p.id).title(p.title)),
              ),
            ),
        ),
      S.listItem()
        .title("Site settings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site settings")),
    ]);
};
