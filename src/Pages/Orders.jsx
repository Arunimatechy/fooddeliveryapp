
import React, { useContext } from "react";
import { OrderContext } from "../Context/OrderContext";
import { UserContext } from "../Context/UserContext";
import { ThemeContext } from "../Context/ThemeContext";

const Orders = () => {
  const { orders, deleteOrder, updateOrderStatus } = useContext(OrderContext);
  const { user } = useContext(UserContext);
  const { darkMode } = useContext(ThemeContext);

  if (!user) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center transition-colors ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"
        }`}
      >
        <h2 className="text-xl font-semibold">Please login to view your orders</h2>
      </div>
    );
  }c

  const userOrders = user.isAdmin
    ? orders
    : orders.filter((order) => order.userId === user.id);

  if (userOrders.length === 0) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center transition-colors ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"
        }`}
      >
        <h2 className="text-xl font-semibold">No Orders Found</h2>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen px-4 py-10 transition-colors ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-amber-50 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-4xl font-bold mb-10 text-center ${
            darkMode ? "text-amber-400" : "text-red-600"
          }`}
        >
          {user.isAdmin ? "All Orders" : "My Orders"}
        </h2>

        {userOrders.map((order) => {
          const totalItems = order.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          return (
            <div
              key={order.id}
              className={`mb-10 rounded-2xl shadow-xl border overflow-hidden transition-colors ${
                darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"
              }`}
            >
              {/* HEADER */}
              <div
                className={`grid grid-cols-2 md:grid-cols-6 gap-4 p-6 text-sm font-semibold ${
                  darkMode ? "bg-gray-700" : "bg-red-600 text-amber-50"
                }`}
              >
                <div>
                  <p className="text-xs opacity-70">ORDER ID</p>
                  <p className="truncate">{order.id}</p>
                </div>
                <div>
                  <p className="text-xs opacity-70">TOTAL</p>
                  <p>₹{order.total}</p>
                </div>
                <div>
                  <p className="text-xs opacity-70">ITEMS</p>
                  <p>{totalItems}</p>
                </div>
                <div>
                  <p className="text-xs opacity-70">PAYMENT</p>
                  <p>{order.payment}</p>
                </div>
                <div>
                  <p className="text-xs opacity-70">DATE</p>
                  <p>{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs opacity-70">STATUS</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === "Pending"
                        ? "bg-yellow-400 text-black"
                        : order.status === "Preparing"
                        ? "bg-blue-500 text-white"
                        : "bg-green-600 text-white"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* ADMIN ACTIONS */}
              {user.isAdmin && (
                <div className="flex justify-end gap-3 px-6 pt-4 pb-2">
                  {order.status === "Pending" && (
                    <button
                      onClick={() => updateOrderStatus(order.id, "Preparing")}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition"
                    >
                      Mark Preparing
                    </button>
                  )}
                  {order.status === "Preparing" && (
                    <button
                      onClick={() => updateOrderStatus(order.id, "Delivered")}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition"
                    >
                      Mark Delivered
                    </button>
                  )}
                  <button
                    onClick={() => deleteOrder(order.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    Delete
                  </button>
                </div>
              )}

              {/* ITEMS */}
              <div className="divide-y divide-gray-300 dark:divide-gray-600">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 gap-4"
                  >
                    <div>
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-sm opacity-70">
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                    <div className="font-semibold text-lg">
                      ₹{item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div
                className={`px-6 py-4 flex justify-between font-semibold text-lg ${
                  darkMode ? "bg-gray-700" : "bg-amber-100"
                }`}
              >
                <span>Total Payable</span>
                <span className="text-amber-600 font-bold">₹{order.total}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;

