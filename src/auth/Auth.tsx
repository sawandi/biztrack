import { useState } from "react";
import { supabase } from "../lib/supabase";

/**
 * Handles user authentication through email and password
 * or Google OAuth.
 *
 * Provides login and registration forms, validates user input,
 * and displays authentication success or error messages.
 */
export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState({
    text: "",
    type: "" as "success" | "error" | "",
  });

  /**
   * Handles user login and account registration.
   *
   * For registration, validates the user's name, email, password,
   * and password confirmation before creating an account.
   *
   * For login, authenticates the user using their email and password.
   *
   * Updates the message state to display authentication results.
   */
  async function handleAuth() {
    setMessage({
      text: "",
      type: "",
    });

    if (!isLogin) {
      if (!formData.fullName.trim() || !formData.email.trim()) {
        setMessage({
          text: "Please fill in all required fields.",
          type: "error",
        });
        return;
      }

      if (formData.password.length < 6) {
        setMessage({
          text: "Password must be at least 6 characters.",
          type: "error",
        });
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setMessage({
          text: "Passwords do not match.",
          type: "error",
        });
        return;
      }
    }

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        setMessage({
          text: error.message,
          type: "error",
        });
        return;
      }

      setMessage({
        text: "Login successful!",
        type: "success",
      });
    } else {
      // Validate the email format before sending the registration request.
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(formData.email.trim())) {
        setMessage({
          text: "Please enter a valid email address.",
          type: "error",
        });
        return;
      }

      // Store the user's full name in authentication metadata.
      // This information can be used when creating the user's profile.
      const { error } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName.trim(),
          },
        },
      });

      if (error) {
        const isDuplicateEmail = error.message
          .toLowerCase()
          .includes("already registered");

        setMessage({
          text: isDuplicateEmail
            ? "An account with this email already exists. Please log in."
            : error.message,
          type: "error",
        });
        return;
      }

      setMessage({
        text: "Account created successfully!",
        type: "success",
      });
    }
  }

  /**
   * Initiates Google OAuth authentication through Supabase.
   *
   * Redirects the user back to the application's current origin
   * after the authentication process.
   *
   * Updates the message state if the authentication request fails.
   */
  async function handleGoogleSignIn() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      setMessage({
        text: error.message,
        type: "error",
      });
    }
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left Side */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 p-12 text-white lg:flex xl:p-16">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        {/* Brand */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-xl font-bold ring-1 ring-white/20">
              B
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">BizTrack</h1>
              <p className="text-xs tracking-wider text-indigo-200">
                BUSINESS FINANCE MANAGEMENT
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 my-12 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-white/10 px-4 py-2 text-xs font-medium text-indigo-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Your business, in better control
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Make smarter
            <span className="block text-indigo-300">financial decisions.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            One simple place to manage your businesses, track your finances, and
            understand your financial performance.
          </p>

          {/* Dashboard Preview */}
          <div className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-indigo-200">
                  FINANCIAL OVERVIEW
                </p>
                <p className="mt-1 text-lg font-semibold">
                  Your business at a glance
                </p>
              </div>

              <div className="rounded-lg bg-white/10 px-3 py-2 text-xs text-indigo-100">
                Monthly
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-slate-950/20 p-4">
                <p className="text-xs text-slate-300">Income</p>
                <p className="mt-2 text-xl font-bold text-emerald-300">
                  Income
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Track your earnings
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/20 p-4">
                <p className="text-xs text-slate-300">Expenses</p>
                <p className="mt-2 text-xl font-bold text-rose-300">Expenses</p>
                <p className="mt-1 text-xs text-slate-400">
                  Monitor your spending
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/20 p-4">
                <p className="text-xs text-slate-300">Net Profit</p>
                <p className="mt-2 text-xl font-bold text-emerald-300">
                  Profit
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Understand your growth
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/20 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-200">
                  Business performance
                </p>
                <span className="text-xs text-indigo-200">Overview</span>
              </div>

              <div className="mt-5 flex h-12 items-end gap-2">
                <div className="h-5 flex-1 rounded-t bg-indigo-300/50" />
                <div className="h-8 flex-1 rounded-t bg-indigo-300/60" />
                <div className="h-6 flex-1 rounded-t bg-indigo-300/50" />
                <div className="h-10 flex-1 rounded-t bg-indigo-300/80" />
                <div className="h-7 flex-1 rounded-t bg-indigo-300/60" />
                <div className="h-11 flex-1 rounded-t bg-indigo-200" />
                <div className="h-9 flex-1 rounded-t bg-indigo-300/80" />
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
            <div className="flex items-center gap-2 text-sm text-indigo-100">
              <span className="text-emerald-300">✓</span>
              Multiple businesses
            </div>

            <div className="flex items-center gap-2 text-sm text-indigo-100">
              <span className="text-emerald-300">✓</span>
              Income tracking
            </div>

            <div className="flex items-center gap-2 text-sm text-indigo-100">
              <span className="text-emerald-300">✓</span>
              Expense management
            </div>

            <div className="flex items-center gap-2 text-sm text-indigo-100">
              <span className="text-emerald-300">✓</span>
              Monthly insights
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6">
          <p className="text-xs text-indigo-200">
            Simplify your business finances.
          </p>

          <p className="text-xs text-indigo-300">© BizTrack</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex w-full items-center justify-center bg-slate-50 px-5 py-10 lg:w-1/2">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center lg:hidden">
            <h1 className="text-4xl font-bold tracking-tight text-indigo-600">
              BizTrack
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Business Finance Dashboard
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {isLogin
                ? "Login to manage your businesses."
                : "Create an account to get started."}
            </p>
          </div>

          <div className="space-y-5">
            {/* Full Name - Sign Up Only */}
            {!isLogin && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Confirm Password - Sign Up Only */}
            {!isLogin && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleAuth}
              className="w-full cursor-pointer rounded-lg bg-gradient-to-r from-slate-950 via-indigo-950 to-indigo-800 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>

            <div className="mt-4">
              <div className="relative flex items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="mx-3 text-sm text-gray-500">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="mt-4 flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="h-5 w-5"
                />
                Continue with Google
              </button>
            </div>

            {message.text && (
              <p
                className={`text-center text-sm font-medium ${
                  message.type === "error" ? "text-red-600" : "text-green-600"
                }`}
              >
                {message.text}
              </p>
            )}

            <p className="text-center text-sm text-slate-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin((prev) => !prev);

                  setFormData({
                    fullName: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                  });

                  setMessage({
                    text: "",
                    type: "",
                  });
                }}
                className="cursor-pointer bg-gradient-to-r from-slate-950 via-indigo-950 to-indigo-800 bg-clip-text font-bold text-transparent hover:brightness-125"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
