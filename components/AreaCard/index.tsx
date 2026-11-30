import { Icon } from "../Icon";

const blockClass = "AreaCard";

export const AreaCard = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className={blockClass}>
            <div className="AreaCard__icon">
                <Icon icon="arrow" />
            </div>
            <h3>Economía y producción</h3>
            <p>
                Frente a las deudas políticas, económicas y sociales actuales,
                trabajamos en áreas temáticas que las abordan y aportan
                información rigurosa.
            </p>
            <div className="vermas">
                Ver más
                <Icon icon="arrow-top-right" />
            </div>
        </div>
    );
};
