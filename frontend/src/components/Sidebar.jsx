
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users } from "lucide-react";

function Sidebar() {
  return (

    <aside className="hidden w-64 min-h-screen border-r border-[#e5e1d2] bg-[#fffefa] p-5 transition-all duration-300 ease-in-out lg:block">

      <div className="mb-10">
        <h2 className="text-lg font-bold text-[#414632] sm:text-xl">
          SkillHUB
        </h2>

        
      </div>

      <nav className="flex flex-col gap-3">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ease-in-out ${
              isActive
                ? "bg-[#737b4b] text-white shadow-sm"
                : "text-[#62664c] hover:bg-[#eeede3]"
            }`
          }
        >
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink
          to="/students"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ease-in-out ${
              isActive
                ? "bg-[#737b4b] text-white shadow-sm"
                : "text-[#62664c] hover:bg-[#eeede3]"
            }`
          }
        >
          <Users size={19} />
          Students
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;
