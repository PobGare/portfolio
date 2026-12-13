const skills = {
  Frontend:
    "HTML5, CSS3, JavaScript, TypeScript, React, Next.js, React Router, TanStack Query, Bootstrap, Tailwind CSS",
  Backend:
    "Node.js, Express.js, C#, ASP.NET Core, REST APIs, middleware, dependency injection, server-side validation, authentication, authorization, JWT, refresh tokens, sessions, role-based access control, API security",
  Databases:
    "MongoDB, Mongoose, PostgreSQL, SQL, Entity Framework Core, relational database architecture, data modeling, indexing, migrations, transactions, CRUD operations",
  "Software Engineering":
    "MVC, modular architecture, API design, error handling, automated and integration testing, security, performance optimization",
  "E-commerce":
    "Shopify, Liquid, custom storefronts, product management, shopping carts, checkout, inventory and order management",
  "Tools & Development":
    "Git, GitHub, VS Code, Postman, API integration, Playwright, Vitest, debugging, deployment, environment configuration",
  Design:
    "UI/UX design, Figma, Adobe Photoshop, responsive design, web accessibility, interaction design",
};
const projects = [
  {
    id: "select",
    name: "SELECT.",
    category: "Fashion e-commerce",
    url: "https://select-volume-ii-pobgare.onrender.com/",
    description:
      "A fashion storefront with saved pieces, persistent carts and stock-aware checkout.",
    tags: ["React", "TypeScript", "Node.js", "MongoDB"],
    mobile: "select-780.webp",
    stack: {
      Frontend: "React, TypeScript, Vite",
      Backend: "Node.js, Express.js, TypeScript, REST API",
      Database: "MongoDB, Mongoose",
    },
    overview:
      "Shoppers explore a nine-piece collection, save variants across devices and place simulated cash-on-delivery orders.",
    features: [
      "Account authentication with bcrypt password hashing, JWT access tokens, rotating refresh tokens and revocable sessions.",
      "Product catalogue, variant inventory and stock management with Zod request validation and Mongoose schema checks.",
      "Persistent shopping cart and wishlist with guest-account merging.",
      "Server-calculated totals, transactional stock updates, order management and cancellation.",
      "Automated API tests with Vitest and Supertest.",
    ],
  },
  {
    id: "ledgerdesk",
    name: "Ledgerdesk",
    category: "Business operations",
    url: "https://ledgerdesk-workspace.onrender.com/",
    repo: "ledgerdesk",
    description:
      "A studio dashboard for managing projects, assigning tasks and tracking payments.",
    tags: ["React", "C#", "ASP.NET Core", "PostgreSQL"],
    mobile: "ledgerdesk-390.webp",
    stack: {
      Frontend: "React, TypeScript, Vite, TanStack Query, Recharts",
      Backend: "C#, ASP.NET Core, REST APIs, OpenAPI",
      Database: "PostgreSQL, Entity Framework Core",
    },
    overview:
      "Follow a fictional studio’s work from a client brief to a paid invoice. Choose Explore demo for read-only access.",
    board: true,
    features: [
      "A five-stage task board with assignments, deadlines and optimistic updates that roll back on failure.",
      "Server-calculated taxes and discounts. Payments, balances and audit entries commit together, with version checks to prevent conflicting edits.",
      "Role-based permissions, revocable cookie sessions and a separate PostgreSQL schema for visitors.",
      "Revenue and payment reports, global search, PDF invoices and CSV exports.",
      "Integration tests against PostgreSQL and end-to-end browser tests.",
    ],
  },
  {
    id: "zipsters",
    name: "ZIPSTERS",
    category: "Menswear storefront",
    url: "https://zipsters-demo.vercel.app/",
    repo: "zipsters",
    description:
      "A menswear storefront connecting campaign photography to shoppable collections.",
    tags: ["Shopify", "Liquid", "JavaScript", "React"],
    mobile: "zipsters-mobile-2.jpg",
    features: [
      "Campaign carousel and editorial lookbook.",
      "AJAX filters, responsive galleries and an interactive shopping bag.",
    ],
  },
  {
    id: "lumea",
    name: "LUMÉA",
    category: "Beauty studio",
    url: "https://pobgare.github.io/lumea/",
    repo: "lumea",
    description:
      "A studio website for exploring bridal services and choosing an appointment date.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Responsive service guide and studio portfolio.",
      "Booking interaction with date validation.",
    ],
  },
  {
    id: "ironforge",
    name: "IRONFORGE",
    category: "Fitness & coaching",
    url: "https://pobgare.github.io/ironforge/",
    repo: "ironforge",
    description:
      "A training website with coaching programmes and interactive fitness assessments.",
    tags: ["JavaScript", "Canvas", "WebGL"],
    features: [
      "Dedicated coaching, nutrition and recovery pages.",
      "Interactive assessments, expandable FAQs and WebGL effects.",
    ],
  },
  {
    id: "technova",
    name: "TechNova",
    category: "Technology education",
    url: "https://pobgare.github.io/technova/",
    repo: "technova",
    description:
      "An institute website for comparing study tracks and planning a weekly schedule.",
    tags: ["HTML5", "CSS3", "JavaScript", "Canvas"],
    features: [
      "Interactive curriculum map spanning five programmes.",
      "Daily timetable and responsive application flow.",
    ],
  },
];
