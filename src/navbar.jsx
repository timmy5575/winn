import { useState } from "react";
import { TfiMenuAlt } from "react-icons/tfi";
import "./nav.css";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header>
      <div className="nav">
        <h2>
          Winn-<span>Cocktail</span>
        </h2>

        {/* Navigation Links */}
        <div className={`nav-links ${showMenu ? "open" : ""}`}>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Training</li>
          </ul>
        </div>

        {/* Menu Icon */}
        <div className="menu-icon" onClick={() => setShowMenu(!showMenu)}>
          <TfiMenuAlt />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
