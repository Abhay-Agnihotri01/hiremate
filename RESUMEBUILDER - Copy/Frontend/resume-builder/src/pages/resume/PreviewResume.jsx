import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiExternalLink,
  FiFolder,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";

const templateStyles = {
  modern: {
    wrapper: "border-sky-200 bg-sky-50",
    header: "bg-sky-700 text-white",
    accent: "text-sky-700",
    chip: "bg-sky-100 text-sky-700",
  },
  classic: {
    wrapper: "border-slate-200 bg-white",
    header: "bg-slate-800 text-white",
    accent: "text-slate-800",
    chip: "bg-slate-100 text-slate-700",
  },
  emerald: {
    wrapper: "border-emerald-200 bg-emerald-50",
    header: "bg-emerald-700 text-white",
    accent: "text-emerald-700",
    chip: "bg-emerald-100 text-emerald-700",
  },
  royal: {
    wrapper: "border-violet-200 bg-violet-50",
    header: "bg-violet-700 text-white",
    accent: "text-violet-700",
    chip: "bg-violet-100 text-violet-700",
  },
  executive: {
    wrapper: "border-zinc-300 bg-zinc-100",
    header: "bg-zinc-900 text-white",
    accent: "text-zinc-900",
    chip: "bg-zinc-200 text-zinc-800",
  },
};

const SectionTitle = ({ icon, title, accentClass }) => (
  <h2 className={`mb-4 flex items-center gap-3 text-2xl font-bold print:mb-3 print:text-lg ${accentClass}`}>
    <span className="rounded-full bg-white p-3 text-lg shadow-md print:p-2 print:text-base">{icon}</span>
    <span>{title}</span>
  </h2>
);

const ContactPill = ({ icon, text }) => {
  if (!text) {
    return null;
  }

  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm break-all whitespace-normal backdrop-blur-sm print:px-2 print:py-1 print:text-[10px] print:backdrop-blur-none print:bg-white print:text-gray-900">
      {icon}
      {text}
    </span>
  );
};

