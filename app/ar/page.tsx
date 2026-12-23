import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";
import { pageInfo } from "@/lib/page-info";

export const metadata: Metadata = pageInfo("ar");

export default function ArabicPage() {
  return <Portfolio lang="ar" />;
}
