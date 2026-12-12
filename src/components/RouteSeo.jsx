import { useLocation } from "react-router-dom";
import Seo from "./Seo";
import { SITE_NAME } from "@/lib/seo";
import { privateRoutePrefixes, seoContent, staticPageSeo } from "@/lib/seoContent";

function normalizePath(pathname) {
  const lower = pathname.toLowerCase();
  return lower.length > 1 ? lower.replace(/\/+$/, "") : lower;
}

/**
 * Route-level SEO for pages that do not render their own <Seo>:
 * - public info pages get a unique title/description/canonical
 * - private pages (cart, account, admin, auth) get noindex
 * Pages with their own <Seo> (home, products, product, 404) are left alone.
 */
export default function RouteSeo() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);

  const staticSeo = staticPageSeo[path];
  if (staticSeo) {
    return <Seo {...staticSeo} canonical={path} />;
  }

  const isPrivate = privateRoutePrefixes.some((prefix) =>
    prefix.endsWith("/") ? path.startsWith(prefix) : path === prefix || path.startsWith(`${prefix}/`)
  );
  if (isPrivate) {
    return (
      <Seo
        title={SITE_NAME}
        description={seoContent.home.description}
        robots="noindex, nofollow"
      />
    );
  }

  return null;
}
