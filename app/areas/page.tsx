import { Publicaciones } from "@/slices/Publicaciones";

export default function AreasPage() {
    return (
        <Publicaciones
            hero={{
                variant: "areas",
                title: "Trabajo y condiciones de vida",
                text: "El desarrollo de un país necesita infraestructura que acompañe su crecimiento. Una Argentina con futuro requiere inversiones que impulsen la innovación, fortalezcan la producción nacional y amplíen las oportunidades en todas las regiones.",
            }}
        />
    );
}
