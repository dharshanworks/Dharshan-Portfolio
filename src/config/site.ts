import type { Metadata } from "next";
export const origin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
export function meta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = origin ? origin + path : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      url,
      images: origin ? [origin + "/images/social.jpg"] : undefined,
    },
  };
}
