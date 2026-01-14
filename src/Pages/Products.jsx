



import React, { useContext, useState, useEffect } from "react";
import { ProductContext } from "../Context/ProductContext.jsx";
import { UserContext } from "../Context/UserContext.jsx";
import { ThemeContext } from "../Context/ThemeContext.jsx";
import { categories } from "../data/Categories.js";
import Card from "../Components/Card.jsx";

const Products = () => {
  const { productss } = useContext(ProductContext);
  const { user } = useContext(UserContext);
  const { darkMode } = useContext(ThemeContext);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (!selectedCategory || selectedCategory === "All") {
      // Show all products if "All" is selected
      setFilteredProducts(productss);
      return;
    }

    setFilteredProducts(
      productss.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      )
    );
  }, [selectedCategory, productss]);

  return (
    <div
      className={`p-6 transition-colors min-h-screen
        ${darkMode ? "bg-gray-900 text-amber-50" : "bg-amber-50 text-gray-900"}`}
    >
      <h2
        className={`text-2xl font-bold text-center mb-6 transition-colors
          ${darkMode ? "text-amber-400" : "text-red-600"}`}
      >
        Our Menu
      </h2>

      {/* CATEGORY IMAGES */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            className={`cursor-pointer rounded-xl overflow-hidden shadow transition-transform duration-300 hover:scale-105
              ${darkMode ? "bg-gray-800" : "bg-white"}`}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="h-32 w-full object-cover"
            />
            <p
              className={`text-center font-semibold py-2 transition-colors
                ${darkMode ? "text-amber-200" : "text-red-600"}`}
            >
              {cat.name}
            </p>
          </div>
        ))}
      </div>

      {/* PRODUCTS */}
      {filteredProducts.length > 0 ? (
        <>
          <h3
            className={`text-xl font-bold mb-4 text-center transition-colors
              ${darkMode ? "text-amber-300" : "text-red-700"}`}
          >
            {selectedCategory}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <p className="text-center col-span-full opacity-70">
          No products found in this category
        </p>
      )}
    </div>
  );
};

export default Products;

