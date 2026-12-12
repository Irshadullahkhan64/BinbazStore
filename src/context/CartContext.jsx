import { createContext, useReducer, useEffect } from "react";

export const CartContext = createContext();

const initialCart = () => {
  try {
    return JSON.parse(localStorage.getItem("binbaz-cart")) || [];
  } catch {
    return [];
  }
};

function cartReducer(state, action) {
  switch (action.type) {

    case "ADD_TO_CART": {
      const existing = state.find(
        item => item.id === action.payload.id
      );

      if (existing) {
        return state.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...state,
        { ...action.payload, quantity: 1 }
      ];
    }

    case "UPDATE_QUANTITY":
      if (action.payload.quantity <= 0) {
        return state.filter(
          item => item.id !== action.payload.id
        );
      }

      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

    case "REMOVE_FROM_CART":
      return state.filter(
        item => item.id !== action.payload
      );

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    undefined,
    initialCart
  );

  useEffect(() => {
    localStorage.setItem("binbaz-cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}