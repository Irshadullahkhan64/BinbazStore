import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-[#24180f] text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <Link to="/" className="flex items-center gap-3">

          {/* Round Store Picture */}
          <img
            src="/image.png"
            alt="BinBazStore Logo"
            className="w-14 h-14 rounded-full object-cover border-2 border-amber-400"
          />

          <div>
            <h1 className="text-2xl font-bold text-amber-300">
              BinBazStore
            </h1>

            <p className="text-xs text-gray-300">
              Premium Products • Fashion • Technology
            </p>
          </div>

        </Link>

        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-amber-300">
            Home
          </Link>

          <Link to="/cart" className="hover:text-amber-300">
            Cart ({totalItems})
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;