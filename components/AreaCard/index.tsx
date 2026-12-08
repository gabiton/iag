import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";
import { getAreaColor } from "@/lib/areaColors";
import { Icon } from "../Icon";

export const AreaCard = ({ area }: { area: Content.CategoriaDocument["data"] }) => (
    <div className={`AreaCard AreaCard--${getAreaColor(area.color)}`}>
        <div className="AreaCard__icon">
            {isFilled.image(area.icon) && <PrismicImage field={area.icon} alt="" />}
        </div>
        <h3>{area.name}</h3>
        {area.short_text && <p>{area.short_text}</p>}
        <div className="vermas">Ver más <Icon icon="arrow-top-right" /></div>
    </div>
);
