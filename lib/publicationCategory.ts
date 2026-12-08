import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";

/** Supports existing select values while documents are updated to the relationship. */
export function getPublicationCategoryName(
    category: Content.NovedadesDocument["data"]["publication_category"] | string | null | undefined,
): string {
    if (typeof category === "string") return category;
    if (isFilled.contentRelationship(category) && !category.isBroken) {
        return category.data?.name ?? "";
    }
    return "";
}
