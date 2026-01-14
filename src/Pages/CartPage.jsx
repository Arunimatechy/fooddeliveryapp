


import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { ThemeContext } from "../Context/ThemeContext";
import { EXTRA_OPTIONS } from "../data/ExtraOptions";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const navigate = useNavigate();
  const { Cart, addtoCart, removeFromCart, updateExtras } =
    useContext(CartContext);
  const { darkMode } = useContext(ThemeContext);

  // ✅ always convert to number (fix total bug)
  const toNum = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  const calcItemUnitTotal = (item) => {
    const base = toNum(item.price);
    const extras = (item.selectedOptions || []).reduce(
      (sum, o) => sum + toNum(o.price),
      0
    );
    return base + extras; // ✅ per 1 quantity
  };

  const total = Cart.reduce((acc, item) => {
    return acc + calcItemUnitTotal(item) * toNum(item.quantity || 1);
  }, 0);

  if (Cart.length === 0) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center text-2xl font-semibold
          ${darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"}`}
      >
        🛒 Your cart is empty
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen p-6 transition-colors
        ${darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"}`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT – CART ITEMS */}
        <div
          className={`lg:col-span-2 rounded-2xl p-4 shadow-lg transition-colors
            ${darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-amber-200"}`}
        >
          {Cart.map((item) => {
            const unitTotal = calcItemUnitTotal(item);
            const lineTotal = unitTotal * toNum(item.quantity || 1);

            return (
              <div
                key={item.id}
                className={`rounded-xl p-4 mb-4 border transition-colors
                  ${darkMode ? "border-gray-700 bg-gray-900/40" : "border-amber-200 bg-amber-50"}`}
              >
                <div className="flex gap-4 items-start">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold">{item.title}</h3>

                    {!!(item.selectedOptions?.length) && (
                      <p className={`text-xs mt-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                        Extras: {item.selectedOptions.map((o) => o.name).join(", ")}
                      </p>
                    )}

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => removeFromCart(item)}
                        className={`px-3 py-1 rounded-lg font-bold transition
                          ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-amber-100 hover:bg-amber-200"}`}
                      >
                        -
                      </button>

                      <span className="min-w-[24px] text-center">{item.quantity}</span>

                      <button
                        onClick={() => addtoCart(item)}
                        className={`px-3 py-1 rounded-lg font-bold transition
                          ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-amber-100 hover:bg-amber-200"}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold">₹{lineTotal}</p>
                    <p className={`text-xs mt-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                      (₹{unitTotal} each)
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT – EXTRA OPTIONS */}
        <div
          className={`rounded-2xl p-4 shadow-lg transition-colors
            ${darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-amber-200"}`}
        >
          <h2 className="text-xl font-bold mb-3">Customize</h2>

          {Cart.map((item) => {
            const extrasList = EXTRA_OPTIONS[item.category] || [];

            return (
              <div key={item.id} className="mb-6">
                <h3 className={`font-semibold mb-2 ${darkMode ? "text-amber-300" : "text-red-700"}`}>
                  {item.title}
                </h3>

                {extrasList.length === 0 ? (
                  <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                    No extras for this category.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {extrasList.map((opt) => {
                      const checked = (item.selectedOptions || []).some(
                        (o) => o.name === opt.name
                      );

                      return (
                        <label
                          key={opt.name}
                          className={`flex justify-between items-center text-sm rounded-lg px-3 py-2 transition-colors cursor-pointer
                            ${darkMode ? "bg-gray-900/40 hover:bg-gray-900/60" : "bg-amber-50 hover:bg-amber-100"}`}
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => updateExtras(item.id, opt)}
                              className="accent-amber-500"
                            />
                            {opt.name}
                          </span>
                          <span className="font-semibold">₹{toNum(opt.price)}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <hr className={`my-4 ${darkMode ? "border-gray-700" : "border-amber-200"}`} />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-red-600">₹{total}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className={`w-full mt-4 py-3 rounded-xl font-semibold transition
              ${darkMode ? "bg-amber-500 hover:bg-amber-400 text-gray-900" : "bg-red-600 hover:bg-red-500 text-amber-50"}`}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
