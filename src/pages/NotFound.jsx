import { Link } from "react-router-dom";
import { Home, PackageSearch, ShoppingBag } from "lucide-react";
import Seo from "../components/Seo";

export default function NotFound({ variant = "page" }) {
  const isProduct = variant === "product";

  const heading = isProduct ? "Product Not Found" : "Page Not Found";
  const message = isProduct
    ? "This product may have been removed, is currently unavailable, or the product link may be incorrect."
    : "The page you are looking for does not exist or may have been moved.";

  return (
    <section className="min-h-[70vh] bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center px-4 py-16">
      <Seo
        title={`${heading} | Bulkwala`}
        description={message}
        robots="noindex, nofollow"
      />

      <div className="max-w-lg w-full bg-white border border-gray-200 rounded-2xl shadow-md p-8 sm:p-10 text-center">
        <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#02066F]/10 flex items-center justify-center">
          <PackageSearch className="w-8 h-8 text-[#02066F]" />
        </div>

        <p className="text-sm font-semibold tracking-widest uppercase text-[#02066F] mb-2">
          404 Error
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          {heading}
        </h1>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          {message}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#02066F] text-white font-medium hover:bg-[#03108f] transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>

          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-800 font-medium hover:bg-gray-50 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
