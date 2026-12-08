import { createClient } from "@/prismicio";
import { TeamGrid } from "@/components/TeamGrid";
import EnLosMedios from "../EnLosMedios";

export const Equipo = async () => {
    const team = await createClient().getAllByType("team", {
        orderings: [{ field: "my.team.name", direction: "asc" }],
    });

    return (
        <div className="Equipo">
            <div className="container container--large">
                <div className="fadedbox fadedbox--alt">
                    <div className="Equipo__top">
                        <h2 className="h3">Nuestro equipo</h2>
                        <div className="Equipo__top__right">
                            <h4 className="h5">No nos limitamos a describir la realidad.</h4>
                            <p>
                                Buscamos comprender sus causas, identificar desafíos y
                                aportar alternativas. Por eso, nuestro trabajo combina
                                investigación, producción de información, debate y
                                formación para contribuir a una Argentina integrada,
                                federal y con justicia social.
                            </p>
                        </div>
                    </div>
                    <TeamGrid members={team} />
                    <EnLosMedios />
                </div>
            </div>
        </div>
    );
};
