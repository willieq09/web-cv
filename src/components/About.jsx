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
I am Willis Ouma Otako, a full-stack developer specializing in TypeScript and the MERN stack (MongoDB, Express, React, Node.js), with strong experience in PostgreSQL. I build modern, scalable, and responsive web applications with robust backend architecture, clean frontend interfaces, and efficient database design.

I have developed systems such as pharmacy management platforms, multi-branch POS systems, and web automation tools, focusing on performance, reliability, and real-world business use cases. My work includes designing and managing cloud-deployed applications on AWS, Google Cloud, and Azure, ensuring scalability, security, and high availability.

My focus is writing clean, maintainable TypeScript code, building backend services, APIs, and full-stack applications that turn ideas into practical, high-performing software solutions.

      </p>
    </motion.section>
  );
}
