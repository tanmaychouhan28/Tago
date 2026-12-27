import { useState } from "react";
import { useShop } from "../../context/ShopContext";
import ShirtSVG from "./ShirtSVG";

export const CartDrawer = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    discountAmount,
    cartTotal,
    totalCartCount,
    appliedPromo,
    applyPromo,
    removePromo,
    setCheckoutOpen,
  } = useShop();

  const [promoInput, setPromoInput] = useState("");
  const freeShippingThreshold = 10000;
  const progressToFreeShip = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const remainingForFreeShip = Math.max(0, freeShippingThreshold - cartSubtotal);

  if (!cartOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10, 10, 10, 0.65)",
          backdropFilter: "blur(6px)",
          animation: "fadeIn 0.3s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 460,
          height: "100%",
          background: "#FFFFFF",
          boxShadow: "-12px 0 40px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          animation: "slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          zIndex: 2,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px 28px",
            borderBottom: "1px solid rgba(11, 61, 46, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#F9F7F4",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#0A0A0A",
                letterSpacing: "-0.01em",
              }}
            >
              Your Selection
            </span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "'Jost', sans-serif",
                color: "#0B3D2E",
                background: "rgba(11, 61, 46, 0.08)",
                padding: "3px 8px",
                borderRadius: 12,
                fontWeight: 600,
              }}
            >
              {totalCartCount} {totalCartCount === 1 ? "item" : "items"}
            </span>
          </div>

          <button
            onClick={() => setCartOpen(false)}
            style={{
              background: "transparent",
              border: "none",
              fontSize: 20,
              cursor: "pointer",
              color: "#4A4A4A",
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(11, 61, 46, 0.08)";
              e.currentTarget.style.color = "#0B3D2E";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#4A4A4A";
            }}
          >
            ✕
          </button>
        </div>

        {/* Free shipping banner */}
        <div
          style={{
            background: "#0B3D2E",
            color: "#FFFFFF",
            padding: "12px 28px",
            fontSize: 11,
            fontFamily: "'Jost', sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 6,
              letterSpacing: "0.05em",
            }}
          >
            <span>
              {remainingForFreeShip === 0 ? (
                <strong style={{ color: "#A8C3B0" }}>✦ Complimentary Bespoke Delivery Unlocked</strong>
              ) : (
                <>Add ₹{remainingForFreeShip.toLocaleString("en-IN")} more for complimentary delivery</>
              )}
            </span>
            <span style={{ color: "#A8C3B0", fontWeight: 600 }}>
              {Math.round(progressToFreeShip)}%
            </span>
          </div>
          <div
            style={{
              height: 3,
              background: "rgba(255,255,255,0.2)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progressToFreeShip}%`,
                height: "100%",
                background: "#A8C3B0",
                transition: "width 0.5s ease",
              }}
            />
          </div>
        </div>

        {/* Cart items list */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {cart.length === 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                textAlign: "center",
                color: "#8A8A8A",
                gap: 16,
                padding: "40px 20px",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "#F9F7F4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="#0B3D2E"
                  strokeWidth="1.2"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
              <div>
                <h4
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 18,
                    color: "#0A0A0A",
                    marginBottom: 6,
                  }}
                >
                  Your bag is empty
                </h4>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 12,
                    lineHeight: 1.6,
                    maxWidth: 240,
                  }}
                >
                  Discover the collection and elevate your wardrobe with handcrafted perfection.
                </p>
              </div>
              <button
                onClick={() => {
                  setCartOpen(false);
                  document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{
                  background: "#0B3D2E",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "12px 28px",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 500,
                  cursor: "pointer",
                  marginTop: 10,
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#1B5E4A")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#0B3D2E")}
              >
                Explore Shirts
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartItemId}
                style={{
                  display: "flex",
                  gap: 16,
                  paddingBottom: 20,
                  borderBottom: "1px solid rgba(0,0,0,0.06)",
                  animation: "fadeIn 0.3s ease",
                }}
              >
                {/* SVG Mini preview */}
                <div
                  style={{
                    width: 80,
                    height: 96,
                    background: `linear-gradient(135deg, ${item.swatch?.color || "#FFFFFF"} 0%, ${item.swatch?.accent || "#E8E4DF"} 100%)`,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(0,0,0,0.05)",
                    flexShrink: 0,
                  }}
                >
                  <ShirtSVG
                    color={item.swatch?.color === "#FFFFFF" ? "#FAFAFA" : item.swatch?.color}
                    accent={item.swatch?.accent || "#E8E4DF"}
                    size={65}
                  />
                </div>

                {/* Details */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <h4
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 15,
                          fontWeight: 600,
                          color: "#0A0A0A",
                          margin: 0,
                        }}
                      >
                        {item.name}
                      </h4>
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: 16,
                          fontWeight: 600,
                          color: "#0B3D2E",
                        }}
                      >
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: 12,
                        marginTop: 4,
                        fontSize: 11,
                        color: "#7A7A7A",
                        fontFamily: "'Jost', sans-serif",
                      }}
                    >
                      <span>Size: <strong>{item.size}</strong></span>
                      {item.swatch && <span>Color: <strong>{item.swatch.name}</strong></span>}
                    </div>
                  </div>

                  {/* Quantity & Delete */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid rgba(11, 61, 46, 0.2)",
                        borderRadius: 2,
                      }}
                    >
                      <button
                        onClick={() => updateQuantity(item.cartItemId, -1)}
                        style={{
                          background: "none",
                          border: "none",
                          width: 28,
                          height: 28,
                          cursor: "pointer",
                          color: "#0B3D2E",
                          fontSize: 14,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        -
                      </button>
                      <span
                        style={{
                          width: 28,
                          textAlign: "center",
                          fontSize: 12,
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 500,
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, 1)}
                        style={{
                          background: "none",
                          border: "none",
                          width: 28,
                          height: 28,
                          cursor: "pointer",
                          color: "#0B3D2E",
                          fontSize: 14,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#B44",
                        fontSize: 11,
                        fontFamily: "'Jost', sans-serif",
                        cursor: "pointer",
                        textDecoration: "underline",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && (
          <div
            style={{
              padding: "24px 28px",
              background: "#F9F7F4",
              borderTop: "1px solid rgba(11,61,46,0.08)",
            }}
          >
            {/* Promo box */}
            <div style={{ marginBottom: 16 }}>
              {appliedPromo ? (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "rgba(11, 61, 46, 0.08)",
                    padding: "8px 12px",
                    borderRadius: 2,
                    fontSize: 11,
                    fontFamily: "'Jost', sans-serif",
                  }}
                >
                  <span style={{ color: "#0B3D2E", fontWeight: 600 }}>
                    ✦ Code {appliedPromo.code} applied ({appliedPromo.discountPercent}% OFF)
                  </span>
                  <button
                    onClick={removePromo}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#A22",
                      cursor: "pointer",
                      fontSize: 11,
                      textDecoration: "underline",
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (promoInput) {
                      applyPromo(promoInput);
                      setPromoInput("");
                    }
                  }}
                  style={{ display: "flex", gap: 8 }}
                >
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try WELCOME10)"
                    style={{
                      flex: 1,
                      padding: "8px 12px",
                      fontSize: 12,
                      fontFamily: "'Jost', sans-serif",
                      border: "1px solid rgba(11, 61, 46, 0.2)",
                      borderRadius: 2,
                      outline: "none",
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      background: "#0B3D2E",
                      color: "#FFFFFF",
                      border: "none",
                      padding: "8px 16px",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontFamily: "'Jost', sans-serif",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Price breakdown */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                fontSize: 12,
                fontFamily: "'Jost', sans-serif",
                color: "#5A5A5A",
                marginBottom: 18,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal</span>
                <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", color: "#0B3D2E", fontWeight: 600 }}>
                  <span>Privilege Discount</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Bespoke Packaging & Shipping</span>
                <span>{remainingForFreeShip === 0 ? "Complimentary" : "₹450"}</span>
              </div>
              <div
                style={{
                  borderTop: "1px solid rgba(0,0,0,0.08)",
                  paddingTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#0A0A0A",
                }}
              >
                <span>Estimated Total</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "#0B3D2E" }}>
                  ₹{(cartTotal + (remainingForFreeShip === 0 ? 0 : 450)).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              style={{
                width: "100%",
                background: "#0B3D2E",
                color: "#FFFFFF",
                border: "none",
                padding: "16px",
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 14px rgba(11, 61, 46, 0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#1B5E4A";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#0B3D2E";
                e.currentTarget.style.transform = "none";
              }}
            >
              Proceed to Bespoke Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
