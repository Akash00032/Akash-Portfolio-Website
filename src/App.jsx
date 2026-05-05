import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";



/* ─── PROFILE DATA ──────────────────────────────────────────────────────── */
const ME = {
  name: "Akash Kumar",
  email: "aakashkumar572@gmail.com",
  phone: "+91 9910360596",
  github: "https://github.com/Akash00032",
  githubUser: "Akash00032",
  linkedin: "https://www.linkedin.com/in/akash-kumar-479a781b7?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  instagram: "https://www.instagram.com/akxshchauhan?igsh=MXBxOTNyNjJzdGlmcg%3D%3D&utm_source=qr",
  resume: "/Akash_Kumar_Resume.pdf",
  location: "India · Remote OK",
  bio: "MCA final-year student at Amity University, Noida, specialising in Java Backend Development. I build secure, high-performance applications with Spring Boot, REST APIs, JWT authentication, and microservices — solving real-world problems through clean, efficient code.",
  bio2: "Currently exploring event-driven architecture with Apache Kafka, containerisation with Docker, and AI-powered application development.",
};


const ROLES = ["Java Backend Developer", "Spring Boot Engineer", "REST API Architect", "Full Stack Developer", "Microservices Enthusiast"];

const CURRENTLY_BUILDING = {
  title: "Kafka Notification System v2",
  desc: "Adding WebSocket live updates + Redis pub/sub",
  tech: "Apache Kafka · Spring Boot · Redis · Docker",
};

const LEARNING_NOW = [
  { label: "Kubernetes", icon: "☸️" },
  { label: "LangChain4j", icon: "🦜" },
  { label: "System Design", icon: "🏗️" },
  { label: "GraphQL", icon: "◈" },
  { label: "Spring WebFlux", icon: "⚛️" },
  { label: "AWS Lambda", icon: "λ" },
];

const SKILLS = [
  { cat: "Backend / Languages", icon: "⚙️", items: [
    { name: "Java (Core + Advanced)", pct: 92 },
    { name: "Spring Boot", pct: 90 },
    { name: "Spring Security", pct: 85 },
    { name: "Hibernate / JPA", pct: 84 },
    { name: "REST APIs", pct: 93 },
    { name: "Apache Kafka", pct: 72 },
  ]},
  { cat: "Frontend", icon: "🖥️", items: [
    { name: "React.js", pct: 82 },
    { name: "HTML5 / CSS3", pct: 88 },
    { name: "Tailwind CSS", pct: 85 },
    { name: "JavaScript (ES6+)", pct: 80 },
    { name: "Python (Basic)", pct: 65 },
  ]},
  { cat: "Databases", icon: "🗄️", items: [
    { name: "MySQL", pct: 88 },
    { name: "MongoDB", pct: 76 },
    { name: "H2 Database", pct: 78 },
    { name: "SQL (Advanced)", pct: 84 },
  ]},
  { cat: "DevOps & Tools", icon: "🛠️", items: [
    { name: "Docker / Docker Compose", pct: 75 },
    { name: "Linux", pct: 75 },
    { name: "Git / GitHub", pct: 90 },
    { name: "Maven", pct: 84 },
    { name: "JUnit 5 / Mockito", pct: 78 },
    { name: "AWS (EC2 + S3)", pct: 68 },
    { name: "Postman", pct: 88 },
  ]},
];

const GITHUB_STATS = [
  { icon: "⭐", val: "10+", label: "Repositories" },
  { icon: "🔀", val: "50+", label: "Commits (2025)" },
  { icon: "🐛", val: "5+", label: "Issues Closed" },
  { icon: "🤝", val: "3+", label: "Collaborations" },
];

const CODE_SNIPPET = `<span class="c-ann">@RestController</span>
<span class="c-ann">@RequestMapping</span>(<span class="c-str">"/api/tasks"</span>)
<span class="c-kw">public class</span> <span class="c-cls">TaskController</span> {

  <span class="c-ann">@Autowired</span>
  <span class="c-kw">private</span> <span class="c-cls">TaskService</span> taskService;

  <span class="c-ann">@GetMapping</span>
  <span class="c-kw">public</span> <span class="c-cls">ResponseEntity</span>&lt;<span class="c-cls">List</span>&lt;<span class="c-cls">Task</span>&gt;&gt; <span class="c-fn">getAllTasks</span>() {
    <span class="c-kw">return</span> <span class="c-cls">ResponseEntity</span>.<span class="c-fn">ok</span>(taskService.<span class="c-fn">findAll</span>());
  }

  <span class="c-ann">@PostMapping</span>
  <span class="c-kw">public</span> <span class="c-cls">ResponseEntity</span>&lt;<span class="c-cls">Task</span>&gt; <span class="c-fn">createTask</span>(
      <span class="c-ann">@RequestBody</span> <span class="c-ann">@Valid</span> <span class="c-cls">TaskRequest</span> req) {
    <span class="c-cls">Task</span> task <span class="c-op">=</span> taskService.<span class="c-fn">create</span>(req);
    <span class="c-kw">return</span> <span class="c-cls">ResponseEntity</span>
      .<span class="c-fn">status</span>(<span class="c-cls">HttpStatus</span>.CREATED)
      .<span class="c-fn">body</span>(task);
  }
}`;

