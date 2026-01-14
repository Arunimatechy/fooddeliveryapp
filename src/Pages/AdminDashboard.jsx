import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-r from-red-500 to-amber-500">
      <h1 className="text-4xl font-extrabold text-white mb-8">
        Admin Dashboard
      </h1>

      <div className="flex flex-col gap-4">
        <Link
          to="/admin/add"
          className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-amber-100 transition"
        >
          Add Product
        </Link>

        <Link
          to="/"
          className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-amber-100 transition"
        >
          View Products
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;


