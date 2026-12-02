import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import BackgroundMusic from "@/components/BackgroundMusic";
import { GameProvider } from '@/context/GameContext';
import { SerwistProvider } from "@serwist/turbopack/react";
import "./globals.css";

export const metadata = {
    title: "Csupaszív Kalandok - A Homokhátság Hősei",
    description: "Interaktív természetvédelmi kalandjáték a Homokhátságon",
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "Csupaszív",
    },
    formatDetection: {
        telephone: false,
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
            { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [
            { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="hu">
            <head>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=lexend:400,500,600,700|montserrat:400,500,600,700,800,900&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="antialiased text-surface">
                <SerwistProvider swUrl="/serwist/sw.js">
                    <GameProvider>
                        <BackgroundMusic />
                        <Header />
                        <main>
                            {children}
                        </main>
                    </GameProvider>
                </SerwistProvider>
                <Analytics />
            </body>
        </html>
    );
}
