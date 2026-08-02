import site from "@/content/site.json";
import type { SiteContent } from "@/lib/types";
import { HomePage } from "@/components/HomePage";

export default function Page() {
  return <HomePage content={site as SiteContent} />;
}
