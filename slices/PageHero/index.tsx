import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicLink, PrismicRichText } from "@prismicio/react";

export const PageHero = ({ slice }: { slice: Content.PageHeroSlice }) => {
    const { title, text, button, background_type, background_image, background_video } = slice.primary;

    return (
        <div className="PageHero" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
            <figure className="has-darkheader">
                {background_type === "Video" && isFilled.linkToMedia(background_video)
                    ? <video src={background_video.url} poster={background_image?.url ?? undefined} playsInline autoPlay muted loop aria-hidden="true" />
                    : <PrismicImage field={background_image} alt="" />}
            </figure>
            <div className="container">
                <PrismicRichText field={title} components={{ heading1: ({ children }) => <h1 className="h2">{children}</h1> }} />
                <PrismicRichText field={text} />
                {isFilled.link(button) && <div className="button__cont">
                    <PrismicLink field={button} className="button"><span>{button.text || "Ver más"}</span></PrismicLink>
                </div>}
            </div>
        </div>
    );
};

export default PageHero;
