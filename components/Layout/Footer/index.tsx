import { isFilled, NotFoundError } from "@prismicio/client";
import { PrismicLink } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { Icon } from "@/components/Icon";
import { HeaderLogo } from "../Header/Logo";

const socialIcons = {
    Instagram: "instagram",
    LinkedIn: "linkedin",
    X: "x",
    Facebook: "facebook",
    YouTube: "youtibe",
} as const;

export async function Footer() {
    const document = await createClient().getSingle("footer").catch((error) => {
        if (error instanceof NotFoundError) return null;
        throw error;
    });
    const data = document?.data;
    const menu = data?.menu ?? [];
    const contact = data?.contact_button;
    const socialLinks = (data?.social_links ?? []).filter((item) => item.network && isFilled.link(item.link));
    const legalLinks = (data?.legal_links ?? []).filter((link) => isFilled.link(link) && link.text);

    return (
        <footer className="footer">
            <div className="container container--large">
                <div className="footer__content">
                    {menu.length > 0 && <div className="footer__content__top">
                        {menu.map((column, index) => <div className="footer__content__top__col" key={index}>
                            {column.title && <h4>{column.title}</h4>}
                            <ul>
                                {(column.links ?? []).map((link, linkIndex) => isFilled.link(link) && link.text
                                    ? <li key={linkIndex}><PrismicLink field={link}>{link.text}</PrismicLink></li>
                                    : null)}
                            </ul>
                        </div>)}
                    </div>}

                    {(isFilled.link(contact) || socialLinks.length > 0) && <div className="footer__content__socialrow">
                        <div className="footer__content__socialrow__left">
                            {isFilled.link(contact) && <PrismicLink field={contact} className="button button--outline">
                                <span><Icon icon="email" />{contact.text || "Contactanos"}</span>
                            </PrismicLink>}
                        </div>
                        {socialLinks.length > 0 && <div className="footer__content__socialrow__social">
                            <h4>SEGUÍNOS</h4>
                            <div className="footer__content__socialrow__social__networks">
                                {socialLinks.map((item, index) => item.network && <PrismicLink field={item.link} key={index} target="_blank" rel="noopener noreferrer" aria-label={item.network}>
                                    <img src={`/icons/${socialIcons[item.network]}.svg`} alt="" />
                                </PrismicLink>)}
                            </div>
                        </div>}
                    </div>}

                    <div className="footer__content__copy">
                        <div className="footer__content__copy__logo"><HeaderLogo /></div>
                        <p>{data?.copyright ?? "© 2026. Todos los derechos reservados"}</p>
                        <p className="by"><a href="">by Freela™ Studio</a></p>
                    </div>
                </div>

                {legalLinks.length > 0 && <div className="footer__legal">
                    <ul>{legalLinks.map((link, index) => <li key={index}><PrismicLink field={link}>{link.text}</PrismicLink></li>)}</ul>
                </div>}
            </div>
        </footer>
    );
}
