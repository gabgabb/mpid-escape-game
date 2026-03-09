import type { Metadata, Viewport } from "next";
import React from "react";
import "./globals.css";

const siteUrl = "https://mpid.gabriaile.dev/";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "HPI Workstation – Locked Session",
        template: "%s · HPI Workstation",
    },
    description:
        "Internal research workstation of the Hidden Planck Institute. Session locked. Access restricted data and recover the research environment.",
    applicationName: "HPI Workstation",
    generator: "Next.js",
    keywords: [
        "HPI Workstation",
        "web desktop",
        "browser OS",
        "Next.js app",
        "React",
        "window manager",
        "DOOM",
    ],
    authors: [{ name: "Gabriel Filiot", url: "https://gabriaile.dev" }],
    creator: "Gabriel Filiot",
    alternates: {
        canonical: siteUrl,
    },
    openGraph: {
        type: "website",
        url: siteUrl,
        title: "HPI Research Workstation – Locked Session",
        description:
            "Access the internal workstation of a research lab. The session is locked and the system awaits authentication.",
        siteName: "HPI Workstation",
        images: [
            {
                url: `${siteUrl}/desktop1.webp`,
                width: 1200,
                height: 630,
                alt: "HPI Research Workstation Interface",
            },
        ],
        locale: "en_US",
    },

    twitter: {
        card: "summary_large_image",
        title: "HPI Workstation – Locked Research Terminal",
        description:
            "A locked research workstation interface used for scientific investigations.",
        images: ["/desktop1.webp"],
    },

    robots: {
        index: false,
        follow: false,
    },

    icons: {
        icon: "/favicon.ico",
    },

    formatDetection: {
        telephone: false,
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    if (process.env.NODE_ENV === "test" && typeof window !== "undefined") {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        // eslint-disable-next-line react-hooks/immutability
        window.__coverage__ = {};
        document.documentElement.setAttribute("data-e2e", "true");
    }

    return (
        <html lang="en">
            <body className={`antialiased`}>{children}</body>
        </html>
    );
}
