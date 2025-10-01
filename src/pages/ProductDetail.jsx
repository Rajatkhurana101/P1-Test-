// src/pages/ProductDetail.jsx
import { useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../components/products.js";
import "../styles/product.css"; // ✅ new stylesheet

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => PRODUCTS.find(p => p.id === id), [id]);

  const [qty, setQty] = useState(1);
  const [option, setOption] = useState(""); // e.g., length/size if you add it later

  if (!product) {
    return (
      <div className="pd">
        <p className="pd-notfound">Product not found.</p>
        <button className="link" onClick={() => navigate(-1)}>← Go back</button>
      </div>
    );
  }

  const price = Number(product.price) || 0;
  const about =
    product.about ||
    `This ${product.cat?.toLowerCase() || "handmade"} item is crafted with care.`;
  const details = product.details || [
    "Handcrafted by an artisan",
    `Category: ${product.cat || "—"}`,
    "Natural oil/wax finish",
  ];

  return (
    <div className="pd">
      {/* Top search bar space is covered by your Navbar */}

      {/* Breadcrumb */}
      <nav className="pd-breadcrumb">
        <Link to="/" className="link">Home</Link>
        <span>/</span>
        <Link to="/shop" className="link">Shop</Link>
        <span>/</span>
        <span className="muted">{product.name}</span>
      </nav>

      <div className="pd-grid">
        {/* Left: Large image */}
        <div className="pd-imgcard">
          <img src={product.img} alt={product.name} className="pd-img" />
        </div>

        {/* Right: Info panel */}
        <div className="pd-panel">
          <div className="pd-titlebar">
            <h1 className="pd-title">{product.name}</h1>
            <div className="pd-price">${price}</div>
          </div>

          {/* Optional selector like “SELECT LENGTH” */}
          {/* Show only if your product provides options later */}
          {Array.isArray(product.options) && product.options.length > 0 && (
            <div className="pd-control">
              <label className="pd-label">Select option</label>
              <div className="pd-selectwrap">
                <select
                  className="pd-select"
                  value={option}
                  onChange={(e) => setOption(e.target.value)}
                >
                  <option value="" disabled>
                    Choose…
                  </option>
                  {product.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <span className="pd-caret">▾</span>
              </div>
            </div>
          )}

          {/* Qty + Add to cart */}
          <div className="pd-actionrow">
            <div className="pd-qty">
              <button
                className="pd-qtybtn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                –
              </button>
              <div className="pd-qtyval">{qty}</div>
              <button
                className="pd-qtybtn"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              className="pd-add"
              onClick={() => {
                // hook this to your cart later
                alert(`Added ${qty} × ${product.name}`);
              }}
            >
              ADD TO CART
            </button>
          </div>

          <hr className="pd-divider" />

          <section className="pd-section">
            <h2 className="pd-h2">About this item</h2>
            <p className="pd-copy">{about}</p>
          </section>

          <section className="pd-section">
            <h3 className="pd-h3">Item detail</h3>
            <ul className="pd-list">
              {details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
