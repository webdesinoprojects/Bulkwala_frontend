// Shared SEO helpers: titles, descriptions and schema.org JSON-LD builders.

export const SITE_URL = "https://bulkwala.com";
export const SITE_NAME = "Bulkwala";
export const LOGO_URL = `${SITE_URL}/assets/logo.png`;

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;
const DESCRIPTION_MIN = 120;

export const ORGANIZATION = {
  name: SITE_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  telephone: "+91-9310701078",
  email: "support@bulkwala.com",
  sameAs: [
    "https://www.facebook.com/share/1BBdHy5oGh/",
    "https://www.instagram.com/bulkwala01",
    "https://x.com/bulkwala1",
    "https://www.youtube.com/@bulkwala01",
  ],
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).href;
}

// Collapse whitespace and strip any HTML tags from free text.
export function cleanText(text = "") {
  return String(text ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Supplier brand kept out of search-facing text (titles, descriptions, schema).
// The visible product name on the page is left as it is in the database.
const HIDDEN_BRAND = /(?:\b(?:by|from)\s+)?\bcyfty\b(?:['’]s)?/gi;

export function stripBrand(text = "") {
  return cleanText(String(text ?? "").replace(HIDDEN_BRAND, " ").replace(/\*+/g, ""))
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([,;:])(?:\s*[,;:])+/g, "$1")
    .replace(/^[\s,.;:|–-]+/, "")
    .trim();
}

export function seoProductName(product) {
  return stripBrand(toTitleCase(product?.title)) || "Product";
}

// Cut text at a word boundary so it fits within max characters.
export function truncate(text = "", max = DESCRIPTION_MAX) {
  const clean = cleanText(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.5 ? cut.slice(0, lastSpace) : cut).replace(
    /[\s,.;:–-]+$/,
    ""
  )}…`;
}

// Consistent title case for product names without breaking brand casing:
// lower-case words and long ALL-CAPS words are capitalised; mixed-case
// words (iPhone, OnePlus) and short acronyms (USB, 5G, HD) are kept.
export function toTitleCase(text = "") {
  const small = new Set(["a", "an", "and", "for", "in", "of", "on", "or", "the", "to", "with"]);
  return cleanText(text)
    .split(" ")
    .map((word, index) => {
      if (!/[a-z]/i.test(word)) return word;
      const isLower = word === word.toLowerCase();
      const isUpper = word === word.toUpperCase();
      if (isLower) {
        if (index > 0 && small.has(word)) return word;
        // Capitalise the first letter, even after "(" or a quote.
        return word.replace(/[a-z]/, (letter) => letter.toUpperCase());
      }
      if (isUpper && /^[A-Z]{5,}$/.test(word)) {
        return word.charAt(0) + word.slice(1).toLowerCase();
      }
      return word;
    })
    .join(" ");
}

export function formatPageTitle(name, suffix = ` | ${SITE_NAME}`) {
  const base = cleanText(name);
  if (base.length + suffix.length <= TITLE_MAX) return `${base}${suffix}`;
  return `${truncate(base, TITLE_MAX - suffix.length)}${suffix}`;
}

export function getSellingPrice(product) {
  const price = Number(product?.price) || 0;
  const discount = Number(product?.discountPrice) || 0;
  return discount > 0 && discount < price ? discount : price;
}

export function productTitle(product) {
  // Names often end in a feature list ("... S26 Ultra | Soft Lining | Slim"):
  // the part before the first " | " names the product.
  const name = seoProductName(product).split(/\s+\|\s+/)[0];
  const longSuffix = ` – Wholesale Price | ${SITE_NAME}`;
  if (name.length + longSuffix.length <= TITLE_MAX) return `${name}${longSuffix}`;

  // Too long: shorten the product words but keep "for <phone model>",
  // so products that differ only by model do not share a title.
  const budget = TITLE_MAX - ` | ${SITE_NAME}`.length;
  const forAt = name.toLowerCase().lastIndexOf(" for ");
  if (name.length > budget && forAt > 0) {
    const headMax = Math.max(16, budget - (name.length - forAt));
    const head = truncate(name.slice(0, forAt), headMax);
    const target = truncate(name.slice(forAt + 1), budget - head.length - 1);
    return `${head} ${target} | ${SITE_NAME}`;
  }
  return formatPageTitle(name);
}

export function productDescription(product) {
  const name = seoProductName(product);
  const price = getSellingPrice(product);
  const lead = price
    ? `Buy ${name} at wholesale price ₹${price} on ${SITE_NAME}.`
    : `Buy ${name} at wholesale price on ${SITE_NAME}.`;
  const detail = stripBrand(product?.description);
  // Short product copy: pad with general wholesale facts so the description
  // still reaches DESCRIPTION_MIN characters.
  const fillers = [
    "Bulk orders for retailers and mobile shops, with fast delivery across India.",
    "Shop wholesale mobile accessories at Bulkwala.",
  ];
  let text = detail ? `${lead} ${detail}` : lead;
  for (const filler of fillers) {
    if (text.length >= DESCRIPTION_MIN) break;
    text = `${text} ${filler}`;
  }
  return truncate(text);
}

export function listNames(names) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

// Title for category/subcategory listing pages (max 60 characters).
export function listingTitle(rawName, page = 1) {
  const name = stripBrand(rawName) || "Mobile Accessories";
  const suffix = ` | ${SITE_NAME}`;
  const options =
    page > 1
      ? [`${name} Wholesale – Page ${page}`, `${name} – Page ${page}`]
      : [
          `Buy ${name} Wholesale – Bulk Price in India`,
          `${name} Wholesale – Bulk Price in India`,
          `${name} Wholesale – Bulk Price`,
          `${name} Wholesale`,
        ];
  const fit = options.find((option) => option.length + suffix.length <= TITLE_MAX);
  return fit ? `${fit}${suffix}` : formatPageTitle(options[options.length - 1]);
}

// Meta description for listing pages (120-155 characters).
export function listingDescription(rawName, rawChildNames = []) {
  const name = stripBrand(rawName) || "Mobile Accessories";
  const childNames = rawChildNames.map((child) => stripBrand(child)).filter(Boolean);
  const parts = [`Buy ${name} in bulk at wholesale prices on ${SITE_NAME}.`];
  if (childNames.length) parts.push(`Shop ${listNames(childNames.slice(0, 4))}.`);
  parts.push("Quality stock for retailers and mobile shops, with fast delivery across India.");
  return truncate(parts.join(" "));
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    logo: ORGANIZATION.logo,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.telephone,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORGANIZATION.telephone,
      email: ORGANIZATION.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    sameAs: ORGANIZATION.sameAs,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

// items: [{ name, path }] in order from Home to the current page.
export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: stripBrand(item.name) || SITE_NAME,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product) {
  const url = absoluteUrl(`/product/${product.slug}`);
  const images = (product.images || []).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: seoProductName(product),
    url,
    image: images.length ? images : [LOGO_URL],
    description: truncate(stripBrand(product.description) || seoProductName(product), 500),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "INR",
      price: String(getSellingPrice(product)),
      availability:
        Number(product.stock) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
  };

  // SKUs like "Cyftytemp030" carry the supplier brand: leave those out.
  if (product.sku && !/cyfty/i.test(product.sku)) data.sku = product.sku;
  const categoryName = stripBrand(product.category?.name);
  if (categoryName) data.category = categoryName;

  // Only real reviews: AggregateRating is added once reviews exist.
  const reviewCount = Number(product.totalReviews) || 0;
  const rating = Number(product.averageRating) || 0;
  if (reviewCount > 0 && rating > 0) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating.toFixed(1),
      reviewCount,
    };
  }

  return data;
}
