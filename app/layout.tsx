import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/caveat/latin-600.css";
import "../styles/globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://nico.so"),
    title: "Nicolas Klein — AI, Digital Art & Photography",
    description:
        "I’m Nicolas, Technology Manager AI & Data at Ergosign in southwest Germany. Take a look at my work, digital art and record collection.",
    openGraph: { images: ["/assets/site-preview.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                {children}
                <Analytics />
            </body>
        </html>
    );
}
