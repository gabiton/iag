import type { Metadata } from "next";
import { isFilled } from "@prismicio/client";
import type { ImageField } from "@prismicio/client";

export const siteName = "Instituto Argentina Grande";

export function getMetadataBase(): URL {
    const origin = process.env.NEXT_PUBLIC_SITE_URL
        || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
        || "https://iag-six.vercel.app";
    return new URL(origin);
}

type SEOFields = {
    meta_title?: string | null;
    meta_description?: string | null;
    meta_image?: ImageField;
};

export function buildPageMetadata(data: SEOFields, path: string, fallbackTitle = siteName): Metadata {
    const title = data.meta_title?.trim() || fallbackTitle;
    const description = data.meta_description?.trim() || undefined;
    const image = isFilled.image(data.meta_image)
        ? { url: data.meta_image.url, width: data.meta_image.dimensions.width, height: data.meta_image.dimensions.height, alt: data.meta_image.alt || title }
        : { url: "/og-image.jpg", width: 1200, height: 630, alt: siteName };

    return {
        title: { absolute: title },
        description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName, locale: "es_AR", type: "website", images: [image] },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
}
