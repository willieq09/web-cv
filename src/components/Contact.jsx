import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="bg-gradient-to-r from-purple-50 via-blue-50 to-teal-50 dark:from-purple-900 dark:via-blue-900 dark:to-teal-900 rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-1 transition-all"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <FaEnvelope /> Contact Me
      </h2>
      <p className="text-gray-700 dark:text-gray-200 mb-4">You can reach me at:</p>
      <ul className="space-y-2 text-gray-700 dark:text-gray-200">
        <li>Email: <a href="mailto:oumawillis09@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">oumawillis09@gmail.com</a></li>
        <li>LinkedIn: <a href="https://www.linkedin.com/in/willis-otako-3a44a0227" className="text-blue-600 dark:text-blue-400 hover:underline">linkedin.com/in/willisotako</a></li>
        <li>GitHub: <a href="https://github.com/willieq09" className="text-blue-600 dark:text-blue-400 hover:underline">github.com/Willisotako</a></li>
      </ul>
    </motion.section>
  );
}
