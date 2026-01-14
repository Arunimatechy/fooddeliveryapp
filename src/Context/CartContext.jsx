import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [cartlength, setCartlength] = useState(0);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartlength(cart.reduce((a, b) => a + b.quantity, 0));
  }, [cart]);

  const addtoCart = (product) => {
    const exist = cart.find((x) => x.id === product.id);

    if (!exist) {
      setCart([...cart, { ...product, quantity: 1, selectedOptions: [] }]);
    } else {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    }
  };

  const removeFromCart = (product) => {
    const exist = cart.find((x) => x.id === product.id);

    if (exist.quantity > 1) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    } else {
      setCart(cart.filter((x) => x.id !== product.id));
    }
  };

  const updateExtras = (id, option) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const exists = item.selectedOptions.find(
          (o) => o.name === option.name
        );

        return {
          ...item,
          selectedOptions: exists
            ? item.selectedOptions.filter((o) => o.name !== option.name)
            : [...item.selectedOptions, option],
        };
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        Cart: cart, // ✅ FIX — alias so CartPage works
        addtoCart,
        removeFromCart,
        updateExtras,
        clearCart,
        cartlength,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
