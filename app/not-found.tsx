import Link from "next/link";
import Document from "@/components/Document";

export default function NotFound() {
  return (
    <Document lang="en">
      <main className="not-found">
        <h1>This page does not exist</h1>
        <Link href="/" className="button">
          Go to the home page
        </Link>
      </main>
    </Document>
  );
}
