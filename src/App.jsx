import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Menu,
  X,
  Download,
  Code2,
  ArrowRight
} from "lucide-react";

// 👉 Quick personal tweaks
const YOUR_NAME = "Joshua Mallya";
const TAGLINE = "Frontend Developer • React • Tailwind CSS";
const EMAIL = "mallyajoshua24@gmail.com"; // change me
const LOCATION = "Dar es salam, Tanzania";
const RESUME_URL = "/resume.pdf"; // place resume.pdf in /public

const projects = [
  {
    title: "Modern Portfolio",
    description:
      "A fast, responsive portfolio template using React, Tailwind, and Framer Motion.",
    tags: ["React", "Tailwind", "Framer Motion"],
    live: "#",
    repo: "#",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "E‑commerce UI",
    description:
      "Reusable product cards, cart logic, and checkout micro-interactions.",
    tags: ["React", "Vite", "State"],
    live: "#",
    repo: "#",
    image:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Dashboard Kit",
    description:
      "Analytics dashboard with charts and theming hooks.",
    tags: ["React", "Charts", "Hooks"],
    live: "#",
    repo: "#",
    image:
      "https://images.unsplash.com/photo-1551281044-8b29a0b3a8a5?q=80&w=1600&auto=format&fit=crop"
  }
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Vite",
  "Tailwind CSS",
  "Framer Motion",
  "Git",
  "REST APIs",
  "Accessibility",
  "Testing"
];

export default function Portfolio() {
  const [open, setOpen] = useState(false);

  // Used for gradient avatar initials
  const initials = useMemo(
    () =>
      YOUR_NAME
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    []
  );

  const handleEmailClick = () => {
    const subject = encodeURIComponent("Portfolio Inquiry");
    const body = encodeURIComponent(
      "Hello " +
        YOUR_NAME +
        ",\n\nI saw your portfolio and would love to connect about...\n\n—"
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-indigo-100 selection:text-indigo-800">
      {/* Decorative gradient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-pink-50" />
        <div className="absolute right-[-15%] top-[-10%] h-72 w-72 rounded-full bg-gradient-to-br from-indigo-200 to-fuchsia-200 blur-3xl opacity-50" />
        <div className="absolute left-[-10%] bottom-[-10%] h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-200 to-cyan-200 blur-3xl opacity-40" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200/60">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white font-semibold shadow-lg shadow-indigo-500/20">
              {initials}
            </div>
            <div className="leading-tight">
              <p className="font-semibold">{YOUR_NAME}</p>
              <p className="text-xs text-slate-500">{LOCATION}</p>
            </div>
          </div>

          <ul className="hidden items-center gap-6 md:flex">
            <li><a className="hover:text-indigo-600" href="#about">About</a></li>
            <li><a className="hover:text-indigo-600" href="#projects">Projects</a></li>
            <li><a className="hover:text-indigo-600" href="#skills">Skills</a></li>
            <li><a className="hover:text-indigo-600" href="#contact">Contact</a></li>
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={RESUME_URL}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-slate-50"
              download
            >
              <Download size={16} /> Resume
            </a>
            <button
              onClick={handleEmailClick}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700"
            >
              <Mail size={16} /> Email
            </button>
          </div>

          <button
            onClick={() => setOpen((s) => !s)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 shadow-sm md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-slate-200/60 bg-white/80 backdrop-blur">
            <ul className="mx-auto max-w-7xl px-4 py-3 space-y-3">
              {[
                ["About", "#about"],
                ["Projects", "#projects"],
                ["Skills", "#skills"],
                ["Contact", "#contact"]
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-slate-100"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-14 pb-20 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className=""
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm">
              <Code2 size={14} /> Available for freelance
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Building delightful, fast <span className="bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">web experiences</span>
            </h1>
            <p className="mt-4 max-w-prose text-slate-600">
              {TAGLINE}. I craft responsive UIs, accessible components, and smooth interactions.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={handleEmailClick}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-700"
              >
                <Mail size={18} /> Email Me
              </button>
              <a
                href={RESUME_URL}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold shadow hover:bg-slate-50"
                download
              >
                <Download size={18} /> Download Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold hover:underline"
              >
                View Projects <ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-slate-500">
              <a className="hover:text-slate-900" href="#" aria-label="GitHub">
                <Github />
              </a>
              <a className="hover:text-slate-900" href="#" aria-label="LinkedIn">
                <Linkedin />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto"
          >
            <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200 md:w-80">
              <img
                alt="avatar"
                className="h-full w-full object-cover"
                src="/public/J_Mallya.jpeg"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-fuchsia-500/10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold">About</h2>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-600">
                I'm a frontend developer focused on clean design, performance, and accessibility.
                I love turning complex problems into elegant, user‑friendly interfaces.
              </p>
              <p className="mt-4 text-slate-600">
                Beyond the code editor, I enjoy learning new tools and sharing knowledge through
                documentation and small open‑source contributions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={p.image} alt="project cover" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={p.live} className="inline-flex items-center gap-1 text-sm font-medium hover:text-indigo-600">
                    Live <ExternalLink size={16} />
                  </a>
                  <a href={p.repo} className="inline-flex items-center gap-1 text-sm font-medium hover:text-indigo-600">
                    Code <Github size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <h2 className="text-2xl font-bold">Skills</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-2 text-slate-600">I'm open to freelance and full‑time opportunities.</p>
            <div className="mt-4 flex items-center gap-3">
              <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-slate-50" href={`mailto:${EMAIL}`}>
                <Mail size={16} /> {EMAIL}
              </a>
              <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-slate-50" href="https://github.com">
                <Github size={16} /> GitHub
              </a>
              <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-slate-50" href="https://www.linkedin.com/in/joshua-mallya-4203b6222/">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <form onSubmit={handleFormSubmit} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Name</label>
                <input name="name" required className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Jane Doe" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Email</label>
                <input type="email" name="email" required className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="jane@example.com" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Message</label>
                <textarea name="message" rows={5} required className="resize-y rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Tell me about your project..." />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">This will open your email app with your message pre‑filled.</p>
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-700">
                  <Mail size={16} /> Send Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 bg-white/60 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 md:px-8">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} {YOUR_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-500">
            <a className="hover:text-slate-900" href="#" aria-label="GitHub"><Github size={18} /></a>
            <a className="hover:text-slate-900" href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className="hover:text-slate-900" href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
