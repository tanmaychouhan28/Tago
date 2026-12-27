import { createContext, useState, useEffect } from "react";
import { useShop } from "../hooks/useShop";

export const ShopContext = createContext(null);
export { useShop };

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("tago_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("tago_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.hash.includes("studio") ? "studio" : "home";
    }
    return "home";
  });

  // Listen to hashchange
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.includes("studio")) {
        setCurrentPage("studio");
      } else {
        setCurrentPage("home");
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (page, sectionId = null) => {
    setCurrentPage(page);
    if (page === "studio") {
      window.location.hash = "studio";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      if (window.location.hash.includes("studio")) {
        window.location.hash = "";
      }
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem("tago_cart", JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("tago_wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const addToast = (message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product, size = "40", swatch = null) => {
    const selectedSwatch = swatch || (product.swatches ? product.swatches[0] : null);
    const cartItemId = `${product.id}-${size}-${selectedSwatch?.name || "default"}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          id: product.id,
          name: product.name,
          subtitle: product.subtitle,
          price: product.price,
          size,
          swatch: selectedSwatch,
          quantity: 1,
        },
      ];
    });

    addToast(`Added "${product.name}" (Size ${size}) to your bag.`, "success");
    setCartOpen(true);
  };

  const updateQuantity = (cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartItemId) => {
    const item = cart.find((i) => i.cartItemId === cartItemId);
    setCart((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
    if (item) {
      addToast(`Removed "${item.name}" from your bag.`, "info");
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product) => {
    const isSaved = wishlist.some((item) => item.id === product.id);
    if (isSaved) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast(`Removed "${product.name}" from your curated wishlist.`, "info");
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`Saved "${product.name}" to your wishlist.`, "success");
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const applyPromo = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === "WELCOME10" || clean === "TAGO10" || clean === "BESPOKE10") {
      setAppliedPromo({ code: clean, discountPercent: 10 });
      addToast(`Promo code "${clean}" applied (10% VIP privilege).`, "success");
      return true;
    } else if (clean === "LUXURY20") {
      setAppliedPromo({ code: clean, discountPercent: 20 });
      addToast(`Promo code "${clean}" applied (20% Founder privilege).`, "success");
      return true;
    } else {
      addToast(`Code "${clean}" is invalid or expired.`, "error");
      return false;
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    addToast("Promo privilege removed.", "info");
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = appliedPromo
    ? Math.round((cartSubtotal * appliedPromo.discountPercent) / 100)
    : 0;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount);
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        discountAmount,
        cartTotal,
        totalCartCount,
        wishlist,
        toggleWishlist,
        isInWishlist,
        activeModalProduct,
        setActiveModalProduct,
        checkoutOpen,
        setCheckoutOpen,
        appliedPromo,
        applyPromo,
        removePromo,
        toasts,
        addToast,
        removeToast,
        currentPage,
        setCurrentPage,
        navigateTo,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
