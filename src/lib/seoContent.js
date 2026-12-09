export const seoContent = {
  home: {
    title:
      "Bulkwala \u2013 Wholesale Mobile Covers & Tempered Glass",
    description:
      "Buy mobile covers, tempered glass, chargers, cables and mobile accessories at wholesale prices. Bulk orders for retailers, fast delivery across India.",
    canonical: "/",
  },
  mobileCoverCategory: {
    title:
      "Mobile Covers & Accessories at Wholesale Prices | Bulkwala",
    description:
      "Shop silicone, hard, glass and designer mobile covers, tempered glass and accessories for iPhone, Samsung, Vivo, Oppo and OnePlus at wholesale prices.",
    canonical: "/products",
  },
};

// Public info pages without their own <Seo>: set by RouteSeo in the layout.
export const staticPageSeo = {
  "/about-us": {
    title: "About Bulkwala – Wholesale Mobile Accessories Supplier",
    description:
      "Learn about Bulkwala, an Indian wholesale supplier of mobile covers, tempered glass, chargers, cables and mobile accessories at bulk prices.",
  },
  "/contact-us": {
    title: "Contact Bulkwala – Wholesale Orders, Bulk Pricing & Support",
    description:
      "Contact Bulkwala for wholesale orders, bulk pricing and support on mobile covers, tempered glass and accessories. Call +91 9310701078 or email us.",
  },
  "/shipping-policy": {
    title: "Shipping Policy – Wholesale Orders Across India | Bulkwala",
    description:
      "Read Bulkwala's shipping policy: delivery timelines, shipping charges and order dispatch details for wholesale mobile accessories across India.",
  },
  "/refund-and-return-policy": {
    title: "Refund & Return Policy for Wholesale Orders | Bulkwala",
    description:
      "Read Bulkwala's refund and return policy for wholesale mobile accessories: eligibility, return window and how refunds are processed.",
  },
  "/privacy-policy": {
    title: "Privacy Policy – Bulkwala Wholesale Mobile Accessories",
    description:
      "Read how Bulkwala collects, uses and protects your personal information when you shop for wholesale mobile accessories on our website.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions for Wholesale Orders | Bulkwala",
    description:
      "Read the terms and conditions for using Bulkwala and placing wholesale orders for mobile covers, tempered glass and mobile accessories.",
  },
};

// Account, checkout, auth and dashboard pages: keep out of search results.
export const privateRoutePrefixes = [
  "/admin",
  "/seller",
  "/become-seller",
  "/cart",
  "/payment",
  "/order-success",
  "/order/",
  "/track/",
  "/profile",
  "/my-orders",
  "/wishlist",
  "/login",
  "/signup",
  "/verify/",
  "/forgot-password",
  "/reset-password/",
  "/change-password",
];
