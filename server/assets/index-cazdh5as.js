import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext, useRef } from "react";
import { Sun, Moon, Sparkles, Mail, ArrowRight, ArrowUpRight, Download, GraduationCap, MapPin, Palette, Code2, Figma, Layers, Briefcase, Award, Linkedin, Github, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
const ThemeCtx = createContext({
  theme: "dark",
  toggle: () => {
  }
});
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("nv-theme");
    const initial = stored ?? "dark";
    setTheme(initial);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("nv-theme", theme);
  }, [theme]);
  return /* @__PURE__ */ jsx(ThemeCtx.Provider, { value: { theme, toggle: () => setTheme((t) => t === "dark" ? "light" : "dark") }, children });
}
const useTheme = () => useContext(ThemeCtx);
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.body.classList.add("has-custom-cursor");
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let hovering = false;
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
      }
    };
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        const s = hovering ? 1.8 : 1;
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%) scale(${s})`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    const onOver = (e) => {
      const t = e.target;
      hovering = !!t.closest("a, button, [data-cursor='hover'], input, textarea");
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: ringRef,
        className: "pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-primary/70 mix-blend-difference transition-[width,height,background] duration-200",
        style: { willChange: "transform" }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: dotRef,
        className: "pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-primary",
        style: { willChange: "transform" }
      }
    )
  ] });
}
function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const on = (e) => {
      if (!ref.current) return;
      ref.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, oklch(0.7 0.28 290 / 0.15), transparent 60%)`;
    };
    window.addEventListener("mousemove", on);
    return () => window.removeEventListener("mousemove", on);
  }, []);
  return /* @__PURE__ */ jsx("div", { ref, className: "pointer-events-none fixed inset-0 z-[1] transition-[background] duration-100" });
}
const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" }
];
function Nav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return /* @__PURE__ */ jsx(
    motion.header,
    {
      initial: { y: -40, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.6, ease: "easeOut" },
      className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`,
      children: /* @__PURE__ */ jsx("div", { className: "mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 md:px-8", children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: `flex w-full items-center justify-between rounded-full px-5 py-3 transition-all ${scrolled ? "glass shadow-elegant" : ""}`,
          children: [
            /* @__PURE__ */ jsxs("a", { href: "#home", className: "flex items-center gap-2 text-sm font-bold tracking-tight", children: [
              /* @__PURE__ */ jsx("span", { className: "grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground", children: "N" }),
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Nivas.dev" })
            ] }),
            /* @__PURE__ */ jsx("nav", { className: "hidden items-center gap-1 md:flex", children: links.map((l) => /* @__PURE__ */ jsx(
              "a",
              {
                href: l.href,
                className: "rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                children: l.label
              },
              l.href
            )) }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: toggle,
                "aria-label": "Toggle theme",
                className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-secondary/60 transition-all hover:shadow-glow",
                children: /* @__PURE__ */ jsx(
                  motion.span,
                  {
                    initial: { rotate: -90, opacity: 0 },
                    animate: { rotate: 0, opacity: 1 },
                    transition: { duration: 0.4 },
                    children: theme === "dark" ? /* @__PURE__ */ jsx(Sun, { size: 16 }) : /* @__PURE__ */ jsx(Moon, { size: 16 })
                  },
                  theme
                )
              }
            )
          ]
        }
      ) })
    }
  );
}
const profile = "/assets/profile-DVLH1rtX.jpg";
const roles = [
  "Computer Science Student",
  "UI/UX Designer",
  "Creative Developer",
  "Web Designer",
  "Problem Solver"
];
function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return /* @__PURE__ */ jsxs("section", { id: "home", className: "relative isolate flex min-h-screen items-center overflow-hidden pt-28 pb-16", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-aurora" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" }),
    /* @__PURE__ */ jsx("div", { className: "absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-blob" }),
    /* @__PURE__ */ jsx("div", { className: "absolute -right-32 bottom-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-3xl animate-blob [animation-delay:-9s]" }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur",
            children: [
              /* @__PURE__ */ jsxs("span", { className: "relative flex h-2 w-2", children: [
                /* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" }),
                /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-primary" })
              ] }),
              "Available for opportunities · Coimbatore, IN"
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1, duration: 0.7 },
            className: "mt-6 text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl",
            children: [
              /* @__PURE__ */ jsx("span", { className: "block", children: "Nivas" }),
              /* @__PURE__ */ jsx("span", { className: "block text-gradient", children: "Thanga Ganapathy" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center gap-3 text-lg sm:text-xl", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "I am a" }),
          /* @__PURE__ */ jsx("div", { className: "relative h-7 overflow-hidden", children: /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsx(
            motion.span,
            {
              initial: { y: 24, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              exit: { y: -24, opacity: 0 },
              transition: { duration: 0.4 },
              className: "block bg-gradient-to-r from-primary to-accent bg-clip-text font-semibold text-transparent",
              children: roles[i]
            },
            i
          ) }) })
        ] }),
        /* @__PURE__ */ jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.3, duration: 0.8 },
            className: "mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
            children: "Computer Science student crafting AI-era digital experiences — clean interfaces, considered motion, and pixel-tight execution that users actually feel."
          }
        ),
        /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.45, duration: 0.6 },
            className: "mt-8 flex flex-wrap items-center gap-3",
            children: [
              /* @__PURE__ */ jsxs(
                "a",
                {
                  href: "#contact",
                  className: "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105",
                  children: [
                    /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }),
                    "Contact Me",
                    /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                "a",
                {
                  href: "https://late-jade-ueta8tsd.edgeone.app",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "group inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-6 py-3 text-sm font-semibold backdrop-blur transition-all hover:bg-secondary",
                  children: [
                    "View Resume",
                    /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                "a",
                {
                  href: "#work",
                  className: "inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  children: [
                    /* @__PURE__ */ jsx(Download, { className: "h-4 w-4" }),
                    " Download CV"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "mt-12 grid max-w-md grid-cols-3 gap-6", children: [
          ["6.56", "CGPA"],
          ["3+", "Projects"],
          ["2+", "Internship"]
        ].map(([n, l]) => /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-2xl font-bold text-gradient", children: n }),
          /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: l })
        ] }, l)) })
      ] }),
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { delay: 0.2, duration: 0.8 },
          className: "relative mx-auto h-[22rem] w-[22rem] sm:h-[26rem] sm:w-[26rem]",
          children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-[2rem] border border-primary/30" }),
            /* @__PURE__ */ jsx(
              motion.div,
              {
                animate: { rotate: [0, 3, 0, -3, 0] },
                transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
                className: "absolute inset-4 rounded-[1.75rem] border border-accent/30"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 rounded-[2.25rem] bg-gradient-to-tr from-primary/30 via-transparent to-accent/30 blur-2xl" }),
            /* @__PURE__ */ jsx("span", { className: "absolute -left-1 -top-1 h-6 w-6 rounded-tl-2xl border-l-2 border-t-2 border-primary" }),
            /* @__PURE__ */ jsx("span", { className: "absolute -right-1 -top-1 h-6 w-6 rounded-tr-2xl border-r-2 border-t-2 border-accent" }),
            /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 -left-1 h-6 w-6 rounded-bl-2xl border-b-2 border-l-2 border-accent" }),
            /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 -right-1 h-6 w-6 rounded-br-2xl border-b-2 border-r-2 border-primary" }),
            /* @__PURE__ */ jsxs(
              motion.div,
              {
                animate: { y: [0, -12, 0] },
                transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                className: "absolute inset-8 overflow-hidden rounded-3xl border border-border bg-secondary shadow-elegant",
                children: [
                  /* @__PURE__ */ jsx("img", { src: profile, alt: "Nivas Thanga Ganapathy", className: "h-full w-full object-cover" }),
                  /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              motion.div,
              {
                animate: { y: [0, -10, 0] },
                transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                className: "absolute -left-2 top-10 rounded-2xl glass px-3 py-2 text-xs font-medium shadow-elegant",
                children: "🎨 Figma"
              }
            ),
            /* @__PURE__ */ jsx(
              motion.div,
              {
                animate: { y: [0, 10, 0] },
                transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                className: "absolute -right-2 top-32 rounded-2xl glass px-3 py-2 text-xs font-medium shadow-elegant",
                children: "⚡ React"
              }
            ),
            /* @__PURE__ */ jsx(
              motion.div,
              {
                animate: { y: [0, -8, 0] },
                transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                className: "absolute bottom-6 left-6 rounded-2xl glass px-3 py-2 text-xs font-medium shadow-elegant",
                children: "✨ UI/UX"
              }
            )
          ]
        }
      )
    ] })
  ] });
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};
function SectionTitle({ kicker, title, sub }) {
  return /* @__PURE__ */ jsxs(
    motion.div,
    {
      initial: "hidden",
      whileInView: "show",
      viewport: { once: true, amount: 0.4 },
      variants: fadeUp,
      className: "mx-auto mb-14 max-w-2xl text-center",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground", children: [
          /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" }),
          " ",
          kicker
        ] }),
        /* @__PURE__ */ jsx("h2", { className: "text-4xl font-bold tracking-tight sm:text-5xl", children: title.split("|").map(
          (p, idx) => idx % 2 ? /* @__PURE__ */ jsx("span", { className: "text-gradient", children: p }, idx) : /* @__PURE__ */ jsx("span", { children: p }, idx)
        ) }),
        sub && /* @__PURE__ */ jsx("p", { className: "mt-4 text-base text-muted-foreground", children: sub })
      ]
    }
  );
}
function About() {
  return /* @__PURE__ */ jsx("section", { id: "about", className: "relative py-28", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
    /* @__PURE__ */ jsx(SectionTitle, { kicker: "About", title: "Designing the |intersection| of code and craft" }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 md:grid-cols-12", children: [
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          variants: fadeUp,
          className: "glass rounded-3xl p-8 md:col-span-7",
          children: [
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-semibold", children: "Hello — I'm Nivas 👋" }),
            /* @__PURE__ */ jsx("p", { className: "mt-4 leading-relaxed text-muted-foreground", children: "A Computer Science undergrad at Karpagam Academy of Higher Education, based between Virudhunagar and Coimbatore. I design and build interfaces that feel quiet, fast and a little futuristic — with a strong bias toward motion, typography and clarity." }),
            /* @__PURE__ */ jsx("p", { className: "mt-3 leading-relaxed text-muted-foreground", children: "My current obsession is the new wave of AI-era product design: tools that feel intelligent without being noisy. I work across Figma, the web stack and a growing toolbox of generative workflows." }),
            /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap gap-2", children: ["Curious", "Detail-driven", "Motion-led", "AI-native"].map((t) => /* @__PURE__ */ jsx("span", { className: "rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs", children: t }, t)) })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          variants: fadeUp,
          className: "grid gap-4 md:col-span-5",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "glass rounded-3xl p-6", children: [
              /* @__PURE__ */ jsx(GraduationCap, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsx("div", { className: "mt-3 text-sm uppercase tracking-wider text-muted-foreground", children: "Education" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1 font-semibold", children: "B.Sc Computer Science" }),
              /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: "Karpagam Academy of Higher Education · CGPA 6.56" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "glass rounded-3xl p-6", children: [
              /* @__PURE__ */ jsx(MapPin, { className: "h-5 w-5 text-accent" }),
              /* @__PURE__ */ jsx("div", { className: "mt-3 text-sm uppercase tracking-wider text-muted-foreground", children: "Based in" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1 font-semibold", children: "Virudhunagar / Coimbatore" }),
              /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: "Tamil Nadu, India" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "glass rounded-3xl p-6", children: [
              /* @__PURE__ */ jsx(Sparkles, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsx("div", { className: "mt-3 text-sm uppercase tracking-wider text-muted-foreground", children: "Philosophy" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1 font-semibold", children: "Quiet interfaces, loud ideas" })
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
const skillGroups = [
  {
    icon: Palette,
    title: "Design",
    items: ["UI/UX", "Wireframing", "Prototyping", "User Research", "Design Systems"]
  },
  {
    icon: Code2,
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"]
  },
  {
    icon: Figma,
    title: "Tools",
    items: ["Figma", "Canva", "Photoshop", "VS Code", "Notion"]
  }
];
function Skills() {
  return /* @__PURE__ */ jsxs("section", { id: "skills", className: "relative py-28", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
      /* @__PURE__ */ jsx(SectionTitle, { kicker: "Skills", title: "A toolkit |built for the AI era|" }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-3", children: skillGroups.map((g, idx) => /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6, delay: idx * 0.1 },
          className: "group relative overflow-hidden rounded-3xl border border-border glass p-8 transition-all hover:-translate-y-1 hover:shadow-glow",
          children: [
            /* @__PURE__ */ jsx("div", { className: "absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" }),
            /* @__PURE__ */ jsx(g.icon, { className: "h-7 w-7 text-primary" }),
            /* @__PURE__ */ jsx("h3", { className: "mt-4 text-xl font-semibold", children: g.title }),
            /* @__PURE__ */ jsx("ul", { className: "mt-6 space-y-3", children: g.items.map((it) => /* @__PURE__ */ jsxs("li", { className: "flex items-center justify-between border-b border-border/60 pb-2 text-sm", children: [
              /* @__PURE__ */ jsx("span", { children: it }),
              /* @__PURE__ */ jsx(Layers, { className: "h-3.5 w-3.5 text-muted-foreground/60" })
            ] }, it)) })
          ]
        },
        g.title
      )) })
    ] })
  ] });
}
const projects = [
  {
    title: "AI Era Portfolio",
    tag: "Web Design",
    desc: "Cinematic, theme-switching portfolio with motion-rich micro-interactions.",
    tech: ["React", "Tailwind", "Motion"],
    grad: "from-violet-500/40 via-fuchsia-500/30 to-blue-500/40"
  },
  {
    title: "Poster Design Collection",
    tag: "Visual Design",
    desc: "A series of bold typographic posters exploring color theory and grids.",
    tech: ["Photoshop", "Canva"],
    grad: "from-amber-500/40 via-rose-500/30 to-pink-500/40"
  },
  {
    title: "Mobile App UI Concept",
    tag: "UI/UX",
    desc: "Minimal fintech concept with playful onboarding and quiet dashboards.",
    tech: ["Figma", "Prototyping"],
    grad: "from-emerald-500/40 via-teal-500/30 to-cyan-500/40"
  },
  {
    title: "Internship Design Works",
    tag: "Case Study",
    desc: "Selected screens shipped during my internship — handoff to live UI.",
    tech: ["Figma", "HTML", "CSS"],
    grad: "from-indigo-500/40 via-sky-500/30 to-blue-500/40"
  }
];
function Projects() {
  return /* @__PURE__ */ jsx("section", { id: "work", className: "relative py-28", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
    /* @__PURE__ */ jsx(SectionTitle, { kicker: "Selected Work", title: "Things I've |designed & shipped|" }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-2", children: projects.map((p, idx) => /* @__PURE__ */ jsxs(
      motion.a,
      {
        href: "#",
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, delay: idx * 0.08 },
        className: "group relative block overflow-hidden rounded-3xl border border-border glass p-6 transition-all hover:-translate-y-1 hover:shadow-elegant",
        "data-cursor": "hover",
        children: [
          /* @__PURE__ */ jsxs("div", { className: `relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${p.grad}`, children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid opacity-40" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-end p-6", children: /* @__PURE__ */ jsx("div", { className: "text-3xl font-bold tracking-tight text-foreground/90 drop-shadow", children: p.title }) }),
            /* @__PURE__ */ jsx("div", { className: "absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-background/70 backdrop-blur transition-transform group-hover:rotate-45", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: p.tag }),
              /* @__PURE__ */ jsx("div", { className: "mt-1 text-lg font-semibold", children: p.title })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1.5", children: p.tech.map((t) => /* @__PURE__ */ jsx("span", { className: "rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[11px]", children: t }, t)) })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: p.desc })
        ]
      },
      p.title
    )) })
  ] }) });
}
const timeline = [
  {
    icon: GraduationCap,
    year: "2023 — Present",
    title: "B.Sc Computer Science",
    org: "Karpagam Academy of Higher Education",
    desc: "Foundations in CS with a focus on web, interfaces and applied AI."
  },
  {
    icon: Briefcase,
    year: "2024",
    title: "Design Internship",
    org: "Studio · Coimbatore",
    desc: "UI design, poster systems and front-end handoff for live projects."
  },
  {
    icon: Palette,
    year: "2024",
    title: "Poster & Brand Sprints",
    org: "Independent",
    desc: "A run of typographic posters exploring color, rhythm and grids."
  },
  {
    icon: Code2,
    year: "2025",
    title: "Web & UI Projects",
    org: "Personal",
    desc: "Shipped portfolio, motion-rich landing pages and app concepts."
  }
];
function Timeline() {
  return /* @__PURE__ */ jsx("section", { id: "experience", className: "relative py-28", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-6", children: [
    /* @__PURE__ */ jsx(SectionTitle, { kicker: "Experience", title: "A short |timeline|" }),
    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:left-1/2" }),
      timeline.map((t, idx) => /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: idx % 2 ? 40 : -40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.6 },
          className: `relative mb-10 grid grid-cols-[2.5rem_1fr] gap-4 md:grid-cols-2 md:gap-12 ${idx % 2 ? "md:[&>*:first-child]:order-2" : ""}`,
          children: [
            /* @__PURE__ */ jsx("div", { className: `hidden md:block ${idx % 2 ? "text-left" : "text-right"}` }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx("span", { className: "absolute -left-[1.65rem] top-3 grid h-7 w-7 place-items-center rounded-full border border-border bg-background shadow-glow md:left-auto md:right-full md:mr-[-0.875rem]", children: /* @__PURE__ */ jsx(t.icon, { className: "h-3.5 w-3.5 text-primary" }) }),
              /* @__PURE__ */ jsxs("div", { className: "glass rounded-2xl p-6", children: [
                /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: t.year }),
                /* @__PURE__ */ jsx("div", { className: "mt-1 text-lg font-semibold", children: t.title }),
                /* @__PURE__ */ jsx("div", { className: "text-sm text-primary", children: t.org }),
                /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: t.desc })
              ] })
            ] })
          ]
        },
        t.title
      ))
    ] })
  ] }) });
}
function Counter({ to, suffix = "" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const obs = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          const start = performance.now();
          const dur = 1400;
          const tick = (t) => {
            const p = Math.min(1, (t - start) / dur);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, [to]);
  return /* @__PURE__ */ jsxs("span", { ref, children: [
    n,
    suffix
  ] });
}
function Achievements() {
  const stats = [
    { n: 12, s: "+", label: "Projects Completed" },
    { n: 30, s: "+", label: "Design Concepts" },
    { n: 800, s: "h", label: "Hours of Practice" },
    { n: 1, s: "+", label: "Internship" }
  ];
  return /* @__PURE__ */ jsx("section", { className: "relative py-20", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-6xl px-6", children: /* @__PURE__ */ jsxs("div", { className: "glass relative overflow-hidden rounded-3xl p-10", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-aurora opacity-60" }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-4", children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "text-4xl font-bold text-gradient sm:text-5xl", children: /* @__PURE__ */ jsx(Counter, { to: s.n, suffix: s.s }) }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 text-sm text-muted-foreground", children: s.label })
    ] }, s.label)) }),
    /* @__PURE__ */ jsx(Award, { className: "absolute right-6 top-6 h-6 w-6 text-primary/60" })
  ] }) }) });
}
function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const EMAILJS_SERVICE_ID = "service_ny8kkxb";
  const EMAILJS_TEMPLATE_ID = "template_rqnsvep";
  const EMAILJS_PUBLIC_KEY = "bhcVOarD5QR94ejVA";
  const onChange = (id, v) => setForm((f) => ({ ...f, [id]: v }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();
    if (!name || !email || !subject || !message) {
      toast.error("Please fill in all fields");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (name.length > 100 || subject.length > 150 || message.length > 2e3) {
      toast.error("Input is too long");
      return;
    }
    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
          to_name: "Nivas",
          reply_to: email
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setSent(true);
      toast.success("Message sent — I'll get back to you soon!");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 3e3);
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error(err?.text || "Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsx("section", { id: "contact", className: "relative py-28", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
    /* @__PURE__ */ jsx(
      SectionTitle,
      {
        kicker: "Contact",
        title: "Let's |build something| together",
        sub: "Open to internships, freelance UI work and collaborations."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 md:grid-cols-5", children: [
      /* @__PURE__ */ jsx("div", { className: "space-y-4 md:col-span-2", children: [
        { icon: Mail, label: "Email", value: "nivas@example.com", href: "mailto:nivas@example.com" },
        { icon: MapPin, label: "Location", value: "Coimbatore, India", href: void 0 },
        { icon: Linkedin, label: "LinkedIn", value: "/in/nivas-thanga-ganapathy-g", href: "https://linkedin.com/in/nivas-thanga-ganapathy-g-b8b3b4343" },
        { icon: Github, label: "GitHub", value: "/nivas", href: "https://github.com/" }
      ].map((c) => {
        const Wrapper = c.href ? "a" : "div";
        const props = c.href ? { href: c.href, target: "_blank", rel: "noopener noreferrer" } : {};
        return /* @__PURE__ */ jsxs(Wrapper, { ...props, className: `glass flex items-center gap-4 rounded-2xl p-5 transition-all ${c.href ? "cursor-pointer hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow" : ""}`, children: [
          /* @__PURE__ */ jsx("span", { className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground", children: /* @__PURE__ */ jsx(c.icon, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: c.label }),
            /* @__PURE__ */ jsx("div", { className: "text-sm font-medium", children: c.value })
          ] })
        ] }, c.label);
      }) }),
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "glass relative overflow-hidden rounded-3xl p-8 md:col-span-3",
          children: [
            /* @__PURE__ */ jsx("div", { className: "absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" }),
            /* @__PURE__ */ jsxs("div", { className: "grid gap-5", children: [
              [
                { id: "name", label: "Your name", type: "text" },
                { id: "email", label: "Email", type: "email" },
                { id: "subject", label: "Subject", type: "text" }
              ].map((f) => /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: f.id,
                    type: f.type,
                    required: true,
                    placeholder: " ",
                    value: form[f.id],
                    onChange: (e) => onChange(f.id, e.target.value),
                    className: "peer h-12 w-full rounded-xl border border-border bg-secondary/40 px-4 pt-4 text-sm outline-none transition-all focus:border-primary focus:bg-secondary/70"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: f.id,
                    className: "pointer-events-none absolute left-4 top-3.5 text-xs text-muted-foreground transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-[10px]",
                    children: f.label
                  }
                )
              ] }, f.id)),
              /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
                /* @__PURE__ */ jsx(
                  "textarea",
                  {
                    id: "message",
                    required: true,
                    rows: 5,
                    placeholder: " ",
                    value: form.message,
                    onChange: (e) => onChange("message", e.target.value),
                    className: "peer w-full rounded-xl border border-border bg-secondary/40 px-4 pb-2 pt-5 text-sm outline-none transition-all focus:border-primary focus:bg-secondary/70"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "message",
                    className: "pointer-events-none absolute left-4 top-3.5 text-xs text-muted-foreground transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-[10px]",
                    children: "Message"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  disabled: loading,
                  className: "group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100",
                  children: loading ? "Sending..." : sent ? "Message sent ✓" : /* @__PURE__ */ jsxs(Fragment, { children: [
                    "Send message ",
                    /* @__PURE__ */ jsx(Send, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })
                  ] })
                }
              )
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "border-t border-border py-10", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
      /* @__PURE__ */ jsx("span", { className: "grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-primary to-accent text-primary-foreground", children: "N" }),
      /* @__PURE__ */ jsx("span", { className: "font-semibold", children: "Nivas Thanga Ganapathy" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-muted-foreground", children: [
      /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-foreground", children: /* @__PURE__ */ jsx(Github, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsx("a", { href: "https://linkedin.com/in/nivas-thanga-ganapathy-g-b8b3b4343", target: "_blank", rel: "noopener noreferrer", className: "hover:text-foreground", children: /* @__PURE__ */ jsx(Linkedin, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-foreground", children: /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " — Crafted with care."
    ] })
  ] }) });
}
function Index() {
  return /* @__PURE__ */ jsx(ThemeProvider, { children: /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen overflow-x-clip bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Spotlight, {}),
    /* @__PURE__ */ jsx(CustomCursor, {}),
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "relative z-10", children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx(About, {}),
      /* @__PURE__ */ jsx(Skills, {}),
      /* @__PURE__ */ jsx(Projects, {}),
      /* @__PURE__ */ jsx(Timeline, {}),
      /* @__PURE__ */ jsx(Achievements, {}),
      /* @__PURE__ */ jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] }) });
}
export {
  Index as component
};
