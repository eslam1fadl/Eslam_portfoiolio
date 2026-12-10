import React, { useState, useRef, useLayoutEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: "Pharmacy Management System",
    description:
      "A complete desktop Pharmacy Management System featuring inventory, sales, barcode scanning, and reporting. Built with Next.js, TypeScript, Node.js, Express, and SQLite.",
    image: "/images/16853535143078.jpg",
    link: "https://drive.google.com/file/d/1GAdUMQVaNTIdfUGWCKlnte8oWiIVEkHy/view",
  },
  {
    id: 2,
    title: "Basta E-Commerce Platform",
    description:
      "A production e-commerce platform developed at Ionbit, featuring a responsive interface, Zustand state management, and RESTful API integration. Currently in the testing phase.",
    image: "/images/21424887.webp",
    link: "https://bs6a.com/",
  },
  {
    id: 3,
    title: "Medical Website (Graduation Project)",
    description:
      "Graduation project at the Faculty of Science, Minya University. Medical website built with React.js",
    image: "/images/special-img.webp",
    link: "https://g-project-two.vercel.app/",
  }
];


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      when: "beforeChildren",
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
}

/* ---------- Card (with Show more / Show less) ---------- */
const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false)
  const [isLong, setIsLong] = useState(false)
  const textRef = useRef(null)

  // يتأكد هل النص فعلاً أطول من 3 سطور
  useLayoutEffect(() => {
    const check = () => {
      const el = textRef.current
      if (el && !expanded) setIsLong(el.scrollHeight > el.clientHeight + 1)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [project.description, expanded])

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03, boxShadow: "0px 0px 25px #3B82F6" }}
      transition={{ duration: 0.3 }}
      className="bg-[#1A1A2E] rounded-2xl shadow-lg overflow-hidden flex flex-col"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover"
        referrerPolicy="no-referrer"
        loading="eager"
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = "/images/fallback.jpg"
        }}
      />

      <div className="p-6 flex flex-col flex-1 min-h-[230px]">
        <h3 className="text-xl font-bold text-[#FFB347] mb-2">
          {project.title}
        </h3>

        <p
          ref={textRef}
          className={`text-gray-300 text-sm leading-relaxed ${
            expanded ? 'max-h-40 overflow-y-auto pr-2' : 'line-clamp-3'
          }`}
        >
          {project.description}
        </p>

        {(isLong || expanded) && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-[#3B82F6] text-sm font-semibold my-2 w-fit hover:underline"
          >
            {expanded ? 'Show less' : 'Show more'}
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
  )
}

/* ---------- Section ---------- */
const FeaturedProjects = () => {
  return (
    <section id='projects' className="bg-[#0E0B16] text-[#F8F9FA] py-16 px-6 md:px-20 min-h-screen">
      {/* Section Heading */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold text-[#3B82F6]">
          Featured Projects
        </h2>
        <p className="mt-4 text-lg text-gray-300">
          A selection of projects I've worked on recently
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-start"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>

      {/* See More Button */}
      <motion.div
        className="flex justify-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <NavLink
          to="/projects"
          className="bg-[#FFB347] text-[#0E0B16] px-6 py-3 rounded-full text-base md:text-lg font-semibold hover:bg-[#ffca66] transition duration-300"
        >
          See More
        </NavLink>
      </motion.div>
    </section>
  )
}

export default FeaturedProjects