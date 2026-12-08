"use client";

import { useEffect, useId, useRef } from "react";
import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { PrismicImage, PrismicRichText } from "@prismicio/react";
import { Icon } from "@/components/Icon";

type Props = { member: Content.TeamDocument | null; onClose: () => void };

export const TeamDetail = ({ member, onClose }: Props) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog || !member) return;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
        };
    }, [member]);

    return (
        <dialog className="TeamDetail" ref={dialogRef} aria-labelledby={titleId}
            onCancel={(event) => { event.preventDefault(); onClose(); }}
            onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
            {member && <div className="TeamDetail__content">
                <button className="close iconButton" type="button" onClick={onClose} aria-label="Cerrar detalle" autoFocus>
                    <Icon icon="close" />
                </button>
                <div className="TeamDetail__scroll">
                    <h2 className="h4" id={titleId}>{member.data.name}</h2>
                    {member.data.position && <h3 className="h5 position">{member.data.position}</h3>}
                    {isFilled.image(member.data.photo) && <figure><PrismicImage field={member.data.photo} /></figure>}
                    <PrismicRichText field={member.data.bio} />
                    {member.data.email && <a href={`mailto:${member.data.email}`} className="TeamDetail__mail">
                        <Icon icon="email" /><span>{member.data.email}</span>
                    </a>}
                </div>
            </div>}
        </dialog>
    );
};
