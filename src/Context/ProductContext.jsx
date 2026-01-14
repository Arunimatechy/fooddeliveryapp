import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [productss, setProductss] = useState(
    JSON.parse(localStorage.getItem("productss")) || []
  );

  useEffect(() => {
    localStorage.setItem("productss", JSON.stringify(productss));
  }, [productss]);

  const addProduct = (data) => {
    if (!data?.name || !data?.price || !data?.category) return;

    setProductss((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...data,
      },
    ]);
  };

  const deleteProduct = (id) => {
    setProductss((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProduct = (id, updatedData) => {
    setProductss((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...updatedData } : p
      )
    );
  };

  return (
    <ProductContext.Provider
      value={{ productss, addProduct, deleteProduct, updateProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};
