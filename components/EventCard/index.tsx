import { Icon } from "../Icon";

const blockClass = "EventCard";

export const EventCard = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="EventCard">
            <div className="EventCard__top">
                <div className="EventCard__date">
                    <strong>22</strong>
                    oct
                </div>
                <div className="tag">CAPACITACIÓN</div>
            </div>
            <h3 className="h5">Ganadores y perdedores del modelo de Milei.</h3>
            <div className="EventCard__time">17:30 hs.</div>
            <div className="EventCard__location">
                Suipacha 1067, 6to piso, Caba
            </div>

            <div className="EventCard__bottom">
                <div className="vermas">
                    REGISTRATE
                    <Icon icon="arrow-top-right" />
                </div>
            </div>
            <a href=""></a>
        </div>
    );
};
