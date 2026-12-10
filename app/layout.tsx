import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../scss/main.scss";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";
import { Newsletter } from "@/slices/Newsletter";
import { ScrollClasses } from "@/components/ScrollClasses";
import { getMetadataBase } from "@/lib/seo";
import { GlobalSearch } from "@/components/GlobalSearch";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    metadataBase: getMetadataBase(),
    title: {
        default: "Instituto Argentina Grande",
        template: "%s | Instituto Argentina Grande",
    },
    description: "",
    icons: {
        icon: "/favicon.png",
    },
    openGraph: {
        images: [
            {
                url: "/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Instituto Argentina Grande",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        images: ["/og-image.jpg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={inter.variable}>
            <body>
                <ScrollClasses />
                <Header></Header>
                <GlobalSearch />
                {children}
                <Newsletter />
                <Footer />
            </body>
        </html>
    );
}
