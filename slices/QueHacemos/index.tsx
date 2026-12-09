"use client";

import { useId, useState } from "react";
import { asText } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";

export const QueHacemos = ({ slice }: { slice: Content.QueHacemosSlice }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const id = useId();

    return (
        <section className="QueHacemos" aria-labelledby={`${id}-title`} data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
            <div className="container container--large">
                <PrismicRichText field={slice.primary.title} components={{ heading2: ({ children }) => <h2 className="h3" id={`${id}-title`}>{children}</h2> }} />
                <div className="QueHacemos__list">
                    {(slice.primary.items ?? []).map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div className="QueHacemos__item" key={index}>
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
                                        <span className="QueHacemos__label">{asText(item.title)}</span>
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
                                        <PrismicRichText field={item.left_title} components={{ heading4: ({ children }) => <h4 className="QueHacemos__intro">{children}</h4> }} />
                                        <div className="QueHacemos__text"><PrismicRichText field={item.text} /></div>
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
