// import React, { useContext, useState, useEffect } from "react";
// import { ProductContext } from "../Context/ProductContext.jsx";
// import { CartContext } from "../Context/CartContext.jsx";
// import { UserContext } from "../Context/UserContext.jsx";
// import { ThemeContext } from "../Context/ThemeContext.jsx";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import {
//   FaStar,
//   FaRegStar,
//   FaHeart,
//   FaRegHeart,
//   FaShareAlt,
// } from "react-icons/fa";

// const Card = ({ product }) => {
//   const navigate = useNavigate();

//   // ✅ SAFETY GUARD
//   if (!product) return null;

//   const { deleteProduct, updateProduct } = useContext(ProductContext);
//   const { addtoCart, removeFromCart, Cart = [] } = useContext(CartContext);
//   const { user } = useContext(UserContext);
//   const { darkMode } = useContext(ThemeContext);

//   const [qty, setQty] = useState(0);
//   const [isEditing, setIsEditing] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [form, setForm] = useState(product);

//   // ✅ Sync form if product changes
//   useEffect(() => {
//     setForm(product);
//   }, [product]);

//   const rating = product.rating ?? 5;
//   const reviews = product.reviews ?? 4;

//   // ✅ SAFE Cart lookup
//   useEffect(() => {
//     const item = Cart.find((x) => x.id === product.id);
//     setQty(item?.quantity || 0);
//   }, [Cart, product.id]);

//   const handleInput = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleUpdate = () => {
//     updateProduct(product.id, form);
//     setIsEditing(false);
//     toast.success("Product updated");
//   };

//   const handleAddToCart = () => {
//     if (!user) {
//       toast.error("Please login first");
//       navigate("/login");
//       return;
//     }
//     addtoCart(product);
//   };

//   const handleRemoveFromCart = () => {
//     if (!user) {
//       toast.error("Please login first");
//       navigate("/login");
//       return;
//     }
//     removeFromCart(product);
//   };

//   const handleShare = () => {
//     if (navigator.share) {
//       navigator.share({
//         title: product.title || product.name,
//         text: product.description,
//         url: window.location.href,
//       });
//     } else {
//       toast.error("Sharing not supported");
//     }
//   };

//   const renderStars = () =>
//     [...Array(5)].map((_, i) =>
//       i < rating ? (
//         <FaStar key={i} className="text-yellow-400" />
//       ) : (
//         <FaRegStar key={i} className="text-yellow-400" />
//       )
//     );

//   return (
//     <div
//       className={`w-full p-4 rounded-xl shadow-md transition-all duration-300
//         ${
//           darkMode
//             ? "bg-gray-800 text-amber-50 hover:shadow-2xl"
//             : "bg-amber-50 text-gray-900 hover:shadow-2xl"
//         }`}
//     >
//       {isEditing ? (
//         <div className="flex flex-col gap-3">
//           <input
//             name="title"
//             value={form.title || ""}
//             onChange={handleInput}
//             className="border p-2 rounded"
//           />
//           <input
//             name="price"
//             type="number"
//             value={form.price || ""}
//             onChange={handleInput}
//             className="border p-2 rounded"
//           />
//           <input
//             name="image"
//             value={form.image || ""}
//             onChange={handleInput}
//             className="border p-2 rounded"
//           />

//           <select
//             name="category"
//             value={form.category || ""}
//             onChange={handleInput}
//             className="border p-2 rounded"
//           >
//             <option>Mozzarella Burger</option>
//             <option>Whopper</option>
//             <option>Royal Selection</option>
//             <option>Chicken</option>
//             <option>Beef</option>
//             <option>Veg Burgers</option>
//             <option>Salads & Veggies</option>
//             <option>Sweet Treats</option>
//             <option>Beverages</option>
//             <option>Sides</option>
//             <option>Grilled Chicken Sandwiches</option>
//             <option>Healthy breakfast</option>
//           </select>

//           <textarea
//             name="description"
//             value={form.description || ""}
//             onChange={handleInput}
//             className="border p-2 rounded"
//           />

//           <div className="flex gap-2">
//             <button
//               onClick={handleUpdate}
//               className="flex-1 bg-amber-600 text-white py-2 rounded"
//             >
//               Save
//             </button>
//             <button
//               onClick={() => setIsEditing(false)}
//               className="flex-1 bg-red-500 text-white py-2 rounded"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       ) : (
//         <>
//           <img
//             src={product.image}
//             alt={product.title || product.name}
//             className="w-full h-52 object-cover rounded-lg mb-3"
//           />

//           <h2 className="text-lg font-bold text-center">
//             {product.title || product.name}
//           </h2>

//           <p className="text-center font-semibold">₹ {product.price}</p>
//           <p className="text-center text-sm">{product.category}</p>
//           <p className="text-sm text-center mt-2">{product.description}</p>

//           <div className="flex justify-center items-center gap-2 mt-2 text-sm">
//             <div className="flex">{renderStars()}</div>
//             <span>
//               {rating}.0 ({reviews}) | {reviews} REVIEWS
//             </span>
//           </div>

//           {user?.isAdmin ? (
//             <div className="flex gap-2 mt-3">
//               <button
//                 onClick={() => setIsEditing(true)}
//                 className="flex-1 bg-amber-600 text-white py-2 rounded"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => deleteProduct(product.id)}
//                 className="flex-1 bg-red-600 text-white py-2 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           ) : qty > 0 ? (
//             <div className="flex justify-center gap-3 mt-3">
//               <button onClick={handleRemoveFromCart}>-</button>
//               <span>{qty}</span>
//               <button onClick={handleAddToCart}>+</button>
//             </div>
//           ) : (
//             <button
//               onClick={handleAddToCart}
//               className="w-full mt-3 bg-amber-400 py-2 rounded"
//             >
//               Add to cart
//             </button>
//           )}
//         </>
//       )}

