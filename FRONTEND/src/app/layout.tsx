import type { Metadata } from "next";
import {
  Red_Hat_Display,
  Radio_Canada_Big,
  Source_Code_Pro,
  Lora,
  Source_Sans_3,
  IBM_Plex_Mono,
} from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants/site";
import { PAGE_TITLES } from "@/lib/constants/content";
import { LoadingScreen } from "@/components/animations/LoadingScreen";
import { OfficialLogoSvg } from "@/components/animations/OfficialLogoSvg";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-red-hat-display",
  display: "swap",
});

const radioCanadaBig = Radio_Canada_Big({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-radio-canada-big",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-source-code-pro",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans-3",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: PAGE_TITLES.home,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${redHatDisplay.variable} ${radioCanadaBig.variable} ${sourceCodePro.variable} ${lora.variable} ${sourceSans3.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col overflow-x-clip">
        <LoadingScreen>
          <OfficialLogoSvg />
        </LoadingScreen>
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1 w-full overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
