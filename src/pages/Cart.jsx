import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-6">

        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mb-6">
          Discover something special at BinbazStore.
        </p>

        <Link
          to="/"
          className="bg-amber-500 text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-amber-600"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 px-6 py-10">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Your Shopping Cart
        </h1>

        {cart.map(item => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-5 mb-5 flex flex-col sm:flex-row items-center gap-6"
          >

            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-28 h-28 object-contain"
            />

            <div className="flex-1 text-center sm:text-left">

              <p className="text-amber-600 text-sm font-semibold">
                {item.category}
              </p>

              <h3 className="text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="text-green-600 font-bold mt-2">
                ${item.price.toFixed(2)}
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">

                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: {
                        id: item.id,
                        quantity: item.quantity - 1
                      }
                    })
                  }
                  className="bg-stone-200 px-4 py-2 rounded-lg hover:bg-stone-300"
                >
                  -
                </button>

                <span className="font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: {
                        id: item.id,
                        quantity: item.quantity + 1
                      }
                    })
                  }
                  className="bg-stone-200 px-4 py-2 rounded-lg hover:bg-stone-300"
                >
                  +
                </button>

              </div>

            </div>

            <div className="text-center">

              <p className="font-bold text-slate-900 mb-3">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_CART",
                    payload: item.id
                  })
                }
                className="bg-slate-800 text-white px-5 py-2 rounded-lg hover:bg-slate-950 transition"
              >
                Remove
              </button>

            </div>

          </div>
        ))}

        <div className="bg-slate-900 text-white rounded-2xl p-7 text-right">

          <p className="text-gray-300 mb-2">
            Total Amount
          </p>

          <h2 className="text-3xl font-bold text-amber-400 mb-5">
            ${totalPrice.toFixed(2)}
          </h2>

          <Link
            to="/"
            className="inline-block bg-amber-500 text-slate-900 px-7 py-3 rounded-lg font-bold hover:bg-amber-600"
          >
            Continue Shopping
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Cart;