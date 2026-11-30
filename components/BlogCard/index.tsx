import { Icon } from "../Icon";

const blockClass = "BlogCard";

export const BlogCard = ({ children }: { children: React.ReactNode }) => {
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
