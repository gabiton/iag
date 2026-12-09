"use client";

import { useEffect, useRef } from "react";
import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicLink, PrismicRichText } from "@prismicio/react";
import Swiper from "swiper";
import { A11y, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Icon } from "@/components/Icon";

export const UltimasNoticiasSlider = ({
    slides,
}: {
    slides: Content.UltimasNoticiasSliceDefaultPrimarySlidesItem[];
}) => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const prevRef = useRef<HTMLButtonElement>(null);
    const paginationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!swiperRef.current || !nextRef.current || !prevRef.current || !paginationRef.current) return;
        const swiper = new Swiper(swiperRef.current, {
            modules: [Navigation, A11y, Pagination],
            slidesPerView: 1,
            speed: 500,
            watchOverflow: true,
            navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
            pagination: { el: paginationRef.current, clickable: true },
            a11y: {
                prevSlideMessage: "Publicación anterior",
                nextSlideMessage: "Siguiente publicación",
                paginationBulletMessage: "Ir al slide {{index}}",
            },
        });
        return () => swiper.destroy(true, true);
    }, [slides]);

    return (
        <div className="UltimasNoticias__swiper">
            <div
                className="UltimasNoticias__swiper__nav swiper-nav"
                hidden={slides.length < 2}
            >
                <button
                    className="next"
                    type="button"
                    ref={nextRef}
                    aria-label="Siguiente publicación"
                >
                    <Icon icon="arrow" />
                </button>
                <button
                    className="prev"
                    type="button"
                    ref={prevRef}
                    aria-label="Publicación anterior"
                >
                    <Icon icon="arrow" />
                </button>
            </div>
            <div className="swiper" ref={swiperRef}>
                <div className="swiper-wrapper">
                    {slides.map(
                        ({ tag, title, text, image, button }, index) => {
                            return (
                                <div className="swiper-slide" key={index}>
                                    {isFilled.image(image) && (
                                        <figure>
                                            <PrismicImage field={image} />
                                        </figure>
                                    )}
                                    {tag && (
                                        <div className="tag tag--green">
                                            {tag}
                                        </div>
                                    )}
                                    <div className="UltimasNoticias__swiper__content">
                                        {tag && (
                                            <div className="tag tag--green">
                                                {tag}
                                            </div>
                                        )}
                                        <PrismicRichText
                                            field={title}
                                            components={{
                                                heading2: ({ children }) => (
                                                    <h2 className="h3">
                                                        {children}
                                                    </h2>
                                                ),
                                            }}
                                        />
                                        <PrismicRichText field={text} />
                                        {isFilled.link(button) && (
                                            <div className="button__cont">
                                                <PrismicLink
                                                    field={button}
                                                    className="button"
                                                >
                                                    <span>
                                                        {button.text ||
                                                            "Ver más"}
                                                    </span>
                                                </PrismicLink>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        },
                    )}
                </div>
            </div>
            <div className="UltimasNoticias__pagination pagination-bullets" ref={paginationRef} hidden={slides.length < 2} aria-label="Navegación de noticias" />
        </div>
    );
};
