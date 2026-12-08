import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicLink } from "@prismicio/react";
import { Icon } from "../Icon";

export const EventCard = ({ event }: { event: Content.EventosDocument }) => {
    const { title, tag, date, time, address, link } = event.data;
    const day = date ? new Date(`${date}T00:00:00Z`) : null;

    return (
        <div className="EventCard">
            <div className="EventCard__top">
                {day && (
                    <time className="EventCard__date" dateTime={date!}>
                        <strong>{day.getUTCDate()}</strong>
                        {new Intl.DateTimeFormat("es-AR", {
                            month: "short",
                            timeZone: "UTC",
                        }).format(day)}
                    </time>
                )}
                {tag && <div className="tag">{tag}</div>}
            </div>
            <h3 className="h5">{asText(title)}</h3>
            {time && <div className="EventCard__time">{time}</div>}
            {address && <div className="EventCard__location">{address}</div>}
            {isFilled.link(link) && (
                <>
                    <div className="EventCard__bottomcont">
                        <div className="EventCard__bottom">
                            <div className="vermas">
                                {link.text || "Registrate"}
                                <Icon icon="arrow-top-right" />
                            </div>
                        </div>
                        <PrismicLink
                            field={link}
                            aria-label={`${link.text || "Registrate"}: ${asText(title)}`}
                        />
                    </div>
                </>
            )}
        </div>
    );
};
