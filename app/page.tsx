"use client";

import { useState } from "react";
import Image from "next/image";
import ExperienceCard from "./components/ExperienceCard";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import Reveal from "./components/Reveal";
import Carousel from "./components/Carousel";
import AtomBackground from "./components/AtomBackground";

export default function Home() {
  const [activeProject, setActiveProject] = useState<null | {
    title: string;
    description: string;
    images: string[];
    tech: string[];
  }>(null);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AtomBackground />

      {/* HERO */}
      <Reveal>
        <section id="home" className="relative max-w-6xl mx-auto px-6 min-h-screen flex flex-col justify-center overflow-hidden">

          <div className="relative z-10">
            <span className="text-sm uppercase tracking-widest text-emerald-400">
              Portfolio
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mt-4">
              Hello, I'm Reza.<br />
              A<span className="text-emerald-400"> Software Engineer.</span>
            </h1>

            <p className="max-w-xl text-lg text-slate-400 mt-6">
              I focus on Quality Assurance and building reliable systems with modern web technologies.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="http://drive.google.com/uc?export=download&id=1KufUjsRYo2G19PN80sG-EPjMkQHiFLnJ"
                download
                className="group relative px-8 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 font-semibold tracking-wide hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] flex items-center gap-2"
              >
                Download CV
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-1 transition-transform">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </Reveal>
      {/* EXPERIENCE */}
      <section
        id="experience"
        className="max-w-6xl mx-auto px-6 pb-32 scroll-mt-24"
      >
        <h2 className="text-3xl font-bold mb-10">Experience</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal>
            <ExperienceCard
              title="Laboratory Assistant"
              meta="Informatics Labs"
              points={[
                "Assisted in recruitment and selection process of new practicum assistants",
                "Prepared laboratory facilities and equipment for practicum sessions",
                "Managed and organized all official documents related to the Informatics Lab",
                "Coordinated and processed honorarium administration for practicum assistants"
              ]}
            />
          </Reveal>

          <Reveal>
            <ExperienceCard
              title="Fullstack Web Developer Intern"
              meta="PT. Pentacode Digital"
              points={[
                "Developed a prototype web application (Maximple clone) using Laravel to process and manage Excel data in a structured database",
                "Implemented authentication with Laravel Breeze, data tables with Yajra, role-based access control using Spatie, and interactive notifications with SweetAlert",
                "Built data import and validation features with Laravel Excel, enabling efficient processing of large-scale Excel files",
              ]}
            />
          </Reveal>

          <Reveal>
            <ExperienceCard
              title="Back End Developer Intern"
              meta="HUMIC Engineering Telkom University"
              points={[
                "Developed and maintained Laravel backend services with RESTful APIs to handle image uploads, diagnosis reports, and database integration",
                "Implemented API communication between Laravel and Flask to process eye image data and return AI-based predictions",
                "Designed data models and database structures to store patient information and diagnosis results securely",
                "Conducted API testing and debugging using Postman to ensure reliable integration and accurate response handling",
              ]}
            />
          </Reveal>

          <Reveal>
            <ExperienceCard
              title="Wordpress Web Developer"
              meta="PT. Max Samasta Grup"
              points={[
                "Designed, developed, and maintained an e-commerce website for Agrisouv.id, significantly enhancing their online presence and customer experience",
                "Successfully created multiple engaging and user-friendly company profile websites for Indo-Porcelain and Sepatu Mas Idaman, contributing to their professional digital image",
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 pb-32 scroll-mt-24"
      >
        <h2 className="text-3xl font-bold mb-10">Projects</h2>

        <div className="flex flex-wrap gap-4">
          <Reveal>
            <ProjectCard
              title="Presentia"
              shortDesc="Automated Attendance System"
              image="/projects/presentia/cover.jpg"
              onClick={() =>
                setActiveProject({
                  title: "Presentia",
                  description:
                    "Presentia - an Automated Attendance System. I was responsible for designing and executing unit and integration test cases on the Laravel backend to ensure system reliability and data accuracy. I set up automated testing workflows with PHPUnit and GitHub Actions. I also identified and documented bugs, collaborated with developers to resolve issues, and ensured features such as attendance tracking, student management, and reporting worked as intended.",
                  images: [
                    "/projects/presentia/cover.jpg",
                    "/projects/presentia/1.jpg",
                    "/projects/presentia/2.jpg",
                    "/projects/presentia/3.jpg",
                    "/projects/presentia/4.jpg",
                  ],
                  tech: ["Laravel", "PHPUnit", "GitHub Actions", "QA Testing"],
                })
              }
            />
          </Reveal>

          <Reveal>
            <ProjectCard
              title="OpticScan"
              shortDesc="AI-powered web application"
              image="/projects/opticscan/cover.png"
              onClick={() =>
                setActiveProject({
                  title: "OpticScan",
                  description:
                    "OpticScan - an AI-powered web application that helps ophthalmologists detect and analyze various eye diseases accurately based on patient data. I developed the backend system using Laravel to manage image uploads, store diagnosis results, and connect the web app with a Python/Flask service through /train and /predict APIs. On the machine learning side, I built a Random Forest Classifier model with PCA and StandardScaler, trained on more than 4,000 eye images, and reached an accuracy of 80.57%. I also tested the system using Postman and Google Colab to ensure the application works reliably in practice.",
                  images: [
                    "/projects/opticscan/cover.png",
                    "/projects/opticscan/1.png",
                    "/projects/opticscan/2.png",
                  ],
                  tech: ["Laravel", "Python", "Flask", "Random Forest", "PCA", "StandardScaler", "Postman", "Google Colab"],
                })
              }
            />
          </Reveal>

          <Reveal>
            <ProjectCard
              title="Tel-U Project Mobile"
              shortDesc="Mobile application"
              image="/projects/telum/cover.png"
              onClick={() =>
                setActiveProject({
                  title: "Tel-U Project Mobile",
                  description:
                    "In the Tel-U Project Mobile, I adapted the engaging website from the original Tel-U Project to a mobile platform using Flutter Dart for front-end development and backend API calls from the web version.",
                  images: [
                    "/projects/telum/cover.png",
                    "/projects/telum/1.png",
                    "/projects/telum/2.png",
                    "/projects/telum/3.png",
                  ],
                  tech: ["Flutter", "Dart", "API", "Postman"],
                })
              }
            />
          </Reveal>

          <Reveal>
            <ProjectCard
              title="Tel-U Project"
              shortDesc="A project listing platform connecting lecturers and students"
              image="/projects/telup/coverp.png"
              onClick={() =>
                setActiveProject({
                  title: "Tel-U Project",
                  description:
                    "In the Tel-U Project, I created a web application that connects lecturers and students by allowing them to list and search for projects. I used React.js, Tailwind CSS for front-end development, and Node.js, Express for the back end. Applying object-oriented programming principles ensured a modular, maintainable codebase. This project is a testament to my ability to create integrated, sophisticated web applications.",
                  images: [
                    "/projects/telup/coverp.png",
                    "/projects/telup/1p.png",
                    "/projects/telup/2.png",
                  ],
                  tech: ["React.js", "Tailwind", "Node.js", "Express", "Postman"],
                })
              }
            />
          </Reveal>

          <Reveal>
            <ProjectCard
              title="Aishervice"
              shortDesc="Vehicle Workshop Inventory System"
              image="/projects/aishervice/cover.png"
              onClick={() =>
                setActiveProject({
                  title: "Aishervice",
                  description:
                    "A dynamic web application following MVC architecture, Aishervice leverages Spring Boot and Java for a robust back end, backed by MySQL for efficient data processing. Tymeleaf ensures dynamic view rendering, enhancing user experience, while Bootstrap CSS crafts responsive and visually appealing interfaces.",
                  images: [
                    "/projects/aishervice/cover.png",
                  ],
                  tech: ["Spring Boot", "Java", "MySQL", "Tymeleaf", "Bootstrap CSS"],
                })
              }
            />
          </Reveal>
        </div>
      </section>

      {/* MODAL */}
      <ProjectModal
        open={!!activeProject}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title ?? ""}
        description={activeProject?.description ?? ""}
        images={activeProject?.images ?? []}
        tech={activeProject?.tech ?? []}
      />

      <Reveal>
        <section
          id="contact"
          className="max-w-6xl mx-auto px-6 pb-32 scroll-mt-24"
        >
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 p-10 text-center">

            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full shadow-lg">
                <Image
                  src="/RP_logo_large.png"
                  alt="Logo"
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">
              Let’s work together
            </h2>

            <p className="text-slate-400 max-w-xl mx-auto mb-8">
              I’m open to opportunities related to Quality Assurance
              and other software engineering roles.
              Feel free to reach out.
            </p>

            <div className="flex justify-center gap-8 mt-6">
              {/* Email */}
              <a
                href="mailto:rezadhied@gmail.com"
                className="text-slate-400 hover:text-emerald-400 transition transform hover:scale-110"
                aria-label="Email"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/rezadhied"
                target="_blank"
                className="text-slate-400 hover:text-blue-400 transition transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/reza.adharm"
                target="_blank"
                className="text-slate-400 hover:text-pink-500 transition transform hover:scale-110"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      <Carousel />
    </main >
  );
}
