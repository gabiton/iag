import { cache } from "react";
import { filter, NotFoundError } from "@prismicio/client";
import { notFound } from "next/navigation";
import { createClient } from "@/prismicio";
import { Publicaciones } from "@/slices/Publicaciones";
import { PublicacionesList } from "@/components/PublicacionesList";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ uid: string }> };
export const revalidate = 3600;
const getArea = cache(async (uid: string) => createClient().getByUID("categoria", uid).catch((error) => {
    if (error instanceof NotFoundError) notFound();
    throw error;
}));

export async function generateMetadata({ params }: Props) {
    const area = await getArea((await params).uid);
    return buildPageMetadata({ meta_description: area.data.short_text }, `/area/${area.uid}`, area.data.name || "Área");
}

export default async function AreaPage({ params }: Props) {
    const area = await getArea((await params).uid);
    const publications = await createClient().getAllByType("novedades", {
        lang: area.lang,
        filters: [filter.at("my.novedades.categories.category", area.id)],
        orderings: [{ field: "my.novedades.date", direction: "desc" }, { field: "document.first_publication_date", direction: "desc" }],
    });
    return <Publicaciones
        key={area.id}
        hero={{ variant: "areas", title: area.data.name || "Área", text: area.data.short_text || "" }}
        listing={<PublicacionesList publications={publications} hideFilter="area" />}
    />;
}
