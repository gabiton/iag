import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicLink } from "@prismicio/react";
import { MediosCard } from "@/components/MediosCard";
import { createClient } from "@/prismicio";

// Optional while the home still mounts this block directly as a mockup.
type Props = { slice?: Content.EnLosMediosSlice };

export const EnLosMedios = async ({ slice }: Props = {}) => {
    const client = createClient();
    const { results } = await client.getByType("medios", {
        pageSize: 6,
        orderings: [{ field: "my.medios.date", direction: "desc" }],
    });
    const title = slice ? asText(slice.primary.title) : "IAG en los medios";
    const button = slice?.primary.button;

    return (
        <div className="EnLosMedios" data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
            <div className="container">
                <div className="EnLosMedios__top">
                    {title && <h2 className="h3">{title}</h2>}
                    {isFilled.link(button) && <PrismicLink field={button} className="button"><span>{button.text || "Ver más"}</span></PrismicLink>}
                </div>
                <div className="EnLosMedios__grid">
                    {results.map((medio) => <MediosCard medio={medio} key={medio.id} />)}
                </div>
            </div>
        </div>
    );
};

export default EnLosMedios;
