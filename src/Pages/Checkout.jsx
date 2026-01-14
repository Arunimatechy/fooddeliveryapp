
import React, { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { OrderContext } from "../Context/OrderContext";
import { UserContext } from "../Context/UserContext";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { Cart, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);
  const { user } = useContext(UserContext);
  const { darkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  // ✅ TOTAL (supports extras)
  const total = Cart.reduce((acc, item) => {
  let itemTotal = Number(item.price) || 0;

  if (Array.isArray(item.selectedOptions)) {
    item.selectedOptions.forEach((opt) => {
      itemTotal += Number(opt.price) || 0;
    });
  }

  return acc + itemTotal * Number(item.quantity || 1);
}, 0);


  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phonenumber: "",
    payment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ PLACE ORDER (WORKING)
  const placeOrder = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode ||
      !form.phonenumber ||
      !form.payment
    ) {
      alert("Please fill all fields");
      return;
    }

    if (!user) {
      alert("Please login to place an order");
      return;
    }

    if (Cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const order = {
      id: Date.now(),
      userId: user.id,
      username: user.username,
      items: Cart,
      total,
      payment: form.payment,
      ...form,
      status: "Pending",
      date: new Date().toISOString(),
    };

    addOrder(order);
    clearCart();
    navigate("/success");
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-colors
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"}`}
    >
      <form
        onSubmit={placeOrder}
        className={`w-full max-w-2xl p-8 md:p-10 rounded-2xl shadow-xl border transition-colors
        ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}
      >
        <h2
          className={`text-3xl font-bold mb-8 text-center
          ${darkMode ? "text-amber-400" : "text-red-600"}`}
        >
          Delivery Address
        </h2>

        {/* NAME + PHONE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className={`w-full p-4 rounded-lg border outline-none transition
            ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-amber-400"
              : "border-gray-300 focus:ring-2 focus:ring-red-600"}`}
          />

          <input
            type="text"
            name="phonenumber"
            placeholder="Phone Number"
            value={form.phonenumber}
            onChange={handleChange}
            className={`w-full p-4 rounded-lg border outline-none transition
            ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-amber-400"
              : "border-gray-300 focus:ring-2 focus:ring-red-600"}`}
          />
        </div>

        {/* ADDRESS */}
        <textarea
          name="address"
          placeholder="Full Address"
          value={form.address}
          onChange={handleChange}
          rows="3"
          className={`w-full mb-6 p-4 rounded-lg border outline-none resize-none transition
          ${darkMode
            ? "bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-amber-400"
            : "border-gray-300 focus:ring-2 focus:ring-red-600"}`}
        />

        {/* CITY / STATE / PIN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className={`p-4 rounded-lg border outline-none transition
            ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-amber-400"
              : "border-gray-300 focus:ring-2 focus:ring-red-600"}`}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
            className={`p-4 rounded-lg border outline-none transition
            ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-amber-400"
              : "border-gray-300 focus:ring-2 focus:ring-red-600"}`}
          />

          <input
            type="number"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={handleChange}
            className={`p-4 rounded-lg border outline-none transition
            ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-amber-400"
              : "border-gray-300 focus:ring-2 focus:ring-red-600"}`}
          />
        </div>

        {/* PAYMENT */}
        <div className="mt-6 border-t pt-6">
          <h3
            className={`text-lg font-semibold mb-4
            ${darkMode ? "text-amber-400" : "text-red-600"}`}
          >
            Payment Method
          </h3>

          <div className="flex flex-col md:flex-row gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={form.payment === "COD"}
                onChange={handleChange}
                className="accent-amber-500"
              />
              Cash on Delivery
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={form.payment === "UPI"}
                onChange={handleChange}
                className="accent-amber-500"
              />
              UPI / Online Payment
            </label>
          </div>
        </div>

        {/* TOTAL */}
        <div className="mt-8 flex justify-between items-center text-xl font-bold">
          <span>Total Amount</span>
          <span className="text-amber-500">₹{total}</span>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className={`mt-6 w-full py-4 rounded-xl font-semibold text-lg transition
          ${darkMode
            ? "bg-amber-500 hover:bg-amber-400 text-gray-900"
            : "bg-red-600 hover:bg-red-500 text-amber-50"}`}
        >
          PLACE ORDER
        </button>
      </form>
    </div>
  );
};

export default Checkout;
