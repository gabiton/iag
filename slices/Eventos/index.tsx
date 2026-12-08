import { filter } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { EventosSlider } from "@/components/EventosSlider";

export const Eventos = async ({ slice }: { slice?: Content.EventosSlice } = {}) => {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(new Date());
    const yesterday = new Date(new Date(`${today}T00:00:00Z`).getTime() - 86400000).toISOString().slice(0, 10);
    const events = await createClient().getAllByType("eventos", {
        filters: [filter.dateAfter("my.eventos.date", yesterday)],
        orderings: [{ field: "my.eventos.date", direction: "asc" }],
    });
    if (!events.length) return null;

    return <div className="Eventos" data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
        <div className="container">
            <EventosSlider events={events} title={slice
                ? <PrismicRichText field={slice.primary.title} components={{ heading2: ({ children }) => <h2 className="h5">{children}</h2> }} />
                : <h2 className="h5">Próximos encuentros</h2>} />
        </div>
    </div>;
};

export default Eventos;
