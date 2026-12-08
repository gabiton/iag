import { cache } from "react";
import { asText, filter, isFilled, NotFoundError } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/prismicio";
import { Publicaciones } from "@/slices/Publicaciones";
import { Icon } from "@/components/Icon";
import { buildPageMetadata } from "@/lib/seo";
import { getPublicationCategoryName } from "@/lib/publicationCategory";

type Props = { params: Promise<{ uid: string }> };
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
        orderings: [{ field: "my.novedades.date", direction: "desc" }],
    });

    return <Publicaciones hero={{ variant: "areas", title: area.data.name || "Área", text: area.data.short_text || "" }}>
        {publications.length ? publications.map((publication) => {
            const image = publication.data.gallery?.[0]?.image;
            const category = getPublicationCategoryName(publication.data.publication_category);
            return <Link className="BlogCard" key={publication.id} href={publication.url || `/publicacion/${publication.uid}`}>
                {isFilled.image(image) && <figure><PrismicImage field={image} /></figure>}
                {category && <div className="BlogCard__tags"><div className="tag">{category}</div></div>}
                <h3 className="h5">{asText(publication.data.title)}</h3>
                <div className="vermas">Ver más <Icon icon="arrow-top-right" /></div>
            </Link>;
        }) : <p>Todavía no hay publicaciones en esta área.</p>}
    </Publicaciones>;
}
