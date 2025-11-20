import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

// Harsh Mishra — Portfolio Website (fixed EmailJS send usage and safer form handling)
// Notes:
// - Tailwind classes are used throughout. Ensure Tailwind is configured in your project.
// - Keys (service/template/public) were provided by the user and are used below.

// --- EmailJS init (public key provided by user) ---
emailjs.init("b8B2S7laC-cyBY1r5");
const EMAILJS_SERVICE = "service_a9i297u";
const EMAILJS_TEMPLATE = "template_udzuhsr";
const EMAILJS_PUBLIC = "b8B2S7laC-cyBY1r5";

const projects = [
  { title: "Diwali Sales Data Analysis", tech: "Python · Pandas · Matplotlib", link: "https://github.com/harshmishra3009/My-DA-Project/" },
  { title: "Telecom Churn Data Analysis", tech: "Python · Pandas · Seaborn", link: "https://github.com/harshmishra3009/Churned-Data-Analysis" },
  { title: "Pizza Sales Data Analysis", tech: "SQL", link: "https://github.com/harshmishra3009/Pizza-Sales-Analysis-SQL" },
  { title: "Company Database Project", tech: "MySQL · SQL", link: "https://github.com/harshmishra3009/company-database-sql" },
  { title: "Train Schedule & Fare Dashboard", tech: "Power BI", link: "https://github.com/harshmishra3009/Train-Fare-Analysis" },
  { title: "Coffee Shop Sales Analysis", tech: "Excel · Power Query", link: "https://github.com/harshmishra3009/Excel-Project" },
];

export default function Portfolio() {
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    // placeholder for any runtime checks
  }, []);

  const resumeDownload = () => {
    const url = "https://drive.google.com/uc?export=download&id=1CLGHl8z0rJjWY4CSlcE30FyNurtdBd33";
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    const fd = new FormData(e.target);

    // Build params that match the template variables in EmailJS
    const params = {
      from_name: fd.get("name") || "",
      from_email: fd.get("email") || "",
      message: fd.get("message") || "",
    };

    // Basic validation
    if (!params.from_name || !params.from_email || !params.message) {
      setStatusMessage("Please fill name, email and message before sending.");
      return;
    }

    try {
      // Ensure we pass the public key as the fourth argument (works even if init was called)
      const res = await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, params, EMAILJS_PUBLIC);
      console.log("EmailJS result:", res);
      setStatusMessage("Thank you! Your message has been sent.");
      e.target.reset();
    } catch (err) {
      console.error("EmailJS send error:", err);
      setStatusMessage("Failed to send message. Please try again later.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-[#f7fbff] to-white text-gray-900 font-sans">
      {/* NAV */}
      <nav className="fixed w-full z-40 top-0 left-0">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 text-white flex items-center justify-center font-semibold">HM</div>
            <div>
              <div className="text-sm font-semibold">Harsh Mishra</div>
              <div className="text-xs text-gray-500">MBA • Data Analyst</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#projects" className="hover:text-indigo-600">Work</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#contact" className="px-4 py-2 bg-indigo-600 text-white rounded-full">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="pt-24 pb-20 relative z-[9999]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Growth-focused <span className="text-indigo-600">Data Strategy</span> &amp; Visuals that move metrics
            </h1>
            <p className="text-gray-700 max-w-xl">Entry-level Data Analyst skilled in Python, SQL, Excel, and Power BI. I work on real datasets, build dashboards, and analyze patterns to turn raw data into clear business insights.</p>

            <div className="flex items-center gap-4">
              <a href="#projects" className="inline-flex items-center gap-3 px-6 py-3 bg-indigo-600 text-white rounded-full shadow-lg">View Work</a>
              <a href="#contact" className="text-sm text-gray-600">Let's collaborate →</a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 max-w-md">
              <div className="px-4 py-3 bg-white rounded-2xl shadow text-center">
                <div className="text-xl font-bold">0-1 yr</div>
                <div className="text-xs text-gray-500">Experience</div>
              </div>
              <div className="px-4 py-3 bg-white rounded-2xl shadow text-center">
                <div className="text-xl font-bold">8+</div>
                <div className="text-xs text-gray-500">Projects</div>
              </div>
              <div className="px-4 py-3 bg-white rounded-2xl shadow text-center">
                <div className="text-xl font-bold">3+</div>
                <div className="text-xs text-gray-500">Tools</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3 items-center text-sm text-gray-600">
              <span>Tools:</span>
              <div className="flex gap-2">
                <Tag name="Python" />
                <Tag name="SQL" />
                <Tag name="Power BI" />
                <Tag name="Excel" />
              </div>
            </div>
          </div>

          {/* stylized profile card (photo integrated) */}
          <div className="relative flex justify-center md:justify-end">
            {/* decorative shapes */}
            <svg viewBox="0 0 400 400" className="pointer-events-none absolute -z-10 -left-10 md:-left-0 w-72 h-72 md:w-96 md:h-96" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0" stopColor="#ffd57e" />
                  <stop offset="1" stopColor="#ff9aa2" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="160" fill="url(#g1)" opacity="0.18" />
            </svg>

            <div className="w-96 bg-white rounded-3xl shadow-2xl p-6 relative z-[99999] pointer-events-auto">
              <div className="flex items-center gap-4">
                {/* Profile image — uses direct image URL */}
                <img
                  src="https://i.ibb.co/Y4pTjbP5/IMG-20240215-210047.jpg"
                  alt="Harsh Mishra"
                  className="w-32 h-32 rounded-full object-cover shadow-2xl border-4 border-white"
                />
                <div>
                  <div className="font-semibold">Harsh Mishra</div>
                  <div className="text-xs text-gray-500">MBA • Data Analyst</div>
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-700">I design dashboards and analytics workflows for growth teams — from ETL to executive decks.</div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                <Stat label="Projects" value="8+" />
                <Stat label="Dashboards" value="5+" />
                <Stat label="Satisfaction" value="96%" />
              </div>

              <div className="mt-4 flex gap-3 relative z-[999] pointer-events-auto">
                <a href="#contact" className="flex-1 text-center px-3 py-2 bg-indigo-600 text-white rounded-lg">Contact</a>
                <button
                  onClick={resumeDownload}
                  className="flex-1 text-center px-3 py-2 border rounded-lg bg-white cursor-pointer"
                >
                  Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PROJECTS — big showcase */}
      <section id="projects" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Selected Projects</h2>
            <p className="text-sm text-gray-500">Case studies focused on growth metrics</p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / STATS strip */}
      <section id="about" className="py-12 bg-gradient-to-r from-indigo-50 to-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold">About</h3>
            <p className="mt-4 text-gray-700">I combine business sense from an MBA with practical data engineering and visualization to deliver growth impact. I prefer small, iterative improvements that compound — experiments, dashboards, and reports that tell the right story.</p>
          </div>

          <div className="flex gap-4">
            <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-xs text-gray-500">Primary Focus</div>
              <div className="font-semibold mt-2">Product Growth & Analytics</div>
              <div className="mt-3 text-sm text-gray-600">Dashboards, Funnels, Cohorts, A/B analysis.</div>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-xs text-gray-500">Delivery</div>
              <div className="font-semibold mt-2">From Prototype to Production</div>
              <div className="mt-3 text-sm text-gray-600">Scripts, scheduled pipelines, and executive dashboards.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 relative z-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold">Work with me</h3>
            <p className="mt-4 text-gray-700">Available for freelance and full-time roles. Send a short message and I'll respond quickly.</p>

            {statusMessage && (
  <div className="p-3 mb-3 text-sm bg-green-100 text-green-700 rounded-lg">{statusMessage}</div>
)}

