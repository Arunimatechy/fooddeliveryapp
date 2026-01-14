import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./Components/Navbar";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminPath from "./Components/AdminPath";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Products from "./Pages/Products";
import CartPage from "./Pages/CartPage";
import Checkout from "./Pages/Checkout";
import OrderSuccess from "./Pages/OrderSuccess";
import Orders from "./Pages/Orders";
import AdminDashboard from "./Pages/AdminDashboard";
import AddProduct from "./Pages/AddProduct";
import Items from "./Pages/Items";

const App = () => {
  return (
    <>
      <Navbar />
      <Toaster position="top-right" />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Protected */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Admin (Login + Role Protected) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPath>
                <AdminDashboard />
              </AdminPath>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add"
          element={
            <ProtectedRoute>
              <AdminPath>
                <AddProduct />
              </AdminPath>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute>
              <AdminPath>
                <Orders />
              </AdminPath>
            </ProtectedRoute>
          }
        />
        <Route path="/items" element={<Items />} />
      </Routes>
    </>
  );
};

export default App;


