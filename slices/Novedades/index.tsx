import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { NovedadesCards } from "@/components/NovedadesCards";

export const Novedades = async ({ slice }: { slice?: Content.NovedadesSlice } = {}) => {
    const { results } = await createClient().getByType("novedades", {
        pageSize: 6,
        orderings: [
            { field: "my.novedades.date", direction: "desc" },
            { field: "document.first_publication_date", direction: "desc" },
        ],
    });

    return <div className="novedades" data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
        <div className="container">
            <div className="block-top">
                {slice ? <>
                    {slice.primary.tag && <div className="tag">{slice.primary.tag}</div>}
                    <PrismicRichText field={slice.primary.title} components={{ heading2: ({ children }) => <h2 className="h3">{children}</h2> }} />
                    <PrismicRichText field={slice.primary.text} />
                </> : <>
                    <div className="tag">Novedades</div>
                    <h2 className="h3">Novedades e Informes para entender la Argentina de hoy</h2>
                    <p>Informes, actividades y noticias para conocer nuestro trabajo y seguir pensando los desafíos de la Argentina.</p>
                </>}
            </div>
            <NovedadesCards publications={results} />
        </div>
    </div>;
};

export default Novedades;
