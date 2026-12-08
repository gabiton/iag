import { Icon } from "../Icon";

const blockClass = "MediosCard";

export const MediosCard = () => {
    return (
        <div className="MediosCard">
            <figure>
                <img src="" alt="" />
            </figure>
            <div className="EventCard__content">
                <div className="EventCard__content__meta">
                    <div className="EventCard__content__meta__date">
                        4-11-2026
                    </div>
                    <span>-</span>
                    <strong>Ambito</strong>
                </div>
                <h3 className="h4">
                    Crisis de cobertura médica: los afiliados a obras sociales y
                    prepagas caen a su nivel más bajo desde 2016
                </h3>
            </div>
        </div>
    );
};
