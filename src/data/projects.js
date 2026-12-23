import clashArenaImage from '../assets/clash-arena.png';

export const projects = [
  {
    id: "01",
    featured: true,
    image: clashArenaImage,
    title: "Clash Arena – E-Sports Tournament Platform",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML", "CSS"],
    points: [
      "Engineered a full-stack tournament platform with a 20-table MySQL database, PDO prepared statements, and 3-role RBAC (Super Admin, Admin, Player).",
      "Built automated single-elimination brackets, solo/squad registration, live score tracking, team management, wallets, leaderboards, and Chart.js analytics.",
      "Hardened auth with bcrypt hashing, session timeout/regeneration, .env-based Super Admin credentials, and .htaccess protection; deployed live on InfinityFree."
    ],
    github: "https://github.com/dhirruusinghh-sys/clash-arena",
    demo: "https://clasharena.infinityfreeapp.com"
  },
  {
    id: "02",
    title: "QR-Based Payment Integration System",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    points: [
      "Integrated QR code-based payment functionality with automatic payment success confirmation and an interactive success animation.",
      "Developed downloadable digital payment receipts and automatic email delivery of receipts after successful payment.",
      "Improved the overall payment experience with a clean and professional interface."
    ],
    github: "",
    demo: ""
  },
  {
    id: "03",
    title: "Real Estate Platform",
    status: "Current Project",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Node.js", "Express.js", "MongoDB"],
    description: "A modern real estate platform focused on creating a user-friendly property browsing and management experience.",
    github: "",
    demo: ""
  },
  {
    id: "04",
    title: "Secure Password Manager",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    description: "A secure password management application for storing and managing credentials.",
    github: "",
    demo: ""
  },
  {
    id: "05",
    title: "Weather Application",
    tech: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
    description: "A responsive weather application integrating real-time weather data through an API.",
    github: "",
    demo: ""
  },
  {
    id: "06",
    title: "Electricity Bill Calculator",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "A utility tool to calculate electricity consumption and estimated bills based on regional rates.",
    github: "",
    demo: ""
  },
  {
    id: "07",
    title: "JavaScript Mini-Games",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "Drag and Drop Puzzle, Typing Speed Game, Tic Tac Toe, Memory Card Game.",
    github: "",
    demo: ""
  }
];
