"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { A11y, Navigation } from "swiper/modules";
import "swiper/css";
import type { Content } from "@prismicio/client";
import { AreaCard } from "@/components/AreaCard";
import { Icon } from "@/components/Icon";

export type SliderArea = {
    id: string;
    uid?: string | null;
    data: Content.CategoriaDocument["data"];
};

export const AreasSlider = ({ areas }: { areas: SliderArea[] }) => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const prevRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!swiperRef.current || !nextRef.current || !prevRef.current) return;
        const swiper = new Swiper(swiperRef.current, {
            modules: [Navigation, A11y],
            slidesPerView: 1,
            spaceBetween: 16,
            speed: 500,
            watchOverflow: true,
            breakpoints: {
                600: { slidesPerView: 2 },
                900: { slidesPerView: 3 },
            },
            navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
            a11y: {
                nextSlideMessage: "Siguiente área",
                prevSlideMessage: "Área anterior",
            },
        });
        return () => swiper.destroy(true, true);
    }, [areas]);

    if (!areas.length) return null;

    return (
        <div className="AreasSlider">
            <div className="swiper" ref={swiperRef}>
                <div className="swiper-wrapper">
                    {areas.map((area, index) => (
                        <div
                            className="swiper-slide"
                            key={`${area.id}-${index}`}
                        >
                            <AreaCard
                                area={area.data}
                                href={`/area/${area.uid || area.id}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="AreasSlider__nav swiper-nav">
                <button
                    type="button"
                    className="AreasSlider__prev"
                    ref={prevRef}
                    aria-label="Área anterior"
                >
                    <Icon icon="arrow" />
                </button>
                <button
                    type="button"
                    className="AreasSlider__next"
                    ref={nextRef}
                    aria-label="Siguiente área"
                >
                    <Icon icon="arrow" />
                </button>
            </div>
        </div>
    );
};
