import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";
import { pageInfo } from "@/lib/page-info";

export const metadata: Metadata = pageInfo("en");

export default function EnglishPage() {
  return <Portfolio lang="en" />;
}
