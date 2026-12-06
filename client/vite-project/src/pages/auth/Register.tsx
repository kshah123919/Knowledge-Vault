import { useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { UserPlus, User, AtSign, Mail, Lock } from "lucide-react";

function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const response = await api.post("/api/users/register", {
        email,
        username,
        password,
        fullName,
      });

      toast.success("Account created successfully");
      console.log(response.data);
    } catch (error) {
      toast.error("Failed to create account");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-slate-50">

      <div className="w-full max-w-md p-6 rounded-xl border border-slate-200 bg-white shadow-md">

        {/* Header */}
        <div className="text-center mb-6">

          <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <UserPlus size={22} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Create your account
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Start organizing your knowledge with Knowledge Vault.
          </p>

        </div>

        <form className="space-y-4" onSubmit={handleRegister}>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                autoComplete="name"
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Username
            </label>

            <div className="relative">
              <AtSign
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                type="text"
                placeholder="Choose a username"
                value={username}
                autoComplete="username"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                type="email"
                placeholder="you@example.com"
                value={email}
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                type="password"
                placeholder="Create a password"
                value={password}
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                autoComplete="new-password"
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 active:bg-blue-800 transition shadow-sm"
          >
            Create Account
          </button>

          {/* Login */}
          <p className="pt-2 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:text-blue-700 hover:underline"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;