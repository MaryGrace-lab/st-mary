// components/seo/JsonLd.tsx
import { SITE_URL, CHURCH } from "@/lib/site";

export default function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: CHURCH.name,
      alternateName: [CHURCH.shortName, "St. Mary's Catholic Church Obe", "St Mary Obe Benin City"],
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "CatholicChurch",
      "@id": `${SITE_URL}/#church`,
      name: CHURCH.name,
      alternateName: [CHURCH.shortName, "St. Mary's Catholic Church Obe"],
      url: SITE_URL,
      image: `${SITE_URL}/og-image.jpg`,
      description:
        "A parish of the Catholic Archdiocese of Benin City. Sunday Mass: All Saints 6:30am, St. Mary 8:00am, St. Joseph 11:00am. Weekday Mass (Monday to Saturday): St. Mary 6:30am; Wednesday also at All Saints 6:30am. Adoration: Monday to Thursday 6:00am, Friday 6:00pm, Saturday 6:00am. Confession after weekday Masses.",
      telephone: CHURCH.phone,
      email: CHURCH.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: CHURCH.street,
        addressLocality: CHURCH.city,
        addressRegion: CHURCH.region,
        addressCountry: CHURCH.country,
      },
      parentOrganization: {
        "@type": "Organization",
        name: "Catholic Archdiocese of Benin City",
      },
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}