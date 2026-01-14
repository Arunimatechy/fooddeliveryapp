// import { createContext, useEffect, useState } from "react";

// export const OrderContext = createContext();

// export const OrderProvider = ({ children }) => {
//   const [orders, setOrders] = useState(
//     JSON.parse(localStorage.getItem("orders")) || []
//   );

//   useEffect(() => {
//     localStorage.setItem("orders", JSON.stringify(orders));
//   }, [orders]);

//   const addOrder = (order) => {
//     setOrders([...orders, order]);
//   };


//   const deleteOrder = (id) => {
//     setOrders(orders.filter((order) => order.id !== id));
//   };

//   return (
//     <OrderContext.Provider value={{ orders, addOrder, deleteOrder }}>
//       {children}
//     </OrderContext.Provider>
//   );
// };


import { createContext, useEffect, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order) => {
    setOrders([...orders, { ...order, status: "Pending" }]);
  };

  const deleteOrder = (id) => {
    setOrders(orders.filter((order) => order.id !== id));
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  return (
    <OrderContext.Provider
      value={{ orders, addOrder, deleteOrder, updateOrderStatus }}
    >
      {children}
    </OrderContext.Provider>
  );
};