const PreviewResume = () => {
  const navigate = useNavigate();

  let data = null;
  try {
    data = JSON.parse(localStorage.getItem("resume") || "null");
  } catch {
    data = null;
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="rounded-xl bg-white p-6 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">No resume found</h1>
          <p className="mt-2 text-slate-600">Please choose a template and create your resume first.</p>
          <button
            onClick={() => navigate("/create")}
            className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
          >
            Go to Create Resume
          </button>
        </div>
      </div>
    );
  }

  const theme = templateStyles[data.template] || templateStyles.modern;
  const splitValues = (value) =>
    (value || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const skills = splitValues(data.skills);
  const certifications = splitValues(data.certifications);
  const languages = splitValues(data.languages);

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 print:bg-white print:px-0 print:py-0 print:text-[11px]">
      <div className="mx-auto mb-6 flex max-w-5xl flex-wrap gap-3 print:hidden">
        <button
          onClick={() => navigate("/create")}
          className="rounded border bg-white px-4 py-2 text-slate-700 hover:bg-slate-50"
        >
          Back to Templates
        </button>
        <button
          onClick={handleDownloadPdf}
          className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
        >
          Download PDF
        </button>
        <p className="flex items-center text-sm text-slate-600">
          Colors are preserved in PDF. If needed, enable <span className="mx-1 font-semibold">Background graphics</span>.
        </p>
      </div>

      <div
        className={`resume-print-page mx-auto max-w-5xl overflow-hidden rounded-2xl border shadow-sm print:max-w-full print:rounded-none print:border-0 print:shadow-none print:overflow-visible ${theme.wrapper}`}
        style={{ WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" }}
      >
        <div className={`flex flex-col gap-6 p-8 print:flex-row print:items-start print:gap-3 print:p-5 md:flex-row md:items-center md:justify-between border-b-4 border-white/30 ${theme.header}`}>
          <div className="min-w-0 flex-1">

            <h1 className="mt-4 text-4xl font-bold tracking-tight print:mt-2 print:text-3xl">{data.name}</h1>
            <p className="mt-2 text-lg font-medium opacity-95 print:mt-1 print:text-base">{data.role}</p>

            <div className="mt-4 flex max-w-full flex-wrap gap-2 print:mt-3">
              <ContactPill icon={<FiMail />} text={data.email} />
              <ContactPill icon={<FiPhone />} text={data.phone} />
              <ContactPill icon={<FiMapPin />} text={data.location} />
            </div>

            <div className="mt-2 flex max-w-full flex-wrap gap-2">
              <ContactPill icon={<FiExternalLink />} text={data.linkedin} />
              <ContactPill icon={<FiGlobe />} text={data.portfolio} />
            </div>
          </div>

          {data.profileImage && (
            <img
              src={data.profileImage}
              alt={`${data.name} profile`}
              className="h-32 w-32 shrink-0 rounded-full border-4 border-white/70 object-cover shadow-lg print:h-20 print:w-20"
            />
          )}
        </div>

        <div className="grid gap-10 p-8 print:gap-6 print:p-5 md:grid-cols-[1.8fr_1fr]">
          <div>
            <section className="resume-section mb-8 rounded-lg bg-white p-6 shadow-md border border-gray-200 print:mb-4 print:p-4">
              <SectionTitle
                icon={<FiUser />}
                title="Professional Summary"
                accentClass={theme.accent}
              />
              <p className="whitespace-pre-line leading-8 text-slate-700 print:leading-6">{data.summary}</p>
            </section>

            <section className="resume-section mb-8 rounded-lg bg-white p-6 shadow-md border border-gray-200 print:mb-4 print:p-4">
              <SectionTitle
                icon={<FiBriefcase />}
                title="Experience"
                accentClass={theme.accent}
              />
              <p className="whitespace-pre-line leading-8 text-slate-700 print:leading-6">{data.experience}</p>
            </section>

            {data.projects && (
              <section className="resume-section mb-6 rounded-xl bg-white/80 p-5 shadow-sm print:mb-3 print:p-3">
                <SectionTitle
                  icon={<FiFolder />}
                  title="Projects"
                  accentClass={theme.accent}
                />
                <p className="whitespace-pre-line leading-7 text-slate-700 print:leading-5">{data.projects}</p>
              </section>
            )}

            {data.achievements && (
              <section className="resume-section rounded-xl bg-white/80 p-5 shadow-sm print:p-3">
                <SectionTitle
                  icon={<FiAward />}
                  title="Achievements"
                  accentClass={theme.accent}
                />
                <p className="whitespace-pre-line leading-7 text-slate-700 print:leading-5">{data.achievements}</p>
              </section>
            )}
          </div>

          <div>
            <section className="resume-section mb-8 rounded-lg bg-white p-6 shadow-md border border-gray-200 print:mb-4 print:p-4">
              <SectionTitle
                icon={<FiBookOpen />}
                title="Education"
                accentClass={theme.accent}
              />
              <p className="whitespace-pre-line leading-8 text-slate-700 print:leading-6">{data.education}</p>
            </section>

            <section className="resume-section mb-8 rounded-lg bg-white p-6 shadow-md border border-gray-200 print:mb-4 print:p-4">
              <SectionTitle
                icon={<FiCode />}
                title="Skills"
                accentClass={theme.accent}
              />
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className={`rounded-full px-4 py-2 text-sm font-medium print:px-3 print:py-1 print:text-[11px] ${theme.chip}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {certifications.length > 0 && (
              <section className="resume-section mb-6 rounded-xl bg-white/80 p-5 shadow-sm print:mb-3 print:p-3">
                <SectionTitle
                  icon={<FiAward />}
                  title="Certifications"
                  accentClass={theme.accent}
                />
                <ul className="list-disc space-y-2 pl-5 text-slate-700 print:space-y-1">
                  {certifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {languages.length > 0 && (
              <section className="resume-section rounded-xl bg-white/80 p-5 shadow-sm print:p-3">
                <SectionTitle
                  icon={<FiGlobe />}
                  title="Languages"
                  accentClass={theme.accent}
                />
                <ul className="list-disc space-y-2 pl-5 text-slate-700 print:space-y-1">
                  {languages.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewResume;
