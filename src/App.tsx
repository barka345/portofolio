import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Terminal, ArrowUpRight, Code2, Layers, Server, MapPin } from "lucide-react";

const EXPERIENCES = [
  {
    role: "Senior Full Stack Developer",
    company: "Tech Corp • Jakarta",
    period: "2022 - Sekarang",
    description: "Memimpin tim dalam desain arsitektur microservices untuk platform utama perusahaan. Berhasil me-rewrite legacy system ke Next.js & Go, meningkatkan performa metrik web hingga 40% dan mengurangi latency API sebesar 60%.",
  },
  {
    role: "Full Stack Developer",
    company: "Inovasi Digital • Bandung",
    period: "2019 - 2022",
    description: "Bertanggung jawab dalam end-to-end development untuk sistem manajemen e-commerce berskala besar. Mendesain basis data PostgreSQL yang dioptimasi untuk high read-write throughput, serta mengintegrasikan multiple payment gateways.",
  },
  {
    role: "Frontend Engineer",
    company: "Creative Studio • Remote",
    period: "2017 - 2019",
    description: "Fokus pada pembuatan antarmuka web interaktif yang fluid dan responsif untuk klien enterprise dunia. Bekerja sangat dekat dengan UI/UX Designer untuk mewujudkan interaksi kompleks dengan React dan Framer Motion.",
  }
];

