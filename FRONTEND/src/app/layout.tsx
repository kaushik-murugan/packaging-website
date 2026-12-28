import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants/site";
import { LoadingScreen } from "@/components/animations/LoadingScreen";
import { OfficialLogoSvg } from "@/components/animations/OfficialLogoSvg";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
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
    <html lang="en">
      <body>
        <LoadingScreen>
          <OfficialLogoSvg />
        </LoadingScreen>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
