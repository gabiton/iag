"use client";

import { useId, useState } from "react";

export const QueHacemos = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const id = useId();
    const content = {
        title: "¿Qué hacemos?",
        items: [
            {
                title: "Desarrollo de políticas y proyectos",
                intro: "Conectamos conocimiento y experiencia para impulsar la gestión pública.",
                paragraphs: [
                    "En el Instituto Argentina Grande tenemos una larga trayectoria en el diseño e implementación de proyectos de gestión pública en todas sus etapas. Este know-how está disponible para organizaciones y gobiernos de distintos niveles.",
                    "Investigamos, analizamos y producimos información sobre temas centrales para el desarrollo del país. Elaboramos informes, estudios, documentos y herramientas que buscan aportar evidencia y nuevas perspectivas al debate público.",
                    "También promovemos espacios de encuentro, formación y debate que vinculan conocimiento, territorio y acción, como seminarios, talleres, encuentros y la Escuela de Gobierno IAG.",
                    "Contamos con equipos interdisciplinarios con experiencia en gestión pública local, y una red de organizaciones en las provincias y de cooperación internacional.",
                ],
            },
            {
                title: "Formaciones y capacitaciones",
                intro: "Compartimos herramientas para transformar ideas en acción.",
                paragraphs: [
                    "Impulsamos espacios de formación para equipos de gobierno, organizaciones y personas comprometidas con el desarrollo de la Argentina.",
                    "A través de cursos, talleres y encuentros, acercamos conocimientos y experiencias para fortalecer la gestión pública y construir respuestas a los desafíos de cada territorio.",
                ],
            },
            {
                title: "Monitor de datos",
                intro: "Información para entender el presente y pensar el futuro.",
                paragraphs: [
                    "Reunimos y analizamos indicadores sobre la economía, el trabajo y las condiciones de vida en nuestro país.",
                    "Desarrollamos herramientas de consulta que permiten seguir su evolución, identificar desafíos y aportar evidencia para la toma de decisiones.",
                ],
            },
            {
                title: "Asistencia técnica",
                intro: "Acompañamos a quienes construyen soluciones en cada territorio.",
                paragraphs: [
                    "Brindamos asistencia técnica a gobiernos e instituciones para el diagnóstico, diseño, implementación y evaluación de políticas públicas.",
                    "Trabajamos con equipos interdisciplinarios y una mirada federal para desarrollar propuestas que respondan a las necesidades de cada comunidad.",
                ],
            },
            {
                title: "Publicaciones e informes",
                intro: "Producimos conocimiento para enriquecer el debate público.",
                paragraphs: [
                    "Elaboramos informes, estudios y documentos sobre los temas centrales para el desarrollo de la Argentina.",
                    "Compartimos análisis y propuestas que aportan nuevas perspectivas y herramientas para pensar un país integrado, federal y con justicia social.",
                ],
            },
        ],
    };

    return (
        <section className="QueHacemos" aria-labelledby={`${id}-title`}>
            <div className="container container--large">
                <h2 className="h3" id={`${id}-title`}>{content.title}</h2>
                <div className="QueHacemos__list">
                    {content.items.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div className="QueHacemos__item" key={item.title}>
                                <h3 className="QueHacemos__heading">
                                    <button
                                        className="QueHacemos__trigger"
                                        id={`${id}-trigger-${index}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`${id}-panel-${index}`}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        type="button"
                                    >
                                        <span className="QueHacemos__number">{String(index + 1).padStart(2, "0")}</span>
                                        <span className="QueHacemos__label">{item.title}</span>
                                        <span className={`QueHacemos__toggle${isOpen ? " is-open" : ""}`} aria-hidden="true" />
                                    </button>
                                </h3>
                                <div
                                    className="QueHacemos__panel"
                                    id={`${id}-panel-${index}`}
                                    aria-labelledby={`${id}-trigger-${index}`}
                                    role="region"
                                    hidden={!isOpen}
                                >
                                    <div className="QueHacemos__body">
                                        <p className="QueHacemos__intro">{item.intro}</p>
                                        <div className="QueHacemos__text">
                                            {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default QueHacemos;
