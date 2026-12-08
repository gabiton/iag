"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
import "swiper/css";

import { EventCard } from "@/components/EventCard";
import { Icon } from "@/components/Icon";

const blockClass = "Eventos";

export const Eventos = () => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextButtonRef = useRef<HTMLButtonElement>(null);
    const prevButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (
            !swiperRef.current ||
            !nextButtonRef.current ||
            !prevButtonRef.current
        ) {
            return;
        }

        const swiper = new Swiper(swiperRef.current, {
            modules: [Navigation],
            slidesPerView: 4,
            spaceBetween: 16,
            breakpoints: {
                0: { slidesPerView: 1 },
                600: { slidesPerView: 2 },
                900: { slidesPerView: 3 },
                1200: { slidesPerView: 4 },
            },
            navigation: {
                nextEl: nextButtonRef.current,
                prevEl: prevButtonRef.current,
            },
        });

        return () => swiper.destroy(true, true);
    }, []);

    return (
        <div className="Eventos">
            <div className="container">
                <div className="Eventos__slidetop">
                    <h3 className="h5">Próximos encuentros</h3>
                    <div className="Eventos__slidetop__nav swiper-nav">
                        <button
                            className="next"
                            ref={nextButtonRef}
                            aria-label="Siguiente evento"
                        >
                            <Icon icon="arrow" />
                        </button>
                        <button
                            className="prev"
                            ref={prevButtonRef}
                            aria-label="Evento anterior"
                        >
                            <Icon icon="arrow" />
                        </button>
                    </div>
                </div>
                <div className="swiper" ref={swiperRef}>
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <EventCard />
                        </div>
                        <div className="swiper-slide">
                            <EventCard />
                        </div>
                        <div className="swiper-slide">
                            <EventCard />
                        </div>
                        <div className="swiper-slide">
                            <EventCard />
                        </div>
                        <div className="swiper-slide">
                            <EventCard />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
