import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { TContext } from "../../context/Store";

export default function Navbar() {
  const { user, Logout } = useContext(TContext);
  const navigate = useNavigate();

  // const logoutHandler = () => {
  //     localStorage.removeItem("token");
  //     localStorage.removeItem("userData");
  //     toast.success("Logout successful");
  //     navigate("/login")
  // }
  return (
    user && (
      <nav className="max-w-4xl mx-auto mt-6 px-6 py-3 flex items-center justify-between rounded-4xl bg-gradiant-to-r from-indigo-600/80 via-cyan-600/80 to-blue-600/80 backdrop-blur-lg border border-white/20 shadow-[0_0_40px_rgba(99,102,241,0.4)] text-white transition-all duration-300 hover:shadow-[0_0_60px_rgba(139,92,246,0.6)]">
        <li className="text-lg  list-none font-semibold tracking-wide hover:text-cyan-600 transition-colors cursor-pointer">
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <ul className="flex items-center gap-2">
          <li>
            <button 
              onClick={() => {
                Logout();
                toast.success("Logout successful");
                navigate("/login");
              }}
               className="px-5 py-2 rounded-lg bg-white/10 hover:bg-red-500/20 border border-white/20 hover:border-red-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(244,63,94,0.7)] cursor-pointer"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    )
  );
}
