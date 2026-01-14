import React, { useContext, useState } from "react";
import { ProductContext } from "../Context/ProductContext.jsx";
import { UserContext } from "../Context/UserContext.jsx";
import { ThemeContext } from "../Context/ThemeContext.jsx";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const { user } = useContext(UserContext);
  const { addProduct } = useContext(ProductContext);
  const { darkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
    category: "",
  });

  const handleInput = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitProduct = (e) => {
    e.preventDefault();
    if (
      !form.title ||
      !form.price ||
      !form.image ||
      !form.description ||
      !form.category
    )
      return toast.error("Fill all fields");

    addProduct(form);
    toast.success("Product added!");
    setForm({ title: "", price: "", image: "", description: "", category: "" });
    navigate("/products");
  };

  if (!user?.isAdmin)
    return (
      <p className="text-center mt-10 text-red-600 font-semibold">
        Only Admin can add products.
      </p>
    );

  return (
    <div
      className={`flex justify-center items-center min-h-screen transition-colors
        ${darkMode ? "bg-burgundy-dark" : "bg-amber-50"}`}
    >
      <form
        onSubmit={submitProduct}
        className={`p-6 rounded-xl shadow-lg flex flex-col gap-3 w-full max-w-lg transition-colors
          ${darkMode ? "bg-brown-dark text-amber-100" : "bg-red-50 text-gray-900"}`}
      >
        <h1
          className={`text-2xl font-bold text-center mb-4 transition-colors
            ${darkMode ? "text-amber-300" : "text-red-600"}`}
        >
          Add Product
        </h1>

        <input
          name="title"
          type="text"
          value={form.title}
          placeholder="Title"
          onChange={handleInput}
          className={`border border-amber-400 p-2 rounded focus:outline-none focus:ring-2
            ${darkMode ? "focus:ring-amber-300 bg-burgundy-dark text-amber-100 border-amber-600" : "focus:ring-amber-400"}`}
        />
        <input
          name="price"
          value={form.price}
          placeholder="Price"
          onChange={handleInput}
          className={`border border-amber-400 p-2 rounded focus:outline-none focus:ring-2
            ${darkMode ? "focus:ring-amber-300 bg-burgundy-dark text-amber-100 border-amber-600" : "focus:ring-amber-400"}`}
        />
        <input
          name="image"
          type="text"
          value={form.image}
          placeholder="Image URL"
          onChange={handleInput}
          className={`border border-amber-400 p-2 rounded focus:outline-none focus:ring-2
            ${darkMode ? "focus:ring-amber-300 bg-burgundy-dark text-amber-100 border-amber-600" : "focus:ring-amber-400"}`}
        />
        <select
          name="category"
          value={form.category}
          onChange={handleInput}
          className={`border border-amber-400 p-2 rounded focus:outline-none focus:ring-2
            ${darkMode ? "focus:ring-amber-300 bg-burgundy-dark text-amber-100 border-amber-600" : "focus:ring-amber-400"}`}
        >
          <option value="">Select Category</option>
          <option value="Mozzarella Burger">Mozzarella Burger</option>
          <option value="Whopper">Whopper</option>
          <option value="Royal Selection">Royal Selection</option>
          <option value="Chicken">Chicken</option>
          <option value="Beef">Beef</option>
          <option value="Veg Burgers">Veg Burgers</option>
          <option value="Salads & Veggies">Salads & Veggies</option>
          <option value="Sweet Treats">Sweet Treats</option>
          <option value="Beverages">Beverages</option>
          <option value="Sides">Sides</option>
          <option value="Grilled Chicken Sandwiches">Grilled Chicken Sandwiches</option>
          <option value="Healthy breakfast">Healthy breakfast</option>
        </select>

        {form.category && (
    <span className="self-start bg-amber-500 text-red-900 px-3 py-1 rounded-full text-sm font-semibold">
      {form.category}
    </span>
  )}
        <textarea
          name="description"
          value={form.description}
          placeholder="Description"
          onChange={handleInput}
          className={`border border-amber-400 p-2 rounded focus:outline-none focus:ring-2
            ${darkMode ? "focus:ring-amber-300 bg-burgundy-dark text-amber-100 border-amber-600" : "focus:ring-amber-400"}`}
        />

        <button
          className={`py-2 rounded transition-colors font-semibold
            ${darkMode ? "bg-amber-500 text-burgundy-dark hover:bg-amber-400" : "bg-red-600 text-amber-50 hover:bg-red-700"}`}
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
