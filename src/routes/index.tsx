import { createFileRoute } from "@tanstack/react-router";
import { Website } from "../components/site/Website";
import { SITE, PACKAGES, FAQ } from "../content";
export const Route = createFileRoute("/")({
  component: Website,
  head: () => ({
    meta: [
      { title: SITE.title },
      { name: "description", content: SITE.description },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#0F2A4A" },
      { property: "og:title", content: SITE.title },
      { property: "og:description", content: SITE.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "cs_CZ" },
      { property: "og:url", content: SITE.domain || "/" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: SITE.title },
      { name: "twitter:description", content: SITE.description },
    ],
    links: [{ rel: "canonical", href: SITE.domain || "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              name: SITE.name,
              description: SITE.description,
              areaServed: "Česká republika",
              priceRange: "od 5 990 Kč; dle rozsahu",
              foundingDate: "2013",
              ...(SITE.domain ? { url: SITE.domain } : {}),
            },
            ...PACKAGES.map((p) => ({
              "@type": "Service",
              name: p.name,
              description: p.description,
              provider: { "@type": "ProfessionalService", name: SITE.name },
              areaServed: "Česká republika",
              ...(p.min !== null
                ? {
                    offers: {
                      "@type": "AggregateOffer",
                      lowPrice: p.min,
                      highPrice: p.max,
                      priceCurrency: "CZK",
                    },
                  }
                : {}),
            })),
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
});
