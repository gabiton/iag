import { Icon } from "../Icon";

const blockClass = "NewsListItem";

export const NewsListItem = () => {
    return (
        <div className={blockClass}>
            <h3 className="h5">
                Egresó la primera cohorte de la Escuela de Gobierno IAG
            </h3>
            <div className="NewsListItem__date">01/04/2026</div>
            <div className="NewsListItem__area">
                <div className="tag tag--blue">ECONOMÍA Y PRODUCCIÓN</div>
            </div>
            <div className="NewsListItem__cat">
                <div className="tag ">Novedades</div>
            </div>
            <div className="NewsListItem__dl">
                <a href="">DESCARGAR</a>
            </div>
        </div>
    );
};
