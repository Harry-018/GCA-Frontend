import { Helmet } from "react-helmet-async";

const SCHOOL_NAME = "Grace Christian Academy";
const SITE_NAME = "Grace Christian Academy Trece Martires, Cavite";
const DEFAULT_DESCRIPTION =
  "Grace Christian Academy in Trece Martires, Cavite nurtures joyful learners through faith, character, and meaningful discovery. Explore our programs, admission, tuition, and transportation services.";
const DEFAULT_IMAGE = "/image/kinder.webp";
const KEYWORDS =
  "Grace Christian Academy, Grace Christian Academy Trece, Grace Christian Academy Trece, Grace Christian Academy Trece Martires, GCA Trece Martires, Christian school Trece Martires, school in Cavite";

const SITE_URL = import.meta.env.VITE_SITE_URL ?? "";

/**
 * Page-level SEO tags for the public website.
 * Helmet keeps the document head in sync as React Router changes routes.
 */
const Seo = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  path = "/",
  noindex = false,
}) => {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  // VITE_SITE_URL is preferred, but the live origin keeps canonical/OG URLs
  // absolute in production even if the env var was not configured.
  const origin = (
    SITE_URL || (typeof window !== "undefined" ? window.location.origin : "")
  ).replace(/\/$/, "");
  const canonical = origin ? `${origin}${path}` : null;
  const absoluteImage = origin ? `${origin}${image}` : image;

  // Schema.org structured data helps Google understand this is a school in
  // Trece Martires and can surface it for local searches like "GCA Trece".
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "School",
        "@id": `${origin}#school`,
        name: SCHOOL_NAME,
        alternateName: ["GCA", "GCA Trece", "Grace Christian Academy Trece"],
        description: DEFAULT_DESCRIPTION,
        url: origin || undefined,
        image: absoluteImage,
        telephone: "+63 992 641 8526",
        email: "grace.cslife@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "306 Purok 4, Barangay Cabuco",
          addressLocality: "Trece Martires",
          addressRegion: "Cavite",
          postalCode: "4109",
          addressCountry: "PH",
        },
        areaServed: "Trece Martires, Cavite",
      },
      {
        "@type": "WebSite",
        "@id": `${origin}#website`,
        url: origin || undefined,
        name: SITE_NAME,
        inLanguage: "en",
        publisher: { "@id": `${origin}#school` },
      },
    ],
  };

  return (
    <Helmet prioritizeSeoTags>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={KEYWORDS} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SCHOOL_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImage} />
      {canonical && <meta property="og:url" content={canonical} />}

      {/* X / Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      {canonical && <link rel="canonical" href={canonical} />}

      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
        </script>
      )}
    </Helmet>
  );
};

export default Seo;
