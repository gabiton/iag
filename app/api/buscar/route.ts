import { asText, isFilled } from "@prismicio/client";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/prismicio";
import { getPublicationCategoryName } from "@/lib/publicationCategory";

export async function GET(request: NextRequest) {
    const query = (request.nextUrl.searchParams.get("q") || "").trim().slice(0, 100);
    if (query.length < 2) return NextResponse.json({ results: [] });
    try {
        const publications = await createClient().getAllByType("novedades", {
            orderings: [{ field: "my.novedades.date", direction: "desc" }],
        });
        const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
        const search = normalize(query);
        const matches = publications.filter((publication) =>
            normalize(asText(publication.data.title)).includes(search) ||
            publication.tags.some((tag) => normalize(tag).includes(search)),
        ).slice(0, 20);
        return NextResponse.json({ results: matches.map((publication) => ({
            id: publication.id,
            title: asText(publication.data.title),
            url: publication.url || `/publicacion/${publication.uid}`,
            category: getPublicationCategoryName(publication.data.publication_category),
            areas: (publication.data.categories ?? []).flatMap(({ category }) =>
                isFilled.contentRelationship(category) && !category.isBroken && category.data?.name
                    ? [{ id: category.id, name: category.data.name, tagName: category.data.tag_name, color: category.data.color }]
                    : []),
        })) });
    } catch (error) {
        console.error("Error al buscar publicaciones", error);
        return NextResponse.json({ error: "No se pudo realizar la búsqueda." }, { status: 500 });
    }
}
