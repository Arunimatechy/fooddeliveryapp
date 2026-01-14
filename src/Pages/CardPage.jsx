
import React, { useContext } from "react";
import { ProductContext } from "../Context/ProductContext.jsx";
import Card from "../Components/Card.jsx";

const CardPage = () => {
  const { productss } = useContext(ProductContext);

  return (
    <div className="p-6 bg-amber-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-5 text-red-600">All Products</h1>
      <div className="flex flex-wrap gap-6">
        {productss.length > 0 ? (
          productss.map((p) => <Card key={p.id} product={p} />)
        ) : (
          <p className="text-gray-700">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default CardPage;
