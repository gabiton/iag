import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicRichText } from "@prismicio/react";

export const Mision = ({ slice }: { slice: Content.MisionSlice }) => {
    const { title, text, top_image, side_image, bottom_image } = slice.primary;

    return (
        <div className="Mision" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
            <div className="container container--large">
                <div className="fadedbox">
                    <div className="Mision__top">
                        {isFilled.image(top_image) && <figure className="img1"><PrismicImage field={top_image} /></figure>}
                        <div className="flex">
                            <div className="Mision__top__content">
                                <PrismicRichText field={title} components={{ heading2: ({ children }) => <h2 className="h3">{children}</h2> }} />
                                <PrismicRichText field={text} />
                            </div>
                            {isFilled.image(side_image) && <figure className="img2"><PrismicImage field={side_image} /></figure>}
                        </div>
                    </div>
                    {isFilled.image(bottom_image) && <figure className="img3"><PrismicImage field={bottom_image} /></figure>}
                </div>
            </div>
        </div>
    );
};

export default Mision;
