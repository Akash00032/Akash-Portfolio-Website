export const ME = {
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

export const ROLES = [
  "Java Backend Developer",
  "Spring Boot Engineer",
  "REST API Architect",
  "Full Stack Developer",
  "Microservices Enthusiast",
];

export const CURRENTLY_BUILDING = {
  title: "Kafka Notification System v2",
  desc: "Adding WebSocket live updates + Redis pub/sub",
  tech: "Apache Kafka · Spring Boot · Redis · Docker",
};

export const LEARNING_NOW = [
  { label: "Kubernetes", icon: "☸️" },
  { label: "LangChain4j", icon: "🦜" },
  { label: "System Design", icon: "🏗️" },
  { label: "GraphQL", icon: "◈" },
  { label: "Spring WebFlux", icon: "⚛️" },
  { label: "AWS Lambda", icon: "λ" },
];

export const SKILLS = [
  {
    cat: "Backend / Languages",
    icon: "⚙️",
    items: [
      { name: "Java (Core + Advanced)", pct: 92 },
      { name: "Spring Boot", pct: 90 },
      { name: "Spring Security", pct: 85 },
      { name: "Hibernate / JPA", pct: 84 },
      { name: "REST APIs", pct: 93 },
      { name: "Apache Kafka", pct: 72 },
    ],
  },
  {
    cat: "Frontend",
    icon: "🖥️",
    items: [
      { name: "React.js", pct: 82 },
      { name: "HTML5 / CSS3", pct: 88 },
      { name: "Tailwind CSS", pct: 85 },
      { name: "JavaScript (ES6+)", pct: 80 },
      { name: "Python (Basic)", pct: 65 },
    ],
  },
  {
    cat: "Databases",
    icon: "🗄️",
    items: [
      { name: "MySQL", pct: 88 },
      { name: "MongoDB", pct: 76 },
      { name: "H2 Database", pct: 78 },
      { name: "SQL (Advanced)", pct: 84 },
    ],
  },
  {
    cat: "DevOps & Tools",
    icon: "🛠️",
    items: [
      { name: "Docker / Docker Compose", pct: 75 },
      { name: "Linux", pct: 75 },
      { name: "Git / GitHub", pct: 90 },
      { name: "Maven", pct: 84 },
      { name: "JUnit 5 / Mockito", pct: 78 },
      { name: "AWS (EC2 + S3)", pct: 68 },
      { name: "Postman", pct: 88 },
    ],
  },
];

export const GITHUB_STATS = [
  { icon: "⭐", val: "10+", label: "Repositories" },
  { icon: "🔀", val: "50+", label: "Commits (2025)" },
  { icon: "🐛", val: "5+", label: "Issues Closed" },
  { icon: "🤝", val: "3+", label: "Collaborations" },
];

export const CODE_SNIPPET = `<span class="c-ann">@RestController</span>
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

export const PROJECTS = [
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

export const TIMELINE = [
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

export const AI_KB = {
  skills: "Akash's core stack is **Java 17+, Spring Boot, Spring Security, Hibernate/JPA, and REST APIs**. He also works with **Apache Kafka** for event-driven systems and **Docker** for containerisation. Frontend includes **React.js and Tailwind CSS**. Databases: MySQL and MongoDB. Currently learning Kubernetes, LangChain4j, and GraphQL.",
  projects: "His flagship backend projects: **NLP Chatbot** (87.5% accuracy, 400+ queries), **T-Shirt E-Commerce** (Spring Boot + React + Razorpay), **Kafka Notification System** (microservices + Docker), and **Task Manager REST API** (80%+ JUnit test coverage). Frontend: Calculator, Notes App, To-Do List, Text-to-Speech — all live on GitHub Pages.",
  experience: "Akash interned at **Edulyt India** (May–Jul 2025) as a Data Analytics Intern — automated Python data pipelines, reducing manual effort by 40%. Also completed virtual engineering programmes at **JPMorgan Chase** and **Walmart USA** via Forage.",
  education: "Pursuing **MCA at Amity University, Noida (2024–2026)**, specialising in Java backend development. Completed **BCA from DAV Centenary College (CGPA: 6.2)**.",
  contact: "Reach Akash at **aakashkumar572@gmail.com** or **+91 9910360596**. GitHub: **@Akash00032** · LinkedIn: **aakash-kumar-479a781b7**. Currently open to backend/full-stack roles and internships.",
  certifications: "He holds certifications from **JPMorgan Chase** (Software Engineering), **Walmart USA** (Advanced Software Engineering) both via Forage — plus a **Udemy** certification for Bank Customer Management System in Java/Spring Boot.",
  achievements: "Key achievements: **87.5% NLP chatbot accuracy**, **400+ queries** handled, **80%+ test coverage** on Task Manager API, **~40% reduction** in manual data work during internship, 10+ projects shipped, 2 industry certifications.",
  default: "Hi! I'm Akash's portfolio assistant. Ask me about his **skills**, **projects**, **experience**, **education**, **certifications**, or **contact** info. What would you like to know?",
};

export const MARQUEE_ITEMS = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "React.js",
  "Microservices",
  "Apache Kafka",
  "Docker",
  "MySQL",
  "JWT",
  "Tailwind CSS",
  "JUnit 5",
  "AWS",
  "Hibernate",
  "Spring Security",
  "MongoDB",
  "Python",
  "Git",
];
