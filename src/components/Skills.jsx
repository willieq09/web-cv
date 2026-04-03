import { motion } from "framer-motion";
import { FaTools } from "react-icons/fa";

export default function Skills() {
  const skills = ["React", "JavaScript", "TypeScript", "TailwindCSS", "Node.js", "Express", "PostgreDb", "MongoDB"];

  return (
    <motion.section
      id="skills"
      className="bg-gradient-to-r from-teal-50 via-purple-50 to-blue-50 dark:from-teal-800 dark:via-purple-800 dark:to-blue-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-1 transition-all"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <FaTools /> Skills
      </h2>
      <div className="flex flex-wrap gap-3">
        {skills.map(skill => (
          <span key={skill} className="px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 text-white shadow-md hover:scale-105 transform transition">
            {skill}
          </span>
        ))}
      </div>
    </motion.section>
  );
}
