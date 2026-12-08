"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
import "swiper/css";

import { Icon } from "../Icon";
import { BlogCard } from "../BlogCard";

const blockClass = "Noticia";

type NoticiaProps = {
    title?: string;
    text?: ReactNode;
    gallery?: ReactNode;
    sidebar?: ReactNode;
    related?: ReactNode;
    tags?: ReactNode;
    date?: string | null;
    publicationCategory?: string;
};

export const Noticia = ({ title, text, gallery, sidebar, related, tags, date, publicationCategory = "Novedad" }: NoticiaProps) => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const nextButtonRef = useRef<HTMLButtonElement>(null);
    const prevButtonRef = useRef<HTMLButtonElement>(null);
    const relatedSwiperRef = useRef<HTMLDivElement>(null);
    const relatedNextButtonRef = useRef<HTMLButtonElement>(null);
    const relatedPrevButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const swiperElement = swiperRef.current;
        const nextButton = nextButtonRef.current;
        const prevButton = prevButtonRef.current;
        if (!swiperElement || !nextButton || !prevButton) return;

        const swiper = new Swiper(swiperElement, {
            modules: [Navigation],
            slidesPerView: 1,
            speed: 500,
            navigation: {
                nextEl: prevButton,
                prevEl: nextButton,
            },
        });

        return () => swiper.destroy(true, true);
    }, []);

    useEffect(() => {
        const swiperElement = relatedSwiperRef.current;
        const nextButton = relatedNextButtonRef.current;
        const prevButton = relatedPrevButtonRef.current;
        if (!swiperElement || !nextButton || !prevButton) return;

        const swiper = new Swiper(swiperElement, {
            modules: [Navigation],
            slidesPerView: 3,
            spaceBetween: 16,
            speed: 500,
            navigation: {
                nextEl: prevButton,
                prevEl: nextButton,
            },
        });

        return () => swiper.destroy(true, true);
    }, []);

    return (
        <div className={blockClass}>
            <div className="container container--large has-darkheader">
                <div className="Noticia__content">
                    <div className="Noticia__content__tags">
                        {publicationCategory && <div className="tag">{publicationCategory}</div>}
                        {tags ?? <div className="tag">ECONOMÍA Y PRODUCCIÓN</div>}
                    </div>
                    <h1 className="h3">
                        {title ?? "Quiénes son los 3,6 millones de deudores “irrecuperables”"}
                    </h1>
                    {gallery !== null && <figure className="Noticia__content__image">
                        <div className="swiper" ref={swiperRef}>
                            <div className="swiper-wrapper">
                                {gallery ?? <>
                                <div className="swiper-slide">
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </div>
                                <div className="swiper-slide">
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </div>
                                <div className="swiper-slide">
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </div>
                                </>}
                            </div>
                        </div>
                        <div className="swiper-nav">
                            <button
                                className="next"
                                ref={nextButtonRef}
                                aria-label="Siguiente imagen"
                            >
                                <Icon icon="arrow" />
                            </button>
                            <button
                                className="prev"
                                ref={prevButtonRef}
                                aria-label="Imagen anterior"
                            >
                                <Icon icon="arrow" />
                            </button>
                        </div>
                    </figure>}

                    <div className="Noticia__content__daterow">
                        {date !== null && <div className="Noticia__content__daterow__date">
                            <strong>Fecha:</strong> {date ?? "21/07/2026"}
                        </div>}
                        <div className="Noticia__content__daterow__share">
                            <button className="button button--outline">
                                <span>
                                    <Icon icon="share" />
                                    COMPARTIR
                                </span>
                            </button>
                        </div>
                    </div>

                    <div className="Noticia__content__content">
                        <div className="Noticia__content__content__sidebar">
                            {sidebar ?? <>
                            <h4 className="h5">Autores/as</h4>
                            <div className="Noticia__content__content__sidebar__authors">
                                <div className="Noticia__content__content__sidebar__authors__author">
                                    <figure>
                                        <img
                                            src="https://placehold.co/600x400"
                                            alt=""
                                        />
                                    </figure>
                                    Candelaria Rueda
                                </div>
                                <div className="Noticia__content__content__sidebar__authors__author">
                                    <figure>
                                        <img
                                            src="https://placehold.co/600x400"
                                            alt=""
                                        />
                                    </figure>
                                    Violeta Carrera Pereyra
                                </div>
                            </div>

                            <h4 className="h5">Documentos e Informes</h4>
                            <div className="Noticia__content__content__sidebar__downloads">
                                <a href="" className="button">
                                    <span>
                                        <Icon icon="download" />
                                        DESCARGAR INFORME
                                    </span>
                                </a>
                            </div>
                            </>}
                        </div>
                        {/*-- sidebar --*/}

                        <div className="Noticia__content__content__main">
                            {text ?? (
                                <>
                                    <p className="intro">
                                        El modelo económico de Milei ya muestra con
                                        claridad quienes son los ganadores y los
                                        perdedores. Entre estos últimos se encuentran
                                        todas las personas que no pueden hacer frente a
                                        las deudas adquiridas. Hoy, 3,6 millones de
                                        personas tienen una línea de crédito
                                        “irrecuperable”: son 2,3 millones más que hace
                                        un año y hoy son el 17% de los deudores totales
                                        del sistema.
                                    </p>
                                    <p>
                                Las deudas son pequeñas: la mitad de las líneas
                                de crédito que tienen un atraso de 1 año o más
                                en sus pagos son de $309 mil pesos o menos. Los
                                más jóvenes son los más complicados, ya que el
                                24% de los deudores de entre 15 y 29 años tienen
                                una línea de crédito con atraso de pago de un
                                año o más. Los “irrecuperables” de esta edad
                                crecieron un 85% en un año. Respecto a la
                                distribución de los deudores podemos decir que
                                no es homogénea. Las provincias del norte y de
                                cuyo son donde más pesan los irrecuperables
                                sobre los deudores totales: en San Juan el 23,8%
                                de los deudores son irrecuperables. Además, el
                                peso de los irrecuperables sobre los deudores
                                totales crece en todas las provincias: en
                                Neuquén, Chubut, Chaco y Santa Fe son las
                                provincias donde el porcentaje de deudores
                                irrecuperables más (12 p.p.)
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                    {/*-- content --*/}
                </div>
                {related !== null && <div className="Noticia__related">
                    <div className="Noticia__related__top">
                        <h2 className="h4">Relacionadas</h2>
                        <div className="swiper-nav">
                            <button
                                className="next"
                                ref={relatedNextButtonRef}
                                aria-label="Siguiente imagen"
                            >
                                <Icon icon="arrow" />
                            </button>
                            <button
                                className="prev"
                                ref={relatedPrevButtonRef}
                                aria-label="Imagen anterior"
                            >
                                <Icon icon="arrow" />
                            </button>
                        </div>
                    </div>
                    <div className="swiper" ref={relatedSwiperRef}>
                        <div className="swiper-wrapper">
                            {related ?? <>
                            <div className="swiper-slide">
                                <BlogCard />
                            </div>
                            <div className="swiper-slide">
                                <BlogCard />
                            </div>
                            <div className="swiper-slide">
                                <BlogCard />
                            </div>
                            <div className="swiper-slide">
                                <BlogCard />
                            </div>
                            <div className="swiper-slide">
                                <BlogCard />
                            </div>
                            <div className="swiper-slide">
                                <BlogCard />
                            </div>
                            </>}
                        </div>
                    </div>
                </div>}
            </div>
        </div>
    );
};
