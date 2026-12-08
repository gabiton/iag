import { BlogCard } from "@/components/BlogCard";
import { Icon } from "@/components/Icon";
import { NewsListItem } from "@/components/NewsListItem";

const blockClass = "Publicaciones";

type HeroProps =
    | { variant: "publications"; tag: string; title: string }
    | {
          variant: "author";
          image: string;
          name: string;
          position: string;
          social: Partial<Record<"instagram" | "linkedin" | "x", string>>;
      }
    | { variant: "areas"; title: string; text: string };

type PublicacionesProps = { hero: HeroProps; children?: React.ReactNode };

export const Publicaciones = ({ hero, children }: PublicacionesProps) => (
    <div className={blockClass}>
        <PublicacionesHero hero={hero} />
        <div className="Publicaciones__content">
            <div className="container container--large">
                <div className="Publicaciones__content__box">
                    {children === undefined && <div className="Publicaciones__content__filter">
                        <div className="select"><Icon icon="area" />ÁREA</div>
                        <div className="select"><Icon icon="area" />Categoría</div>
                        <div className="select"><Icon icon="area" />Fecha</div>
                        <div className="select"><Icon icon="area" />ÁREA</div>
                        <div className="input">
                            <Icon icon="search" />
                            <input type="text" placeholder="Buscar por nombre" />
                        </div>
                    </div>}
                    <div className="Publicaciones__content__grid">
                        {children ?? <>
                        <BlogCard /><BlogCard /><BlogCard />
                        <BlogCard /><BlogCard /><BlogCard />
                        </>}
                    </div>
                    {children === undefined && <div className="Publicaciones__content__pagination">
                        <div className="Publicaciones__content__pagination__count">Página 1 de 20</div>
                        <div className="Publicaciones__content__pagination__nav">
                            <a href="" className="button button--outline"><span>Anterior</span></a>
                            <a href="" className="button button--outline"><span>Siguiente</span></a>
                        </div>
                    </div>}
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
                </div>
            </div>
        </div>
    </div>
);

function PublicacionesHero({ hero }: { hero: HeroProps }) {
    if (hero.variant === "author") {
        const socialLinks = Object.entries(hero.social).filter(
            (entry): entry is ["instagram" | "linkedin" | "x", string] => Boolean(entry[1]),
        );
        return (
            <div className="Publicaciones__hero Publicaciones__hero--author has-darkheader">
                <div className="container">
                    <div className="Publicaciones__hero__author">
                        <figure><img src={hero.image} alt={hero.name} /></figure>
                        <div className="Publicaciones__hero__author__name">
                            <h1>{hero.name}</h1>
                            <div className="position">{hero.position}</div>
                        </div>
                        <div className="Publicaciones__hero__author__social">
                            {socialLinks.map(([network, url]) => (
                                <a key={network} href={url} aria-label={network} target="_blank" rel="noreferrer">
                                    <img src={`/icons/${network}.svg`} alt="" />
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
            <div className="container">
                <div className="tag">{hero.tag}</div>
                <h1 className="h3">{hero.title}</h1>
            </div>
        </div>
    );
}
