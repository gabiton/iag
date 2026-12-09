"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import Swiper from "swiper";
import { A11y, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { BlogCard } from "@/components/BlogCard";
import { Icon } from "@/components/Icon";

export const NovedadesCards = ({ publications }: { publications: Content.NovedadesDocument[] }) => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const prevRef = useRef<HTMLButtonElement>(null);
    const paginationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!swiperRef.current || !nextRef.current || !prevRef.current || !paginationRef.current) return;
        const swiper = new Swiper(swiperRef.current, {
            modules: [A11y, Navigation, Pagination],
            slidesPerView: 1,
            spaceBetween: 16,
            speed: 500,
            watchOverflow: true,
            breakpoints: { 600: { slidesPerView: 2 }, 900: { slidesPerView: 3 } },
            navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
            pagination: { el: paginationRef.current, clickable: true },
            a11y: {
                nextSlideMessage: "Siguiente publicación",
                prevSlideMessage: "Publicación anterior",
                paginationBulletMessage: "Ir a la publicación {{index}}",
            },
        });
        return () => swiper.destroy(true, true);
    }, [publications]);

    if (!publications.length) return null;

    return <div className="NovedadesCards">
        <div className="swiper" ref={swiperRef}>
            <div className="swiper-wrapper">
                {publications.map((publication) => <div className="swiper-slide" key={publication.id}>
                    <BlogCard publication={publication} />
                </div>)}
            </div>
        </div>
        <div className="NovedadesCards__nav swiper-nav">
            <button type="button" ref={prevRef} aria-label="Publicación anterior"><Icon icon="arrow" /></button>
            <button type="button" ref={nextRef} aria-label="Siguiente publicación"><Icon icon="arrow" /></button>
        </div>
        <div className="NovedadesCards__pagination pagination-bullets" ref={paginationRef} hidden={publications.length < 2} aria-label="Navegación de publicaciones" />
    </div>;
};
