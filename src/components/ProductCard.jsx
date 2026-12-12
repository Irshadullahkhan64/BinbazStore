import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 border border-stone-200">

      <Link to={`/product/${product.id}`}>
        <div className="bg-stone-50 h-56 flex items-center justify-center p-4">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-contain hover:scale-105 transition duration-300"
          />
        </div>
      </Link>

      <div className="p-5">

        <p className="text-amber-600 text-sm font-semibold mb-2">
          {product.category}
        </p>

        <h3 className="text-lg font-bold text-slate-900 mb-2">
          {product.title}
        </h3>

        <p className="text-gray-500 text-sm mb-3">
          ⭐ {product.rating} / 5
        </p>

        <p className="text-xl font-bold text-amber-600 mb-4">
          ${product.price.toFixed(2)}
        </p>

        <Link
          to={`/product/${product.id}`}
          className="block text-center bg-slate-100 text-slate-800 py-2 rounded-lg mb-3 hover:bg-slate-200 transition"
        >
          View Details
        </Link>

        <button
          onClick={() =>
            dispatch({
              type: "ADD_TO_CART",
              payload: product
            })
          }
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;