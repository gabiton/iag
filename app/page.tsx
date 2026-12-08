import { Areas } from "@/slices/Areas";
import { HomeHero } from "@/slices/HomeHero";
import { Novedades } from "@/slices/Novedades";
import { Eventos } from "@/slices/Eventos";
import { Newsletter } from "@/slices/Newsletter";
import { EnLosMedios } from "@/slices/EnLosMedios";
import { cache } from "react";
import { NotFoundError } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { buildPageMetadata } from "@/lib/seo";

const getHomepage = cache(async () => createClient().getSingle("homepage").catch((error) => {
    if (error instanceof NotFoundError) return null;
    throw error;
}));

export const revalidate = 3600;

export async function generateMetadata() {
    const page = await getHomepage();
    return page ? buildPageMetadata(page.data, "/") : {};
}

export default async function Home() {
    const page = await getHomepage();
    const slices = page?.data.slices ?? [];
    return (
        <>
            {slices.length ? <SliceZone slices={slices} components={components} /> : <HomeHero />}
            {!slices.some((slice) => slice.slice_type === "areas") && <Areas />}
            {!slices.some((slice) => slice.slice_type === "novedades") && <Novedades />}
            {!slices.some((slice) => slice.slice_type === "en_los_medios") && <EnLosMedios />}
            {!slices.some((slice) => slice.slice_type === "eventos") && <Eventos />}
        </>
    );
}
