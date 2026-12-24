import { About, Blog, Home, Newsletter, Person, Projects, Social } from "@/types";
import { Line, Row, Text, Button } from "@once-ui-system/core";

const person: Person = {
  firstName: "Koemseang",
  lastName: "Pho eurn",
  name: "PHOEURN Koemseang",
  role: "Software Developer",
  avatar: "/images/me.jpg",
  avatarAbout: "/images/seang.png",
  email: "phournkoemseang@gmail.com",
  phone: "+855 312 326 668",
  portfolio: "https://phoeurnkoemseang.vercel.app",
  location: "Asia/Phnom_Penh",
  locationLabel: "Phnom Penh, Cambodia",
  languages: ["Khmer", "English"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My newsletter about web development and technology</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/phournkoemseang-source",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/phoeurn-koemseang",
    essential: true,
  },
  {
    name: "X",
    icon: "x",
    link: "https://x.com/phournkoemseang",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: "mailto:phournkoemseang@gmail.com",
    essential: true,
  },
  {
    name: "Telegram",
    icon: "telegram",
    link: "https://t.me/Ph_koemseang",
    essential: false,
  },
];

const home: Home = {
  path: "/",
  image: `/api/og/generate?title=${encodeURIComponent("PHOEURN Koemseang – Software Developer")}`,
  label: "Home",
  title: "PHOEURN Koemseang - Software Developer Portfolio",
  description: `Portfolio of ${person.name}, ${person.role} at Kool Seoul building Shopify apps and mobile apps, based in Phnom Penh, Cambodia`,
  headline: (
    <>Software Developer</>
  ),
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <Text marginRight="4" onBackground="brand-medium">
          Software Developer at Kool Seoul
        </Text>
      </Row>
    ),
    href: "#experience",
  },
  subline: (
    <>
      I build Shopify apps and the Android app for an online Korean beauty and K-pop store, plus full-stack web apps with Next.js, TypeScript and Laravel.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from Cambodia`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "About Me",
    description: (
      <>
        I am PHOEURN Koemseang, a Software Developer at Kool Seoul in Phnom Penh. I build Shopify apps for online stores and the Android app for Ma Petite Corée, an online Korean beauty and K-pop shop, working in a small team where I test on real phones and demo my work every week. Before that, I built full-stack web projects at Passerelles Numériques Cambodia (PNC), from a bilingual school website to an HR & payroll system. I learn fastest by building real things, I ask questions early, and I care about the small details that get an app approved.
      </>
    ),
  },
  experience: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Kool Seoul",
        timeframe: "Aug 2026 - Present",
        role: "Software Developer",
        achievements: [
          <>
            Designed and built three Shopify apps on my own: BundleKit (sell products together as bundles), CartRules (rules for the shopping cart) and BadgeFlow (&quot;New&quot; and &quot;Sale&quot; badges on products).
          </>,
          <>
            Followed the Shopify App Store requirements, tested against a development store, and fixed issues from review feedback before each submission.
          </>,
          <>
            Built the Android app for Ma Petite Corée (Korean beauty & K-pop) with React Native and TypeScript: shop screens connected to the store, a wishlist, and back-in-stock and price-drop alerts. Working alongside the iOS developer on the same product. Both this app and the Kool Seoul Android app are now live on Google Play.
          </>,
          <>
            Test on real phones, demo progress to my supervisor every week, and share updates with a five-person team.
          </>,
        ],
        links: [
          { label: "Kool Seoul on Google Play", href: "https://play.google.com/store/apps/details?id=com.koolseoul.app", icon: "googleplay" },
          { label: "koolseoul.com", href: "https://koolseoul.com/", icon: "openLink" },
          { label: "Ma Petite Corée on Google Play", href: "https://play.google.com/store/apps/details?id=com.mpctrades.mapetitecoree", icon: "googleplay" },
          { label: "mapetitecoree.com", href: "https://mapetitecoree.com/", icon: "openLink" },
        ],
        images: [],
      },
    ],
  },
  work: {
    display: true,
    title: "Projects Experience",
    experiences: [
      {
        company: "Kamrieng High School",
        timeframe: "Jul 15, 2026",
        role: "Full-stack Developer",
        achievements: [
          <>
            Developed the official bilingual (Khmer/English) website for Kamrieng High School in Battambang, Cambodia, featuring school news, events, student achievements, and admissions information.
          </>,
          <>
            Built full-stack with Next.js and TypeScript, integrating Firebase and Supabase (PLpgSQL) for data management; deployed on Vercel.
          </>,
        ],
        images: [],
      },
      {
        id: "nekmakVue",
        company: "NekMak Restaurant",
        timeframe: "May 01, 2026",
        role: "Full-stack Developer",
        achievements: [
          <>
            Developed a premium dining website with a dark aesthetic using Vue, JavaScript, and TypeScript, featuring an interactive food ordering system.
          </>,
          <>
            Integrated MySQL for database management and utilized Postman and Apidog for API endpoint testing; deployed on Vercel.
          </>,
        ],
        images: [],
      },
      {
        company: "HR-Payroll-System",
        timeframe: "May 18 - Jun 27, 2026",
        role: "Backend Developer",
        achievements: [
          <>
            Built an HR & Payroll Management System with strong OOP principles, handling employee data, salary calculations, attendance tracking, and payroll processing.
          </>,
          <>
            Used MySQL for database management and Postman for testing APIs and endpoints.
          </>,
          <>
            Collaborated using GitHub and AI tools; assisted in UX/UI design and deployed on Render.
          </>,
        ],
        images: [],
      },
      {
        company: "NekMak Restaurant (First Version)",
        timeframe: "May 01, 2026",
        role: "Full-stack Developer",
        achievements: [
          <>
            Developed a premium dining website with a dark aesthetic, featuring an interactive food ordering system and table reservation module.
          </>,
          <>
            Integrated Firebase for real-time data management and built a fully responsive frontend using Vanilla JavaScript, HTML5, and Tailwind CSS.
          </>,
        ],
        images: [],
      },
      {
        company: "Service Rental Vehicles - VC1 Project",
        timeframe: "Feb 15 - Apr 02, 2026",
        role: "Developer",
        achievements: [
          <>
            Developed a web platform for vehicle rental (motorbikes, bicycles, cars) enabling users to search nearby shops and book instantly.
          </>,
          <>
            Used Postman for testing API endpoints during development.
          </>,
          <>
            Contributed to frontend (Vue.js), backend (Laravel), and MySQL database integration; deployed on AWS.
          </>,
        ],
        images: [],
      },
      {
        company: "Music Player",
        timeframe: "Dec 22, 2025 - Jan 04, 2026",
        role: "Front-End Developer",
        achievements: [
          <>
            Developed a responsive music web app with user authentication, role-based access, play/pause controls, song upload, and real-time search.
          </>,
          <>
            Built frontend using JavaScript integrated with Firebase and LocalStorage; deployed on Vercel.
          </>,
        ],
        images: [],
      },
      {
        company: "Online Shopping (E-commerce)",
        timeframe: "Sep 02 - Oct 09, 2025",
        role: "Frontend Developer",
        achievements: [
          <>
            Developed an e-commerce platform where users can browse categories and view products.
          </>,
          <>
            Contributed to frontend with HTML, CSS, and JavaScript; used GitHub, Figma, and Vercel for version control, design, and deployment.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Passerelles Numériques Cambodia (PNC)",
        description: (
          <>
            2025 - Present: Pursuing Associate Degree in Web Programming.<br />
            Relevant courses: HTML, CSS, JavaScript, Backend Development, Databases, UI/UX Design.
          </>
        ),
      },
      {
        name: "High School",
        description: (
          <>
            2021 - 2024: High School Graduate.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Skills & Tools",
    skills: [
      {
        title: "Programming Languages",
        description: (
          <>Languages I use for building software and web applications.</>
        ),
        tags: [
          { name: "JavaScript", icon: "javascript" },
          { name: "TypeScript", icon: "typescript" },
          { name: "PHP", icon: "php" },
          { name: "Python", icon: "python" },
        ],
        images: [],
      },
      {
        title: "Frontend Development",
        description: (
          <>Building responsive and interactive user interfaces.</>
        ),
        tags: [
          { name: "HTML", icon: "html" },
          { name: "CSS", icon: "css" },
          { name: "React", icon: "react" },
          { name: "Vue.js", icon: "vuejs" },
          { name: "Tailwind CSS", icon: "tailwind" },
        ],
        images: [],
      },
      {
        title: "Backend & Frameworks",
        description: (
          <>Server-side development and application frameworks.</>
        ),
        tags: [
          { name: "Next.js", icon: "nextjs" },
          { name: "Node.js", icon: "nodejs" },
          { name: "Laravel", icon: "laravel" },
        ],
        images: [],
      },
      {
        title: "Mobile & E-commerce",
        description: (
          <>Building mobile apps and Shopify apps for online stores.</>
        ),
        tags: [
          { name: "React Native", icon: "react" },
          { name: "Android Studio", icon: "androidstudio" },
          { name: "Shopify Apps", icon: "shopify" },
        ],
        images: [],
      },
      {
        title: "Database",
        description: (
          <>Database management and data storage solutions.</>
        ),
        tags: [
          { name: "MySQL", icon: "mysql" },
          { name: "MongoDB", icon: "mongodb" },
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "Firebase", icon: "firebase" },
          { name: "Supabase", icon: "supabase" },
        ],
        images: [],
      },
      {
        title: "Development, DevOps & CMS",
        description: (
          <>Tools for version control, deployment, and content management.</>
        ),
        tags: [
          { name: "GitHub", icon: "github" },
          { name: "Docker", icon: "docker" },
          { name: "Postman", icon: "postman" },
          { name: "WordPress", icon: "wordpress" },
        ],
        images: [],
      },
      {
        title: "Data Analysis",
        description: (
          <>Data visualization and business intelligence tools.</>
        ),
        tags: [
          { name: "Power BI", icon: "powerbi" },
        ],
        images: [],
      },
      {
        title: "Design & Collaboration",
        description: (
          <>Tools for design, project management, and collaboration.</>
        ),
        tags: [
          { name: "Jira", icon: "jira" },
          { name: "Figma", icon: "figma" },
          { name: "Canva", icon: "canva" },
          { name: "Draw.io", icon: "drawio" },
        ],
        images: [],
      },
      {
        title: "Soft Skills",
        description: (
          <>Personal attributes that enable effective collaboration and problem-solving.</>
        ),
        tags: [
          { name: "Leadership", icon: "leadership" },
          { name: "Teamwork", icon: "teamwork" },
          { name: "Critical Thinking", icon: "criticalThinking" },
          { name: "Time Management", icon: "timeManagement" },
          { name: "Project Management", icon: "projectManagement" },
          { name: "Effective Communication", icon: "communication" },
          { name: "Adaptability", icon: "adaptability" },
          { name: "Self Motivation", icon: "selfMotivation" },
          { name: "Responsibility", icon: "responsibility" },
          { name: "Respect", icon: "respect" },
        ],
        images: [],
      },
    ],
  },
};

const projects: Projects = {
  path: "/projects",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Project case studies and write-ups by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/projects/posts
  // All projects will be listed on the /projects route
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Blog – case studies & write-ups",
  description: `Blog posts and write-ups by ${person.name}`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};export { person, social, newsletter, home, about, projects, blog };
