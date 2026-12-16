import { origin } from "@/config/site";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: origin ? origin + "/sitemap.xml" : undefined,
  };
}
