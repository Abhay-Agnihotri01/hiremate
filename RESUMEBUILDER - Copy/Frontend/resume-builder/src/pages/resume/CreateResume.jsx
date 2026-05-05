import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const templateOptions = [
  {
    id: "modern",
    name: "Modern Blue",
    description: "Clean and professional layout for freshers and developers.",
    accent: "border-sky-500 bg-sky-50",
  },
  {
    id: "classic",
    name: "Classic Gray",
    description: "A simple ATS-friendly resume style with balanced sections.",
    accent: "border-slate-500 bg-slate-50",
  },
  {
    id: "emerald",
    name: "Professional Green",
    description: "Best for business, operations, and management profiles.",
    accent: "border-emerald-500 bg-emerald-50",
  },
  {
    id: "royal",
    name: "Creative Purple",
    description: "A bold template for designers and creative portfolios.",
    accent: "border-violet-500 bg-violet-50",
  },
  {
    id: "executive",
    name: "Executive Dark",
    description: "Premium style for senior roles and polished presentation.",
    accent: "border-zinc-700 bg-zinc-100",
  },
];

const CreateResume = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [data, setData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    summary: "",
    skills: "",
    experience: "",
    projects: "",
    education: "",
    certifications: "",
    languages: "",
    achievements: "",
    profileImage: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setData((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem(
      "resume",
      JSON.stringify({
        ...data,
        template: selectedTemplate,
      })
    );
    navigate("/preview");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Choose a Resume Template</h1>
          <p className="mt-2 text-slate-600">
            Select one of the 5 templates below, then fill in your details to create your resume.
          </p>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {templateOptions.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => setSelectedTemplate(template.id)}
              className={`rounded-xl border-2 p-4 text-left shadow-sm transition hover:-translate-y-1 ${template.accent} ${
                selectedTemplate === template.id ? "ring-2 ring-offset-2 ring-slate-800" : "border-transparent"
              }`}
            >
              <div className="mb-3 h-28 rounded-lg bg-white/80 p-3">
                <div className="mb-2 h-3 w-2/3 rounded bg-slate-300" />
                <div className="mb-2 h-2 w-full rounded bg-slate-200" />
                <div className="mb-2 h-2 w-5/6 rounded bg-slate-200" />
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="h-12 rounded bg-slate-100" />
                  <div className="h-12 rounded bg-slate-100" />
                </div>
              </div>

              <h2 className="font-semibold text-slate-900">{template.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{template.description}</p>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Enter your resume details</h2>
              <p className="text-sm text-slate-600">
                Selected template: {templateOptions.find((template) => template.id === selectedTemplate)?.name}
              </p>
            </div>
          </div>

          <div className="mb-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">Upload profile photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-slate-600 file:mr-4 file:rounded file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white"
            />

            {data.profileImage && (
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={data.profileImage}
                  alt="Profile preview"
                  className="h-16 w-16 rounded-full border object-cover"
                />
                <p className="text-sm text-slate-600">Photo uploaded successfully.</p>
              </div>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <input
              name="name"
              value={data.name}
              onChange={handleChange}
              placeholder="Full name"
              className="rounded-lg border p-3"
              required
            />
            <input
              name="role"
              value={data.role}
              onChange={handleChange}
              placeholder="Job title / role"
              className="rounded-lg border p-3"
              required
            />
            <input
              name="email"
              type="email"
              value={data.email}
              onChange={handleChange}
              placeholder="Email address"
              className="rounded-lg border p-3"
              required
            />
            <input
              name="phone"
              value={data.phone}
              onChange={handleChange}
              placeholder="Phone number"
              className="rounded-lg border p-3"
              required
            />
            <input
              name="location"
              value={data.location}
              onChange={handleChange}
              placeholder="Location"
              className="rounded-lg border p-3"
            />
            <input
              name="linkedin"
              value={data.linkedin}
              onChange={handleChange}
              placeholder="LinkedIn URL"
              className="rounded-lg border p-3"
            />
          </div>

          <input
            name="portfolio"
            value={data.portfolio}
            onChange={handleChange}
            placeholder="Portfolio / GitHub URL"
            className="mt-4 w-full rounded-lg border p-3"
          />

          <textarea
            name="summary"
            value={data.summary}
            onChange={handleChange}
            placeholder="Professional summary"
            className="mt-4 min-h-24 w-full rounded-lg border p-3"
            required
          />

          <textarea
            name="skills"
            value={data.skills}
            onChange={handleChange}
            placeholder="Skills (comma separated, e.g. React, Node.js, CSS, MongoDB)"
            className="mt-4 min-h-20 w-full rounded-lg border p-3"
            required
          />

          <textarea
            name="experience"
            value={data.experience}
            onChange={handleChange}
            placeholder="Work experience / internships"
            className="mt-4 min-h-24 w-full rounded-lg border p-3"
            required
          />

          <textarea
            name="projects"
            value={data.projects}
            onChange={handleChange}
            placeholder="Projects and responsibilities"
            className="mt-4 min-h-24 w-full rounded-lg border p-3"
          />

          <textarea
            name="education"
            value={data.education}
            onChange={handleChange}
            placeholder="Education details"
            className="mt-4 min-h-24 w-full rounded-lg border p-3"
            required
          />

          <div className="grid gap-4 md:grid-cols-2">
            <textarea
              name="certifications"
              value={data.certifications}
              onChange={handleChange}
              placeholder="Certifications (comma separated)"
              className="mt-4 min-h-24 w-full rounded-lg border p-3"
            />

            <textarea
              name="languages"
              value={data.languages}
              onChange={handleChange}
              placeholder="Languages known (comma separated)"
              className="mt-4 min-h-24 w-full rounded-lg border p-3"
            />
          </div>

          <textarea
            name="achievements"
            value={data.achievements}
            onChange={handleChange}
            placeholder="Achievements / extracurricular activities"
            className="mt-4 min-h-24 w-full rounded-lg border p-3"
          />

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              Generate Resume
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="rounded-lg border px-5 py-3 font-medium text-slate-700 hover:bg-slate-50"
            >
              Back to Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateResume;
