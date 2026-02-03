import { motion } from "framer-motion";
import { FaUser } from "react-icons/fa";

export default function About() {
  return (
    <motion.section
      id="about"
      className="bg-gradient-to-r from-blue-50 via-purple-50 to-teal-50 dark:from-blue-800 dark:via-purple-800 dark:to-teal-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-1 transition-all"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <FaUser /> About Me
      </h2>
      <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
I am Willis Ouma Otako, a full-stack developer specializing in the MERN stack (MongoDB, Express, React, Node.js). I build modern, responsive, and interactive web applications, including the Eunam Pharmacy Management System, where I developed inventory management, sales tracking, and reporting features. My focus is creating clean, scalable code with intuitive user experiences that turn ideas into practical, high-performing web solutions.

      </p>
    </motion.section>
  );
}
