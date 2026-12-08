"use client";

import { useState } from "react";
import type { Content } from "@prismicio/client";
import { TeamCard } from "@/components/TeamCard";
import { TeamDetail } from "@/components/TeamDetail";

export const TeamGrid = ({ members }: { members: Content.TeamDocument[] }) => {
    const [selected, setSelected] = useState<Content.TeamDocument | null>(null);

    return <>
        <div className="Equipo__grid">
            {members.map((member) => <TeamCard key={member.id} member={member} onClick={() => setSelected(member)} />)}
        </div>
        <TeamDetail member={selected} onClose={() => setSelected(null)} />
    </>;
};
