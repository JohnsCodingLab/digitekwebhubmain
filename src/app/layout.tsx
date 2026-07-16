import type { Metadata } from "next";
import "./globals.css";
import { CustomThemeProvider } from "@/src/components/common/useTheme";
import { SITE_CONFIG, PAGE_METADATA, CONTACT_INFO, brandKeywords } from "@/src/lib/constants";

export const metadata: Metadata = {
    title: {
        default: PAGE_METADATA.home.title,
        template: "%s | Digitek Hub",
    },
    description: PAGE_METADATA.home.description,
    keywords: brandKeywords,
    metadataBase: new URL(SITE_CONFIG.baseUrl),
    alternates: { canonical: "/" },
    openGraph: {
        url: SITE_CONFIG.baseUrl,
        title: PAGE_METADATA.home.title,
        description: PAGE_METADATA.home.description,
        siteName: SITE_CONFIG.name,
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: PAGE_METADATA.home.title,
        description: PAGE_METADATA.home.description,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
};

function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.baseUrl,
        description: SITE_CONFIG.description,
        contactPoint: {
            "@type": "ContactPoint",
            telephone: CONTACT_INFO.phone.display,
            contactType: "customer service",
            areaServed: "NG",
            availableLanguage: ["en"],
        },
        sameAs: [
            "https://www.instagram.com/digitek_io/",
            "https://linkedin.com/company/digitekio/",
            "https://www.tiktok.com/@digitek_io",
        ],
    };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300..900;1,300..900&display=swap"
                    rel="stylesheet"
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
                />
            </head>
            <body className="antialiased">
                <CustomThemeProvider>
                    <a href="#main-content" className="skip-to-content">
                        Skip to main content
                    </a>
                    {children}
                </CustomThemeProvider>
            </body>
        </html>
    );
}
