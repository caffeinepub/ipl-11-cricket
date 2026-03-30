import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import BrjwasiFooter from "./components/BrjwasiFooter";
import BrjwasiHeader from "./components/BrjwasiHeader";
import LoginModal from "./components/LoginModal";
import PaymentModal from "./components/PaymentModal";
import { ShopProvider } from "./context/ShopContext";
import BrjwasiHome from "./pages/BrjwasiHome";
import CartPage from "./pages/CartPage";
import PaymentFailure from "./pages/PaymentFailure";
import PaymentSuccess from "./pages/PaymentSuccess";

function RootLayout() {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <BrjwasiHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <BrjwasiFooter />
        <LoginModal />
        <PaymentModal />
        <Toaster />
      </div>
    </ShopProvider>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: BrjwasiHome,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: CartPage,
});

const paymentSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment-success",
  component: PaymentSuccess,
});

const paymentFailureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment-failure",
  component: PaymentFailure,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  cartRoute,
  paymentSuccessRoute,
  paymentFailureRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
