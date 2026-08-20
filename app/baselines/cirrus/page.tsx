import type { Metadata } from "next";
import { BaselineDetail } from "@/components/registry/baseline-detail";
import { BASELINES } from "@/lib/baselines-data";

export const metadata: Metadata = {
  title: "Cirrus — Orunbase baselines",
  description: BASELINES.cirrus.metaDescription,
  alternates: { canonical: "/baselines/cirrus" },
};

export default function CirrusPage() {
  return <BaselineDetail data={BASELINES.cirrus} />;
}
