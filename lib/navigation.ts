import { asLink, NotFoundError } from "@prismicio/client";
import { createClient } from "@/prismicio";
import { defaultNavigationItems } from "@/components/Layout/siteSettings";
import type { NavigationItem } from "@/components/Layout/siteSettings";

export async function getNavigation(): Promise<NavigationItem[]> {
    const menu = await createClient().getSingle("menu").catch((error) => {
        if (error instanceof NotFoundError) return null;
        throw error;
    });
    if (!menu) return defaultNavigationItems;

    return (menu.data.items ?? []).flatMap((item) => {
        if (!item.label?.trim()) return [];
        return [{
            label: item.label,
            href: asLink(item.link) || "#",
            target: "target" in item.link ? item.link.target : undefined,
            children: (item.children ?? []).flatMap((link) => {
                const href = asLink(link);
                return href && link.text?.trim()
                    ? [{ label: link.text, href, target: "target" in link ? link.target : undefined }]
                    : [];
            }),
        }];
    });
}
