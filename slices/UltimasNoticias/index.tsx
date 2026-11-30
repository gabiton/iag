import { Icon } from "@/components/Icon";

const blockClass = "UltimasNoticias";

export const UltimasNoticias = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    return (
        <div className={blockClass}>
            <div className="container">
                <div className="UltimasNoticias__swiper">
                    <div className="tag tag--green">ÚLTIMAS NOTICIAS</div>
                    <div className="UltimasNoticias__swiper__nav swiper-nav">
                        <button className="next">
                            <Icon icon="arrow" />
                        </button>
                        <button className="prev">
                            <Icon icon="arrow" />
                        </button>
                    </div>
                    <div className="swiper">
                        <div className="swiper-wrapper">
                            <div className="swiper-slide">
                                <figure>
                                    <img
                                        src="https://placehold.co/600x400"
                                        alt=""
                                    />
                                </figure>
                                <div className="UltimasNoticias__swiper__content">
                                    <h2 className="h3">
                                        Quiénes son los 3,6 millones de deudores
                                        “irrecuperables”
                                    </h2>
                                    <p>
                                        Las personas ya no pueden hacerse cargo
                                        de sus deudas. ¿Cómo nos afecta esto?
                                    </p>
                                    <div className="button__cont">
                                        <a href="" className="button">
                                            Ver más
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
