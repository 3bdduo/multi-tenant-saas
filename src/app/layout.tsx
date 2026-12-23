import type { Metadata, Viewport } from "next";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Preloader } from "@/components/Preloader";
import { GlobalPreloader } from "@/components/GlobalPreloader";
import { HeartbeatLoader } from "@/components/ui/HeartbeatLoader";
import { AssistantFloatingButton } from "@/components/AssistantFloatingButton";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "نبض | Nabd — منصة إدارة العيادات الطبية",
  description:
    "منصة نبض لإدارة العيادات الطبية — مواعيد، مرضى، وسجلات طبية. Your Pulse, Our Care.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF5E9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${plex.variable} ${cairo.variable}`}
    >
      <head>
        {/* Preload critical lightweight above-the-fold logo */}
        <link
          rel="preload"
          as="image"
          href="/images/nabd-logo-sm.webp"
          type="image/webp"
        />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <GlobalPreloader />
          <HeartbeatLoader />
          <AssistantFloatingButton />
          <Preloader>{children}</Preloader>
        </AuthProvider>
      </body>
    </html>
  );
}
