



// import { createContext, useEffect, useState, useContext } from "react";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { CartContext } from "./CartContext.jsx";

// export const UserContext = createContext();

// export const UserProvider = ({ children }) => {
//   const navigate = useNavigate();
//   const { clearCart } = useContext(CartContext);

//   // Users list stored in "userss" in localStorage
//   const [userss, setUserss] = useState(
//     JSON.parse(localStorage.getItem("userss")) || []
//   );

//   // Logged-in user stored in "user" in localStorage
//   const [user, setUser] = useState(
//     JSON.parse(localStorage.getItem("user")) || null
//   );

//   // Save userss list to localStorage
//   useEffect(() => {
//     localStorage.setItem("userss", JSON.stringify(userss));
//   }, [userss]);

//   // Save logged-in user to localStorage
//   useEffect(() => {
//     localStorage.setItem("user", JSON.stringify(user));
//   }, [user]);

//   // Logout function
//   const logout = () => {
//     setUser(null);
//     clearCart();
//     navigate("/");
//     toast.success("Logged out");
//   };

//   // Register new user
//   const registerUsers = (data) => {
//     setUserss((prev) => [
//       ...prev,
//       { id: Date.now(), ...data, isAdmin: false },
//     ]);
//     toast.success("Registered Successfully");
//     navigate("/login");
//   };

//   // Login user
//   const loginUser = (data) => {
//     const exist = userss.find((x) => x.email === data.email);
//     if (!exist) return toast.error("User not found");

//     if (exist.password === data.password) {
//       setUser(exist);
//       toast.success("Login successful");
//       navigate("/");
//     } else {
//       toast.error("Invalid credentials");
//     }
//   };

//   return (
//     <UserContext.Provider
//       value={{ registerUsers, loginUser, user, logout, userss }}
//     >
//       {children}
//     </UserContext.Provider>
//   );
// };
import { createContext, useEffect, useState, useContext } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const navigate = useNavigate();
  const { clearCart } = useContext(CartContext);

  const [userss, setUserss] = useState(
    JSON.parse(localStorage.getItem("userss")) || []
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  useEffect(() => {
    const adminExists = userss.some((u) => u.isAdmin);
    if (!adminExists) {
      const admin = {
        id: crypto.randomUUID(),
        username: "Admin",
        email: "admin@example.com",
        password: "admin123",
        isAdmin: true,
      };
      setUserss((prev) => [...prev, admin]);
    }
  }, [userss]);

  useEffect(() => {
    localStorage.setItem("userss", JSON.stringify(userss));
  }, [userss]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const logout = () => {
    setUser(null);
    clearCart();
    navigate("/");
    toast.success("Logged out");
  };

  const registerUsers = (data) => {
    setUserss((prev) => [
      ...prev,
      { id: crypto.randomUUID(), ...data, isAdmin: false },
    ]);
    toast.success("Registered Successfully");
    navigate("/login");
  };

  const loginUser = (data) => {
    const exist = userss.find((x) => x.email === data.email);
    if (!exist) return toast.error("User not found");

    if (exist.password === data.password) {
      setUser(exist);
      toast.success("Login successful");
      navigate("/");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <UserContext.Provider
      value={{ registerUsers, loginUser, user, logout, userss }}
    >
      {children}
    </UserContext.Provider>
  );
};
