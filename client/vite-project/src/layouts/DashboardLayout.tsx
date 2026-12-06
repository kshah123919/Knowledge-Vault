import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((previous) => !previous);
  };

  const closesidebar=()=>{
     setSidebarOpen(false);
  }
  return (
    <div className="flex min-h-screen">
      <Sidebar sidebarOpen={sidebarOpen} closesidebar={closesidebar}/>

      <main className="flex-1">
        <Navbar toggleSidebar={toggleSidebar} />
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;

