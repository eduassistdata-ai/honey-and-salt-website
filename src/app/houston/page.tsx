import type { Metadata } from "next";
import { BRANCHES, BRAND } from "@/data/brand";
import { CitySiteView } from "@/components/CitySiteView";

const branch = BRANCHES.houston;

export const metadata: Metadata = {
  title: branch.seoTitle,
  description: branch.seoDescription,
  alternates: { canonical: `${BRAND.siteUrl}/houston` },
};

export default function HoustonPage() {
  return <CitySiteView cityId="houston" />;
}