const PROJECTS = [
  {
    name: "NLP Chatbot (HCI)",
    type: "AI · Spring Boot",
    cat: "backend",
    emoji: "🤖",
    desc: "Intelligent chatbot handling 400+ academic queries with TF-IDF intent classification. ~87.5% accuracy, ~320ms response time, and context-aware multi-turn sessions via REST APIs.",
    tech: ["Java", "Spring Boot", "MySQL", "NLP", "TF-IDF", "REST APIs"],
    highlight: "87.5% accuracy · 400+ queries",
    github: "https://github.com/Akash00032",
    demo: null,
    img: null,
  },
  {
    name: "T-Shirt E-Commerce",
    type: "Full Stack",
    cat: "fullstack",
    emoji: "🛒",
    desc: "Scalable full-stack e-commerce platform. Spring Boot backend, React frontend, JWT auth, role-based access (USER/ADMIN), Razorpay payment integration, and optimised DB queries.",
    tech: ["Spring Boot", "React.js", "MySQL", "JWT", "Razorpay", "Tailwind"],
    highlight: "JWT + Razorpay · RBAC",
    github: "https://github.com/Akash00032",
    demo: null,
    img: null,
  },
  {
    name: "Task Manager REST API",
    type: "Backend · Tested",
    cat: "backend",
    emoji: "📋",
    desc: "Secure RESTful API for task CRUD with Spring Security & JWT endpoint protection. 80%+ test coverage using JUnit 5 & Mockito. Full Postman collection documented.",
    tech: ["Spring Boot", "MySQL", "JWT", "JUnit 5", "Mockito", "Postman"],
    highlight: "80%+ test coverage",
    github: "https://github.com/Akash00032",
    demo: null,
    img: null,
  },
  {
    name: "Kafka Notification System",
    type: "Microservices · Event-Driven",
    cat: "backend",
    emoji: "⚡",
    desc: "Event-driven microservices with Apache Kafka. Order & Notification services communicate async. Docker Compose containerised. Fully decoupled, horizontally scalable.",
    tech: ["Apache Kafka", "Spring Boot", "Docker Compose", "Microservices"],
    highlight: "Event-driven · Containerised",
    github: "https://github.com/Akash00032",
    demo: null,
    img: null,
  },
  {
    name: "Student Management System",
    type: "Desktop App · Java",
    cat: "backend",
    emoji: "🎓",
    desc: "Desktop application to manage student records — add, update, delete, and search students. Built with Java Swing GUI, JDBC, and MySQL database connectivity.",
    tech: ["Java", "Swing", "JDBC", "MySQL"],
    highlight: "Full CRUD · Java Swing",
    github: "https://github.com/Akash00032/Student-Management-System",
    demo: null,
    img: "Student-Management-System.png",
  },
  {
    name: "Library Management System",
    type: "Desktop App · Java",
    cat: "backend",
    emoji: "📚",
    desc: "Full-featured library management desktop app — member tracking, book borrowing, search, and borrowed-books report dialog. Java Swing + MySQL + JDBC.",
    tech: ["Java", "Swing", "JDBC", "MySQL"],
    highlight: "Members + Books + Reports",
    github: "https://github.com/Akash00032",
    demo: null,
    img: "Library_management_System.png",
  },
  {
    name: "To-Do List App",
    type: "Frontend",
    cat: "frontend",
    emoji: "✅",
    desc: "Clean web-based task manager with add, complete, and delete functionality. Responsive design with a vibrant UI, built with vanilla HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlight: "Live on GitHub Pages",
    github: "https://github.com/Akash00032/Todo-list.github.io",
    demo: "https://akash00032.github.io/ToDo-List.github.io/",
    img: "To_Do_List.png",
  },
  {
    name: "Notes Making App",
    type: "Frontend",
    cat: "frontend",
    emoji: "📝",
    desc: "Elegant notes app — create, view, and delete notes with localStorage persistence. Purple gradient aesthetic with a modern card layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlight: "Live on GitHub Pages",
    github: "https://github.com/Akash00032/Notes-App",
    demo: "https://akash00032.github.io/Notes-App/",
    img: "NotesApp.png",
  },
  {
    name: "Text to Speech Converter",
    type: "Frontend · Web API",
    cat: "frontend",
    emoji: "🔊",
    desc: "Browser-based TTS converter using Web Speech API. Multiple voice selection, adjustable rate and pitch sliders, striking dark purple gradient design.",
    tech: ["HTML", "CSS", "JavaScript", "Web Speech API"],
    highlight: "Rate & Pitch control",
    github: "https://github.com/Akash00032/Text-to-Speech",
    demo: "https://akash00032.github.io/Text-to-speech/",
    img: "Text-To-Speech.png",
  },
  {
    name: "Calculator",
    type: "Frontend",
    cat: "frontend",
    emoji: "🧮",
    desc: "Sleek neumorphic dark calculator with AC, DEL, percentage, and all arithmetic operators. Orange equals button with glowing cyan border — deployed on GitHub Pages.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlight: "Neumorphic design",
    github: "https://github.com/Akash00032/Calculator",
    demo: "https://akash00032.github.io/Calculator/",
    img: "Calculator.png",
  },
];

