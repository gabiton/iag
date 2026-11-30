import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../scss/main.scss";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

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
        <html lang="es" className={inter.variable}>
            <body>
                <Header></Header>
                {children}
                <Footer />
            </body>
        </html>
    );
}
