import { useContext } from "react";
import { TContext } from "../../context/Store";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectRoute() {

    const { isAuthenticated } = useContext(TContext);
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}