import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import Seo from "@/components/Seo";
import NotFound from "./NotFound";
import { getCategoryBySlug } from "@/services/category.service";
import { getSubcategoryBySlug } from "@/services/subcategory.service";
import { getProducts } from "@/services/product.service";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  formatPageTitle,
  getSellingPrice,
  toTitleCase,
  truncate,
} from "@/lib/seo";
import { optimizeImage } from "@/lib/image";

const PAGE_SIZE = 24;
const FALLBACK_IMAGE = "https://ik.imagekit.io/bulkwala/demo/default-product.png";

function listNames(names) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

// 100–200 word intro used when the category has no description of its own.
function buildIntro({ name, parentName, childNames, total }) {
  const lower = name.toLowerCase();
  const sentences = [
    `Buy ${name} in bulk at wholesale prices on Bulkwala.`,
    `We supply retailers, mobile shops and resellers across India with ${lower}${
      parentName ? ` from our ${parentName} range` : ""
    }, chosen for quality, finish and value for money.`,
  ];
  if (childNames.length) {
    sentences.push(
      `This category covers ${listNames(childNames.slice(0, 8))}, so you can stock the full range from one supplier.`
    );
  }
  sentences.push(
    `Every product shows its wholesale price upfront, and bulk orders are packed securely and shipped quickly to your shop.`,
    total
      ? `Browse ${total} ${total === 1 ? "product" : "products"} below, compare models and prices, and add what you need to your cart.`
      : `Browse the products below, compare models and prices, and add what you need to your cart.`,
    `For large or repeat orders, contact our team on WhatsApp at +91 9310701078 to ask about bulk price tiers.`
  );
  return sentences.join(" ");
}

function pageHref(basePath, page) {
  return page > 1 ? `${basePath}?page=${page}` : basePath;
}

