import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiFileText, FiLock, FiMail, FiStar } from "react-icons/fi";
import { loginUser } from "../../utils/api";

const highlights = [
  "5+ ATS-friendly resume templates",
  "One-click professional PDF download",
  "Clean, polished, recruiter-ready layouts",
];

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const popupSeen = sessionStorage.getItem("resume_login_popup_seen");
    if (popupSeen) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setShowLoginPopup(true);
    }, 12000);

    return () => window.clearTimeout(timer);
  }, []);

  const closeLoginPopup = () => {
    setShowLoginPopup(false);

    if (typeof window !== "undefined") {
      sessionStorage.setItem("resume_login_popup_seen", "true");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const res = await loginUser(formData);

    setIsSubmitting(false);

    if (res.status === "success") {
      navigate("/dashboard");
      return;
    }

    setError(res.message || "Invalid credentials.");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-sky-950 to-blue-900 px-4 py-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white/95 shadow-2xl ring-1 ring-white/20 backdrop-blur xl:grid-cols-[1.15fr_0.85fr]">
        <div className="relative overflow-hidden bg-linear-to-br from-slate-900 via-sky-900 to-cyan-600 p-8 text-white md:p-10">
          <div className="absolute -left-10 top-8 h-28 w-28 rounded-full bg-cyan-300/20 blur-2xl" />
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-blue-200/10 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
              <FiStar />
              Resume Builder
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
              Build a standout resume that gets noticed.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-sky-50 md:text-base">
              Create a modern, professional resume in minutes with beautiful templates,
              cleaner layouts, and instant PDF export.
            </p>

            <div className="mt-8 space-y-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <FiCheckCircle className="text-cyan-200" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/15 p-3">
                  <FiFileText />
                </div>
                <div>
                  <p className="text-sm text-sky-100">Trusted flow</p>
                  <p className="font-semibold">Login → Choose Template → Download PDF</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 md:p-10">
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Welcome back</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Login to your account</h2>
            <p className="mt-2 text-sm text-slate-500">
              Continue building your resume with your saved details and templates.
            </p>

            <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-800">
              A helpful reminder popup will appear after a few seconds, right in the center like a cookie-style prompt.
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:ring-2 focus-within:ring-sky-500">
                  <FiMail className="text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="Enter your email"
                    className="w-full bg-transparent p-3 outline-none"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:ring-2 focus-within:ring-sky-500">
                  <FiLock className="text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    placeholder="Enter your password"
                    className="w-full bg-transparent p-3 outline-none"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {location.state?.message && (
              <p className="mt-4 rounded-xl bg-green-50 px-3 py-2 text-sm text-green-700">
                {location.state.message}
              </p>
            )}

            {error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-linear-to-r from-sky-600 to-blue-700 p-3 font-semibold text-white shadow-lg transition hover:from-sky-700 hover:to-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login Now"}
            </button>

            <p className="mt-5 text-center text-sm text-slate-600">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="font-semibold text-sky-700 hover:underline">
                Create one
              </Link>
            </p>
          </form>
        </div>
      </div>

      {showLoginPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              <FiStar />
              Reminder
            </div>

            <h3 className="text-2xl font-bold text-slate-900">Login to continue</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              This popup appears after a few seconds in the center, similar to a cookie-style prompt.
              Login to access templates, preview your resume, and download your PDF.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={closeLoginPopup}
                className="rounded-xl border border-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
              >
                Maybe later
              </button>
              <button
                type="button"
                onClick={closeLoginPopup}
                className="rounded-xl bg-linear-to-r from-sky-600 to-blue-700 px-4 py-2 font-semibold text-white hover:from-sky-700 hover:to-blue-800"
              >
                Ok, show login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;