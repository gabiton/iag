import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicLink } from "@prismicio/react";

export const MediosCard = ({ medio }: { medio: Content.MediosDocument }) => {
    const { photo, date, title, url } = medio.data;
    const heading = asText(title);

    return (
        <div className="MediosCard">
            {isFilled.image(photo) && <figure><PrismicImage field={photo} /></figure>}
            <div className="MediosCard__content">
                <div className="MediosCard__content__meta">
                    {date && <time dateTime={date} className="MediosCard__content__meta__date">
                        {new Intl.DateTimeFormat("es-AR", { timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`))}
                    </time>}
                    {date && medio.data.medio && <span>-</span>}
                    {medio.data.medio && <strong>{medio.data.medio}</strong>}
                </div>
                <h3 className="h5">{heading}</h3>
            </div>
            {isFilled.link(url) && <PrismicLink field={url} target="_blank" rel="noopener noreferrer" aria-label={heading || "Abrir nota en el medio"} />}
        </div>
    );
};
