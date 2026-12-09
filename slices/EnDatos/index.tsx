"use client";

import { useEffect, useRef } from "react";
import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicLink, PrismicRichText } from "@prismicio/react";
import Swiper from "swiper";
import { A11y, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Icon } from "@/components/Icon";

export const EnDatos = ({ slice }: { slice: Content.EnDatosSlice }) => {
    const rightSwiperRef = useRef<HTMLDivElement>(null);
    const paginationRef = useRef<HTMLDivElement>(null);
    const data = slice.primary;
    const slides = data.slides ?? [];

    useEffect(() => {
        if (
            !rightSwiperRef.current ||
            !paginationRef.current ||
            !slides.length
        )
            return;
        const rightSwiper = new Swiper(rightSwiperRef.current, {
            modules: [Pagination, A11y],
            slidesPerView: 1,
            rewind: true,
            speed: 600,
            watchOverflow: true,
            pagination: { el: paginationRef.current, clickable: true },
            a11y: { paginationBulletMessage: "Ir al dato {{index}}" },
        });
        return () => {
            rightSwiper.destroy(true, true);
        };
    }, [slides]);

    if (!slides.length) return null;
    const video = data.background_video;

    return (
        <div
            className="EnDatos"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <div className="container flex">
                <div className="EnDatos__left">
                    <figure>
                        {data.background_type === "Video" &&
                        isFilled.linkToMedia(video) ? (
                            <video
                                key={video.url}
                                src={video.url}
                                poster={data.background_image?.url ?? undefined}
                                playsInline
                                autoPlay
                                muted
                                loop
                                aria-hidden="true"
                            />
                        ) : (
                            <PrismicImage
                                field={data.background_image}
                                alt=""
                            />
                        )}
                    </figure>
                    {data.tag && <div className="tag">{data.tag}</div>}
                    <div className="EnDatos__left__content">
                        <PrismicRichText
                            field={data.title}
                            components={{
                                heading2: ({ children }) => <h2 className="h4">{children}</h2>,
                            }}
                        />
                        <PrismicRichText field={data.text} />
                        {isFilled.link(data.link) && (
                            <PrismicLink field={data.link} className="vermas">
                                {data.link.text || "Ver más"}{" "}
                                <Icon icon="arrow-top-right" />
                            </PrismicLink>
                        )}
                    </div>
                </div>
                <div className="EnDatos__right">
                    <div className="swiper" ref={rightSwiperRef}>
                        <div className="swiper-wrapper">
                            {slides.map((slide, index) => (
                                <div className="swiper-slide" key={index}>
                                    <div className="EnDatos__right__content">
                                        <strong>{slide.value}</strong>
                                        {slide.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <div
                    className="EnDatos__nav pagination-bullets pagination-bullets--white"
                    ref={paginationRef}
                    hidden={slides.length < 2}
                    aria-label="Navegación de datos"
                />
            </div>
        </div>
    );
};

export default EnDatos;
