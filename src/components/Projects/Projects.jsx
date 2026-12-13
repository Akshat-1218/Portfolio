import React from "react";
import "./Projects.scss";

const PROJECTS = [
  {
    title: "MedKart — Online Pharmacy Management System",
    desc: "A full-stack pharmacy platform with role-based customer and admin access, a searchable medicine catalog, cart and checkout, order tracking, and inventory management.",
    cover: "medkart",
    coverLabel: "ONLINE PHARMACY",
    coverMark: "MK",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/Akshat-1218/MedKart-Pharmacy-Management-System",
        icon: "↗",
      },
    ],
  },
  {
    title: "Employee Management System",
    desc: "A responsive task dashboard with separate admin and employee login, admin task assignment, employee task status tracking, and localStorage-based demo persistence.",
    cover: "employee",
    coverLabel: "TASK MANAGEMENT",
    coverMark: "EMS",
    tags: ["React", "Vite", "JavaScript", "Tailwind CSS", "LocalStorage"],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/Akshat-1218/Employee-management-system",
        icon: "↗",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      {/* Header like your Certifications screenshot */}
      <div className="sectionHeader">
        <p className="sectionKicker">04. PROJECTS</p>
        <h2 className="sectionTitle">PROJECTS </h2>
        <p className="sectionSub">
          A pair of builds focused on pharmacy management and employee task workflows.
        </p>
      </div>

      {/* Cards like your first screenshot */}
      <div className="projectsGrid">
        {PROJECTS.map((p) => (
          <article className="projectCard" key={p.title}>
            <div className={`projectMedia projectMedia--${p.cover}`} aria-hidden="true">
              <div className="projectCover">
                <span className="projectCoverLabel">{p.coverLabel}</span>
                <span className="projectCoverMark">{p.coverMark}</span>
                <span className="projectCoverTitle">{p.title}</span>
              </div>
              <div className="projectMediaOverlay" />
            </div>

            <div className="projectBody">
              <h3 className="projectTitle">{p.title}</h3>
              <p className="projectDesc">{p.desc}</p>

              <div className="projectTags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="projectFooter">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    className="projectLink"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="icon">{l.icon}</span>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}