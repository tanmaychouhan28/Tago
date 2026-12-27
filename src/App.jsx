import { useScrollY } from "./hooks/useScrollY";
import { ShopProvider, useShop } from "./context/ShopContext";
import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Collection from "./components/sections/Collection";
import Bestsellers from "./components/sections/Bestsellers";
import StudioTeaser from "./components/sections/StudioTeaser";
import WhyTago from "./components/sections/WhyTago";
import BrandStory from "./components/sections/BrandStory";
import Testimonials from "./components/sections/Testimonials";
import Newsletter from "./components/sections/Newsletter";
import StudioPage from "./pages/StudioPage";
import CartDrawer from "./components/ui/CartDrawer";
import ProductModal from "./components/ui/ProductModal";
import CheckoutModal from "./components/ui/CheckoutModal";
import ToastContainer from "./components/ui/ToastContainer";
import ScrollToTop from "./components/ui/ScrollToTop";
import SectionNavigator from "./components/ui/SectionNavigator";

function MainApp() {
  const scrollY = useScrollY();
  const { currentPage } = useShop();

  if (currentPage === "studio") {
    return (
      <div style={{ position: "relative", overflowX: "clip", background: "#04140D" }}>
        <StudioPage />

        {/* Global Interactive Overlays */}
        <CartDrawer />
        <ProductModal />
        <CheckoutModal />
        <ToastContainer />
        <ScrollToTop />
      </div>
    );
  }

  return (
    <div style={{ position: "relative", overflowX: "clip", background: "#0A0A0A" }}>
      <Nav scrollY={scrollY} />

      {/* 1. Ready-to-wear Selling Gallery */}
      <Hero />
      <Collection />
      <Bestsellers />

      {/* 2. Bespoke Design Studio Invitation Card */}
      <StudioTeaser />

      {/* 3. Master Craftsmanship Hallmarks (01, 02, 03, 04) */}
      <WhyTago />

      {/* 4. Tanmay Chouhan's Vision & Brand Heritage */}
      <BrandStory />

      {/* 5. Patron Testimonials, VIP Register & Footer */}
      <Testimonials />
      <Newsletter />
      <Footer />

      {/* Global Interactive Overlays & Magnetic Navigator */}
      <SectionNavigator />
      <CartDrawer />
      <ProductModal />
      <CheckoutModal />
      <ToastContainer />
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <MainApp />
    </ShopProvider>
  );
}

