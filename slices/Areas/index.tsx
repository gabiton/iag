import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { AreaCard } from "@/components/AreaCard";
import { createClient } from "@/prismicio";

export const Areas = async ({ slice }: { slice?: Content.AreasSlice } = {}) => {
    const areas = slice
        ? slice.primary.areas.flatMap(({ area }) =>
            isFilled.contentRelationship(area) && !area.isBroken && area.data ? [{ id: area.id, data: area.data }] : [])
        : await createClient().getAllByType("categoria", { orderings: [{ field: "my.categoria.name", direction: "asc" }] });

    return (
        <div className="Areas" data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
            <div className="container">
                <div className="Areas__content fadedbox">
                    <div className="block-top">
                        <div className="tag">ÁREAS DE TRABAJO</div>
                        {slice ? <>
                            <PrismicRichText field={slice.primary.title} components={{ heading2: ({ children }) => <h2 className="h3">{children}</h2> }} />
                            <PrismicRichText field={slice.primary.text} />
                        </> : <>
                            <h2 className="h3">Pensar una Argentina Grande</h2>
                            <p>Frente a las deudas políticas, económicas y sociales actuales, trabajamos en áreas temáticas que las abordan y aportan información rigurosa.</p>
                        </>}
                    </div>
                    <div className="Areas__grid">
                        {areas.map((area, index) => <AreaCard key={`${area.id}-${index}`} area={area.data} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Areas;
