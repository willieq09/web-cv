import { motion } from "framer-motion";
import { FaProjectDiagram } from "react-icons/fa";

export default function Projects() {
  const projects = [
    { name: "Eunam Pharmacy Management System", desc: "Full-stack MERN app for pharmacy sales and inventory management." },
    { name: "Personal Portfolio Website", desc: "React + TailwindCSS responsive portfolio for showcasing projects." }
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
          <li key={proj.name} className="p-6 rounded-xl bg-gradient-to-r from-blue-100 via-purple-100 to-teal-100 dark:from-blue-800 dark:via-purple-800 dark:to-teal-800 shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all">
            <h3 className="font-bold text-lg text-blue-800 dark:text-blue-200">{proj.name}</h3>
            <p className="text-gray-700 dark:text-gray-200 mt-2">{proj.desc}</p>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
