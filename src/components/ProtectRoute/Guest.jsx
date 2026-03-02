import { useContext } from "react";
import { TContext } from "../../context/Store";
import { Navigate } from "react-router-dom";

export default function GuestRoute({ children }) {
  
  const { isAuthenticated } = useContext(TContext);
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}