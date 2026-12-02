import { asText } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { notFound } from "next/navigation";

import { Noticia } from "@/components/Noticia";
import { createClient } from "@/prismicio";

type NovedadesPageProps = {
    params: Promise<{ uid: string }>;
};

export default async function NovedadesPage({ params }: NovedadesPageProps) {
    const { uid } = await params;
    const client = createClient();
    const page = await client
        .getByUID("novedades", uid)
        .catch(() => notFound());

    return (
        <Noticia
            title={asText(page.data.title)}
            text={<PrismicRichText field={page.data.text} />}
        />
    );
}
