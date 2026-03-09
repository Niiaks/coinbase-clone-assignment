import { Link } from "react-router-dom";
import { FaGoogle, FaApple } from "react-icons/fa";
import AuthLayout from "./AuthLayout";

function SignIn() {
  return (
    <AuthLayout>
      <div className="space-y-6">
        {/* Heading */}
        <div>
          <h1 className="text-3xl font-semibold text-white leading-tight">
            Sign in
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Welcome back. Sign in to your Coinbase account.
          </p>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Your email address"
            className="w-full h-[52px] px-4 rounded-xl bg-[#111318] border border-[#2A2F36] text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Continue Button */}
        <button className="w-full h-[52px] rounded-full bg-[#2F4A7C] text-white font-medium hover:bg-[#3B5A9A] transition-colors duration-200">
          Continue
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <hr className="flex-1 border-gray-700" />
          <span className="text-gray-500 text-sm">OR</span>
          <hr className="flex-1 border-gray-700" />
        </div>

        {/* Social Buttons */}
        <div className="space-y-3">
          <button className="w-full h-[52px] rounded-full bg-[#1A1D23] text-white font-medium flex items-center justify-center gap-3 hover:bg-[#252930] transition-colors duration-200">
            <FaGoogle className="w-4 h-4" />
            <span>Sign in with Google</span>
          </button>
          <button className="w-full h-[52px] rounded-full bg-[#1A1D23] text-white font-medium flex items-center justify-center gap-3 hover:bg-[#252930] transition-colors duration-200">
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
      </div>
    </AuthLayout>
  );
}

export default SignIn;
