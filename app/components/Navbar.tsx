"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const sections = ["home", "experience", "projects", "contact"];

export default function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [lineStyle, setLineStyle] = useState<{ left: number; width: number | string; opacity: number }>({
    left: 0,
    width: "100%",
    opacity: 0,
  });

  // Refs for nav items
  const navRefs = {
    experience: useRef<HTMLLIElement>(null),
    projects: useRef<HTMLLIElement>(null),
    contact: useRef<HTMLLIElement>(null),
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        {
          rootMargin: "-50% 0px -40% 0px", // Center detection
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Calculate Line Position
  useEffect(() => {
    if (active === "home") {
      setLineStyle({ left: 0, width: "100%", opacity: 1 });
    } else {
      const ref = navRefs[active as keyof typeof navRefs];
      if (ref && ref.current) {
        const rect = ref.current.getBoundingClientRect();

        setLineStyle({
          left: rect.left,
          width: rect.width,
          opacity: 1,
        });
      }
    }
  }, [active]);

  const linkClass = (id: string) =>
    `transition ${active === id ? "text-emerald-400" : "text-slate-300 hover:text-white"
    }`;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-slate-950/70 border-b border-slate-800 transition-all duration-1000"
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.1 }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between relative">
        <div
          className="font-bold tracking-wide rounded-full p-1 cursor-pointer"
          onClick={() => scrollToSection('home')}
        >
          <Image
            src="/RP_logo.png"
            alt="Reza's Portfolio Logo"
            width={40}
            height={40}
            className="object-contain"
          />
        </div>

        <ul className="flex gap-6 text-sm">
          <li className="w-20 text-center cursor-pointer" ref={navRefs.experience}>
            <span onClick={() => scrollToSection('experience')} className={linkClass("experience")}>
              Experience
            </span>
          </li>

          <li className="w-16 text-center cursor-pointer" ref={navRefs.projects}>
            <span onClick={() => scrollToSection('projects')} className={linkClass("projects")}>
              Projects
            </span>
          </li>

          <li className="w-16 text-center cursor-pointer" ref={navRefs.contact}>
            <span onClick={() => scrollToSection('contact')} className={linkClass("contact")}>
              Contact
            </span>
          </li>
        </ul>
      </nav>

      {/* Dynamic Underline */}
      <motion.div
        className="absolute bottom-0 h-[2px] bg-emerald-400"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          left: lineStyle.left,
          width: lineStyle.width,
          opacity: lineStyle.opacity,
          scaleX: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 30,
          delay: 0.5
        }}
      />
    </motion.header>
  );
}
