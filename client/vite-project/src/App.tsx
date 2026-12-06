import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import DashboardLayout from "./layouts/DashboardLayout";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ResourceDetails from "./pages/ResourceDetails";
import Resources from "./pages/Resources";
import AddResource from "./pages/auth/AddResource";
import EditResource from "./pages/EditResource";
import Favourites from "./pages/Favourites";
import Collections from "./pages/Collections";
import CreateCollection from "./pages/CreateCollection";
import CollectionDetails from "./pages/CollectionDetails";
import EditCollection from "./pages/EditCollection";
import Profile from "./pages/Profile";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>

          {/* Public routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/navbar" element={<Navbar />} />
          {/* Application routes */}
          <Route element={<DashboardLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/add" element={<AddResource />} />
             <Route path="/resources/:id" element={<ResourceDetails />}/>
             <Route path="/resources/:id/edit" element={<EditResource />} />
             <Route path="/collections/:id/edit" element={<EditCollection />} />
             <Route path="/collections/add" element={<CreateCollection />} />
             <Route path="/collections/:id" element={<CollectionDetails />} />
            <Route path="/collections" element={<Collections/>} />
            <Route path="/favourites" element={<Favourites/>} />
            <Route path="/profile" element={<Profile/>} />

          </Route>

        </Routes>
      </BrowserRouter>

      <Toaster />
    </div>
  );
}

export default App;