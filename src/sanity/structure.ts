import { distinctUntilChanged, map } from "rxjs";
import type { StructureResolver } from "sanity/structure";
import { apiVersion } from "./env";
import { PAGES } from "./schemas";
import { TEAM_GROUPS } from "./schemas/teamMember";

export const structure: StructureResolver = (S, { documentStore }) => {
  const tenureForm = (id: string) => S.document().schemaType("teamTenure").documentId(id);

  /** Core, Board and Department Leads of one tenure. */
  const tenureGroups = (id: string, tenure: string) =>
    S.list()
      .id(id)
      .title(tenure)
      .items([
        ...TEAM_GROUPS.map((group) =>
          S.listItem()
            .id(group.value)
            .title(group.title)
            .schemaType("teamMember")
            .child(
              S.documentTypeList("teamMember")
                .title(`${group.title} ${tenure}`)
                .apiVersion(apiVersion)
                .filter("_type == $type && tenure == $tenure && group == $group")
                .params({ type: "teamMember", tenure, group: group.value })
                .defaultOrdering([{ field: "order", direction: "asc" }])
                // "Create new" here starts with this tenure and group filled in.
                .initialValueTemplates([S.initialValueTemplateItem("teamMember-in-group", { tenure, group: group.value })]),
            ),
        ),
        S.divider(),
        S.listItem().id("tenure").title("Edit this tenure").child(tenureForm(id)),
      ]);

  const team = S.listItem()
    .title("Team")
    .schemaType("teamTenure")
    .child(
      S.documentTypeList("teamTenure")
        .title("Team by tenure")
        .defaultOrdering([{ field: "years", direction: "asc" }])
        // A new tenure shows its form until it is published, then its groups.
        .child((id) =>
          documentStore.listenQuery(`*[_id == $id][0].years`, { id }, { apiVersion, tag: "team-tenure" }).pipe(
            distinctUntilChanged(),
            map((years: string | null) => (years ? tenureGroups(id, years) : tenureForm(id))),
          ),
        ),
    );

  return S.list()
    .title("MIC website")
    .items([
      S.documentTypeListItem("event").title("Events"),
      S.documentTypeListItem("galleryPhoto").title("Gallery"),
      team,
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("libraryImage").title("Images"),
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
