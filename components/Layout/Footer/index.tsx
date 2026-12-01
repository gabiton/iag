import { Icon } from "@/components/Icon";
import {
    defaultNavigationItems,
    defaultSocialLinks,
    type NavigationItem,
    type SocialLink,
} from "../siteSettings";
import { HeaderLogo } from "../Header/Logo";

export function Footer({
    menuItems = defaultNavigationItems,
    socialLinks = defaultSocialLinks,
}: {
    menuItems?: NavigationItem[];
    socialLinks?: SocialLink[];
}) {
    return (
        <footer className="footer">
            <div className="container container--large">
                <div className="footer__content">
                    <div className="footer__content__top">
                        <div className="footer__content__top__col">
                            <h4>ÁREAS</h4>
                            <ul>
                                <li>
                                    <a href="">Economía y producción</a>
                                </li>
                                <li>
                                    <a href="">Trabajo y condiciones de vida</a>
                                </li>
                                <li>
                                    <a href="">
                                        Infraestructura, inversión y desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">
                                        Estado, Democracia y Transparencia
                                    </a>
                                </li>
                                <li>
                                    <a href="">Juventud, Género e Inclusión</a>
                                </li>
                                <li>
                                    <a href="">
                                        Proyectos de Cooperación y Desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">Opinión Pública</a>
                                </li>
                            </ul>
                        </div>
                        <div className="footer__content__top__col">
                            <h4>ÁREAS</h4>
                            <ul>
                                <li>
                                    <a href="">Economía y producción</a>
                                </li>
                                <li>
                                    <a href="">Trabajo y condiciones de vida</a>
                                </li>
                                <li>
                                    <a href="">
                                        Infraestructura, inversión y desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">
                                        Estado, Democracia y Transparencia
                                    </a>
                                </li>
                                <li>
                                    <a href="">Juventud, Género e Inclusión</a>
                                </li>
                                <li>
                                    <a href="">
                                        Proyectos de Cooperación y Desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">Opinión Pública</a>
                                </li>
                            </ul>
                        </div>
                        <div className="footer__content__top__col">
                            <h4>ÁREAS</h4>
                            <ul>
                                <li>
                                    <a href="">Economía y producción</a>
                                </li>
                                <li>
                                    <a href="">Trabajo y condiciones de vida</a>
                                </li>
                                <li>
                                    <a href="">
                                        Infraestructura, inversión y desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">
                                        Estado, Democracia y Transparencia
                                    </a>
                                </li>
                                <li>
                                    <a href="">Juventud, Género e Inclusión</a>
                                </li>
                                <li>
                                    <a href="">
                                        Proyectos de Cooperación y Desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">Opinión Pública</a>
                                </li>
                            </ul>
                        </div>
                        <div className="footer__content__top__col">
                            <h4>ÁREAS</h4>
                            <ul>
                                <li>
                                    <a href="">Economía y producción</a>
                                </li>
                                <li>
                                    <a href="">Trabajo y condiciones de vida</a>
                                </li>
                                <li>
                                    <a href="">
                                        Infraestructura, inversión y desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">
                                        Estado, Democracia y Transparencia
                                    </a>
                                </li>
                                <li>
                                    <a href="">Juventud, Género e Inclusión</a>
                                </li>
                                <li>
                                    <a href="">
                                        Proyectos de Cooperación y Desarrollo
                                    </a>
                                </li>
                                <li>
                                    <a href="">Opinión Pública</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer__content__socialrow">
                        <div className="footer__content__socialrow__left">
                            <a href="#" className="button button--outline">
                                <span>
                                    <Icon icon="email" />
                                    CONTACTANOS
                                </span>
                            </a>
                        </div>
                        <div className="footer__content__socialrow__social">
                            <h4>SEGUÍNOS</h4>
                            <div className="footer__content__socialrow__social__networks">
                                <a href="">
                                    <img src="icons/instagram.svg" alt="" />
                                </a>
                                <a href="">
                                    <img src="icons/linkedin.svg" alt="" />
                                </a>
                                <a href="">
                                    <img src="icons/x.svg" alt="" />
                                </a>
                                <a href="">
                                    <img src="icons/facebook.svg" alt="" />
                                </a>
                                <a href="">
                                    <img src="icons/youtibe.svg" alt="" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="footer__content__copy">
                        <div className="footer__content__copy__logo">
                            <HeaderLogo />
                        </div>
                        <p>© 2026. Todos los derechos reservados</p>
                        <p className="by">
                            <a href="">by Freela™ Studio</a>
                        </p>
                    </div>
                </div>

                <div className="footer__legal">
                    <ul>
                        <li>
                            <a href="">Políticas de Privacidad</a>
                        </li>
                        <li>
                            <a href="">Políticas de Cookies</a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
