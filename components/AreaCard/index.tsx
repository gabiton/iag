import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";
import { getAreaColor } from "@/lib/areaColors";
import { Icon } from "../Icon";
import Link from "next/link";

export const AreaCard = ({
    area,
    href,
}: {
    area: Content.CategoriaDocument["data"];
    href: string;
}) => (
    <div className={`AreaCard AreaCard--${getAreaColor(area.color)}`}>
        <div className="AreaCard__icon">
            {isFilled.image(area.icon) && (
                <PrismicImage field={area.icon} alt="" />
            )}
        </div>
        <h3 className="h4">{area.name}</h3>
        {area.short_text && <p>{area.short_text}</p>}
        <div className="vermas">
            Ver más <Icon icon="arrow-top-right" />
        </div>
        <Link
            href={href}
            aria-label={`Ver más sobre ${area.name || "esta área"}`}
        />
    </div>
);
