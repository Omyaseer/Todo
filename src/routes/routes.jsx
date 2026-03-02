import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/index.jsx";
import Login from "../pages/Auth/Login/index.jsx";
import Register from "../pages/Auth/Register/index.jsx";
import ProtectRoute from "../components/ProtectRoute/index.jsx";
import MainLayout from "../components/layout/index.jsx";
import GuestRoute from "../components/ProtectRoute/Guest.jsx";

export default function Router() {
  return (
    <>
      <Routes>
        <Route element={<ProtectRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
          </Route>
        </Route>
   
        <Route path="login" element={ <GuestRoute><Login /></GuestRoute>} />
        <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />
       
        <Route
          path="*"
          element={
            <h1 className="text-3xl text-center mt-10">404 Not Found</h1>
          }
        />
      </Routes>
    </>
  );
}
