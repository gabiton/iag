"use client";

import { useEffect, useRef } from "react";
import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";
import Link from "next/link";
import Swiper from "swiper";
import { A11y, Navigation } from "swiper/modules";
import "swiper/css";
import { Icon } from "@/components/Icon";

export const UltimasNoticiasSlider = ({ publications }: { publications: Content.NovedadesDocument[] }) => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const prevRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!swiperRef.current || !nextRef.current || !prevRef.current) return;
        const swiper = new Swiper(swiperRef.current, {
            modules: [Navigation, A11y],
            slidesPerView: 1,
            speed: 500,
            watchOverflow: true,
            navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
            a11y: { prevSlideMessage: "Publicación anterior", nextSlideMessage: "Siguiente publicación" },
        });
        return () => swiper.destroy(true, true);
    }, [publications]);

    return <div className="UltimasNoticias__swiper">
        <div className="tag tag--green">ÚLTIMAS NOTICIAS</div>
        <div className="UltimasNoticias__swiper__nav swiper-nav" hidden={publications.length < 2}>
            <button className="next" type="button" ref={nextRef} aria-label="Siguiente publicación"><Icon icon="arrow" /></button>
            <button className="prev" type="button" ref={prevRef} aria-label="Publicación anterior"><Icon icon="arrow" /></button>
        </div>
        <div className="swiper" ref={swiperRef}>
            <div className="swiper-wrapper">
                {publications.map((publication) => {
                    const image = publication.data.gallery?.[0]?.image;
                    return <div className="swiper-slide" key={publication.id}>
                        {isFilled.image(image) && <figure><PrismicImage field={image} /></figure>}
                        <div className="UltimasNoticias__swiper__content">
                            <h2 className="h3">{asText(publication.data.title)}</h2>
                            {publication.data.short_text && <p>{publication.data.short_text}</p>}
                            <div className="button__cont">
                                <Link href={publication.url || `/publicacion/${publication.uid}`} className="button"><span>Ver más</span></Link>
                            </div>
                        </div>
                    </div>;
                })}
            </div>
        </div>
    </div>;
};
