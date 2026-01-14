import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { ThemeContext } from "../Context/ThemeContext";

const OrderSuccess = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 transition-colors ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"
      }`}
    >
      <div
        className={`max-w-md w-full shadow-xl rounded-2xl p-10 text-center transition-colors ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        <FaCheckCircle className="text-amber-500 text-7xl mx-auto mb-6" />
        <h1
          className={`text-3xl font-bold mb-3 ${
            darkMode ? "text-amber-400" : "text-gray-900"
          }`}
        >
          Order Placed Successfully!
        </h1>
        <p className={`text-sm mb-8 opacity-70 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
          Your order has been placed and is being processed. Thank you for choosing us!
        </p>

        <Link
          to="/orders"
          className={`inline-block w-full py-3 rounded-lg font-semibold text-lg transition-colors ${
            darkMode
              ? "bg-amber-500 hover:bg-amber-400 text-gray-900"
              : "bg-red-600 hover:bg-red-500 text-white"
          }`}
        >
          View My Orders
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;


