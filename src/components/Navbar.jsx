import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          {/* Left: hamburger */}
          <button
            className="hamburger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span></span><span></span><span></span>
          </button>

          {/* Center: brand wordmark */}
          <Link to="/" className="brand brand-center" aria-label="Urban Artisans – Home">
            <span className="brand-word">
              <span className="brand-urban">Urban</span>
              <span className="brand-gap"> </span>
              <span className="brand-artisans">Artisans</span>
            </span>
            <span className="brand-dot" aria-hidden="true"></span>
          </Link>

          {/* Right: actions */}
          <div className="nav-actions">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop All</Link>
            <button className="cart" aria-label="Cart"></button>
          </div>
        </div>
      </nav>

      {/* Drawer */}
      <div className={`overlay ${open ? "show" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "open" : ""}`}>
        <div className="drawer-head">
          <span>Menu</span>
          <button className="close" onClick={() => setOpen(false)} aria-label="Close menu">×</button>
        </div>
        <nav className="drawer-nav" onClick={() => setOpen(false)}>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop All</Link>
          <Link to="/shop">Jewelry</Link>
          <Link to="/shop">Home Decor</Link>
          <Link to="/shop">Clothing</Link>
          <Link to="/shop">Accessories</Link>
        </nav>
      </aside>
    </>
  );
}

