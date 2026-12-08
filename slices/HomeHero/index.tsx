import { Icon } from "@/components/Icon";
import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicLink, PrismicRichText } from "@prismicio/react";

const blockClass = "HomeHero";
export const HomeHero = ({ slice }: { slice?: Content.HomeHeroSlice } = {}) => {
    const data = slice?.primary;
    const buttons = data?.buttons.filter(({ link }) => isFilled.link(link)).slice(0, 2) ?? [];
    const video = data?.background_video;
    return (
        <div className={blockClass} data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
            <div className="HomeHero__bg">
                {data ? (
                    data.background_type === "Video" && isFilled.linkToMedia(video)
                        ? <video key={video.url} src={video.url} poster={data.background_image.url ?? undefined} playsInline muted loop autoPlay aria-hidden="true" />
                        : <PrismicImage field={data.background_image} alt="" />
                ) : <video src="/home.mp4" playsInline muted loop autoPlay aria-hidden="true" />}
            </div>
            <div className="container">
                <div className="HomeHero__content">
                    <Icon icon="sun" keepColors={true} />
                    {data ? <PrismicRichText field={data.title} components={{ heading1: ({ children }) => <h1 className="h2">{children}</h1> }} /> : <h1 className="h2">
                        Por una Argentina integrada, federal y con justicia
                        social.
                    </h1>}
                    {data ? <PrismicRichText field={data.text} /> : <p>
                        Somos una organización que busca contribuir, a través de
                        un debate plural, al desarrollo de un país integrado,
                        federal y con justicia social. Una Argentina en la que
                        cada habitante pueda construir su destino con dignidad y
                        realizar un aporte a la grandeza de la patria.
                    </p>}
                    <div className="HomeHero__buttons">
                        {data ? buttons.map(({ link }, index) => (
                            <PrismicLink key={index} field={link} className={`button${index === 1 ? " button--white" : ""}`}>
                                <span>{link.text || "Ver más"}</span>
                            </PrismicLink>
                        )) : <>
                        <a href="" className="button">
                            <span>NUESTROS INFORMES</span>
                        </a>
                        <a href="" className="button button--white">
                            <span>LEER MÁS SOBRE EL IAG</span>
                        </a>
                        </>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeHero;
