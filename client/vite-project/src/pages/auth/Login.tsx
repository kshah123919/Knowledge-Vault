
import { useState } from "react";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Search, Bookmark } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await api.post("/api/users/login", {
        email,
        password,
      });

      console.log(response.data);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 px-3 sm:px-4">

      {/* Main Content */}
      <div className="flex-1 w-full flex items-center justify-center py-4 sm:py-10">

        <div className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 items-center">

          {/* Brand Section */}
          <div className="text-center md:text-left">

            <div className="inline-flex items-center gap-2 mb-2 sm:mb-5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs sm:text-sm font-medium">
              <BookOpen size={16} />
              Your Personal Knowledge Vault
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-4 text-slate-900">
              ✦ Knowledge Vault
            </h1>

            <p className="text-base sm:text-xl text-slate-600">
              Your knowledge, organized.
            </p>

            <p className="mt-1 sm:mt-4 text-xs sm:text-base text-slate-500 max-w-md mx-auto md:mx-0 text-balance">
              Save, organize and rediscover the resources that matter to you.
            </p>

            {/* Feature Cards */}
            <div className="hidden lg:block mt-8 space-y-3">

              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm flex items-center gap-3">
                <div className="shrink-0 p-2 rounded-lg bg-blue-50 text-blue-600">
                  <BookOpen size={18} />
                </div>

                <div className="text-left min-w-0">
                  <h3 className="font-semibold text-base text-slate-800">
                    Organize
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Keep your resources in one place.
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm flex items-center gap-3">
                <div className="shrink-0 p-2 rounded-lg bg-amber-50 text-amber-600">
                  <Bookmark size={18} />
                </div>

                <div className="text-left min-w-0">
                  <h3 className="font-semibold text-base text-slate-800">
                    Save & Favorite
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Quickly access what matters.
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm flex items-center gap-3">
                <div className="shrink-0 p-2 rounded-lg bg-purple-50 text-purple-600">
                  <Search size={18} />
                </div>

                <div className="text-left min-w-0">
                  <h3 className="font-semibold text-base text-slate-800">
                    Find Anything
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Search your knowledge easily.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Login Card */}
          <div className="w-full max-w-md mx-auto p-4 sm:p-6 rounded-xl border border-slate-200 bg-white shadow-md">

            <div className="mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1 sm:mb-2">
                Welcome Back
              </h2>

              <p className="text-xs sm:text-base text-slate-500">
                Sign in to continue to your knowledge vault.
              </p>
            </div>

            <form className="space-y-3 sm:space-y-4" onSubmit={handleLogin}>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>

                <input
                  className="w-full px-3 py-2.5 text-sm sm:text-base border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  autoComplete="email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>

                <input
                  className="w-full px-3 py-2.5 text-sm sm:text-base border border-slate-200 rounded-md outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  autoComplete="current-password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Login Button */}
              <button
                className="w-full py-2.5 rounded-md bg-blue-600 text-white text-sm sm:text-base font-medium hover:bg-blue-700 active:bg-blue-800 transition shadow-sm"
                type="submit"
              >
                Login
              </button>

              <p className="pt-1 sm:pt-2 text-center text-xs sm:text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-blue-600 font-medium hover:text-blue-700 hover:underline"
                >
                  Create one
                </Link>
              </p>

            </form>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="w-full text-center py-4 border-t border-slate-200 mt-auto">
        <p className="text-xs sm:text-sm text-slate-500">
          © {new Date().getFullYear()} Knowledge Vault. All rights reserved.
        </p>

        <p className="text-xs text-slate-400 mt-1 font-medium">
          Developed by Krish Shah
        </p>
      </footer>

    </div>
  );
}

export default Login;
