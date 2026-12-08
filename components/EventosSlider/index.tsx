"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import type { Content } from "@prismicio/client";
import Swiper from "swiper";
import { A11y, Navigation } from "swiper/modules";
import "swiper/css";
import { EventCard } from "@/components/EventCard";
import { Icon } from "@/components/Icon";

export const EventosSlider = ({ events, title }: { events: Content.EventosDocument[]; title: ReactNode }) => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const prevRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!swiperRef.current || !nextRef.current || !prevRef.current) return;
        const swiper = new Swiper(swiperRef.current, {
            modules: [Navigation, A11y], slidesPerView: 1, spaceBetween: 16, watchOverflow: true,
            breakpoints: { 600: { slidesPerView: 2 }, 900: { slidesPerView: 3 }, 1200: { slidesPerView: 4 } },
            navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
            a11y: { nextSlideMessage: "Siguiente evento", prevSlideMessage: "Evento anterior" },
        });
        return () => swiper.destroy(true, true);
    }, [events]);

    return <>
        <div className="Eventos__slidetop">
            {title}
            <div className="Eventos__slidetop__nav swiper-nav">
                <button type="button" className="next" ref={nextRef} aria-label="Siguiente evento"><Icon icon="arrow" /></button>
                <button type="button" className="prev" ref={prevRef} aria-label="Evento anterior"><Icon icon="arrow" /></button>
            </div>
        </div>
        <div className="swiper" ref={swiperRef}><div className="swiper-wrapper">
            {events.map((event) => <div className="swiper-slide" key={event.id}><EventCard event={event} /></div>)}
        </div></div>
    </>;
};
