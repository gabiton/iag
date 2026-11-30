"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const blockClass = "EnDatos";

export const EnDatos = () => {
    const leftSwiperRef = useRef<HTMLDivElement>(null);
    const rightSwiperRef = useRef<HTMLDivElement>(null);
    const paginationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (
            !leftSwiperRef.current ||
            !rightSwiperRef.current ||
            !paginationRef.current
        ) {
            return;
        }

        const leftSwiper = new Swiper(leftSwiperRef.current, {
            modules: [Pagination],
            slidesPerView: 1,
            loop: true,
            speed: 600,
            pagination: {
                el: paginationRef.current,
                clickable: true,
            },
        });
        const rightSwiper = new Swiper(rightSwiperRef.current, {
            slidesPerView: 1,
            loop: true,
            speed: 600,
            allowTouchMove: false,
        });

        let syncTimeout: ReturnType<typeof setTimeout> | undefined;
        const syncRightSwiper = () => {
            if (syncTimeout) clearTimeout(syncTimeout);
            const activeIndex = leftSwiper.realIndex;

            syncTimeout = setTimeout(() => {
                rightSwiper.slideToLoop(activeIndex);
            }, 50);
        };

        leftSwiper.on("slideChange", syncRightSwiper);

        return () => {
            leftSwiper.off("slideChange", syncRightSwiper);
            if (syncTimeout) clearTimeout(syncTimeout);
            leftSwiper.destroy(true, true);
            rightSwiper.destroy(true, true);
        };
    }, []);

    return (
        <div className={blockClass}>
            <div className="container flex">
                <div className="EnDatos__left">
                    <div className="tag">LA ARGENTINA EN DATOS</div>
                    <div className="swiper" ref={leftSwiperRef}>
                        <div className="swiper-wrapper">
                            <div className="swiper-slide">
                                <figure>
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </figure>
                                <div className="EnDatos__left__content">
                                    <h2 className="h4">
                                        DetrÃ¡s de cada nÃºmero, una realidad
                                        que nos importa.
                                    </h2>
                                    <p>
                                        Producimos informaciÃ³n para comprender
                                        lo que pasa en el paÃ­s y aportar al
                                        debate sobre su futuro.
                                    </p>
                                </div>
                            </div>
                            <div className="swiper-slide">
                                <figure>
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </figure>
                                <div className="EnDatos__left__content">
                                    <h2 className="h4">
                                        DetrÃ¡s de cada nÃºmero, una realidad
                                        que nos importa.
                                    </h2>
                                    <p>
                                        Producimos informaciÃ³n para comprender
                                        lo que pasa en el paÃ­s y aportar al
                                        debate sobre su futuro.
                                    </p>
                                </div>
                            </div>
                            <div className="swiper-slide">
                                <figure>
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </figure>
                                <div className="EnDatos__left__content">
                                    <h2 className="h4">
                                        DetrÃ¡s de cada nÃºmero, una realidad
                                        que nos importa.
                                    </h2>
                                    <p>
                                        Producimos informaciÃ³n para comprender
                                        lo que pasa en el paÃ­s y aportar al
                                        debate sobre su futuro.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="EnDatos__right">
                    <div className="swiper" ref={rightSwiperRef}>
                        <div className="swiper-wrapper">
                            <div className="swiper-slide">
                                <div className="EnDatos__right__content">
                                    <strong>265.765</strong>
                                    EMPLEOS FORMALES PERDIDOS
                                </div>
                            </div>
                            <div className="swiper-slide">
                                <div className="EnDatos__right__content">
                                    <strong>265.765</strong>
                                    EMPLEOS FORMALES PERDIDOS
                                </div>
                            </div>
                            <div className="swiper-slide">
                                <div className="EnDatos__right__content">
                                    <strong>265.765</strong>
                                    EMPLEOS FORMALES PERDIDOS
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <div
                    className="EnDatos__nav"
                    ref={paginationRef}
                    aria-label="Navegación de slides"
                ></div>
            </div>
        </div>
    );
};
