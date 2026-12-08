"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import Swiper from "swiper";
import { A11y } from "swiper/modules";
import "swiper/css";
import { BlogCard } from "@/components/BlogCard";

export const NovedadesCards = ({ publications }: { publications: Content.NovedadesDocument[] }) => {
    const swiperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = swiperRef.current;
        if (!container || !publications.length) return;
        let swiper: Swiper | undefined;
        const initialize = () => {
            if (swiper || !container.clientWidth) return;
            swiper = new Swiper(container, {
                modules: [A11y], slidesPerView: "auto", spaceBetween: 16,
                speed: 500, watchOverflow: true, observer: true, observeParents: true,
            });
        };
        initialize();
        const observer = new ResizeObserver(initialize);
        observer.observe(container);
        return () => { observer.disconnect(); swiper?.destroy(true, true); };
    }, [publications]);

    return <>
        <div className="novedades__grid">
            {publications.map((publication) => <BlogCard key={publication.id} publication={publication} />)}
        </div>
        <div className="swiper" ref={swiperRef}>
            <div className="swiper-wrapper">
                {publications.map((publication) => <div className="swiper-slide" key={publication.id}><BlogCard publication={publication} /></div>)}
            </div>
        </div>
    </>;
};
