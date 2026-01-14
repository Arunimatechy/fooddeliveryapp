import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "../Context/ProductContext.jsx";
import { UserContext } from "../Context/UserContext.jsx";
import { ThemeContext } from "../Context/ThemeContext.jsx";
import Card from "../Components/Card.jsx";

const ListPage = () => {
  const { productss } = useContext(ProductContext);
  const { user } = useContext(UserContext);
  const { darkMode } = useContext(ThemeContext);

  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setFiltered(productss);
  }, [productss]);

  useEffect(() => {
    let data = productss;

    if (query.trim()) {
      data = data.filter((x) =>
        x.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    // ✅ FIX: ignore "All"
    if (category && category !== "All") {
      data = data.filter((x) => x.category === category);
    }

    setFiltered(data);
  }, [query, category, productss]);

  return (
    <div
      className={`p-6 flex flex-col items-center min-h-screen transition-colors
        ${darkMode ? "bg-gray-900 text-amber-50" : "bg-amber-50 text-gray-900"}`}
    >
      <h1
        className={`text-3xl font-bold mb-4 transition-colors
          ${darkMode ? "text-amber-400" : "text-red-600"}`}
      >
        Product List
      </h1>

      <div className="flex gap-4 mb-4 flex-wrap justify-center">
        <input
          onInput={(e) => setQuery(e.target.value)}
          placeholder="Search product..."
          className={`p-2 rounded outline-none border transition-colors
            ${darkMode ? "bg-gray-800 border-gray-700 text-white" : "bg-amber-50 border-amber-200 text-gray-900"}`}
        />

        <select
          onChange={(e) => setCategory(e.target.value)}
          className={`p-2 rounded outline-none border transition-colors
            ${darkMode ? "bg-gray-800 border-gray-700 text-white" : "bg-amber-50 border-amber-200 text-gray-900"}`}
        >
          <option value="All">All</option>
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
          <option value="Grilled Chicken Sandwiches">
            Grilled Chicken Sandwiches
          </option>
          <option value="Healthy breakfast">Healthy breakfast</option>
        </select>
      </div>

      {filtered.length === 0 && (
        <h2 className="text-lg opacity-70">No Products Found</h2>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {filtered.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ListPage;
