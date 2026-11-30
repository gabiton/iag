import { Icon } from "@/components/Icon";

const blockClass = "HomeHero";
export const HomeHero = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className={`HomeHero`}>
            <div className="HomeHero__bg">
                <video src="/home.mp4" playsInline muted loop autoPlay></video>
            </div>
            <div className="container">
                <div className="HomeHero__content">
                    <Icon icon="sun" keepColors={true} />
                    <h1 className="h2">
                        Por una Argentina integrada, federal y con justicia
                        social.
                    </h1>
                    <p>
                        Somos una organización que busca contribuir, a través de
                        un debate plural, al desarrollo de un país integrado,
                        federal y con justicia social. Una Argentina en la que
                        cada habitante pueda construir su destino con dignidad y
                        realizar un aporte a la grandeza de la patria.
                    </p>
                    <div className="HomeHero__buttons">
                        <a href="" className="button">
                            NUESTROS INFORMES
                        </a>
                        <a href="" className="button button--white">
                            LEER MÁS SOBRE EL IAG
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
