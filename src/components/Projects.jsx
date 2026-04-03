import { motion } from "framer-motion";
import { FaProjectDiagram, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      name: "PharmaPOS",
      desc: "Multi-branch pharmacy management system with sales, inventory, authentication, and Lovable cloud database.",
      live: "https://eunam.vercel.app",
      github: "https://github.com/willieq09/pharmacy-hub"
    },
    {
      name: "Jollof Exchange",
      desc: "Currency exchange and arbitrage tracking platform with authentication, dashboard, and real-time calculations.",
      live: "https://jollof-exchange.vercel.app/",
      github: "https://github.com/hardknocksch/jollof-exchange"
    },
    {
      name: "Opportunity Scanner App",
      desc: "Lead generation and opportunity scanning app that finds business leads, APIs, and online opportunities automatically.",
      live: "https://your-opportunity-scanner-link.com",
      github: "https://github.com/yourusername/opportunity-scanner"
    },
    {
      name: "Eunam Pharmacy Management System",
      desc: "Full-stack MERN application for pharmacy sales, inventory, and reporting.",
      live: "https://pharmacy-mern-system.vercel.app/",
      github: "https://github.com/willieq09/pharmacy-mern-system"
    },
    {
      name: "Personal Portfolio Website",
      desc: "React + TailwindCSS responsive portfolio website showcasing projects and skills.",
      live: "https://landing-portfolio-xi-rust.vercel.app/",
      github: "https://github.com/willieq09/web-cv"
    }
  ];

  return (
    <motion.section
      id="projects"
      className="bg-gradient-to-r from-blue-50 via-purple-50 to-teal-50 dark:from-blue-900 dark:via-purple-900 dark:to-teal-900 rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-1 transition-all"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <FaProjectDiagram /> Projects
      </h2>

      <ul className="space-y-4">
        {projects.map(proj => (
          <li
            key={proj.name}
            className="p-6 rounded-xl bg-gradient-to-r from-blue-100 via-purple-100 to-teal-100 dark:from-blue-800 dark:via-purple-800 dark:to-teal-800 shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all"
          >
            <h3 className="font-bold text-lg text-blue-800 dark:text-blue-200">
              {proj.name}
            </h3>

            <p className="text-gray-700 dark:text-gray-200 mt-2">
              {proj.desc}
            </p>

            <div className="flex gap-4 mt-4">
              <a
                href={proj.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <FaExternalLinkAlt /> Live
              </a>

              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
              >
                <FaGithub /> GitHub
              </a>
            </div>
          </li>
        ))}
      </ul>
    </motion.section>
  );
        }
