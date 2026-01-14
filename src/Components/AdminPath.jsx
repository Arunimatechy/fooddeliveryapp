import { useContext } from "react";
import { UserContext } from "../Context/UserContext";
import { Navigate } from "react-router-dom";

const AdminPath = ({ children }) => {
  const { user } = useContext(UserContext);

  if (!user || user.isAdmin !== true) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminPath;




