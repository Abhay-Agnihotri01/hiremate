import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiLock, FiMail, FiStar, FiUserPlus } from "react-icons/fi";
import { signupUser } from "../../utils/api";

const benefits = [
  "Create beautiful resumes with premium-looking templates",
  "Save your details and preview instantly",
  "Download your CV as a polished PDF",
];

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const res = await signupUser(formData);

    setIsSubmitting(false);
    setMessage(res.message || "Request completed.");

    if (res.status === "success") {
      setTimeout(() => {
        navigate("/", {
          state: { message: "Account created successfully. Please log in." },
        });
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-950 via-slate-950 to-cyan-900 px-4 py-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[28px] bg-white/95 shadow-2xl ring-1 ring-white/20 backdrop-blur xl:grid-cols-[1.05fr_0.95fr]">
        <div className="relative overflow-hidden bg-linear-to-br from-emerald-700 via-cyan-700 to-sky-700 p-8 text-white md:p-10">
          <div className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-emerald-200/20 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
              <FiStar />
              Join Resume Builder
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
              Start your resume journey with a stronger first impression.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-cyan-50 md:text-base">
              Sign up once and create modern, professional resumes that look attractive and
              print beautifully as a single PDF.
            </p>

            <div className="mt-8 space-y-3">
              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <FiCheckCircle className="text-emerald-100" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 md:p-10">
          <form onSubmit={handleSignup} className="w-full max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Create account</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Sign up to continue</h2>
            <p className="mt-2 text-sm text-slate-500">
              Build your account and start making a polished resume in just a few steps.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:ring-2 focus-within:ring-emerald-500">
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
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:ring-2 focus-within:ring-emerald-500">
                  <FiLock className="text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    placeholder="Create a password"
                    className="w-full bg-transparent p-3 outline-none"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {message && <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-700">{message}</p>}

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-cyan-700 p-3 font-semibold text-white shadow-lg transition hover:from-emerald-700 hover:to-cyan-800 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSubmitting}
            >
              <FiUserPlus />
              {isSubmitting ? "Creating account..." : "Create Account"}
            </button>

            <p className="mt-5 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link to="/" className="font-semibold text-emerald-700 hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
