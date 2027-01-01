import type { Metadata } from "next";
import { CertificatePageView } from "@/components/certificate/CertificatePageView";

export const metadata: Metadata = {
  title: "Corporate Certificate & Credentials Archive",
};

export default function CertificatePage() {
  return <CertificatePageView />;
}
