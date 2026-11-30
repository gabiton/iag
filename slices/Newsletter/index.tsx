import { Icon } from "@/components/Icon";

const blockClass = "Newsletter";

export const Newsletter = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className={blockClass}>
            <div className="container">
                <div className="Newsletter__content">
                    <div className="Newsletter__content__left">
                        <h2 className="h3">
                            Una mirada sobre el país, directo a tu correo
                        </h2>
                        <p>
                            Recibí nuestros últimos informes, análisis y
                            novedades para seguir pensando los desafíos de la
                            Argentina.
                        </p>
                    </div>
                    <form action="">
                        <input
                            type="text"
                            placeholder="Tu correo electrónico"
                        />
                        <button>
                            <Icon icon="arrow" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
