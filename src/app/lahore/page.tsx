import type { Metadata } from "next";
import { BRANCHES, BRAND } from "@/data/brand";
import { CitySiteView } from "@/components/CitySiteView";

const branch = BRANCHES.lahore;

export const metadata: Metadata = {
  title: branch.seoTitle,
  description: branch.seoDescription,
  alternates: { canonical: `${BRAND.siteUrl}/lahore` },
};

export default function LahorePage() {
  return <CitySiteView cityId="lahore" />;
}