const TIMELINE = [
  {
    date: "May 2025 – Jul 2025",
    title: "Data Analytics Intern",
    org: "Edulyt India",
    active: true,
    desc: "Cleaned & transformed large datasets using Excel, MySQL, and Python (pandas/numpy). Generated actionable business reports. Automated data-cleaning pipelines, reducing manual effort by ~40%.",
    tags: ["Python", "pandas", "MySQL", "Excel", "Data Visualisation"],
  },
  {
    date: "2025",
    title: "Software Engineering Virtual Experience",
    org: "JPMorgan Chase & Co. · Forage",
    active: false,
    desc: "Financial data visualisation, interface implementation, and live data feed simulation using industry tools and standards.",
    tags: ["React", "Python", "Financial APIs"],
  },
  {
    date: "2025",
    title: "Advanced Software Engineering Virtual Experience",
    org: "Walmart USA · Forage",
    active: false,
    desc: "Covered data structures, software architecture, data munging, and UML/entity relationship modelling for enterprise systems.",
    tags: ["Java", "System Design", "UML", "Data Structures"],
  },
  {
    date: "2025",
    title: "Bank Customer Management System",
    org: "Udemy Certification",
    active: false,
    desc: "Built a complete banking customer management system using Java and Spring Boot with full CRUD operations, security, and MySQL.",
    tags: ["Java", "Spring Boot", "MySQL"],
  },
  {
    date: "2024 – 2026",
    title: "MCA — Master of Computer Applications",
    org: "Amity University, Noida",
    active: false,
    desc: "Specialisation in Java Backend Development, distributed systems, software engineering, and microservices architecture.",
    tags: ["Java", "Spring Boot", "Algorithms", "DBMS"],
  },
  {
    
    title: "BCA — Bachelor of Computer Applications",
    org: "DAV Centenary College · CGPA 6.2",
    active: false,
    desc: "Foundation in Java programming, web technologies, relational databases, and object-oriented principles.",
    tags: ["Java", "DBMS", "Web Tech", "OOP"],
  },
];

const AI_KB = {
  skills: "Akash's core stack is **Java 17+, Spring Boot, Spring Security, Hibernate/JPA, and REST APIs**. He also works with **Apache Kafka** for event-driven systems and **Docker** for containerisation. Frontend includes **React.js and Tailwind CSS**. Databases: MySQL and MongoDB. Currently learning Kubernetes, LangChain4j, and GraphQL.",
  projects: "His flagship backend projects: **NLP Chatbot** (87.5% accuracy, 400+ queries), **T-Shirt E-Commerce** (Spring Boot + React + Razorpay), **Kafka Notification System** (microservices + Docker), and **Task Manager REST API** (80%+ JUnit test coverage). Frontend: Calculator, Notes App, To-Do List, Text-to-Speech — all live on GitHub Pages.",
  experience: "Akash interned at **Edulyt India** (May–Jul 2025) as a Data Analytics Intern — automated Python data pipelines, reducing manual effort by 40%. Also completed virtual engineering programmes at **JPMorgan Chase** and **Walmart USA** via Forage.",
  education: "Pursuing **MCA at Amity University, Noida (2024–2026)**, specialising in Java backend development. Completed **BCA from DAV Centenary College (CGPA: 6.2)**.",
  contact: "Reach Akash at **aakashkumar572@gmail.com** or **+91 9910360596**. GitHub: **@Akash00032** · LinkedIn: **aakash-kumar-479a781b7**. Currently open to backend/full-stack roles and internships.",
  certifications: "He holds certifications from **JPMorgan Chase** (Software Engineering), **Walmart USA** (Advanced Software Engineering) both via Forage — plus a **Udemy** certification for Bank Customer Management System in Java/Spring Boot.",
  achievements: "Key achievements: **87.5% NLP chatbot accuracy**, **400+ queries** handled, **80%+ test coverage** on Task Manager API, **~40% reduction** in manual data work during internship, 10+ projects shipped, 2 industry certifications.",
  default: "Hi! I'm Akash's portfolio assistant. Ask me about his **skills**, **projects**, **experience**, **education**, **certifications**, or **contact** info. What would you like to know?",
};

const MARQUEE_ITEMS = ["Java", "Spring Boot", "REST APIs", "React.js", "Microservices", "Apache Kafka", "Docker", "MySQL", "JWT", "Tailwind CSS", "JUnit 5", "AWS", "Hibernate", "Spring Security", "MongoDB", "Python", "Git"];

/* ─── HOOKS ─────────────────────────────────────────────────────────────── */

function useTypewriter(words, speed = 90, pause = 1900) {
  const [display, setDisplay] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[wi];
    const t = setTimeout(() => {
      if (!del) {
        setDisplay(w.slice(0, ci + 1));
        if (ci + 1 === w.length) setTimeout(() => setDel(true), pause);
        else setCi(c => c + 1);
      } else {
        setDisplay(w.slice(0, ci - 1));
        if (ci - 1 === 0) { setDel(false); setWi(i => (i + 1) % words.length); setCi(0); }
        else setCi(c => c - 1);
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  });
  return display;
}

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); localStorage.setItem("theme", theme); }, [theme]);
  return { theme, toggle: () => setTheme(t => t === "dark" ? "light" : "dark") };
}

function useScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setPct((window.scrollY / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return pct;
}

function fade(delay = 0) {
  return { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.72, delay, ease: [0.23, 1, 0.32, 1] } };
}

/* ─── PARTICLE CANVAS ──────────────────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = canvas.offsetWidth;
    let H = canvas.height = canvas.offsetHeight;
    const isDark = () => document.documentElement.getAttribute("data-theme") !== "light";

    const pts = Array.from({ length: 70 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      r: Math.random() * 1.5 + .5,
    }));

    let raf;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const color = isDark() ? "rgba(201,162,39," : "rgba(150,110,30,";
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color + ".5)";
        ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = color + (1 - d / 120) * .15 + ")";
            ctx.lineWidth = .6;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }
    draw();
    const ro = new ResizeObserver(() => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    });
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} id="particles" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}

/* ─── COMPONENTS ───────────────────────────────────────────────────────── */

