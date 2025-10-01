// src/pages/Home.jsx
import React from "react";
import Navbar from "../components/Navbar.jsx";
import CategorySection from "../components/CategorySection.jsx";
import Footer from "../components/Footer.jsx";
import { PRODUCTS } from "../components/products.js"; // ✅ import products
import "../styles/hero.css";
import "../styles/section.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-inner">
          <h1>Your next great find, found</h1>
          <div className="search-wrap">
            <input placeholder="Seek unique..." aria-label="search" />
            <button aria-label="search">🔍</button>
          </div>
        </div>
      </section>
      
      <CategorySection
        title="Home Decor"
        bg="var(--sage-green)"
        products={PRODUCTS.filter((p) => p.cat === "Home Decor").slice(0, 4)}
      />

      <CategorySection
        title="Accessories"
        bg="var(--clay-beige)"
        products={PRODUCTS.filter((p) => p.cat === "Accessories").slice(0, 4)}
      />

      <CategorySection
        title="Jewelry"
        bg="var(--sage-green)"
        products={PRODUCTS.filter((p) => p.cat === "Jewelry").slice(0, 4)}
      />

      <CategorySection
        title="Clothing"
        bg="var(--clay-beige)"
        products={PRODUCTS.filter((p) => p.cat === "Clothing").slice(0, 4)}
      />

      <Footer />
    </>
  );
}
