import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiDownload,
  FiEye,
  FiFileText,
  FiLayers,
  FiLogOut,
  FiUser,
} from "react-icons/fi";
import { logoutUser } from "../../utils/api";

const quickSteps = [
  {
    title: "Pick a template",
    description: "Choose from multiple resume styles that match your role.",
    icon: FiLayers,
  },
  {
    title: "Add your details",
    description: "Fill experience, education, projects, and profile data.",
    icon: FiFileText,
  },
  {
    title: "Download PDF",
    description: "Preview your resume and export it with template colors.",
    icon: FiDownload,
  },
];

const stats = [
  { label: "Templates", value: "5+" },
  { label: "PDF Export", value: "Ready" },
  { label: "Protected", value: "Secure" },
];

const templateNames = {
  modern: "Modern Blue",
  classic: "Classic Gray",
  emerald: "Professional Green",
  royal: "Creative Purple",
  executive: "Executive Dark",
};

const Dashboard = () => {
  const navigate = useNavigate();

  let session = null;
  let resumeData = null;

  if (typeof window !== "undefined") {
    try {
      session = JSON.parse(localStorage.getItem("resume_builder_session") || "null");
      resumeData = JSON.parse(localStorage.getItem("resume") || "null");
    } catch {
      session = null;
      resumeData = null;
    }
  }

  const displayName = session?.email ? session.email.split("@")[0] : "User";
  const hasResume = Boolean(resumeData?.name);

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-white to-sky-50 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="grid gap-6 xl:grid-cols-[1.55fr_0.95fr]">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-900 via-blue-900 to-sky-600 p-8 text-white shadow-xl">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-12 left-10 h-28 w-28 rounded-full bg-cyan-300/20 blur-2xl" />

            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-lg">
                  <span className="text-slate-900 font-bold text-lg">HM</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">HireMate.AI</h2>
                  <p className="text-sm text-blue-100">Resume Builder</p>
                </div>
              </div>

              <h1 className="text-3xl font-bold md:text-4xl">Welcome Back, {displayName}</h1>
              <p className="mt-3 max-w-2xl text-sm text-blue-50 md:text-base">
                Create a professional resume in minutes. Choose a design, add your details,
                and download a polished PDF for jobs and internships.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/create")}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <FiFileText />
                  Create Resume
                </button>

                <button
                  onClick={() => navigate(hasResume ? "/preview" : "/create")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 font-semibold text-white transition duration-200 hover:bg-white/10"
                >
                  <FiEye />
                  {hasResume ? "Preview Resume" : "Start Building"}
                </button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:bg-white/15"
                  >
                    <p className="text-sm text-blue-100">{item.label}</p>
                    <p className="mt-1 text-xl font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-sky-100 p-3 text-sky-700">
                  <FiUser />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Your account</h2>
                  <p className="text-sm text-slate-500">Manage your resume workspace</p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Logged in as</p>
                <p className="mt-1 break-all font-semibold text-slate-900">
                  {session?.email || "No email found"}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                <FiLogOut />
                Logout
              </button>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
              <h2 className="text-xl font-bold text-slate-900">Latest resume status</h2>
              <p className="mt-1 text-sm text-slate-500">Your most recent activity</p>

              <div className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4">
                <p className="text-sm text-slate-600">
                  {hasResume
                    ? `${resumeData.name} • ${templateNames[resumeData.template] || "Custom Template"}`
                    : "No resume created yet. Start your first one now."}
                </p>
              </div>

              <button
                onClick={() => navigate(hasResume ? "/preview" : "/create")}
                className="mt-4 flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-slate-700 transition hover:bg-slate-50"
              >
                <span>{hasResume ? "Open latest resume" : "Go to resume builder"}</span>
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-2xl font-bold text-slate-900">How it works</h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow these simple steps to build a clean and professional resume.
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {quickSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-slate-50 p-4 transition duration-200 hover:-translate-y-1 hover:bg-sky-50"
                  >
                    <div className="mb-3 inline-flex rounded-xl bg-sky-100 p-3 text-sky-700">
                      <Icon />
                    </div>
                    <h3 className="font-semibold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Quick tip</h2>
              <p className="mt-1 text-sm text-slate-500">
                Add projects, certifications, and a profile photo to make your resume stand out.
              </p>

              <div className="mt-5 rounded-2xl bg-linear-to-br from-sky-50 to-indigo-50 p-5">
                <p className="text-sm font-semibold text-slate-900">Recommended next step</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Use the <span className="font-semibold">Create Resume</span> button to choose a
                  template and generate a polished CV ready for PDF download.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Quick actions</h2>
              <div className="mt-4 space-y-3">
                <button
                  onClick={() => navigate("/create")}
                  className="flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-white transition hover:bg-slate-800"
                >
                  <span>Create a new resume</span>
                  <FiArrowRight />
                </button>
                <button
                  onClick={() => navigate(hasResume ? "/preview" : "/create")}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-slate-700 transition hover:bg-slate-50"
                >
                  <span>{hasResume ? "Open preview" : "Choose template"}</span>
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
