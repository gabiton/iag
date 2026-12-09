import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";

export const Valores = ({ slice }: { slice: Content.ValoresSlice }) => (
    <div className="Valores" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
        <div className="container">
            <PrismicRichText field={slice.primary.title} components={{ heading2: ({ children }) => <h2 className="h3">{children}</h2> }} />
            <div className="Valores__grid">
                {(slice.primary.values ?? []).map((value, index) => (
                    <div className="Valores__grid__item" key={index}>
                        <PrismicRichText field={value.title} components={{ heading3: ({ children }) => <h3 className="h4">{children}</h3> }} />
                        <PrismicRichText field={value.text} />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default Valores;
