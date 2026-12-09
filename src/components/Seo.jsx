import { useEffect } from "react";

const SITE_URL = "https://bulkwala.com";
const DEFAULT_IMAGE = `${SITE_URL}/assets/logo.png`;

function absoluteUrl(path) {
  return new URL(path, SITE_URL).href;
}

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

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

export default function Seo({
  title,
  description,
  canonical,
  image,
  robots = "index, follow",
}) {
  useEffect(() => {
    const canonicalUrl = absoluteUrl(canonical || window.location.pathname);
    const imageUrl = image ? absoluteUrl(image) : DEFAULT_IMAGE;

    document.title = title;

    setMeta("name", "description", description);
    setMeta("name", "robots", robots);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:site_name", "Bulkwala");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", imageUrl);
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
    setCanonical(canonicalUrl);
  }, [canonical, description, image, robots, title]);

  return null;
}
