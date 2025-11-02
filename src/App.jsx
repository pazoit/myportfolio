import React, { useState } from "react";


export default function Portfolio() {
  const [dark, setDark] = useState(false);

  const projects = [
  
    {
      name: "product management app",
      desc: "A web application to manage products",
      tech: ["React", "TypeScript", "tailwindcss"],
      link: "https://github.com/pazoit/ProductMangementApp",
    },
  ];

  const experiences = [
    {
      role: "Software Engineering Intern",
      org: "CPCIC",
      period: "Jun 2024 - Dec 2024",
      bullets: [
        "contributed in data-entry ",
        "Supported database and MS SQL Server demos.",
        "Facilitated concept notes and workshop prep for bio-waste supply chain.",
      ],
    },
    {
      role: "trainee",
      org: "code2connect at SOLVIT AFRICA",
      period: "july-2025 - sep 2025",
      bullets: [
        "Developed  websites  using React and TailwindCSS.",
        " Collaborated with team members to design and implement user-friendly interfaces.",
      ],
    }
  ];

  const bio = `Hi — I'm Patrick Bitsinda, a Software Engineering graduate from AUCA (Faculty of Information Technology). I build web apps with a focus on clean UI, reliable backends, and front-end meaningful projects that connect people to services.`;

  return (
    <div className={dark ? "bg-gray-900 text-gray-100 min-h-screen" : "bg-white text-gray-800 min-h-screen"}>
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Patrick Bitsinda</h1>
          <p className="text-sm opacity-70">Software Engineer · Web & full-stack · Rwanda</p>
        </div>
        <div className="flex items-center gap-3">
          <a className="text-sm underline" href="#projects">Projects</a>
          <a className="text-sm underline" href="#contact">Contact</a>
          <button
            onClick={() => setDark(!dark)}
            className="ml-4 p-2 rounded-lg border"
            aria-label="Toggle theme"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">I build reliable web applications that people enjoy using.</h2>
            <p className="mt-4 text-lg opacity-80">{bio}</p>

            <div className="mt-6 flex gap-3">
              <a href="#projects" className="px-4 py-2 rounded-md border">See projects</a>
              <a href="#contact" className="px-4 py-2 rounded-md bg-blue-600 text-white">Get in touch</a>
            </div>

            <div className="mt-6 flex gap-3 text-sm opacity-80">
              <div>📧 <a href="mailto:your.email@example.com" className="underline">your.email@example.com</a></div>
              <div>—</div>
              <div>📍 Kigali, Rwanda</div>
            </div>
          </div>

          <div className="p-6 rounded-xl border flex items-center justify-center">

            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 mx-auto">
              <img src="profile.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-bold">Selected projects</h3>
          <p className="text-sm opacity-75 mt-1">A few things I've shipped — click to view the repo or demo.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            {projects.map((p) => (
              <article key={p.name} className="p-4 rounded-lg border hover:shadow-lg transition">
                <h4 className="font-semibold text-lg">{p.name}</h4>
                <p className="text-sm opacity-80 mt-2">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-full border">{t}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <a href={p.link} className="text-sm underline">View project</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-12">
          <h3 className="text-2xl font-bold">Experience</h3>
          <div className="mt-4 space-y-4">
            {experiences.map((e) => (
              <div key={e.role} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{e.role} — {e.org}</div>
                    <div className="text-sm opacity-70">{e.period}</div>
                  </div>
                </div>
                <ul className="mt-3 list-disc list-inside text-sm opacity-85">
                  {e.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-12 p-6 rounded-lg border">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="text-sm opacity-75 mt-1">Interested in working together? Send me a message.</p>

          <form className="mt-4 grid sm:grid-cols-2 gap-4">
            <input className="p-3 rounded-md border" placeholder="Your name" />
            <input className="p-3 rounded-md border" placeholder="Your email" />
            <input className="p-3 rounded-md border sm:col-span-2" placeholder="Subject" />
            <textarea className="p-3 rounded-md border sm:col-span-2" rows={4} placeholder="Message" />
            <div className="sm:col-span-2">
              <button type="button" className="px-4 py-2 rounded-md bg-green-600 text-white">Send message</button>
            </div>
          </form>
        </section>

        <footer className="mt-12 py-6 text-center opacity-70">
          © {new Date().getFullYear()} Patrick Bitsinda — Built with 
        </footer>
      </main>
    </div>
  );
}
