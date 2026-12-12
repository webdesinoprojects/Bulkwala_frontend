import "./index.css";
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "./components/layout/Mainlayout";
import Home from "./pages/Home";
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const VerificationPage = lazy(() => import("./pages/VerificationPage"));
import Products from "./pages/Products";
import ProtectedRoutes from "./components/ProtectedRoutes";
import TermsAndConditions from "./requiredpages/Term&Condition";
import PrivacyPolicy from "./requiredpages/PrivacyPolicy";
import ShippingPolicy from "./requiredpages/ShipingPolicy";
import RefundAndReturnPolicy from "./requiredpages/Refund&ReturnPolicy";
const Profile = lazy(() => import("./pages/Profile"));
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";
const ChangePassword = lazy(() => import("./pages/ChangePassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Cart = lazy(() => import("./pages/Cart"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const PaymentPage = lazy(() => import("./pages/paymentPage"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));
const OrderDetail = lazy(() => import("./pages/OrderDetail"));
const MyOrders = lazy(() => import("./pages/Myorders"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const OrderTrack = lazy(() => import("./pages/OrderTrack"));
import NotFound from "./pages/NotFound";
import CategoryPage from "./pages/CategoryPage";

// Admin and seller panels are split into their own bundles so storefront
// visitors (and search engines) do not download them.
const AdminDashboard = lazy(() => import("./Admin/pages/AdminDashboard"));
const SellerDashboard = lazy(() => import("./Seller/pages/SellerDashboard"));
const SellerSignup = lazy(() => import("./Seller/pages/SellerSignup"));

const withSuspense = (element) => (
  <Suspense
    fallback={
      <div className="min-h-[60vh] flex justify-center items-center text-gray-600">
        Loading...
      </div>
    }
  >
    {element}
  </Suspense>
);

const ROLES = {
  ADMIN: "admin",
  SELLER: "seller",
  CUSTOMER: "customer",
};

const App = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: withSuspense(<Login />),
      },
      {
        path: "signup",
        element: withSuspense(<Signup />),
      },
      {
        path: "become-seller",
        element: withSuspense(<SellerSignup />),
      },
      {
        path: "verify/:userid",
        element: withSuspense(<VerificationPage />),
      },
      {
        path: "/products",
        element: <Products />,
      },

      {
        path: "/contact-us",
        element: <Contact />,
      },

      {
        path: "/about-us",
        element: <About />,
      },
      {
        path: "/product/:slug",
        element: <ProductDetail />,
      },
      {
        path: "/category/:slug",
        element: <CategoryPage key="category" type="category" />,
      },
      {
        path: "/subcategory/:slug",
        element: <CategoryPage key="subcategory" type="subcategory" />,
      },
      {
        path: "/terms-and-conditions",
        element: <TermsAndConditions />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/shipping-policy",
        element: <ShippingPolicy />,
      },
      {
        path: "/refund-and-return-policy",
        element: <RefundAndReturnPolicy />,
      },

      // Authenticated Routes (Require Login)
      {
        path: "/change-password",
        element: withSuspense(<ChangePassword />),
      },
      {
        path: "/reset-password/:userid/:token",
        element: withSuspense(<ResetPassword />),
      },
      {
        path: "/forgot-password",
        element: withSuspense(<ForgotPassword />),
      },

      {
        path: "/cart",
        element: withSuspense(<Cart />),
      },

      {
        path: "/payment",
        element: (
          <ProtectedRoutes>
            {withSuspense(<PaymentPage />)}
          </ProtectedRoutes>
        ),
      },

      {
        path: "/order-success",
        element: (
          <ProtectedRoutes>
            {withSuspense(<OrderSuccess />)}
          </ProtectedRoutes>
        ),
      },

      {
        path: "/profile",
        element: (
          <ProtectedRoutes
            allowedRoles={[ROLES.ADMIN, ROLES.SELLER, ROLES.CUSTOMER]}
          >
            {withSuspense(<Profile />)}
          </ProtectedRoutes>
        ),
      },
      {
        path: "/my-orders",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.CUSTOMER]}>
            {withSuspense(<MyOrders />)}
          </ProtectedRoutes>
        ),
      },

      {
        path: "order/:orderId",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.CUSTOMER]}>
            {withSuspense(<OrderDetail />)}
          </ProtectedRoutes>
        ),
      },

      {
        path: "/wishlist",
        element: (
          <ProtectedRoutes>
            {withSuspense(<Wishlist />)}
          </ProtectedRoutes>
        ),
      },

      {
        path: "/track/:orderId",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.CUSTOMER]}>
            {withSuspense(<OrderTrack />)}
          </ProtectedRoutes>
        ),
      },
      // Admin Routes (Require Admin Role)
      {
        path: "/admin",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.ADMIN]}>
            {withSuspense(<AdminDashboard />)}
          </ProtectedRoutes>
        ),
      },

      // Seller Routes (Require Seller Role)
      {
        path: "/seller",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.SELLER]}>
            {withSuspense(<SellerDashboard />)}
          </ProtectedRoutes>
        ),
      },

      // Fallback 404 Route
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default App;