export default function CategoryPage({ type = "category" }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  const [entity, setEntity] = useState(null);
  const [entityStatus, setEntityStatus] = useState("loading"); // loading | ready | notfound | error
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [productsLoading, setProductsLoading] = useState(true);

  const isSubcategory = type === "subcategory";

  // Load the category / subcategory itself.
  useEffect(() => {
    let cancelled = false;
    setEntity(null);
    setEntityStatus("loading");

    const load = isSubcategory ? getSubcategoryBySlug : getCategoryBySlug;
    load(slug)
      .then((data) => {
        if (cancelled) return;
        if (!data?._id) {
          setEntityStatus("notfound");
          return;
        }
        setEntity(data);
        setEntityStatus("ready");
      })
      .catch((error) => {
        if (cancelled) return;
        setEntityStatus(error?.response?.status === 404 ? "notfound" : "error");
      });

    return () => {
      cancelled = true;
    };
  }, [slug, isSubcategory]);

  // Load the products for the current page.
  useEffect(() => {
    if (!entity?._id) return undefined;
    let cancelled = false;
    setProductsLoading(true);

    getProducts({
      [isSubcategory ? "subcategory" : "category"]: entity._id,
      page,
      limit: PAGE_SIZE,
    })
      .then((data) => {
        if (cancelled) return;
        setProducts(Array.isArray(data?.products) ? data.products : []);
        setTotal(Number(data?.total) || 0);
      })
      .catch(() => {
        if (cancelled) return;
        setProducts([]);
        setTotal(0);
      })
      .finally(() => {
        if (!cancelled) setProductsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [entity, page, isSubcategory]);

  if (entityStatus === "notfound") return <NotFound />;

  if (entityStatus === "loading") {
    return (
      <div className="min-h-[60vh] flex justify-center items-center text-gray-600">
        Loading...
      </div>
    );
  }

  if (entityStatus === "error") {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center gap-3 px-4 text-center">
        <p className="text-red-600 font-medium">
          Something went wrong while loading this page.
        </p>
        <Link to="/products" className="text-[#02066F] underline">
          Browse all products
        </Link>
      </div>
    );
  }

  const name = toTitleCase(entity.name);
  const basePath = `/${type}/${entity.slug || slug}`;
  const parent = isSubcategory && entity.category?.slug ? entity.category : null;
  const children = !isSubcategory
    ? (entity.subcategories || []).filter((sub) => sub?.slug)
    : [];
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const ownDescription = isSubcategory ? (entity.description || "").trim() : "";
  const intro =
    ownDescription.split(/\s+/).length >= 60
      ? ownDescription
      : buildIntro({
          name,
          parentName: parent ? toTitleCase(parent.name) : "",
          childNames: children.map((sub) => toTitleCase(sub.name)),
          total,
        });

  const breadcrumbs = [
    { name: "Home", path: "/" },
    ...(parent
      ? [{ name: toTitleCase(parent.name), path: `/category/${parent.slug}` }]
      : []),
    { name, path: basePath },
  ];

  const listedProducts = productsLoading
    ? []
    : products.filter((product) => product?.slug);

  const canonical = page > 1 ? `${basePath}?page=${page}` : basePath;
  const seo = {
    title: formatPageTitle(
      page > 1
        ? `${name} Wholesale – Page ${page}`
        : `${name} Wholesale – Bulk Price`
    ),
    description: truncate(
      `Buy ${name} at wholesale prices on Bulkwala.${
        children.length
          ? ` Shop ${listNames(children.slice(0, 4).map((sub) => toTitleCase(sub.name)))}.`
          : ""
      } Bulk orders for retailers, fast delivery across India.`
    ),
    canonical,
    image: entity.img_url || entity.image,
    jsonLd: [
      breadcrumbJsonLd(breadcrumbs),
      ...(listedProducts.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: listedProducts.map((product, index) => ({
                "@type": "ListItem",
                position: (page - 1) * PAGE_SIZE + index + 1,
                url: absoluteUrl(`/product/${product.slug}`),
                name: toTitleCase(product.title),
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <section className="min-h-screen bg-gray-50">
      <Seo {...seo} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-gray-500 mb-4">
          <ol className="flex flex-wrap items-center gap-1">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.path} className="flex items-center gap-1">
                {index > 0 && <span aria-hidden="true">/</span>}
                {index < breadcrumbs.length - 1 ? (
                  <Link to={crumb.path} className="hover:text-[#02066F] hover:underline">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-gray-800 font-medium" aria-current="page">
                    {crumb.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {name} – Wholesale
        </h1>
        <p className="mt-3 max-w-4xl text-sm sm:text-base text-gray-600 leading-relaxed">
          {intro}
        </p>

        {/* Subcategory links (category pages only) */}
        {children.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Shop by type
            </h2>
            <ul className="flex flex-wrap gap-2">
              {children.map((sub) => (
                <li key={sub._id || sub.slug}>
                  <Link
                    to={`/subcategory/${sub.slug}`}
                    className="inline-block px-3 py-1.5 rounded-full border bg-white text-sm text-gray-700 hover:border-[#02066F] hover:text-[#02066F]"
                  >
                    {toTitleCase(sub.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Products */}
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mt-8 mb-4">
          {name} Products{page > 1 ? ` – Page ${page}` : ""}
        </h2>

        {productsLoading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-gray-500">
            No products found.{" "}
            <Link to="/products" className="text-[#02066F] underline">
              Browse all products
            </Link>
          </p>
        ) : (
          <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {products.map((product) => {
              const productName = toTitleCase(product.title);
              const price = getSellingPrice(product);
              return (
                <li key={product._id}>
                  <Link to={`/product/${product.slug}`} className="block h-full">
                    <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border rounded-xl bg-white">
                      <CardContent>
                        <div className="w-full h-36 sm:h-48 flex items-center justify-center bg-white rounded-md overflow-hidden">
                          <img
                            src={optimizeImage(product.images?.[0] || FALLBACK_IMAGE, 480)}
                            alt={productName}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <h3 className="line-clamp-2 text-[#02066F] font-semibold mt-3 text-sm sm:text-base">
                          {productName}
                        </h3>
                        {price > 0 && (
                          <p className="font-semibold mt-2 text-base sm:text-lg text-gray-900">
                            ₹{price}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {/* Crawlable pagination */}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="flex justify-center items-center gap-4 mt-10">
            {page > 1 ? (
              <Link
                to={pageHref(basePath, page - 1)}
                rel="prev"
                className="px-4 py-2 border rounded-md bg-white text-sm hover:border-[#02066F]"
              >
                Prev
              </Link>
            ) : (
              <span className="px-4 py-2 border rounded-md text-sm text-gray-400">Prev</span>
            )}
            <span className="text-sm sm:text-base">
              Page {page} of {totalPages}
            </span>
            {page < totalPages ? (
              <Link
                to={pageHref(basePath, page + 1)}
                rel="next"
                className="px-4 py-2 border rounded-md bg-white text-sm hover:border-[#02066F]"
              >
                Next
              </Link>
            ) : (
              <span className="px-4 py-2 border rounded-md text-sm text-gray-400">Next</span>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
