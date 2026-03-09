import { Link } from "react-router-dom";
import logo from "../assets/coinbase_logo.svg";

function AuthLayout({ children }) {
  return (
    <div
      className="min-h-screen bg-[#0A0B0D] flex items-center justify-center px-6 py-16 relative"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Link to="/" className="absolute top-6 left-6">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <img src={logo} alt="Coinbase" className="w-5 h-5" />
        </div>
      </Link>
      <div className="w-full max-w-[420px]">{children}</div>
    </div>
  );
}

export default AuthLayout;
