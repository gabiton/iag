import type { Content } from "@prismicio/client";
import { createClient } from "@/prismicio";
import { UltimasNoticiasSlider } from "@/components/UltimasNoticiasSlider";

export const UltimasNoticias = async ({ slice }: { slice?: Content.UltimasNoticiasSlice } = {}) => {
    const { results } = await createClient().getByType("novedades", {
        pageSize: 5,
        orderings: [
            { field: "my.novedades.date", direction: "desc" },
            { field: "document.first_publication_date", direction: "desc" },
        ],
    });

    if (!results.length) return null;

    return <div className="UltimasNoticias" data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
        <div className="container"><UltimasNoticiasSlider publications={results} /></div>
    </div>;
};

export default UltimasNoticias;