const SKILLS = [
  { category: "Frontend", icon: <Layers size={18} className="text-white/60" />, items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"] },
  { category: "Backend", icon: <Server size={18} className="text-white/60" />, items: ["Node.js", "Express", "Go", "GraphQL", "RESTful API", "WebSockets"] },
  { category: "Database & Ops", icon: <Terminal size={18} className="text-white/60" />, items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS", "CI/CD Pipeline"] },
];

const PROJECTS = [
  {
    title: "Sistem ERP Enterprise",
    description: "Platform ERP cloud-based dengan arsitektur multi-tenant. Menangani manajemen inventaris real-time, akuntansi, dan analitik data HR.",
    tech: ["Next.js", "Go", "PostgreSQL", "Redis"],
    link: "#"
  },
  {
    title: "Fintech Analytics Dashboard",
    description: "Dashboard pemantauan pergerakan finansial dengan performa rendering tinggi. Visualisasi data transaksi yang interaktif dan pelaporan otomatis.",
    tech: ["React", "TypeScript", "D3.js", "Express"],
    link: "#"
  },
  {
    title: "Real-time Collaboration Workspace",
    description: "Aplikasi workspace kolaboratif (seperti Notion/Miro) dengan dukungan sinkronisasi offline dan penyelesaian konflik real-time via WebSocket.",
    tech: ["React", "Socket.io", "MongoDB", "Docker"],
    link: "#"
  }
];

const CODE_TOKENS = [
  { text: "async ", color: "#569cd6" },
  { text: "function ", color: "#569cd6" },
  { text: "bootstrap", color: "#dcdcaa" },
  { text: "() {\n  ", color: "#cccccc" },
  { text: "const ", color: "#569cd6" },
  { text: "app", color: "#9cdcfe" },
  { text: " = ", color: "#cccccc" },
  { text: "new ", color: "#569cd6" },
  { text: "Server", color: "#4ec9b0" },
  { text: "({\n    ", color: "#cccccc" },
  { text: "port", color: "#9cdcfe" },
  { text: ": ", color: "#cccccc" },
  { text: "process", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "env", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "PORT", color: "#9cdcfe" },
  { text: " || ", color: "#cccccc" },
  { text: "3000", color: "#b5cea8" },
  { text: ",\n    ", color: "#cccccc" },
  { text: "cors", color: "#9cdcfe" },
  { text: ": ", color: "#cccccc" },
  { text: "true", color: "#569cd6" },
  { text: ",\n    ", color: "#cccccc" },
  { text: "rateLimit", color: "#9cdcfe" },
  { text: ": ", color: "#cccccc" },
  { text: "'100/m'", color: "#ce9178" },
  { text: "\n  });\n\n  ", color: "#cccccc" },
  { text: "await ", color: "#c586c0" },
  { text: "database", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "connect", color: "#dcdcaa" },
  { text: "({\n    ", color: "#cccccc" },
  { text: "host", color: "#9cdcfe" },
  { text: ": ", color: "#cccccc" },
  { text: "process", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "env", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "DB_HOST", color: "#9cdcfe" },
  { text: ",\n    ", color: "#cccccc" },
  { text: "poolSize", color: "#9cdcfe" },
  { text: ": ", color: "#cccccc" },
  { text: "20", color: "#b5cea8" },
  { text: "\n  });\n\n  ", color: "#cccccc" },
  { text: "app", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "use", color: "#dcdcaa" },
  { text: "(", color: "#cccccc" },
  { text: "authMiddleware", color: "#9cdcfe" },
  { text: ");\n  ", color: "#cccccc" },
  { text: "app", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "register", color: "#dcdcaa" },
  { text: "(", color: "#cccccc" },
  { text: "apiRoutes", color: "#9cdcfe" },
  { text: ");\n  \n  ", color: "#cccccc" },
  { text: "await ", color: "#c586c0" },
  { text: "app", color: "#9cdcfe" },
  { text: ".", color: "#cccccc" },
  { text: "start", color: "#dcdcaa" },
  { text: "();\n  ", color: "#cccccc" },
  { text: "console", color: "#4ec9b0" },
  { text: ".", color: "#cccccc" },
  { text: "log", color: "#dcdcaa" },
  { text: "(", color: "#cccccc" },
  { text: "'🚀 System is online'", color: "#ce9178" },
  { text: ");\n}", color: "#cccccc" }
];

const COLORED_CHARS = CODE_TOKENS.flatMap(token => 
  token.text.split('').map(char => ({ char, color: token.color }))
);

const CodeAnimation = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!isTyping) {
      const timeout = setTimeout(() => {
        setCurrentIndex(0);
        setIsTyping(true);
      }, 5000);
      return () => clearTimeout(timeout);
    }

    const intervalId = setInterval(() => {
      setCurrentIndex(prev => {
        if (prev >= COLORED_CHARS.length - 1) {
          setIsTyping(false);
          return prev + 1;
        }
        return prev + 1;
      });
    }, 40); // typing speed

    return () => clearInterval(intervalId);
  }, [isTyping]);

  return (
    <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl bg-[#1e1e1e]/90 transform-gpu border-white/10">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#2d2d2d]/80">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
        <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        <div className="ml-2 text-xs font-mono text-white/40 truncate">server.ts</div>
      </div>
      <div className="p-6 h-[290px] overflow-hidden relative">
        <pre className="font-mono text-[13px] leading-relaxed whitespace-pre-wrap">
          {COLORED_CHARS.slice(0, currentIndex).map((c, i) => (
            <span key={i} style={{ color: c.color }}>{c.char}</span>
          ))}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-white/60 ml-0.5 align-middle -mt-1"
          />
        </pre>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen relative font-sans selection:bg-white/20">
      {/* Dynamic Background Noise/Texture */}
      <div 
        className="fixed inset-0 opacity-[0.015] pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <nav className="fixed top-0 inset-x-0 z-50 py-6 px-6 md:px-12 flex justify-between items-center backdrop-blur-md border-b border-white/[0.05] bg-[#050505]/80">
        <div className="text-white font-mono text-sm tracking-wider font-semibold">DEV.PORTFOLIO</div>
        <div className="flex gap-4">
          <a href="#" className="p-2 text-white/50 hover:text-white transition-colors border border-transparent hover:border-white/10 rounded-full">
            <Github size={20} />
          </a>
          <a href="#" className="p-2 text-white/50 hover:text-white transition-colors border border-transparent hover:border-white/10 rounded-full">
            <Linkedin size={20} />
          </a>
          <a href="#" className="p-2 text-white/50 hover:text-white transition-colors border border-transparent hover:border-white/10 rounded-full">
            <Mail size={20} />
          </a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 md:px-12 pt-32 pb-24 space-y-32">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-white/70 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Available for new projects
              </div>
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter leading-[1.1] text-white">
                Senior <span className="opacity-40">Full Stack</span> <br />
                Developer.
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl text-white/60 leading-relaxed font-light max-w-xl"
            >
              Saya adalah seorang software engineer dengan pengalaman lebih dari 7 tahun dalam membangun aplikasi berskala besar. Berdedikasi pada arsitektur yang bersih, performa tinggi, dan pengalaman pengguna yang luar biasa.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative mt-8 lg:mt-0"
          >
            {/* Background glow behind card */}
            <div className="absolute inset-0 bg-white/[0.03] blur-[80px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <CodeAnimation />
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-mono text-white/40 uppercase tracking-[0.2em]">Keahlian Teknis</h2>
            <div className="h-[1px] flex-1 bg-white/[0.05]"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS.map((skill, idx) => (
              <div key={idx} className="glass-panel p-6 sm:p-8 rounded-2xl flex flex-col gap-6 hover:border-white/20 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 border border-white/10 bg-white/5 rounded-lg">
                    {skill.icon}
                  </div>
                  <h3 className="font-medium text-white/90">{skill.category}</h3>
                </div>
                <ul className="space-y-3 flex-1 flex flex-col justify-end">
                  {skill.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-mono text-sm text-white/50">
                      <span className="w-1 h-1 rounded-full bg-white/20"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* EXPERIENCES SECTION */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-mono text-white/40 uppercase tracking-[0.2em]">Pengalaman</h2>
            <div className="h-[1px] flex-1 bg-white/[0.05]"></div>
          </div>

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-4 md:gap-8 group">
                <div className="text-white/40 font-mono text-sm pt-1 md:group-hover:text-white/60 transition-colors">
                  {exp.period}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-medium text-white/90">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <MapPin size={14} />
                    {exp.company}
                  </div>
                  <p className="text-white/50 leading-relaxed font-light pt-2">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* PROJECTS SECTION */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-mono text-white/40 uppercase tracking-[0.2em]">Proyek Terpilih</h2>
            <div className="h-[1px] flex-1 bg-white/[0.05]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.a 
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                href={project.link} 
                key={idx} 
                className="group glass-panel p-8 rounded-2xl flex flex-col gap-6 hover:bg-white/[0.04] hover:border-white/20 hover:shadow-2xl hover:shadow-white/[0.02] transition-colors relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="flex justify-between items-start relative z-10">
                  <div className="p-3 border border-white/10 bg-white/5 rounded-xl text-white/60 group-hover:bg-white/10 group-hover:text-white transition-all">
                    <Code2 size={24} />
                  </div>
                  <div className="p-2 -mr-2 -mt-2 text-white/20 group-hover:text-white/80 transition-colors">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
                <div className="space-y-3 relative z-10">
                  <h3 className="text-xl font-medium text-white/90">{project.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>
                <div className="mt-auto pt-6 flex flex-wrap gap-2 relative z-10">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-mono border border-white/10 rounded-full text-white/40 group-hover:border-white/30 group-hover:text-white/80 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* FOOTER CTA */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="pt-24 pb-12 text-center space-y-8 border-t border-white/[0.05]"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Mari bangun sesuatu <br/><span className="opacity-40">yang luar biasa.</span></h2>
          <p className="text-white/50 max-w-md mx-auto">Terbuka untuk diskusi mengenai peluang baru atau proyek menarik.</p>
          <a href="mailto:hello@example.com" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#050505] font-medium rounded-full hover:scale-105 active:scale-95 transition-all">
            Hubungi Saya
            <ArrowUpRight size={18} />
          </a>
        </motion.section>
      </main>
    </div>
  );
}
