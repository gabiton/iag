import { cache } from "react";
import { asLink, filter, NotFoundError } from "@prismicio/client";
import { notFound } from "next/navigation";
import { createClient } from "@/prismicio";
import { Publicaciones } from "@/slices/Publicaciones";
import { PublicacionesList } from "@/components/PublicacionesList";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ uid: string }> };
export const revalidate = 3600;
const getAuthor = cache(async (uid: string) => createClient().getByUID("autor", uid).catch((error) => {
    if (error instanceof NotFoundError) notFound();
    throw error;
}));

export async function generateMetadata({ params }: Props) {
    const author = await getAuthor((await params).uid);
    return buildPageMetadata({ meta_description: author.data.posicion, meta_image: author.data.foto }, `/autor/${author.uid}`, author.data.name || "Autor");
}

export default async function AutorPage({ params }: Props) {
    const author = await getAuthor((await params).uid);
    const publications = await createClient().getAllByType("novedades", {
        lang: author.lang,
        filters: [filter.at("my.novedades.authors.author", author.id)],
        orderings: [{ field: "my.novedades.date", direction: "desc" }, { field: "document.first_publication_date", direction: "desc" }],
    });
    return <Publicaciones
        key={author.id}
        hero={{
            variant: "author", name: author.data.name || "Autor", image: author.data.foto?.url || "",
            position: author.data.posicion || "",
            social: {
                instagram: asLink(author.data.instagram) || "", linkedin: asLink(author.data.linkedin) || "",
                x: asLink(author.data.x) || "", facebook: asLink(author.data.facebook) || "", youtube: asLink(author.data.youtube) || "",
            },
        }}
        listing={<PublicacionesList publications={publications} hideFilter="author" />}
    />;
}
