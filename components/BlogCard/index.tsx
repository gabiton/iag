import { Icon } from "../Icon";
import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";
import Link from "next/link";
import { getPublicationCategoryName } from "@/lib/publicationCategory";
import { getAreaColor } from "@/lib/areaColors";

const blockClass = "BlogCard";

export const BlogCard = ({
    publication,
}: { publication?: Content.NovedadesDocument } = {}) => {
    if (publication) {
        const image = publication.data.gallery?.[0]?.image;
        const category = getPublicationCategoryName(
            publication.data.publication_category,
        );
        return (
            <Link
                className={blockClass}
                href={publication.url || `/publicacion/${publication.uid}`}
            >
                <figure>
                    {isFilled.image(image) && <PrismicImage field={image} />}
                </figure>
                <div className="BlogCard__tags">
                    {category && <div className="tag">{category}</div>}
                    {(publication.data.categories ?? []).map(
                        ({ category: area }, index) =>
                            isFilled.contentRelationship(area) &&
                            !area.isBroken &&
                            area.data?.name ? (
                                <div
                                    key={`${area.id}-${index}`}
                                    className={`tag tag--area-${getAreaColor(area.data.color)}`}
                                >
                                    {area.data.name}
                                </div>
                            ) : null,
                    )}
                </div>
                <h3 className="h5">{asText(publication.data.title)}</h3>
                <div className="vermas__cont">
                    <div className="vermas">
                        Ver más <Icon icon="arrow-top-right" />
                    </div>
                </div>
            </Link>
        );
    }
    return (
        <div className={blockClass}>
            <figure>
                <img src="https://placehold.co/600x400" alt="" />
            </figure>
            <div className="BlogCard__tags">
                <div className="tag">NOVEDADES</div>
                <div className="tag tag--green">ESCUELA DE GOBIERNO</div>
            </div>
            <h3 className="h5">
                Egresó la primera cohorte de la Escuela de Gobierno IAG
            </h3>
            <div className="vermas">
                Ver más
                <Icon icon="arrow-top-right" />
            </div>
        </div>
    );
};
