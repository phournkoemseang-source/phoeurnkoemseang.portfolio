"use client";

import { useRef, useState } from "react";
import { person, social } from "@/resources";
import { useLanguage } from "@/i18n/LanguageContext";
import styles from "./cv.module.scss";

type Entry = {
  title: string;
  period: string;
  role: string;
  points: string[];
  tech: string;
  links?: { label: string; href: string }[];
};

const education = [
  {
    period: "2025 - Present",
    title: "Associate Degree in Web Programming",
    school: "Passerelles Numériques Cambodia (PNC)",
  },
  { period: "2021 - 2024", title: "High School", school: "Hun Sen Phnom Kravanh H.S." },
];

const techSkills = [
  ["Languages", "JavaScript, TypeScript, PHP"],
  ["Frontend", "React, Next.js, Vue.js, HTML5, CSS3, Tailwind CSS"],
  ["Mobile & E-commerce", "React Native, Android Studio, Shopify apps"],
  ["Backend", "Node.js, Express.js, Laravel"],
  ["Database", "MySQL, PostgreSQL, MongoDB, Firebase, Supabase"],
  ["Concepts", "REST API, JWT, RBAC, MVC, OOP"],
];

const work: Entry[] = [
  {
    title: "Kool Seoul (MPC Trades)",
    period: "Aug 2026 - Present",
    role: "Software Developer",
    points: [
      "Designed and built three Shopify apps on my own: BundleKit (quantity-break bundles), CartRules (discount-code and quantity rules at checkout) and BadgeFlow (scheduled product badges).",
      "Implemented checkout logic with Shopify Functions, admin screens with Polaris and storefront widgets as theme app extensions, following the Shopify App Store requirements.",
      "Built the Ma Petite Corée Android app with React Native and TypeScript: shop screens, wishlist, and back-in-stock and price-drop alerts, alongside the iOS developer. It and the Kool Seoul Android app are live on Google Play.",
      "Test on real phones, demo progress to the supervisor weekly, and share updates with a five-person team.",
    ],
    tech: "Shopify Functions, Polaris, TypeScript, React Native, Android Studio, Git",
    links: [
      { label: "Kool Seoul app", href: "https://play.google.com/store/apps/details?id=com.koolseoul.app" },
      { label: "Ma Petite Corée app", href: "https://play.google.com/store/apps/details?id=com.mpctrades.mapetitecoree" },
    ],
  },
];

const projects: Entry[] = [
  {
    title: "Kamrieng High School Website",
    period: "Jul 2026",
    role: "Full-Stack Developer",
    points: [
      "Built the official bilingual (Khmer/English) website for a public high school in Battambang: news, events, student achievements and admissions.",
      "Integrated Supabase (PostgreSQL) and Firebase for data; deployed on Vercel.",
    ],
    tech: "Next.js, TypeScript, Supabase, Firebase, PostgreSQL",
    links: [{ label: "kamrieng-highschool.vercel.app", href: "https://kamrieng-highschool.vercel.app/en" }],
  },
  {
    title: "E-Commerce System",
    period: "Jun 03 - 19, 2026",
    role: "Full-Stack Developer",
    points: [
      "Built a full-stack e-commerce platform with product management, cart, authentication and an admin dashboard.",
      "Developed the backend and admin CRUD with PHP, Laravel and MySQL; frontend with Vue.js and TypeScript.",
    ],
    tech: "PHP, Laravel, Vue.js, TypeScript, MySQL, Swagger REST API",
  },
  {
    title: "HR & Payroll Management System",
    period: "May 18 - Jun 07, 2026",
    role: "Team Coordinator & Backend Developer",
    points: [
      "Developed a web-based HR system for employee records, attendance, leave and automated payroll.",
      "Built RESTful APIs with Node.js, Express.js and MySQL using OOP; implemented JWT authentication and role-based access control.",
    ],
    tech: "Node.js, Express.js, MySQL, JWT, REST API, RBAC",
  },
  {
    title: "Vehicle Rental System - VC1 Project",
    period: "Feb 15 - Apr 02, 2026",
    role: "Web Developer",
    points: [
      "Built a vehicle rental platform with three user roles (Customer, Shop Owner, Admin), including search, a booking workflow and role-based access control.",
      "Developed the frontend (Vue.js) and backend (Laravel) with MySQL; deployed on AWS.",
    ],
    tech: "Vue.js, Laravel, MySQL, JavaScript, GitHub",
  },
];

const references = [
  ["Him HEY", "IT Trainer"],
  ["Lavy HOU", "English Trainer"],
  ["Puthy KRY", "PL Trainer"],
];

