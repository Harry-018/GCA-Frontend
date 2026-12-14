import { Helmet } from "react-helmet-async";

const SITE_NAME = "Grace Christian Academy";
const DEFAULT_DESCRIPTION =
  "Grace Christian Academy nurtures joyful learners through faith, character, and meaningful discovery in Trece Martires, Cavite.";
const DEFAULT_IMAGE = "/image/kinder.webp";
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
  const canonical = SITE_URL ? `${SITE_URL.replace(/\/$/, "")}${path}` : null;
  const absoluteImage = SITE_URL
    ? `${SITE_URL.replace(/\/$/, "")}${image}`
    : image;

  return (
    <Helmet prioritizeSeoTags>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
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
    </Helmet>
  );
};

export default Seo;