function Preloader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="preloader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <motion.div className="pre-name" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Akash Kumar</motion.div>
          <div className="pre-bar-wrap">
            <motion.div className="pre-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }} />
          </div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--text-3)" }}>
            Loading portfolio...
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Nav({ theme, toggleTheme }) {
  const [mob, setMob] = useState(false);
  const links = [["Home","#home"],["About","#about"],["Skills","#skills"],["Projects","#projects"],["Experience","#experience"],["Contact","#contact"]];
  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="nav-logo">AK<span style={{ color: "var(--text-3)" }}>.</span></a>
          <ul className="nav-links-list">
            {links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}
          </ul>
          <div className="nav-right">
            <button className="theme-btn" onClick={toggleTheme}>{theme === "dark" ? "☀️" : "🌙"}</button>
            <a href={ME.resume} target="_blank" rel="noreferrer" className="resume-btn">Résumé ↓</a>
            <button className="ham-btn" onClick={() => setMob(true)}>☰</button>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {mob && (
          <>
            <motion.div className="mob-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMob(false)} />
            <motion.div className="mob-nav" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ ease: [0.23,1,.32,1], duration: .4 }}>
              <button style={{ position:"absolute",top:20,right:20,background:"none",border:"none",color:"var(--text-2)",fontSize:22,cursor:"pointer" }} onClick={() => setMob(false)}>✕</button>
              {links.map(([l, h]) => <a key={l} href={h} onClick={() => setMob(false)}>{l}</a>)}
              <a href={ME.resume} target="_blank" rel="noreferrer" className="btn-gold" style={{ marginTop: 16 }}>↓ Download CV</a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const role = useTypewriter(ROLES);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -90]);
  const op = useTransform(scrollY, [0, 380], [1, 0]);

  return (
    <section id="home" className="hero">
      <ParticleCanvas />
      <div className="orb" style={{ width:500,height:500,background:"radial-gradient(circle,rgba(201,162,39,.1) 0%,transparent 70%)",top:"8%",right:"-6%",zIndex:0 }} />

      <motion.div style={{ y, opacity: op, position: "relative", zIndex: 1 }} className="wrap">
        <div className="hero-grid">
          {/* LEFT */}
          <div>
            <motion.div {...fade(.1)} style={{ display:"flex",alignItems:"center",gap:10,marginBottom:24 }}>
              <span className="status-dot" style={{ position:"relative" }} />
              <span style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--text-2)" }}>
                Available for opportunities · India
              </span>
            </motion.div>

            <motion.h1 className="hero-name" {...fade(.2)}>
              Akash<br /><em>Kumar</em>
            </motion.h1>

            <motion.div {...fade(.32)} style={{ margin:"20px 0 14px" }}>
              <div className="tw-wrap">
                <span style={{ color:"var(--text-3)",fontFamily:"var(--fm)" }}>// </span>
                {role}<span className="tw-cur">|</span>
              </div>
            </motion.div>

            <motion.p {...fade(.4)} style={{ fontSize:"clamp(14px,1.7vw,17px)",color:"var(--text-2)",maxWidth:520,lineHeight:1.75,marginBottom:28 }}>
              Building Scalable Backend Systems &amp; Modern Web Experiences
            </motion.p>

            {/* Currently Building */}
            <motion.div {...fade(.48)} style={{ marginBottom:32 }}>
              <div className="building-card">
                <span className="building-pulse" style={{ position:"relative" }} />
                <div>
                  <div style={{ fontFamily:"var(--fm)",fontSize:10,letterSpacing:".12em",textTransform:"uppercase",color:"var(--green)",marginBottom:3 }}>Currently Building</div>
                  <div style={{ fontSize:13,fontWeight:500,color:"var(--text)" }}>{CURRENTLY_BUILDING.title}</div>
                  <div style={{ fontFamily:"var(--fm)",fontSize:10,color:"var(--text-2)",marginTop:2 }}>{CURRENTLY_BUILDING.tech}</div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fade(.54)} style={{ display:"flex",gap:12,flexWrap:"wrap" }}>
              <a href="#projects" className="btn-gold">View Projects →</a>
              <a href="#contact" className="btn-outline">Get in Touch</a>
            </motion.div>

            <motion.div {...fade(.62)} style={{ display:"flex",gap:12,marginTop:32,flexWrap:"wrap" }}>
              {[
                { e:"⭐",l:"GitHub",h:ME.github },
                { e:"💼",l:"LinkedIn",h:ME.linkedin },
                { e:"📸",l:"Instagram",h:ME.instagram },
                { e:"✉️",l:"Email",h:`mailto:${ME.email}` },
              ].map(({ e, l, h }) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" className="soc-btn">{e} {l}</a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT – profile image */}
          <motion.div {...fade(.25)} style={{ display:"flex",justifyContent:"center" }}>
            <div style={{ position:"relative" }}>
              <div className="profile-ring">
                <div className="profile-glow" />
                <img src="Profile.jpeg" alt="Akash Kumar" className="profile-img" loading="eager" />
              </div>
              <motion.div animate={{ y:[0,-8,0] }} transition={{ repeat:Infinity,duration:3,ease:"easeInOut" }}
                style={{ position:"absolute",bottom:10,right:-10,background:"var(--surface)",border:"1px solid var(--border)",padding:"8px 14px",borderRadius:8,fontFamily:"var(--fm)",fontSize:11,color:"var(--gold)",whiteSpace:"nowrap",boxShadow:"0 8px 32px rgba(0,0,0,.3)" }}>
                🎓 Amity University, Noida
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="scroll-hint">
        <span style={{ fontFamily:"var(--fm)",fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"var(--text-3)" }}>Scroll</span>
        <motion.span animate={{ y:[0,7,0] }} transition={{ repeat:Infinity,duration:1.8 }} style={{ color:"var(--text-3)" }}>↓</motion.span>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="mqstrip">
      <div className="mq-track">
        {[...MARQUEE_ITEMS,...MARQUEE_ITEMS].map((t,i) => (
          <span key={i} style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--text-2)",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:12 }}>
            <span style={{ color:"var(--gold)",fontSize:7 }}>◆</span> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <motion.div {...fade()}><div className="sh"><span className="mono-label">01 · About Me</span><div className="sh-line" /></div></motion.div>
        <div className="about-grid">
          <motion.div {...fade(.1)}>
            <h2 style={{ fontFamily:"var(--fd)",fontSize:"clamp(32px,4.5vw,52px)",fontWeight:300,lineHeight:1.05,letterSpacing:"-.02em",marginBottom:22 }}>
              Crafting backend <em style={{ color:"var(--gold)",fontStyle:"italic" }}>excellence</em><br />with modern Java
            </h2>
            <p style={{ color:"var(--text-2)",lineHeight:1.8,fontSize:15,marginBottom:14 }}>{ME.bio}</p>
            <p style={{ color:"var(--text-2)",lineHeight:1.8,fontSize:15,marginBottom:24 }}>{ME.bio2}</p>

            <div style={{ marginBottom:28 }}>
              <div style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--text-3)",marginBottom:12 }}>Currently Exploring →</div>
              <div className="learning-grid">
                {LEARNING_NOW.map(({ label, icon }) => (
                  <div key={label} className="learn-badge">
                    <span className="learn-dot" />
                    <span>{icon} {label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display:"flex",gap:10,flexWrap:"wrap",marginBottom:28 }}>
              {["Spring Boot","Microservices","React.js","Apache Kafka","Docker","JWT"].map(t => (
                <span key={t} style={{ fontFamily:"var(--fm)",fontSize:10,letterSpacing:".08em",border:"1px solid var(--border)",color:"var(--text-2)",padding:"5px 12px",borderRadius:2 }}>{t}</span>
              ))}
            </div>

            <div style={{ display:"flex",gap:12,flexWrap:"wrap" }}>
              <a href={ME.resume} target="_blank" rel="noreferrer" className="btn-gold">↓ Download CV</a>
              <a href={ME.github} target="_blank" rel="noreferrer" className="btn-outline">⭐ GitHub Profile</a>
            </div>
          </motion.div>

          <div>
            <motion.div {...fade(.15)}>
              <div className="stat-grid">
                {[
                  { v:"87.5%",l:"Chatbot accuracy",i:"🎯" },
                  { v:"400+",l:"Queries handled",i:"💬" },
                  { v:"80%+",l:"Test coverage",i:"🧪" },
                  { v:"40%",l:"Manual effort saved",i:"⚡" },
                  { v:"10+",l:"Projects shipped",i:"🚀" },
                  { v:"2",l:"Industry certs",i:"🏆" },
                ].map(({ v, l, i }, idx) => (
                  <motion.div key={l} className="stat-box" {...fade(.15 + idx * .06)}>
                    <div style={{ position:"absolute",top:12,right:14,fontSize:26,opacity:.1 }}>{i}</div>
                    <div className="stat-val">{v}</div>
                    <div className="stat-lbl">{l}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* GitHub stats */}
            <motion.div {...fade(.4)} style={{ marginTop:16 }}>
              <div style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--text-3)",marginBottom:12 }}>GitHub Activity</div>
              <div className="github-stats-grid">
                {GITHUB_STATS.map(({ icon, val, label }) => (
                  <div key={label} className="gh-stat-card">
                    <div className="gh-icon">{icon}</div>
                    <div>
                      <div className="gh-val">{val}</div>
                      <div className="gh-lbl">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a href={ME.github} target="_blank" rel="noreferrer"
                style={{ display:"block",textAlign:"center",marginTop:12,fontFamily:"var(--fm)",fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:"var(--gold)",transition:"opacity .3s" }}
                onMouseEnter={e => e.currentTarget.style.opacity=".7"}
                onMouseLeave={e => e.currentTarget.style.opacity="1"}>
                View Full GitHub Profile ↗
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section" style={{ background:"var(--surface)" }}>
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh"><span className="mono-label">02 · Skills</span><div className="sh-line" /></div>
          <h2 style={{ fontFamily:"var(--fd)",fontSize:"clamp(28px,4vw,44px)",fontWeight:300,letterSpacing:"-.02em",marginBottom:48 }}>
            The <em style={{ color:"var(--gold)",fontStyle:"italic" }}>toolkit</em> behind the craft
          </h2>
        </motion.div>
        <div className="skills-grid">
          {SKILLS.map(({ cat, icon, items }, ci) => (
            <motion.div key={cat} className="skill-card" {...fade(ci * .08)}>
              <div className="skill-cat"><span>{icon}</span> {cat}</div>
              {items.map(({ name, pct }, ii) => (
                <div key={name} className="skill-row">
                  <div className="skill-row-top"><span>{name}</span><span className="skill-pct">{pct}%</span></div>
                  <div className="skill-bar">
                    <motion.div className="skill-fill" style={{ width:`${pct}%` }}
                      initial={{ scaleX:0 }} whileInView={{ scaleX:1 }} viewport={{ once:true }}
                      transition={{ delay:ci*.08+ii*.05+.2, duration:.8, ease:[.23,1,.32,1] }} />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Code Snippet Showcase */}
        <motion.div {...fade(.3)} style={{ marginTop:56 }}>
          <div style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--text-3)",marginBottom:20 }}>Clean Code Showcase — Task Manager REST Controller</div>
          <div className="code-panel">
            <div className="code-header">
              <div className="code-dots">
                <span className="code-dot-r" /><span className="code-dot-y" /><span className="code-dot-g" />
              </div>
              <span className="code-title">TaskController.java · Spring Boot REST API</span>
            </div>
            <div className="code-body">
              <pre dangerouslySetInnerHTML={{ __html: CODE_SNIPPET }} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  const [cat, setCat] = useState("all");
  const cats = [["all","All"],["backend","Backend"],["fullstack","Full Stack"],["frontend","Frontend"]];
  const filtered = cat === "all" ? PROJECTS : PROJECTS.filter(p => p.cat === cat);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh"><span className="mono-label">03 · Projects</span><div className="sh-line" /></div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:32,flexWrap:"wrap",gap:16 }}>
            <h2 style={{ fontFamily:"var(--fd)",fontSize:"clamp(28px,4vw,44px)",fontWeight:300,letterSpacing:"-.02em" }}>
              Selected <em style={{ color:"var(--gold)",fontStyle:"italic" }}>work</em>
            </h2>
            <a href={ME.github} target="_blank" rel="noreferrer"
              style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:"var(--text-2)",display:"flex",alignItems:"center",gap:5,transition:"color .3s" }}
              onMouseEnter={e=>e.currentTarget.style.color="var(--gold)"}
              onMouseLeave={e=>e.currentTarget.style.color="var(--text-2)"}>
              All Projects on GitHub ↗
            </a>
          </div>
          <div className="filter-bar">
            {cats.map(([v,l]) => <button key={v} className={`f-btn${cat===v?" active":""}`} onClick={()=>setCat(v)}>{l}</button>)}
          </div>
        </motion.div>

        <div className="proj-grid">
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div key={p.name} className="proj-card"
                initial={{ opacity:0,y:24 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,scale:.96 }}
                transition={{ delay:i*.06,duration:.5,ease:[.23,1,.32,1] }}>
                <div className="proj-top-bar" />
                <div className="proj-img-wrap">
                  {p.img ? (
                    <img src={p.img} alt={p.name} className="proj-img" loading="lazy" />
                  ) : (
                    <div className="proj-placeholder">
                      <span style={{ fontSize:44 }}>{p.emoji}</span>
                      <span style={{ fontFamily:"var(--fm)",fontSize:10,letterSpacing:".1em",textTransform:"uppercase",color:"var(--text-3)" }}>{p.type}</span>
                    </div>
                  )}
                </div>
                <div className="proj-body">
                  <div className="proj-type">{p.type}</div>
                  <h3 className="proj-name">{p.name}</h3>
                  <p className="proj-desc">{p.desc}</p>
                  {p.highlight && <div className="proj-highlight">✦ {p.highlight}</div>}
                  <div className="tech-tags">{p.tech.map(t=><span key={t} className="tech-tag">{t}</span>)}</div>
                  <div className="proj-links">
                    <a href={p.github} target="_blank" rel="noreferrer" className="proj-link">⭐ GitHub</a>
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="proj-link">↗ Live Demo</a>}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" style={{ background:"var(--surface)" }}>
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh"><span className="mono-label">04 · Experience & Education</span><div className="sh-line" /></div>
        </motion.div>
        <div className="exp-grid" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"64px" }}>
          <div>
            <motion.h2 {...fade(.1)} style={{ fontFamily:"var(--fd)",fontSize:"clamp(26px,3.5vw,38px)",fontWeight:300,letterSpacing:"-.02em",marginBottom:36 }}>
              My <em style={{ color:"var(--gold)",fontStyle:"italic" }}>journey</em>
            </motion.h2>
            <div className="tl">
              {TIMELINE.map((t, i) => (
                <motion.div key={i} className="tl-item" {...fade(.1+i*.07)}>
                  <div className={`tl-dot${t.active?" act":""}`} />
                  <div className="tl-date">{t.date}</div>
                  <div className="tl-title">{t.title}</div>
                  <div className="tl-org">{t.org}</div>
                  <div className="tl-desc" style={{ marginBottom:8 }}>{t.desc}</div>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
                    {t.tags.map(tag=><span key={tag} className="tech-tag">{tag}</span>)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h2 {...fade(.1)} style={{ fontFamily:"var(--fd)",fontSize:"clamp(26px,3.5vw,38px)",fontWeight:300,letterSpacing:"-.02em",marginBottom:36 }}>
              <em style={{ color:"var(--gold)",fontStyle:"italic" }}>Certifications</em> &amp; More
            </motion.h2>

            {[
              { i:"🏦",t:"Software Engineering Virtual Experience",o:"JPMorgan Chase & Co. · Forage · 2025" },
              { i:"🛒",t:"Advanced Software Engineering Virtual Experience",o:"Walmart USA · Forage · 2025" },
              { i:"☕",t:"Bank Customer Management System",o:"Udemy · Java / Spring Boot · 2025" },
            ].map((c,i) => (
              <motion.div key={i} className="cert-card" {...fade(.15+i*.1)}>
                <span style={{ fontSize:24,flexShrink:0 }}>{c.i}</span>
                <div>
                  <div style={{ fontSize:14,fontWeight:500,color:"var(--text)",marginBottom:4 }}>{c.t}</div>
                  <div style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".07em",color:"var(--text-2)" }}>{c.o}</div>
                </div>
              </motion.div>
            ))}

            <motion.div {...fade(.5)} style={{ background:"var(--bg)",border:"1px solid var(--border)",padding:"20px",marginTop:2 }}>
              <div style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--gold)",marginBottom:14 }}>Additional Info</div>
              <div style={{ display:"flex",flexDirection:"column",gap:10,fontSize:13,color:"var(--text-2)",lineHeight:1.7 }}>
                <div>🧩 Practicing DSA on LeetCode &amp; HackerRank regularly</div>
                <div>💪 Strengths: Problem-solving, Clean Code, Team Collaboration</div>
                <div>🎯 Interests: Gym, Bike Riding, Traveling</div>
                <div>📍 Open to: Remote / Hybrid / On-site roles in India</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.exp-grid{grid-template-columns:1fr!important;gap:48px!important}}`}</style>
    </section>
  );
}

function AIAssistant() {
  const [msgs, setMsgs] = useState([{ role:"ai",text:AI_KB.default }]);
  const [inp, setInp] = useState("");
  const [typing, setTyping] = useState(false);
  const botRef = useRef(null);

  const getReply = (q) => {
    const ql = q.toLowerCase();
    if (ql.match(/skill|tech|stack|language|know/)) return AI_KB.skills;
    if (ql.match(/project|work|built|app|system|chatbot|ecommerce|kafka/)) return AI_KB.projects;
    if (ql.match(/intern|experience|job|edulyt/)) return AI_KB.experience;
    if (ql.match(/edu|degree|college|university|mca|bca|amity/)) return AI_KB.education;
    if (ql.match(/cert|certification|jpmorgan|walmart|udemy|forage/)) return AI_KB.certifications;
    if (ql.match(/achiev|impact|accuracy|result|stat/)) return AI_KB.achievements;
    if (ql.match(/contact|email|reach|hire|phone|call/)) return AI_KB.contact;
    return "Great question! Akash is a Java Full Stack Developer specialising in Spring Boot and React. Ask about his **skills**, **projects**, **experience**, **education**, **certifications**, or **contact** info!";
  };

  const send = useCallback(() => {
    if (!inp.trim()) return;
    const q = inp.trim();
    setMsgs(m => [...m,{ role:"user",text:q }]);
    setInp("");
    setTyping(true);
    setTimeout(() => {
      setMsgs(m => [...m,{ role:"ai",text:getReply(q) }]);
      setTyping(false);
    }, 900);
  }, [inp]);

  useEffect(() => { botRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs, typing]);
  const bold = t => ({ __html: t.replace(/\*\*(.*?)\*\*/g,`<strong style="color:var(--gold)">$1</strong>`) });
  const pills = ["What are his skills?","Tell me about projects","Internship experience?","Certifications?","How to contact?"];

  return (
    <section style={{ padding:"72px 0" }}>
      <div className="wrap">
        <motion.div {...fade()} style={{ textAlign:"center",marginBottom:40 }}>
          <div className="mono-label" style={{ marginBottom:12 }}>AI Portfolio Assistant</div>
          <h2 style={{ fontFamily:"var(--fd)",fontSize:"clamp(24px,4vw,40px)",fontWeight:300,letterSpacing:"-.02em" }}>
            Ask me anything about <em style={{ color:"var(--gold)",fontStyle:"italic" }}>Akash</em>
          </h2>
        </motion.div>
        <motion.div {...fade(.2)} style={{ maxWidth:700,margin:"0 auto" }}>
          <div className="chat-wrap">
            <div className="chat-msgs">
              <AnimatePresence>
                {msgs.map((m,i) => (
                  <motion.div key={i} initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} style={{ display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
                    <div className={m.role==="user"?"msg-user":"msg-ai"} dangerouslySetInnerHTML={bold(m.text)} />
                  </motion.div>
                ))}
                {typing && (
                  <motion.div key="t" initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ display:"flex",gap:4,padding:"10px 14px",background:"var(--surface-2)",border:"1px solid var(--border)",borderRadius:"16px 16px 16px 4px",width:"fit-content" }}>
                    {[0,1,2].map(i => <motion.span key={i} animate={{ y:[0,-4,0] }} transition={{ repeat:Infinity,duration:.6,delay:i*.15 }} style={{ width:6,height:6,borderRadius:"50%",background:"var(--gold)",display:"block" }} />)}
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={botRef} />
            </div>
            <div style={{ padding:"8px 16px 10px",display:"flex",gap:7,flexWrap:"wrap" }}>
              {pills.map(p => <button key={p} className="chat-pill" onClick={() => setInp(p)}>{p}</button>)}
            </div>
            <div className="chat-input-row">
              <input className="chat-input" value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about skills, projects, experience..." />
              <button className="chat-send" onClick={send}>Send ↑</button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name:"",email:"",subject:"",message:"" });
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");

    // EmailJS integration — add your credentials at emailjs.com (free)
    // Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_d4zzsit",
          template_id: "template_j3h1bev",
          user_id: "0dv2uh68cft2_8JGd",
          template_params: {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject || "Portfolio Contact",
            message: form.message,
            to_email: ME.email,
          },
        }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name:"",email:"",subject:"",message:"" });
        setTimeout(() => setStatus(null), 5000);
      } else throw new Error();
    } catch {
      // Fallback: open mail client
      window.location.href = `mailto:${ME.email}?subject=${encodeURIComponent(form.subject||"Hello Akash")}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      setStatus("success");
      setTimeout(() => setStatus(null), 4000);
    }
  };

  return (
    <section id="contact" className="section" style={{ background:"var(--surface)" }}>
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh"><span className="mono-label">05 · Contact</span><div className="sh-line" /></div>
        </motion.div>
        <div className="contact-grid">
          {/* LEFT – heading + contact info */}
          <motion.div {...fade(.1)}>
            <h2 style={{ fontFamily:"var(--fd)",fontSize:"clamp(36px,5.5vw,72px)",fontWeight:300,lineHeight:.92,letterSpacing:"-.02em",marginBottom:24 }}>
              Let's build<br />
              <em className="tg" style={{ fontStyle:"italic" }}>something</em><br />
              remarkable.
            </h2>
            <p style={{ color:"var(--text-2)",fontSize:15,lineHeight:1.8,marginBottom:36,maxWidth:420 }}>
              Open to backend / full-stack roles, internships, and freelance projects. Let's connect!
            </p>
            {[
              { i:"✉️",l:"Email",v:ME.email,h:`mailto:${ME.email}` },
              { i:"📞",l:"Phone",v:ME.phone,h:`tel:${ME.phone}` },
              { i:"⭐",l:"GitHub",v:"@Akash00032",h:ME.github },
              { i:"💼",l:"LinkedIn",v:"aakash-kumar-479a781b7",h:ME.linkedin },
              { i:"📸",l:"Instagram",v:"@x_akash_chauhan",h:ME.instagram },
              { i:"📍",l:"Location",v:ME.location,h:null },
            ].map(({ i, l, v, h }) => (
              <div key={l} className="contact-row">
                <div className="ci">{i}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:"var(--fm)",fontSize:10,letterSpacing:".12em",textTransform:"uppercase",color:"var(--text-3)",marginBottom:3 }}>{l}</div>
                  {h ? (
                    <a href={h} target="_blank" rel="noreferrer" style={{ fontSize:13,color:"var(--text)",transition:"color .3s" }}
                      onMouseEnter={e=>e.currentTarget.style.color="var(--gold)"}
                      onMouseLeave={e=>e.currentTarget.style.color="var(--text)"}>{v}</a>
                  ) : <span style={{ fontSize:13 }}>{v}</span>}
                </div>
                {h && <span style={{ color:"var(--text-3)",fontSize:14 }}>↗</span>}
              </div>
            ))}
          </motion.div>

          {/* RIGHT – working contact form */}
          <motion.div {...fade(.2)}>
            <div style={{ background:"var(--bg)",border:"1px solid var(--border)",padding:"32px 28px" }}>
              <div style={{ fontFamily:"var(--fm)",fontSize:11,letterSpacing:".12em",textTransform:"uppercase",color:"var(--gold)",marginBottom:24 }}>Send a Message</div>
              <form onSubmit={handleSubmit}>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:0 }}>
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input className="form-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity / Collaboration / Hello" />
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell me about the opportunity or project..." required />
                </div>
                <button type="submit" className="btn-gold" style={{ width:"100%",justifyContent:"center" }} disabled={status==="sending"}>
                  {status === "sending" ? "⏳ Sending..." : "✉️ Send Message"}
                </button>
                {status === "success" && <div className="form-status success">✅ Message sent! I'll get back to you soon.</div>}
                {status === "error" && <div className="form-status error">❌ Something went wrong. Please email me directly.</div>}
              </form>
              <p style={{ fontFamily:"var(--fm)",fontSize:10,letterSpacing:".07em",color:"var(--text-3)",marginTop:16,textAlign:"center" }}>
                💡 To enable form sending: add your EmailJS credentials in App.jsx contact section
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span style={{ fontFamily:"var(--fd)",fontSize:20,fontWeight:600,color:"var(--gold)" }}>AK<span style={{ color:"var(--text-3)" }}>.</span></span>
      <span>© {new Date().getFullYear()} Akash Kumar · Java Full Stack Developer · MCA Amity University, Noida</span>
      <div style={{ display:"flex",gap:20 }}>
        {[["GitHub",ME.github],["LinkedIn",ME.linkedin],["Instagram",ME.instagram]].map(([l,h]) => (
          <a key={l} href={h} target="_blank" rel="noreferrer" style={{ color:"var(--text-3)",transition:"color .3s" }}
            onMouseEnter={e=>e.currentTarget.style.color="var(--gold)"}
            onMouseLeave={e=>e.currentTarget.style.color="var(--text-3)"}>{l}</a>
        ))}
      </div>
    </footer>
  );
}

/* ─── APP ───────────────────────────────────────────────────────────────── */
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const { theme, toggle } = useTheme();
  const prog = useScrollProgress();

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Preloader done={loaded} />

      {/* Scroll progress bar */}
      <div className="scroll-prog" style={{ width:`${prog}%` }} />

      <Nav theme={theme} toggleTheme={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <AIAssistant />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
