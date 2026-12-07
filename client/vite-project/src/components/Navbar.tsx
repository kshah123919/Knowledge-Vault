import { Menu, User } from "lucide-react";
import { Link } from "react-router-dom";
interface NavbarProps {
  toggleSidebar: () => void;
}
function Navbar({ toggleSidebar }: NavbarProps) {
  return (
    <header className="w-full flex items-center justify-between px-4 py-3 border-b">
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-lg hover:bg-gray-200 transition"
      >
        <Menu size={22} />
      </button>

      <h2 className="text-lg font-semibold whitespace-nowrap">
        ✦ Knowledge Vault
      </h2>

<Link to="/profile">
 <button className="p-2 rounded-lg hover:bg-gray-200 transition cursor-pointer">
        <User size={22} />
      </button>
      </Link>
     
    </header>
  );
}

export default Navbar;