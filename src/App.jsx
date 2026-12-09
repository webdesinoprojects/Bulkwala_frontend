import "./index.css";
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "./components/layout/Mainlayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VerificationPage from "./pages/VerificationPage";
import Products from "./pages/Products";
import ProtectedRoutes from "./components/ProtectedRoutes";
import TermsAndConditions from "./requiredpages/Term&Condition";
import PrivacyPolicy from "./requiredpages/PrivacyPolicy";
import ShippingPolicy from "./requiredpages/ShipingPolicy";
import RefundAndReturnPolicy from "./requiredpages/Refund&ReturnPolicy";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";
import ChangePassword from "./pages/ChangePassword";
import ResetPassword from "./pages/ResetPassword";
import Cart from "./pages/Cart";
import ForgotPassword from "./pages/ForgotPassword";
import PaymentPage from "./pages/paymentPage";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetail from "./pages/OrderDetail";
import MyOrders from "./pages/Myorders";
import Wishlist from "./pages/Wishlist";
import OrderTrack from "./pages/OrderTrack";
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
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "become-seller",
        element: withSuspense(<SellerSignup />),
      },
      {
        path: "verify/:userid",
        element: <VerificationPage />,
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
        element: <ChangePassword />,
      },
      {
        path: "/reset-password/:userid/:token",
        element: <ResetPassword />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },

      {
        path: "/cart",
        element: <Cart />,
      },

      {
        path: "/payment",
        element: (
          <ProtectedRoutes>
            <PaymentPage />
          </ProtectedRoutes>
        ),
      },

      {
        path: "/order-success",
        element: (
          <ProtectedRoutes>
            <OrderSuccess />
          </ProtectedRoutes>
        ),
      },

      {
        path: "/profile",
        element: (
          <ProtectedRoutes
            allowedRoles={[ROLES.ADMIN, ROLES.SELLER, ROLES.CUSTOMER]}
          >
            <Profile />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/my-orders",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.CUSTOMER]}>
            <MyOrders />
          </ProtectedRoutes>
        ),
      },

      {
        path: "order/:orderId",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.CUSTOMER]}>
            <OrderDetail />
          </ProtectedRoutes>
        ),
      },

      {
        path: "/wishlist",
        element: (
          <ProtectedRoutes>
            <Wishlist />
          </ProtectedRoutes>
        ),
      },

      {
        path: "/track/:orderId",
        element: (
          <ProtectedRoutes allowedRoles={[ROLES.CUSTOMER]}>
            <OrderTrack />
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
