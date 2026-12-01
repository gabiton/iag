import { Publicaciones } from "@/slices/Publicaciones";

export default function AutorPage() {
    return (
        <Publicaciones
            hero={{
                variant: "author",
                image: "https://placehold.co/600x600",
                name: "Violeta Carrera Pereyra",
                position: "Investigadora del área economía y trabajo y condiciones de vida.",
                social: {
                    instagram: "https://instagram.com/",
                    linkedin: "https://linkedin.com/",
                    x: "https://x.com/",
                },
            }}
        />
    );
}
