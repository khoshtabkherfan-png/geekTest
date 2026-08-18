import { Helmet } from "react-helmet-async";
import { SITE } from "@/shared/seo/site";

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  /** اگر true باشد، title خام می‌ماند و template روی آن اعمال نمی‌شود */
  disableTitleTemplate?: boolean;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

const toAbsoluteUrl = (path = "/") => {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
};

export const Seo = ({
  title,
  description = SITE.defaultDescription,
  path = "/",
  image = SITE.defaultImage,
  noIndex = false,
  disableTitleTemplate = false,
  type = "website",
  jsonLd,
}: SeoProps) => {
  const absoluteUrl = toAbsoluteUrl(path);
  const absoluteImage = toAbsoluteUrl(image);

  const fullTitle = title
    ? disableTitleTemplate
      ? title
      : SITE.titleTemplate.replace("%s", title)
    : SITE.defaultTitle;

  const robots = noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large";

  return (
    <Helmet>
      {/* Basic */}
      <html lang="fa" dir="rtl" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <link rel="canonical" href={absoluteUrl} />

      {/* Theme */}
      <meta name="theme-color" content="#169976" />
      <meta name="application-name" content={SITE.name} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={absoluteUrl} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={fullTitle} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
      {SITE.twitterHandle ? (
        <meta name="twitter:site" content={SITE.twitterHandle} />
      ) : null}

      {/* JSON-LD */}
      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : null}
    </Helmet>
  );
};

export default Seo;
