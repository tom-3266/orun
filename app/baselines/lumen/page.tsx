import type { Metadata } from "next";
import { BaselineDetail } from "@/components/registry/baseline-detail";
import { BASELINES } from "@/lib/baselines-data";

export const metadata: Metadata = {
  title: "Lumen — Orunbase baselines",
  description: BASELINES.lumen.metaDescription,
  alternates: { canonical: "/baselines/lumen" },
};

export default function LumenPage() {
  return <BaselineDetail data={BASELINES.lumen} />;
}
