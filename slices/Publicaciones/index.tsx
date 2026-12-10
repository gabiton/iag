import { BlogCard } from "@/components/BlogCard";
import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { PublicacionesFilterBar, PublicacionesList } from "@/components/PublicacionesList";

const blockClass = "Publicaciones";

type HeroProps =
    | {
          variant: "publications";
          tag: string;
          title: string;
          background?: Pick<
              Content.PublicacionesSlice["primary"],
              "background_type" | "background_image" | "background_video"
          >;
      }
    | {
          variant: "author";
          image: string;
          name: string;
          position: string;
          social: Partial<Record<"instagram" | "linkedin" | "x" | "facebook" | "youtube", string>>;
      }
    | { variant: "areas"; title: string; text: string };

type PublicacionesProps = { hero: HeroProps; children?: React.ReactNode; listing?: React.ReactNode };

export const Publicaciones = ({ hero, children, listing }: PublicacionesProps) => (
    <div className={blockClass}>
        <PublicacionesHero hero={hero} />
        <div className="Publicaciones__content">
            <div className="container container--large">
                <div className="Publicaciones__content__box">
                    {listing ?? <>
                    <PublicacionesFilterBar />

                    <div className="Publicaciones__content__grid">
                        {children ?? (
                            <>
                                <BlogCard />
                                <BlogCard />
                                <BlogCard />
                                <BlogCard />
                                <BlogCard />
                                <BlogCard />
                            </>
                        )}
                    </div>
                    {children === undefined && (
                        <div className="Publicaciones__content__pagination">
                            <div className="Publicaciones__content__pagination__count">
                                Página 1 de 20
                            </div>
                            <div className="Publicaciones__content__pagination__nav">
                                <a href="" className="button button--outline">
                                    <span>Anterior</span>
                                </a>
                                <a href="" className="button button--outline">
                                    <span>Siguiente</span>
                                </a>
                            </div>
                        </div>
                    )}
                    {/*
                    <div className="Publicaciones__content__list">
                        <div className="Publicaciones__content__list__colsnames">
                            <div className="lab">NOMBRE</div>
                            <div className="lab">FECHA</div>
                            <div className="lab">ÁREA</div>
                            <div className="lab">CATEGORÍA</div>
                            <div className="lab"></div>
                        </div>
                        <NewsListItem /><NewsListItem /><NewsListItem />
                        <NewsListItem /><NewsListItem />
                    </div>
                    */}
                    </>}
                </div>
            </div>
        </div>
    </div>
);

function PublicacionesHero({ hero }: { hero: HeroProps }) {
    if (hero.variant === "author") {
        const socialLinks = Object.entries(hero.social).filter(
            (entry): entry is ["instagram" | "linkedin" | "x" | "facebook" | "youtube", string] =>
                Boolean(entry[1]),
        );
        return (
            <div className="Publicaciones__hero Publicaciones__hero--author has-darkheader">
                <div className="container">
                    <div className="Publicaciones__hero__author">
                        {hero.image && <figure>
                            <img src={hero.image} alt={hero.name} />
                        </figure>}
                        <div className="Publicaciones__hero__author__name">
                            <h1>{hero.name}</h1>
                            <div className="position">{hero.position}</div>
                        </div>
                        <div className="Publicaciones__hero__author__social">
                            {socialLinks.map(([network, url]) => (
                                <a
                                    key={network}
                                    href={url}
                                    aria-label={network}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <img src={`/icons/${network === "youtube" ? "youtibe" : network}.svg`} alt="" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (hero.variant === "areas") {
        return (
            <div className="Publicaciones__hero Publicaciones__hero--areas has-darkheader">
                <div className="container">
                    <div className="tag">ÁREAS</div>
                    <h1 className="h2">{hero.title}</h1>
                    <p>{hero.text}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="Publicaciones__hero">
            {hero.background && (
                <figure>
                    {hero.background.background_type === "Video" &&
                    isFilled.linkToMedia(hero.background.background_video) ? (
                        <video
                            src={hero.background.background_video.url}
                            poster={
                                hero.background.background_image?.url ??
                                undefined
                            }
                            playsInline
                            autoPlay
                            muted
                            loop
                            aria-hidden="true"
                        />
                    ) : (
                        <PrismicImage
                            field={hero.background.background_image}
                            alt=""
                        />
                    )}
                </figure>
            )}
            <div className="container">
                {hero.tag && <div className="tag">{hero.tag}</div>}
                <h1 className="h3">{hero.title}</h1>
            </div>
        </div>
    );
}

export default async function PublicacionesSlice({
    slice,
}: {
    slice: Content.PublicacionesSlice;
}) {
    const publications = await createClient().getAllByType("novedades", {
        orderings: [
            { field: "my.novedades.date", direction: "desc" },
            { field: "document.first_publication_date", direction: "desc" },
        ],
    });

    return (
        <section
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Publicaciones
                hero={{
                    variant: "publications",
                    tag: slice.primary.tag || "",
                    title: asText(slice.primary.title),
                    background: slice.primary,
                }}
                listing={<PublicacionesList publications={publications} />}
            />
        </section>
    );
}
