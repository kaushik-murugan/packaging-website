import type { Metadata } from "next";
import { InfrastructurePageView } from "@/components/infrastructure/InfrastructurePageView";

export const metadata: Metadata = {
  title: "Infrastructure & Manufacturing",
};

export default function InfrastructurePage() {
  return <InfrastructurePageView />;
}
