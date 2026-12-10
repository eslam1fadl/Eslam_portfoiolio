import React, { useState, useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 0,
    title: "Pharmacy Management System",
    description:
      "A complete desktop Pharmacy Management System featuring inventory, sales, barcode scanning, and reporting. Built with Next.js, TypeScript, Node.js, Express, and SQLite.",
    image: "/images/16853535143078.jpg",
    link: "https://drive.google.com/file/d/1GAdUMQVaNTIdfUGWCKlnte8oWiIVEkHy/view",
  },
  {
    id: 1,
    title: "Basta E-Commerce Platform",
    description:
      "A production e-commerce platform developed at Ionbit, featuring a responsive interface, Zustand state management, and RESTful API integration. Currently in the testing phase.",
    image: "/images/21424887.webp",
    link: "https://bs6a.com/",
  },
  {
    id: 2,
    title: "Medical Website (Graduation Project)",
    description:
      "Graduation project at the Faculty of Science, Minya University. Medical website built with React.js",
    image: "/images/special-img.webp",
    link: "https://g-project-two.vercel.app/",
  },
  {
    id: 3,
    title: "Clinic Management System",
    description:
      "A desktop clinic management system for managing patients, appointments, payments, inventory, and WhatsApp reminders with role-based access and financial tracking.",
    image: "/images/1_4rpON7pS0x3zcWgBY1ZO-g.webp",
    link: "https://drive.google.com/file/d/1LHPqEyTOPvyoC4c6mANjwtdeGkjZKLlj/view?usp=sharing",
  },
  {
    id: 4,
    title: "Agency Website",
    description:
      "Modern digital agency website built with React and Tailwind CSS, featuring smooth animations and a responsive layout.",
    image: "/images/adhive-bkg.webp",
    link: "https://agency-iota-lemon.vercel.app/",
  },
  {
    id: 5,
    title: "travel-site",
    description:
      "Nomadica – Travel landing page built with Next.js, showcasing top destinations with modern design and smooth animations.",
    image: "/images/globaltravelandtourism.webp",
    link: "https://travel-site-aqbl.vercel.app/",
  },
  {
    id: 6,
    title: "E-Commerce Website",
    description:
      "Graduation project for the Front-End Development Diploma at Route Academy. An e-commerce platform built with React and Redux",
    image: "/images/showing-cart-trolley-shopping-online-sign-graphic-53876-133967.webp",
    link: "https://ecommerce-wheat-eight-45.vercel.app/",
  },
  {
    id: 7,
    title: "Movies App",
    description:
      "A movie browsing app that fetches real-time data from an API, with search, filtering, and detailed pages built using React.",
    image: "/images/e92ed228a6924420a8963bdc6c9ddef1.webp",
    link: "https://movies-nine-lovat.vercel.app/",
  },
  {
    id: 8,
    title: "ai-headshot",
    description:
      "Turn any selfie into a professional headshot with Cloudinary generative AI, built with React and TypeScript.",
    image: "/images/images.jfif",
    link: "https://ai-headshot-ecru.vercel.app/",
  },
  {
    id: 9,
    title: "Games Hub",
    description:
      "A fun games listing website displaying trending and popular games with categories and responsive design.",
    image: "/images/100-best-games-hp-b.webp",
    link: "https://eslam1fadl.github.io/Games/",
  },
  {
    id: 10,
    title: "Global Weather App",
    description:
      "A weather app that provides real-time weather updates for any city worldwide using OpenWeather API.",
    image: "/images/com-precisedefend-vitiaz-icon-2023-09-21-21-55-05.webp",
    link: "https://eslam1fadl.github.io/Global-Weather/",
  },
  {
    id: 11,
    title: "Daniels Portfolio",
    description:
      "A responsive personal portfolio template built with HTML, CSS, and JavaScript showcasing animations and sections.",
    image: "/images/habilidades-portfolio-manager-1024x682-1.webp",
    link: "https://eslam1fadl.github.io/Daniels/",
  },
  {
    id: 12,
    title: "Notes Backend API",
    description:
      "A Node.js and Express backend project for managing notes with CRUD operations and MongoDB integration.",
    image: "/images/the-best-ai-tools-for-taking-notes-in-2025_r4at.jpg",
    link: "https://github.com/pjs-backend/project_notes",
  },
  {
    id: 13,
    title: "Saraha Clone Backend",
    description:
      "A backend system built with Express and MongoDB that mimics the Saraha anonymous messaging platform.",
    image: "/images/the-sarahah-app-is-seen-on-an-iphone-on-28-august-2017-in-this-photo-illustration-saraha-means-honesty-in-arabic-and-the-app-lets-users-send-each-other-anonymous-messages-the-app-has.jpg",
    link: "https://github.com/pjs-backend/saraha_project",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ---------- Card (with Show more / Show less) ---------- */
const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const [isLong, setIsLong] = useState(false);
  const textRef = useRef(null);

  // يتأكد هل النص فعلاً أطول من 3 سطور
  useLayoutEffect(() => {
    const check = () => {
      const el = textRef.current;
      if (el && !expanded) setIsLong(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [project.description, expanded]);

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03, boxShadow: "0px 0px 25px #3B82F6" }}
      transition={{ duration: 0.3 }}
      className="bg-[#1A1A2E] rounded-2xl shadow-lg overflow-hidden flex flex-col"
    >
      <div className="overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-56 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="p-6 flex flex-col flex-1 min-h-[230px]">
        <h3 className="text-xl font-bold text-[#FFB347] mb-2">
          {project.title}
        </h3>

        <p
          ref={textRef}
          className={`text-gray-300 text-sm leading-relaxed ${
            expanded ? "max-h-40 overflow-y-auto pr-2" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        {(isLong || expanded) && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-[#3B82F6] text-sm font-semibold my-2 w-fit hover:underline"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          className="mt-auto bg-[#FFB347] text-[#0E0B16] px-4 py-2 rounded-full font-semibold text-sm w-fit hover:bg-[#ffca66] transition duration-300"
        >
          View Project
        </motion.a>
      </div>
    </motion.div>
  );
};

/* ---------- Page ---------- */
const ProjectsGrid = () => {
  return (
    <section
      id="project"
      className="bg-[#0E0B16] text-[#F8F9FA] py-16 px-4 sm:px-6 md:px-20 min-h-screen"
    >
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-[#3B82F6]">
          My Projects
        </h2>
        <p className="mt-4 text-lg text-gray-300">
          A collection of my latest frontend and backend work
        </p>
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsGrid;