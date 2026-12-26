/**
 * Composable pembantu SEO untuk tiap halaman.
 * Membuat meta description, canonical URL, Open Graph, Twitter Card,
 * dan structured data (JSON-LD) secara konsisten.
 */
export function useSeo(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
}) {
  const siteUrl = "https://samiratravelinternasional.my.id";
  const canonical = `${siteUrl}${opts.path}`;
  const ogImage =
    opts.ogImage ?? `${siteUrl}/images/header-image/samira-travel-umrah-banner.png`;

  return {
    title: opts.title,
    meta: [
      { name: "description", content: opts.description },
      ...(opts.keywords ? [{ name: "keywords", content: opts.keywords }] : []),
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Samira Travel Internasional" },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: canonical },
      { property: "og:locale", content: "id_ID" },
      { property: "og:image", content: ogImage },
      { property: "og:image:alt", content: opts.title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      { name: "twitter:image", content: ogImage },
    ],
    link: [{ rel: "canonical" as const, href: canonical }],
    script: opts.jsonLd
      ? opts.jsonLd.map((o) => ({
          type: "application/ld+json" as const,
          innerHTML: JSON.stringify(o),
        }))
      : [],
  };
}
