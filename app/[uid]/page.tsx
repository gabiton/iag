import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { cache } from "react";
import { NotFoundError, asText } from "@prismicio/client";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ uid: string }> };
export const revalidate = 3600;

const getPage = cache(async (uid: string) => createClient().getByUID("pagina", uid).catch((error) => {
    if (error instanceof NotFoundError) notFound();
    throw error;
}));

export async function generateMetadata({ params }: Props) {
    const page = await getPage((await params).uid);
    const hero = page.data.slices.find((slice) => slice.slice_type === "page_hero" || slice.slice_type === "publicaciones");
    return buildPageMetadata(page.data, `/${page.uid}`, hero ? asText(hero.primary.title) : page.uid);
}

export default async function Page({ params }: Props) {
	const { uid } = await params;
	const page = await getPage(uid);

	return <SliceZone slices={page.data.slices} components={components} />;
}
