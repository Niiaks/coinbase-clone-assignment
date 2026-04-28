import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaApple } from "react-icons/fa";
import AuthLayout from "./AuthLayout";
import { login } from "../api";

function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { ok, data } = await login(form.email, form.password);
      if (ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/");
      } else {
        setError(data.message || "Login failed");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Heading */}
        <div>
          <h1 className="text-3xl font-semibold text-white leading-tight">
            Sign in
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Welcome back. Sign in to your Coinbase account.
          </p>
        </div>

        {error && (
          <p className="text-red-400 text-sm bg-red-400/10 px-4 py-2 rounded-xl">
            {error}
          </p>
        )}

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email address"
            required
            className="w-full h-[52px] px-4 rounded-xl bg-[#111318] border border-[#2A2F36] text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm text-gray-300 mb-2"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Your password"
            required
            className="w-full h-[52px] px-4 rounded-xl bg-[#111318] border border-[#2A2F36] text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Continue Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-[52px] rounded-full bg-[#2F4A7C] text-white font-medium hover:bg-[#3B5A9A] transition-colors duration-200 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Continue"}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <hr className="flex-1 border-gray-700" />
          <span className="text-gray-500 text-sm">OR</span>
          <hr className="flex-1 border-gray-700" />
        </div>

        {/* Social Buttons */}
        <div className="space-y-3">
          <button
            type="button"
            className="w-full h-[52px] rounded-full bg-[#1A1D23] text-white font-medium flex items-center justify-center gap-3 hover:bg-[#252930] transition-colors duration-200"
          >
            <FaGoogle className="w-4 h-4" />
            <span>Sign in with Google</span>
          </button>
          <button
            type="button"
            className="w-full h-[52px] rounded-full bg-[#1A1D23] text-white font-medium flex items-center justify-center gap-3 hover:bg-[#252930] transition-colors duration-200"
          >
            <FaApple className="w-5 h-5" />
            <span>Sign in with Apple</span>
          </button>
        </div>

        {/* Sign-up Link */}
        <p className="text-center text-sm text-gray-300">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default SignIn;
