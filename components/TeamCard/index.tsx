"use client";

import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { PrismicImage } from "@prismicio/react";

type Props = { member: Content.TeamDocument; onClick: () => void };

export const TeamCard = ({ member, onClick }: Props) => (
    <button className="TeamCard" type="button" onClick={onClick} aria-haspopup="dialog">
        {isFilled.image(member.data.photo) && <figure><PrismicImage field={member.data.photo} /></figure>}
        <div className="TeamCard__content">
            <h3 className="h5">{member.data.name}</h3>
            {member.data.position && <div className="TeamCard__position">{member.data.position}</div>}
        </div>
    </button>
);
