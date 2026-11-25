import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/crystal-clear/data/business.js";
import { faqs } from "@/crystal-clear/data/faqs.js";
import { services } from "@/crystal-clear/data/services.js";
import Home from "@/crystal-clear/pages/Home.jsx";
import { getSiteOrigin } from "@/lib/site-origin.functions";

export const Route = createFileRoute("/")({
  loader: () => getSiteOrigin(),
  head: ({ loaderData }) => {
    const canonical = loaderData ? `${loaderData}/` : null;
    const socialImage = loaderData ? `${loaderData}/og-image.jpg` : null;

    return {
      meta: [
        { title: "RO Repair & Water Purifier Service in Pune | Crystal Clear" },
        {
          name: "description",
          content:
            "Crystal Clear offers RO water purifier repair, installation, maintenance and filter replacement in Pune. Call 9226427664.",
        },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { name: "theme-color", content: "#084A87" },
        { name: "geo.region", content: "IN-MH" },
        { name: "geo.placename", content: "Pune" },
        {
          property: "og:title",
          content: "RO Repair & Water Purifier Service in Pune | Crystal Clear",
        },
        {
          property: "og:description",
          content:
            "RO water purifier repair, installation, maintenance and filter replacement in Pune. Call Crystal Clear on 9226427664.",
        },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:site_name", content: business.name },
        ...(canonical ? [{ property: "og:url", content: canonical }] : []),
        ...(socialImage
          ? [
              { property: "og:image", content: socialImage },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              {
                property: "og:image:alt",
                content: "Crystal Clear RO Water Filter Services",
              },
              { name: "twitter:image", content: socialImage },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "RO Repair & Water Purifier Service in Pune | Crystal Clear",
        },
        {
          name: "twitter:description",
          content:
            "RO water purifier repair, installation, maintenance and filter replacement in Pune. Call Crystal Clear on 9226427664.",
        },
      ],
      links: canonical ? [{ rel: "canonical", href: canonical }] : [],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "LocalBusiness",
                ...(loaderData
                  ? {
                      "@id": `${loaderData}/#business`,
                      url: canonical,
                      logo: `${loaderData}/logo.png`,
                      image: socialImage,
                    }
                  : {}),
                name: business.name,
                description: business.description,
                telephone: business.phoneE164,
                email: business.email,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: business.city,
                  addressRegion: business.region,
                  addressCountry: business.countryCode,
                },
                areaServed: { "@type": "City", name: business.city },
                makesOffer: services.map((service) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: `${service.title} in ${business.city}`,
                    description: service.description,
                    areaServed: { "@type": "City", name: business.city },
                  },
                })),
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
            ],
          }).replace(/</g, "\\u003c"),
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return <Home />;
}
