import { useEffect } from "react";
import { LOGO_URL, SITE_NAME, absoluteUrl } from "@/lib/seo";

const JSON_LD_ID = "seo-jsonld";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');

  // noindex pages get no canonical (same as the backend renderer)
  if (!href) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function setJsonLd(data) {
  let element = document.getElementById(JSON_LD_ID);

  if (!data) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("script");
    element.type = "application/ld+json";
    element.id = JSON_LD_ID;
    document.head.appendChild(element);
  }

  const items = Array.isArray(data) ? data : [data];
  // Escape "<" so text from product data can never close the script tag.
  element.textContent = JSON.stringify(
    items.length === 1 ? items[0] : items
  ).replace(/</g, "\\u003c");
}

/**
 * Sets per-page title, meta, canonical, Open Graph/Twitter tags and JSON-LD.
 * Pass robots="noindex, nofollow" for private pages (cart, account, admin...).
 */
export default function Seo({
  title,
  description,
  canonical,
  image,
  type = "website",
  robots = "index, follow",
  jsonLd,
}) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const canonicalUrl = absoluteUrl(canonical || window.location.pathname);
    const imageUrl = image ? absoluteUrl(image) : LOGO_URL;

    if (title) {
      document.title = title;
      setMeta("property", "og:title", title);
      setMeta("name", "twitter:title", title);
    }

    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }

    setMeta("name", "robots", robots);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:type", type);
    setMeta("property", "og:image", imageUrl);
    setMeta(
      "name",
      "twitter:card",
      image ? "summary_large_image" : "summary"
    );
    setMeta("name", "twitter:image", imageUrl);
    setCanonical(robots.includes("noindex") ? null : canonicalUrl);
    setJsonLd(jsonLd);
    // jsonLdKey stands in for jsonLd so a new object with equal content
    // does not re-run the effect on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canonical, description, image, robots, title, type, jsonLdKey]);

  // Remove page-specific structured data when the page unmounts.
  useEffect(() => () => setJsonLd(null), []);

  return null;
}