const linkFor = (name: string) => social.find((item) => item.name === name)?.link;

function CVItem({ title, period, role, points, tech, links }: Entry) {
  return (
    <section className={styles.item}>
      <div className={styles.itemHeader}>
        <h3>{title}</h3>
        <span>{period}</span>
      </div>
      <em>{role}</em>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
        <li>
          <strong>Tech:</strong> <em>{tech}</em>
        </li>
        {links && (
          <li>
            <strong>Live:</strong> {" "}
            {links.map((link, index) => (
              <span key={link.href}>
                {index > 0 && " · "}
                <a href={link.href}>{link.label}</a>
              </span>
            ))}
          </li>
        )}
      </ul>
    </section>
  );
}

export default function CVPage() {
  const cvRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const { t } = useLanguage();

  const downloadPDF = async () => {
    if (!cvRef.current) return;
    setDownloading(true);

    try {
      const { default: html2canvas } = await import("html2canvas");
      const { default: jsPDF } = await import("jspdf");

      const canvas = await html2canvas(cvRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width / 2, canvas.height / 2],
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, pageWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = position - pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pageWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${person.name.replace(/\s+/g, "_")}_CV.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className={styles.page}>
      <button
        className={styles.printButton}
        onClick={downloadPDF}
        disabled={downloading}
      >
        {downloading ? t("cv.generating") : t("cv.downloadPdf")}
      </button>
      <button
        className={`${styles.printButton} ${styles.printButtonSecondary}`}
        onClick={() => window.print()}
      >
        🖨️ {t("cv.printPdf")}
      </button>

      <div ref={cvRef} className={styles.sheet}>
        <aside className={styles.sidebar}>
          <img src={person.avatar} alt={person.name} className={styles.photo} />
          <h2>Contacts</h2>
          <ul className={styles.plainList}>
            <li>
              <a href={`tel:${person.phone?.replace(/\s/g, "")}`}>{person.phone}</a>
            </li>
            <li>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </li>
            <li>{person.locationLabel}</li>
            {[person.portfolio, linkFor("LinkedIn"), linkFor("GitHub")].map(
              (url) =>
                url && (
                  <li key={url}>
                    <a href={url}>{url.replace(/^https:\/\/(www\.)?/, "")}</a>
                  </li>
                ),
            )}
          </ul>
          <h2>Education</h2>
          {education.map((item) => (
            <p key={item.title}>
              <strong>{item.period}</strong>
              <br />
              <strong>{item.title}</strong>
              <br />
              {item.school}
            </p>
          ))}
          <h2>Tech Skills</h2>
          {techSkills.map(([label, value]) => (
            <p key={label}>
              <strong>{label}:</strong> {value}
            </p>
          ))}
          <h2>Soft Skills</h2>
          <p>Teamwork · Adaptability · Responsibility · Self-Motivation · Task Management</p>
          <h2>Tools</h2>
          <p>Git · GitHub · Postman · Swagger · Docker · Figma · Jira · Power BI · Apidog</p>
          <h2>Languages</h2>
          <p>
            <strong>Khmer:</strong> Native
            <br />
            <strong>English:</strong> Intermediate (B1)
          </p>
          <h2>Interests</h2>
          <p>Science movies · Learning new tools and frameworks · UI/UX design</p>
        </aside>

        <main className={styles.main}>
          <h1>
            Koemseang <span>Phoeurn</span>
          </h1>
          <p className={styles.role}>{person.role}</p>
          <h2>Profile</h2>
          <p>
            Software Developer at Kool Seoul building Shopify apps and a React Native Android app for
            an online Korean beauty and K-pop store. Hands-on experience across the full stack with
            Next.js, Vue.js, Laravel, Node.js and MySQL: RESTful APIs, database design and responsive
            interfaces. I learn by building real products, test on real devices, and care about the
            details that get software approved.
          </p>
          <h2>Work Experience</h2>
          {work.map((entry) => (
            <CVItem key={entry.title} {...entry} />
          ))}
          <h2>Projects</h2>
          {projects.map((entry) => (
            <CVItem key={entry.title} {...entry} />
          ))}
          <h2>References</h2>
          <div className={styles.references}>
            {references.map(([name, role]) => (
              <p key={name}>
                <strong>{name}</strong>
                <br />
                {role}, Passerelles Numériques Cambodia
              </p>
            ))}
          </div>
          <p>Contact details available on request.</p>
        </main>
      </div>
    </div>
  );
}
