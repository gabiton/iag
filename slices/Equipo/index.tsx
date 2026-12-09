import { createClient } from "@/prismicio";
import { TeamGrid } from "@/components/TeamGrid";
import EnLosMedios from "../EnLosMedios";
import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";

export const Equipo = async ({ slice }: { slice: Content.EquipoSlice }) => {
    const team = await createClient().getAllByType("team", {
        orderings: [{ field: "my.team.name", direction: "asc" }],
    });

    return (
        <div className="Equipo" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
            <div className="container container--large">
                <div className="fadedbox fadedbox--alt">
                    <div className="Equipo__top">
                        <PrismicRichText field={slice.primary.title} components={{ heading2: ({ children }) => <h2 className="h3">{children}</h2> }} />
                        <div className="Equipo__top__right">
                            <PrismicRichText field={slice.primary.subtitle} components={{ heading3: ({ children }) => <h4 className="h5">{children}</h4> }} />
                            <PrismicRichText field={slice.primary.text} />
                        </div>
                    </div>
                    <TeamGrid members={team} />
                    <EnLosMedios />
                </div>
            </div>
        </div>
    );
};

export default Equipo;
