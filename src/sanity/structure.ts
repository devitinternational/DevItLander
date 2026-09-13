import type { StructureResolver } from "sanity/structure";
import { DocumentTextIcon } from "@sanity/icons";

/**
 * Studio sidebar. Explicit rather than auto-generated so editors land straight
 * on Insights, newest first.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Blogs")
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList("blog")
            .title("Blogs")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
    ]);
