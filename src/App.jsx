import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail"; // ✅ Product detail page

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Shop page */}
        <Route path="/shop" element={<Shop />} />

        {/* Individual product detail */}
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* Fallback to Home if no match */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
