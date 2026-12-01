import { Publicaciones } from "@/slices/Publicaciones";

export default function PublicacionesPage() {
    return (
        <Publicaciones
            hero={{
                variant: "publications",
                tag: "PUBLICACIONES E INFORMES",
                title: "Aportes para entender la Argentina y pensar los desafíos que vienen.",
            }}
        />
    );
}
