import { Areas } from "@/slices/Areas";
import { EnDatos } from "@/slices/EnDatos";
import { HomeHero } from "@/slices/HomeHero";
import { Novedades } from "@/slices/Novedades";
import { UltimasNoticias } from "@/slices/UltimasNoticias";
import { Eventos } from "@/slices/Eventos";
import { Newsletter } from "@/slices/Newsletter";
import { EnLosMedios } from "@/slices/EnLosMedios";

export default function Home() {
    return (
        <>
            <HomeHero />
            <UltimasNoticias />
            <Areas />
            <Novedades />
            <EnDatos />
            <EnLosMedios />
            <Eventos />
        </>
    );
}
