import { NavLink } from "react-router-dom";
import "./index.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <NavLink
        to="/home"
        className={({ isActive }) =>
          isActive
            ? "menu-item active"
            : "menu-item"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/employees"
        className={({ isActive }) =>
          isActive
            ? "menu-item active"
            : "menu-item"
        }
      >
        Employees
      </NavLink>
    </aside>
  );
};

export default Sidebar;