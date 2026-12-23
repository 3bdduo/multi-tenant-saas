import type { Metadata, Viewport } from "next";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Preloader } from "@/components/Preloader";
import { GlobalPreloader } from "@/components/GlobalPreloader";
import { HeartbeatLoader } from "@/components/ui/HeartbeatLoader";
import { AssistantFloatingButton } from "@/components/AssistantFloatingButton";
import { MotionObserver } from "@/components/MotionObserver";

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF5E9" },
    { media: "(prefers-color-scheme: dark)", color: "#16171A" },
  ],
};

/**
 * Runs before the first paint: picks the stored theme, or the operating
 * system preference when nothing is stored, and puts it on <html> so the
 * page never flashes the wrong theme.
 */
const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("nabd-theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=(s==="dark"||s==="light")?s:(d?"dark":"light");var r=document.documentElement;r.setAttribute("data-theme",t);r.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${plex.variable} ${cairo.variable}`}
    >
      <body className="font-body antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <AuthProvider>
          <MotionObserver />
          <GlobalPreloader />
          <HeartbeatLoader />
          <AssistantFloatingButton />
          <Preloader>{children}</Preloader>
        </AuthProvider>
      </body>
    </html>
  );
}
