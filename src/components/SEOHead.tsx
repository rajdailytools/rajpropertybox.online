import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SEOHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  jsonLd,
}: SEOHeadProps) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl =
      normalizedPath === '/'
        ? `${SITE_CONFIG.domain}/`
        : `${SITE_CONFIG.domain}${normalizedPath}`;
    const imageUrl = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${SITE_CONFIG.domain}${ogImage}`
      : `${SITE_CONFIG.domain}${SITE_CONFIG.images.heroVilla}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:image', imageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);

    // Clear previous dynamic JSON-LD scripts
    const existingScripts = document.head.querySelectorAll('script[data-rpb-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());

    const baseOrganization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.owner,
      },
      parentOrganization: {
        '@type': 'Organization',
        name: SITE_CONFIG.network,
      },
      email: SITE_CONFIG.email,
    };

    const schemas: Array<Record<string, unknown>> = [baseOrganization];
    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        schemas.push(...jsonLd);
      } else {
        schemas.push(jsonLd);
      }
    }

    schemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rpb-jsonld', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

    return () => {
      const nodes = document.head.querySelectorAll('script[data-rpb-jsonld="true"]');
      nodes.forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogType, ogImage, jsonLd]);

  return null;
}
