import { Areas } from "@/slices/Areas";
import { EnDatos } from "@/slices/EnDatos";
import { HomeHero } from "@/slices/HomeHero";
import { Novedades } from "@/slices/Novedades";
import { UltimasNoticias } from "@/slices/UltimasNoticias";
import { Eventos } from "@/slices/Eventos";
import { Newsletter } from "@/slices/Newsletter";
import { EnLosMedios } from "@/slices/EnLosMedios";
import { PageHero } from "@/slices/PageHero";
import { Mision } from "@/slices/Mision";
import { Valores } from "@/slices/Valores";
import { QueHacemos } from "@/slices/QueHacemos";
import { Metodologia } from "@/slices/Metodologia";
import { Equipo } from "@/slices/Equipo";

export default function Home() {
    return (
        <>
            <PageHero />
            <Mision />
            <Valores />
            <QueHacemos />
            <Metodologia />
            <Equipo />
        </>
    );
}