//       <div className="flex justify-end gap-4 mt-3 text-xl">
//         <button onClick={() => setSaved(!saved)}>
//           {saved ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
//         </button>
//         <button onClick={handleShare}>
//           <FaShareAlt />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Card;


import React, { useContext, useState, useEffect } from "react";
import { ProductContext } from "../Context/ProductContext.jsx";
import { CartContext } from "../Context/CartContext.jsx";
import { UserContext } from "../Context/UserContext.jsx";
import { ThemeContext } from "../Context/ThemeContext.jsx";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaStar,
  FaRegStar,
  FaHeart,
  FaRegHeart,
  FaShareAlt,
} from "react-icons/fa";

const Card = ({ product }) => {
  const navigate = useNavigate();

  // Safety guard
  if (!product) return null;

  const { deleteProduct, updateProduct } = useContext(ProductContext);
  const { addtoCart, removeFromCart, Cart = [] } = useContext(CartContext);
  const { user } = useContext(UserContext);
  const { darkMode } = useContext(ThemeContext);

  const [qty, setQty] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(product);

  // Sync form if product changes
  useEffect(() => {
    setForm(product);
  }, [product]);

  // Sync quantity if Cart changes
  useEffect(() => {
    const item = Cart.find((x) => x.id === product.id);
    setQty(item?.quantity || 0);
  }, [Cart, product.id]);

  const rating = product.rating ?? 5;
  const reviews = product.reviews ?? 4;

  // Handle input for admin edit
  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Update product (Admin only)
  const handleUpdate = () => {
    updateProduct(product.id, form);
    setIsEditing(false);
    toast.success("Product updated");
  };

  // ✅ Add to cart with login check
  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please login to add items to cart");
      navigate("/login"); // Redirect to login
      return;
    }

    addtoCart(product);
    toast.success("Added to cart");
  };

  // ✅ Remove from cart with login check
  const handleRemoveFromCart = () => {
    if (!user) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    removeFromCart(product);
  };

  // Share product
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title || product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      toast.error("Sharing not supported");
    }
  };

  // Render stars
  const renderStars = () =>
    [...Array(5)].map((_, i) =>
      i < rating ? (
        <FaStar key={i} className="text-yellow-400" />
      ) : (
        <FaRegStar key={i} className="text-yellow-400" />
      )
    );

  return (
    <div
      className={`w-full p-4 rounded-xl shadow-md transition-all duration-300
        ${
          darkMode
            ? "bg-gray-800 text-amber-50 hover:shadow-2xl"
            : "bg-amber-50 text-gray-900 hover:shadow-2xl"
        }`}
    >
      {isEditing ? (
        <div className="flex flex-col gap-3">
          <input
            name="title"
            value={form.title || ""}
            onChange={handleInput}
            className="border p-2 rounded"
          />
          <input
            name="price"
            type="number"
            value={form.price || ""}
            onChange={handleInput}
            className="border p-2 rounded"
          />
          <input
            name="image"
            value={form.image || ""}
            onChange={handleInput}
            className="border p-2 rounded"
          />
          <select
            name="category"
            value={form.category || ""}
            onChange={handleInput}
            className="border p-2 rounded"
          >
            <option>Mozzarella Burger</option>
            <option>Whopper</option>
            <option>Royal Selection</option>
            <option>Chicken</option>
            <option>Beef</option>
            <option>Veg Burgers</option>
            <option>Salads & Veggies</option>
            <option>Sweet Treats</option>
            <option>Beverages</option>
            <option>Sides</option>
            <option>Grilled Chicken Sandwiches</option>
            <option>Healthy breakfast</option>
          </select>
          <textarea
            name="description"
            value={form.description || ""}
            onChange={handleInput}
            className="border p-2 rounded"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="flex-1 bg-amber-600 text-white py-2 rounded"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 bg-red-500 text-white py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <img
            src={product.image}
            alt={product.title || product.name}
            className="w-full h-52 object-cover rounded-lg mb-3"
          />
          <h2 className="text-lg font-bold text-center">
            {product.title || product.name}
          </h2>
          <p className="text-center font-semibold">₹ {product.price}</p>
          <p className="text-center text-sm">{product.category}</p>
          <p className="text-sm text-center mt-2">{product.description}</p>

          <div className="flex justify-center items-center gap-2 mt-2 text-sm">
            <div className="flex">{renderStars()}</div>
            <span>
              {rating}.0 ({reviews}) | {reviews} REVIEWS
            </span>
          </div>

          {user?.isAdmin ? (
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 bg-amber-600 text-white py-2 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteProduct(product.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded"
              >
                Delete
              </button>
            </div>
          ) : qty > 0 ? (
            <div className="flex justify-center gap-3 mt-3">
              <button onClick={handleRemoveFromCart}>-</button>
              <span>{qty}</span>
              <button onClick={handleAddToCart}>+</button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="w-full mt-3 bg-amber-400 py-2 rounded"
            >
              Add to cart
            </button>
          )}
        </>
      )}

      <div className="flex justify-end gap-4 mt-3 text-xl">
        <button onClick={() => setSaved(!saved)}>
          {saved ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
        </button>
        <button onClick={handleShare}>
          <FaShareAlt />
        </button>
      </div>
    </div>
  );
};

export default Card;
