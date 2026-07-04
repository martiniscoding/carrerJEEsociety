import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_CONFIG.title,
    template: "%s — JEEsociety Careers",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "JEEsociety careers",
    "JEE mentorship jobs",
    "IIT mentor jobs",
    "edtech careers India",
    "remote startup jobs",
  ],
  authors: [{ name: "JEEsociety" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: "JEEsociety",
    images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630, alt: "JEEsociety Careers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
    creator: SITE_CONFIG.twitterHandle,
  },
  icons: {
    icon: "https://res.cloudinary.com/dtox39f5c/image/upload/v1783114333/logo_oulat3.jpg",
    apple: "https://res.cloudinary.com/dtox39f5c/image/upload/v1783114333/logo_oulat3.jpg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground">
        {children}
        <Toaster
          theme="dark"
          position="top-center"
          toastOptions={{
            style: {
              background: "#121212",
              border: "1px solid #2B2B2B",
              color: "#fff",
            },
          }}
        />
      </body>
    </html>
  );
}
