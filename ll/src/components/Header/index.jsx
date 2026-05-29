import { FaUserCircle } from "react-icons/fa";
import "./index.css";

const Header = () => {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <header className="header">
      <div className="logo-container">
        <h2 className="logo">Employee Portal</h2>
      </div>

      <div className="user-container">
        <span className="user-name">
          {user.name || "Guest"}
        </span>

        <FaUserCircle className="user-icon" />
      </div>
    </header>
  );
};

export default Header;