import type { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { EventosSlider } from "@/components/EventosSlider";

export const Eventos = async ({ slice }: { slice?: Content.EventosSlice } = {}) => {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(new Date());
    const documents = await createClient().getAllByType("eventos");
    const events = documents
        .filter((event) => event.data.date && event.data.date >= today)
        .sort((first, second) => first.data.date!.localeCompare(second.data.date!));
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
