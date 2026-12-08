import { asText, filter, isFilled, NotFoundError } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicRichText, PrismicLink, PrismicImage } from "@prismicio/react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Noticia } from "@/components/Noticia";
import { Icon } from "@/components/Icon";
import { createClient } from "@/prismicio";
import { getAreaColor } from "@/lib/areaColors";
import { getPublicationCategoryName } from "@/lib/publicationCategory";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ uid: string }> };

export async function generateMetadata({ params }: Props) {
    const { uid } = await params;
    const page = await createClient().getByUID("novedades", uid).catch((error) => {
        if (error instanceof NotFoundError) notFound();
        throw error;
    });
    return buildPageMetadata(page.data, `/publicacion/${page.uid}`, asText(page.data.title));
}

export default async function PublicacionPage({ params }: Props) {
    const { uid } = await params;
    const client = createClient();
    const page = await client.getByUID("novedades", uid).catch((error) => {
        if (error instanceof NotFoundError) notFound();
        throw error;
    });
    const categories = (page.data.categories ?? []).flatMap(({ category }) =>
        isFilled.contentRelationship(category) && !category.isBroken ? [category] : [],
    );
    const manualIds = [...new Set((page.data.related ?? []).flatMap(({ novedad }) =>
        isFilled.contentRelationship(novedad) && !novedad.isBroken && novedad.id !== page.id ? [novedad.id] : [],
    ))];
    let related: Content.NovedadesDocument[] = [];
    if (manualIds.length) {
        const documents = await client.getAllByIDs<Content.NovedadesDocument>(manualIds, { lang: page.lang });
        related = manualIds.flatMap((id) => documents.filter((document) => document.id === id));
    } else if (categories.length) {
        const result = await client.getByType("novedades", {
            lang: page.lang,
            filters: [
                filter.not("document.id", page.id),
                filter.any("my.novedades.categories.category", categories.map(({ id }) => id)),
            ],
            orderings: [{ field: "my.novedades.date", direction: "desc" }],
            pageSize: 6,
        });
        related = result.results;
    }
    const images = (page.data.gallery ?? []).filter(({ image }) => isFilled.image(image));
    const authors = (page.data.authors ?? []).flatMap(({ author }) =>
        isFilled.contentRelationship(author) && !author.isBroken && author.data ? [author] : [],
    );
    const downloads = (page.data.downloads ?? []).filter(({ file }) => isFilled.linkToMedia(file));

    return <Noticia
        publicationCategory={getPublicationCategoryName(page.data.publication_category)}
        title={asText(page.data.title)}
        date={page.data.date
            ? new Intl.DateTimeFormat("es-AR", { timeZone: "UTC" }).format(new Date(`${page.data.date}T00:00:00Z`))
            : null}
        tags={<>{categories.map((category) => <div key={category.id} className={`tag tag--area-${getAreaColor(category.data?.color)}`}>{category.data?.name}</div>)}</>}
        gallery={images.length ? images.map(({ image }, index) => <div className="swiper-slide" key={index}><PrismicImage field={image} /></div>) : null}
        text={<>
            <PrismicRichText field={page.data.intro} components={{ paragraph: ({ children }) => <p className="intro">{children}</p> }} />
            <PrismicRichText field={page.data.body} />
        </>}
        sidebar={<>
            {authors.length > 0 && <><h4 className="h5">Autores/as</h4><div className="Noticia__content__content__sidebar__authors">{authors.map((author) => <div className="Noticia__content__content__sidebar__authors__author" key={author.id}>
                {isFilled.image(author.data?.foto) && <figure><PrismicImage field={author.data?.foto} /></figure>}{author.data?.name}
            </div>)}</div></>}
            {downloads.length > 0 && <><h4 className="h5">Documentos e Informes</h4><div className="Noticia__content__content__sidebar__downloads">{downloads.map(({ title, file }, index) => <PrismicLink field={file} className="button" key={index}><span><Icon icon="download" />{title || "Descargar archivo"}</span></PrismicLink>)}</div></>}
        </>}
        related={related.length ? related.map((document) => {
            const image = document.data.gallery?.find(({ image }) => isFilled.image(image))?.image ?? document.data.meta_image;
            return <div className="swiper-slide" key={document.id}><Link className="BlogCard" href={document.url || `/publicacion/${document.uid}`}>
                {isFilled.image(image) && <figure><PrismicImage field={image} /></figure>}
                <div className="BlogCard__tags">{getPublicationCategoryName(document.data.publication_category) && <div className="tag">{getPublicationCategoryName(document.data.publication_category)}</div>}</div>
                <h3 className="h5">{asText(document.data.title)}</h3>
                <div className="vermas">Ver más <Icon icon="arrow-top-right" /></div>
            </Link></div>;
        }) : null}
    />;
}

