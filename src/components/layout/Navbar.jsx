import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { BiGlobe } from "react-icons/bi";
import logo from "../../assets/coinbase_logo.svg";
import MegaMenu from "../common/MegaMenu";
import LanguagePanel from "../common/LanguagePanel";

import { NAV_ITEMS } from "../../data/navData";

function Navbar() {
  const [openPanel, setOpenPanel] = useState("");
  const [user, setUser] = useState(null);
  const closeTimer = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Check auth state on mount and on route change
  useEffect(() => {
    const stored = localStorage.getItem("user");
    setUser(stored ? JSON.parse(stored) : null);
  }, [location]);

  const handleEnter = (key) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenPanel(key);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenPanel(""), 150);
  };

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header
      className="border-b border-[#e8e8e8] bg-white sticky top-0 z-50 w-full"
      onMouseLeave={handleLeave}
    >
      <div className="px-6 sm:px-8 lg:px-12 xl:px-16 relative">
        <div className="flex justify-between items-center h-17">
          {/* Left section: Logo + Nav Links */}
          <div className="flex items-center gap-8 xl:gap-12">
            {/* Logo */}
            <div className="shrink-0 flex items-center">
              <Link to="/" className="flex items-center">
                <img src={logo} alt="Coinbase Logo" className="h-7.5" />
              </Link>
            </div>

            {/* Nav Links */}
            <nav className="hidden lg:flex space-x-6 xl:space-x-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to="/"
                  className={`text-[16px] font-semibold transition-colors duration-150 ${
                    openPanel === item.label
                      ? "text-[#0052FF]"
                      : "text-[#0a0b0d] hover:text-[#0052FF]"
                  }`}
                  onMouseEnter={() =>
                    item.hasMenu ? handleEnter(item.label) : setOpenPanel("")
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Nav */}
          <div className="hidden md:flex items-center space-x-2 relative">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition text-[#0a0b0d] ${
                openPanel === "globe"
                  ? "bg-[#e5e5e5]"
                  : "bg-[#f0f0f0] hover:bg-[#e5e5e5]"
              }`}
              onMouseEnter={() => handleEnter("globe")}
            >
              <BiGlobe className="w-5 h-5" />
            </div>
            {openPanel === "globe" && (
              <LanguagePanel
                onMouseEnter={() => handleEnter("globe")}
                onMouseLeave={handleLeave}
              />
            )}

            {user ? (
              <>
                <Link
                  to="/profile"
                  className="bg-[#f0f0f0] text-[#0a0b0d] px-6 py-2.5 rounded-full font-semibold text-[15px] hover:bg-[#e5e5e5] transition-colors ml-1"
                >
                  Profile
                </Link>
                <button
                  onClick={handleSignOut}
                  className="bg-[#0a0b0d] text-white px-6 py-2.5 rounded-full font-semibold text-[15px] hover:bg-[#1e2025] transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="bg-[#f0f0f0] text-[#0a0b0d] px-6 py-2.5 rounded-full font-semibold text-[15px] hover:bg-[#e5e5e5] transition-colors ml-1"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="bg-[#0052FF] text-white px-6 py-2.5 rounded-full font-semibold text-[15px] hover:bg-[#003ecb] transition-colors"
                >
                  <p className="text-white">Sign up</p>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown */}
      {openPanel && openPanel !== "globe" && (
        <div
          onMouseEnter={() => handleEnter(openPanel)}
          onMouseLeave={handleLeave}
        >
          <MegaMenu activeKey={openPanel} />
        </div>
      )}
    </header>
  );
}

export default Navbar;
