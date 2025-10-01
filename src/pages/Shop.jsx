import React, { useMemo, useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS, CATEGORIES } from "../components/products.js";
import "../styles/shop.css";

const ALL_CATS = ["All", ...CATEGORIES];

function useClickAway(ref, onAway) {
  useEffect(() => {
    const h = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onAway();
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [ref, onAway]);
}

export default function Shop() {
  const [activeCat, setActiveCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("popular"); // popular | price-asc | price-desc | newest
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const withOrder = useMemo(
    () => PRODUCTS.map((p, i) => ({ order: i, ...p })),
    []
  );

  const filtered = useMemo(() => {
    let list = withOrder;

    if (activeCat !== "All") list = list.filter((p) => p.cat === activeCat);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(s));
    }

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "newest")
      list = [...list].sort(
        (a, b) => (b.addedAt ?? b.order) - (a.addedAt ?? a.order)
      );
    if (sort === "popular") list = [...list].sort((a, b) => a.order - b.order);

    return list;
  }, [withOrder, activeCat, q, sort]);

  const filterRef = useRef(null);
  const sortRef = useRef(null);
  useClickAway(filterRef, () => setShowFilter(false));
  useClickAway(sortRef, () => setShowSort(false));

  return (
    <>
      <Navbar />

      <main className="shop">
        <div className="shop-toolbar">
          <div className="toolbar-left">
            <button
              className="btn-pill"
              onClick={() => {
                setShowFilter((v) => !v);
                setShowSort(false);
              }}
              aria-expanded={showFilter}
              aria-controls="filter-dropdown"
            >
              <span className="icon">≡</span> Filter
            </button>

            <div
              id="filter-dropdown"
              className="dropdown"
              ref={filterRef}
              hidden={!showFilter}
            >
              <div className="dropdown-head">Categories</div>
              <div className="dropdown-list">
                {ALL_CATS.map((cat) => (
                  <button
                    key={cat}
                    className={`dropdown-item ${
                      activeCat === cat ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setActiveCat(cat);
                      setShowFilter(false);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="btn-pill"
              onClick={() => {
                setShowSort((v) => !v);
                setShowFilter(false);
              }}
              aria-expanded={showSort}
              aria-controls="sort-dropdown"
            >
              Sort <span className="caret">{showSort ? "▴" : "▾"}</span>
            </button>

            <div
              id="sort-dropdown"
              className="dropdown"
              ref={sortRef}
              hidden={!showSort}
            >
              <div className="dropdown-head">Sort by</div>
              <div className="dropdown-list">
                <button
                  className={`dropdown-item ${
                    sort === "popular" ? "is-active" : ""
                  }`}
                  onClick={() => {
                    setSort("popular");
                    setShowSort(false);
                  }}
                >
                  Most Popular
                </button>
                <button
                  className={`dropdown-item ${
                    sort === "price-asc" ? "is-active" : ""
                  }`}
                  onClick={() => {
                    setSort("price-asc");
                    setShowSort(false);
                  }}
                >
                  Price: Low To High
                </button>
                <button
                  className={`dropdown-item ${
                    sort === "price-desc" ? "is-active" : ""
                  }`}
                  onClick={() => {
                    setSort("price-desc");
                    setShowSort(false);
                  }}
                >
                  Price: High To Low
                </button>
                <button
                  className={`dropdown-item ${
                    sort === "newest" ? "is-active" : ""
                  }`}
                  onClick={() => {
                    setSort("newest");
                    setShowSort(false);
                  }}
                >
                  Newest Arrivals
                </button>
              </div>
            </div>
          </div>

          <div className="toolbar-search">
            <input
              className="search-input"
              placeholder="Seek unique..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </div>

        <header className="shop-header">
          <h1>{activeCat}</h1>
          <p className="muted">{filtered.length} items</p>
        </header>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No items found. Try a different category or search term.</p>
          </div>
        ) : (
          <section className="grid">
            {filtered.map((p) => (
              // Pass the whole product (includes id, img, name, price)
              <ProductCard key={p.id} {...p} />
            ))}
          </section>
        )}
      </main>
    </>
  );
}
