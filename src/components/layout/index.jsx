import Navbar from "../Navbar/index.jsx";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <div className="pt-2 px-2 md:px-0">
      <Navbar />
      <Outlet />
    </div>
    </>
  );
}