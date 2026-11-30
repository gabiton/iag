"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import "swiper/css";

import { BlogCard } from "@/components/BlogCard";
import { Desktop, Mobile } from "../../components/Layout/Container/Responsive";

const blockClass = "novedades";

export const Novedades = ({ children }: { children: React.ReactNode }) => {
    const swiperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = swiperRef.current;
        if (!container) return;

        let swiper: Swiper | undefined;
        const initializeSwiper = () => {
            if (swiper || container.clientWidth === 0) return;

            swiper = new Swiper(container, {
                slidesPerView: "auto",
                spaceBetween: 16,
                speed: 500,
                watchOverflow: true,
                observer: true,
                observeParents: true,
            });
        };

        initializeSwiper();
        const resizeObserver = new ResizeObserver(initializeSwiper);
        resizeObserver.observe(container);

        return () => {
            resizeObserver.disconnect();
            swiper?.destroy(true, true);
        };
    }, []);

    return (
        <div className={blockClass}>
            <div className="container">
                <div className="block-top">
                    <div className="tag">Novedades</div>
                    <h2 className="h3">
                        Novedades e Informes para entender la Argentina de hoy
                    </h2>
                    <p>
                        Informes, actividades y noticias para conocer nuestro
                        trabajo y seguir pensando los desafíos de la Argentina.
                    </p>
                </div>

                <Desktop>
                    <div className="novedades__grid">
                        <BlogCard />
                        <BlogCard />
                        <BlogCard />
                    </div>
                </Desktop>

                <div className="swiper" ref={swiperRef}>
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <BlogCard />
                        </div>
                        <div className="swiper-slide">
                            <BlogCard />
                        </div>
                        <div className="swiper-slide">
                            <BlogCard />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
