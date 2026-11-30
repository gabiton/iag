import type { Metadata } from "next";
import "../scss/main.scss";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";

export const metadata: Metadata = {
    title: {
        default: "Nuevo proyecto",
        template: "%s | Nuevo proyecto",
    },
    description: "",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body>
                <Header></Header>
                {children}
                <Footer />
            </body>
        </html>
    );
}