<div className="mt-6">
              <form className="grid gap-3" onSubmit={handleSubmit}>
                <input name="name" placeholder="Your name" className="w-full p-3 border rounded-lg" />
                <input name="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
                <textarea name="message" placeholder="Brief message" className="w-full p-3 border rounded-lg" rows={4} />
                <div className="flex gap-3">
                  <button type="submit" className="px-6 py-3 bg-indigo-600 text-white rounded-lg">Send</button>
                  <a href="mailto:mishra.harsh952000@gmail.com" className="px-6 py-3 border rounded-lg">Email</a>
                </div>
              </form>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-sm relative z-[999] pointer-events-auto">
            <div className="text-sm text-gray-500">Contact</div>
            <div className="font-semibold mt-2">Harsh Mishra</div>
            <div className="text-sm text-gray-600 mt-2">📍 Indore, Madhya Pradesh</div>
            <div className="text-sm text-gray-600 mt-1">📧 mishra.harsh952000@gmail.com</div>
            <div className="text-sm text-gray-600 mt-1">📱 +91 73557 37542</div>

            <div className="mt-4 flex gap-3">
              <a href="https://github.com/harshmishra3009" target="_blank" rel="noopener noreferrer" className="px-3 py-2 border rounded-md text-sm flex items-center gap-2">
                {/* GitHub Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-80 group-hover:opacity-100">
                  <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.43 7.86 10.96.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.21 1.79 1.21 1.04 1.79 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.71 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.52.11-3.17 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.65.23 2.87.11 3.17.75.81 1.2 1.84 1.2 3.1 0 4.44-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18 0 1.57-.01 2.84-.01 3.22 0 .31.21.68.8.56A10.53 10.53 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z"/>
                </svg>
                GitHub</a>
              <a href="https://www.linkedin.com/in/harshmishra9/" target="_blank" rel="noopener noreferrer" className="px-3 py-2 border rounded-md text-sm flex items-center gap-2">
                {/* LinkedIn Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-80 group-hover:opacity-100">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-.9 1.8-2.2 3.9-2.2 4.2 0 5 2.7 5 6.2V24h-4v-8.7c0-2.1-.1-4.8-3-4.8-3 0-3.4 2.3-3.4 4.6V24h-4V8z"/>
                </svg>
                LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Harsh Mishra • Growth & Insights</div>
      </footer>
    </main>
  );
}


function Tag({ name }) {
  return (
    <div className="px-3 py-1 bg-white rounded-full text-xs shadow-sm">
      {name}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-sm font-semibold">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const stripes = ["from-indigo-400", "from-pink-300", "from-yellow-300", "from-green-300"];
  const color = stripes[index % stripes.length];

  return (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="block group cursor-pointer pointer-events-auto">
    <article className="bg-white pointer-events-auto rounded-2xl shadow-lg overflow-hidden group">
      <div className={`w-full h-40 bg-gradient-to-br ${color} to-white flex items-center justify-center text-white font-semibold`}>
        {/* SVG placeholder for project visual */}
        <svg width="180" height="90" viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg">
          <rect width="180" height="90" rx="8" fill="rgba(255,255,255,0.12)" />
          <g fill="white" opacity="0.9">
            <circle cx="30" cy="45" r="10" />
            <rect x="55" y="30" width="110" height="8" rx="4" />
            <rect x="55" y="46" width="80" height="8" rx="4" />
          </g>
        </svg>
      </div>

      <div className="p-4">
        <h4 className="font-semibold">{project.title}</h4>
        <p className="text-xs text-gray-500 mt-1">{project.tech}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-indigo-600 group-hover:underline">View →</span>
          <div className="text-xs text-gray-400">Case study</div>
        </div>
      </div>
    </article></a>
  );
}
