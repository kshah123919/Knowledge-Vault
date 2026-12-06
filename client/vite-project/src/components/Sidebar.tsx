import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Folder,
  Heart,
  User,
  LogOut,
} from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
function Sidebar({ sidebarOpen,closesidebar }:{sidebarOpen:boolean; closesidebar:()=>void}) {
  const navigate=useNavigate();
  const logout=async()=>{
    try {
      const response=await api.post(`/api/users/logout`);
console.log(response.data);
navigate("/login")

    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <aside
  className={`w-64 min-h-screen border-r bg-white p-4 flex flex-col
    fixed top-0 left-0  z-50
    transform transition-transform duration-300
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
    md:static md:translate-x-0
  `}
>
      {/* Brand */}
      <h1 className="text-xl font-bold mb-8 whitespace-nowrap">
        ✦ Knowledge Vault
      </h1>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <NavLink onClick={closesidebar}
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-slate-100 hover:text-gray-900"
            }`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink onClick={closesidebar}
          to="/resources"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-slate-100 hover:text-gray-900"
            }`
          }
        >
          <BookOpen size={20} />
          Resources
        </NavLink>

        <NavLink onClick={closesidebar}
          to="/collections"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-slate-100 hover:text-gray-900"
            }`
          }
        >
          <Folder size={20} />
          Collections
        </NavLink>

        <NavLink onClick={closesidebar}
          to="/favourites"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-slate-100 hover:text-gray-900"
            }`
          }
        >
          <Heart size={20} />
          Favourites
        </NavLink>

        <NavLink onClick={closesidebar}
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-slate-100 hover:text-gray-900"
            }`
          }
        >
          <User size={20} />
          Profile
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="mt-auto pt-4 border-t">
        <button
          type="button" onClick={logout}
          className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-gray-600 hover:bg-slate-100 hover:text-gray-900 transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;