import Link from "next/link";
import { Menu } from "../Menu";
import { Icon } from "@/components/Icon";
import {
    defaultNavigationItems,
    defaultSocialLinks,
    type NavigationItem,
    type SocialLink,
} from "../siteSettings";
import { HeaderLogo } from "./Logo";

export const Header = ({
    menuItems = defaultNavigationItems,
    socialLinks = defaultSocialLinks,
}: {
    menuItems?: NavigationItem[];
    socialLinks?: SocialLink[];
}) => {
    return (
        <header className="header">
            <div className="container container--large">
                <div className="header__cont">
                    <div className="header__left">
                        <HeaderLogo />
                    </div>

                    <div className="header__right">
                        <Menu items={menuItems} socialLinks={socialLinks} />

                        <button className="header__right__search">
                            <Icon icon="search" />
                        </button>

                        <a href="" className="button button--green">
                            <span>APOYANOS</span>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};
