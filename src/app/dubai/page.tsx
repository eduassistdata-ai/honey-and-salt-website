import type { Metadata } from "next";
import { BRANCHES, BRAND } from "@/data/brand";
import { CitySiteView } from "@/components/CitySiteView";

const branch = BRANCHES.dubai;

export const metadata: Metadata = {
  title: branch.seoTitle,
  description: branch.seoDescription,
  alternates: { canonical: `${BRAND.siteUrl}/dubai` },
};

export default function DubaiPage() {
  return <CitySiteView cityId="dubai" />;
}
