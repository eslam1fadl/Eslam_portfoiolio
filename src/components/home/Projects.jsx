import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: "Pharmacy Management System",
    description:
      "A complete desktop Pharmacy Management System featuring inventory, sales, barcode scanning, and reporting. Built with Next.js, TypeScript, Node.js, Express, and SQLite.",
    image: "public/images/16853535143078.jpg",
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
  hover: { scale: 1.05, y: -10, rotate: 1, transition: { duration: 0.3, ease: "easeInOut" } },
}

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
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px #3B82F6" }}
            transition={{ duration: 0.3 }}
            className="bg-[#1A1A2E] rounded-2xl shadow-lg overflow-hidden cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
              referrerPolicy="no-referrer"
              loading="eager"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/fallback.jpg";
              }}
            />
            <div className="p-6 flex flex-col justify-between h-[230px]">
              <div>
                <h3 className="text-xl font-bold text-[#FFB347] mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="mt-4 bg-[#FFB347] text-[#0E0B16] px-4 py-2 rounded-full font-semibold text-sm w-fit hover:bg-[#ffca66] transition duration-300"
              >
                View Project
              </motion.a>
            </div>
          </motion.div>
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