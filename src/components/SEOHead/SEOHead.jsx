import { Helmet } from 'react-helmet-async';
import { SITE_NAME } from '../../utils/constants';

/**
 * SEO Head component — sets page title, meta description, and open graph tags
 */
export default function SEOHead({
  title,
  description,
  image,
  url,
  type = 'website',
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content={type} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
