import React, { useMemo, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
// NOTE: Change this import to match your app's cart hook/path
// e.g., import { useCart } from "../hooks/useCart";
const useCart = () => ({ addToCart: () => {} }); // <-- fallback stub; replace with your real hook

/**
 * Product.jsx (fixed & clean)
 * ------------------------------------------------------------
 * - Displays products with price, description & stock
 * - Adds item to cart (quantity = 1 by default)
 * - Full checkout → invoice → inventory notify flow
 * - Keeps your original "post-payment" buttons with proper state checks
 * - Clear structure, no logic inside .map(), no hooks inside loops
 * - CSS classes are assumed to exist in global App.css
 */

const Product = ({
  products = [],

  // Optional external overrides (if you already have these in parent)
  onAddToCart, // (product) or (product, qty)
  onGenerateInvoice, // (orderId) => invoice
  onNotifyInventory, // (orderId)
}) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  /**
   * UI + checkout state machine
   * idle → checking_out → awaiting_payment → invoicing → notifying → done
   */
  const [status, setStatus] = useState("idle");
  const [orderId, setOrderId] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [err, setErr] = useState("");

  // ---------- Derived helpers ----------
  const normalize = useCallback((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    price: Number(p.price ?? 0),
    stock: Number(p.stock ?? p.stock_quantity ?? 0),
    category: p.category,
    sku: p.sku,
  }), []);

  const currency = useCallback((num) => {
    const n = Number(num ?? 0);
    return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
  }, []);

  const safeProducts = useMemo(
    () => products.map((p) => ({
      ...p,
      _stock: Number(p.stock ?? p.stock_quantity ?? 0),
      _price: Number(p.price ?? 0),
    })),
    [products]
  );

  // ---------- Actions ----------
  const handleAddToCart = useCallback(
    (p) => {
      const item = normalize(p);
      if (item.stock <= 0) return; // guard

      if (onAddToCart) {
        onAddToCart(item);
      } else if (addToCart) {
        addToCart(item, 1);
      }
      // Go to cart if you want; optional
      navigate("/cart");
    },
    [normalize, onAddToCart, addToCart, navigate]
  );

  const handleCheckout = useCallback(async () => {
    try {
      setErr("");
      setStatus("checking_out");

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ source: "sales-page" }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();

      setOrderId(data.orderId);
      setStatus("awaiting_payment");
      if (data.paymentUrl) window.open(data.paymentUrl, "_blank", "noopener,noreferrer");
    } catch (e) {
      setErr(e.message || "Checkout failed");
      setStatus("idle");
    }
  }, []);

  const handleGenerateInvoice = useCallback(async () => {
    if (!orderId) return;
    try {
      setErr("");
      setStatus("invoicing");

      if (onGenerateInvoice) {
        const doc = await onGenerateInvoice(orderId);
        setInvoice(doc);
        setStatus("notifying");
        return;
      }

      const res = await fetch(`/api/orders/${orderId}/invoice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setInvoice(data);
      setStatus("notifying");
    } catch (e) {
      setErr(e.message || "Invoice failed");
      setStatus("idle");
    }
  }, [orderId, onGenerateInvoice]);

  const handleNotifyInventory = useCallback(async () => {
    if (!orderId) return;
    try {
      setErr("");

      if (onNotifyInventory) {
        await onNotifyInventory(orderId);
        setStatus("done");
        return;
      }

      const res = await fetch("/api/inventory/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ orderId }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("done");
    } catch (e) {
      setErr(e.message || "Inventory update failed");
      setStatus("idle");
    }
  }, [orderId, onNotifyInventory]);

  // ---------- UI ----------
  return (
    <div className="products-wrapper">
      {/* Header + Checkout */}
      <div className="products-toolbar">
        <h3>Available Products</h3>
        <div className="toolbar-actions">
          <button className="btn" onClick={handleCheckout} disabled={status === "checking_out"}>
            {status === "checking_out" ? "Processing…" : "Checkout"}
          </button>
        </div>
      </div>

      {/* Products */}
      <div className="products-list">
        <div className="products-grid">
          {safeProducts.length ? (
            safeProducts.map((p) => (
              <div key={p.id} className="product-card">
                <div className="product-info">
                  <div className="product-head">
                    <h4 className="product-title" title={p.name}>{p.name}</h4>
                    <span className={`badge ${p._stock <= 0 ? "badge-red" : p._stock <= 5 ? "badge-yellow" : "badge-green"}`}>
                      {p._stock <= 0 ? "Out of stock" : p._stock <= 5 ? "Low Stock" : "In Stock"}
                    </span>
                  </div>

                  <div className="product-price">{currency(p._price)}</div>

                  {p.description && (
                    <div className="product-desc">{p.description}</div>
                  )}

                  <div className="product-meta">
                    <div><b>Stock:</b> {p._stock > 0 ? p._stock : "Out of stock"}</div>
                    {p.sku && <div><b>SKU:</b> {p.sku}</div>}
                  </div>

                  <button
                    onClick={() => handleAddToCart(p)}
                    disabled={p._stock === 0}
                    className="btn btn-primary w-100"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="empty">No products available.</p>
          )}
        </div>
      </div>

      {/* Post-payment actions */}
      <div className="post-actions">
        <div className="row">
          <button
            className="btn btn-emerald"
            onClick={handleGenerateInvoice}
            disabled={!orderId || status !== "awaiting_payment"}
          >
            Generate Invoice
          </button>
          <button
            className="btn btn-indigo"
            onClick={handleNotifyInventory}
            disabled={!orderId || status !== "notifying"}
          >
            Notify Inventory
          </button>
        </div>

        {invoice && (
          <div className="invoice">
            <pre className="code">{JSON.stringify(invoice, null, 2)}</pre>
          </div>
        )}

        {err && <div className="error">{err}</div>}
      </div>
    </div>
  );
};

Product.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object),
  onAddToCart: PropTypes.func,
  onGenerateInvoice: PropTypes.func,
  onNotifyInventory: PropTypes.func,
};

export default Product;
