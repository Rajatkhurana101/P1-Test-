// src/pages/ProductDetail.jsx
import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../components/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) return <div className="p-6">Product not found</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10">
      {/* Left: Image */}
      <div>
        <img
          src={product.img}
          alt={product.name}
          className="rounded-2xl shadow-md"
        />
      </div>

      {/* Right: Info */}
      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-xl text-gray-700 mt-2">${product.price}</p>

        <div className="flex items-center gap-3 mt-4">
          <button className="px-4 py-2 border rounded-xl">-</button>
          <span>1</span>
          <button className="px-4 py-2 border rounded-xl">+</button>
        </div>

        <button className="mt-5 bg-black text-white px-6 py-3 rounded-xl">
          Add to Cart
        </button>

        <h2 className="mt-6 text-lg font-semibold">About this item</h2>
        <p className="text-gray-600 mt-2">
          A beautifully handcrafted {product.name}. Perfect for home or gifting.
        </p>

        <Link to="/" className="inline-block mt-6 text-blue-600">
          ← Back to Shop
        </Link>
      </div>
    </div>
  );
}
