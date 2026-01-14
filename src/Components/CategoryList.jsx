import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

const CategoryList = ({ setSelectedCategory }) => {
  const { darkMode } = useContext(ThemeContext);

  const categories = [
    {name:"All",image:"/images/all.jpg"},
    { name: "Mozzarella Burger", image: "/images/mozzarella.jpg" },
    { name: "Whopper", image: "/images/whopper.jpg" },
    { name: "Royal Selection", image: "/images/royal.jpg" },
    { name: "Chicken", image: "/images/chicken.jpg" },
    { name: "Beef", image: "/images/beef.jpg" },
    { name: "Veg Burgers", image: "/images/veg.jpg" },
    { name: "Salads & Veggies", image: "/images/salad.jpg" },
    { name: "Sweet Treats", image: "/images/sweet.jpg" },
    { name: "Beverages", image: "/images/beverage.jpg" },
    { name: "Sides", image: "/images/sides.jpg" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 my-6">
      {categories.map((cat) => (
        <div
          key={cat.name}
          onClick={() => setSelectedCategory(cat.name)}
          className={`cursor-pointer rounded-xl overflow-hidden shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300 ${
            darkMode ? "bg-gray-800" : "bg-amber-50"
          }`}
        >
          <img
            src={cat.image}
            alt={cat.name}
            className="h-32 w-full object-cover rounded-t-xl"
          />
          <p
            className={`text-center font-semibold py-2 ${
              darkMode ? "text-amber-400" : "text-red-600"
            }`}
          >
            {cat.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;



