import { Campo } from "@/components/Campo";
import { Club } from "@/components/Club";
import { Contatti } from "@/components/Contatti";
import { Hero } from "@/components/Hero";
import { Scuola } from "@/components/Scuola";
import { Territorio } from "@/components/Territorio";
import { Volare } from "@/components/Volare";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.name,
  description: site.tagline,
  url: site.url,
  telephone: site.president.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressRegion: site.address.province,
    addressCountry: "IT",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.runway.lat,
    longitude: site.runway.lon,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <main>
        <Volare />
        <Scuola />
        <Territorio />
        <Campo />
        <Club />
      </main>
      <Contatti />
    </>
  );
}
