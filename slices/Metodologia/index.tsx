import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicRichText } from "@prismicio/react";

export const Metodologia = ({ slice }: { slice: Content.MetodologiaSlice }) => {
    const { title, intro, text, main_image, back_image, front_image } = slice.primary;

    return (
        <section className="Metodologia" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
            <div className="container">
                <div className="Metodologia__top">
                    {isFilled.image(main_image) && <figure className="Metodologia__image"><PrismicImage field={main_image} /></figure>}
                    <div className="Metodologia__intro">
                        <PrismicRichText field={title} components={{ heading2: ({ children }) => <h2 className="h3">{children}</h2> }} />
                        <PrismicRichText field={intro} />
                    </div>
                </div>
                <div className="Metodologia__bottom">
                    <div className="Metodologia__text"><PrismicRichText field={text} /></div>
                    {(isFilled.image(back_image) || isFilled.image(front_image)) && <div className="Metodologia__collage">
                        {isFilled.image(back_image) && <figure className="Metodologia__image Metodologia__image--back"><PrismicImage field={back_image} /></figure>}
                        {isFilled.image(front_image) && <figure className="Metodologia__image Metodologia__image--front"><PrismicImage field={front_image} /></figure>}
                    </div>}
                </div>
            </div>
        </section>
    );
};

export default Metodologia;
