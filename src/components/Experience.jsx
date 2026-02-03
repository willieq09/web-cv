import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      title: "Web Developer – Ebitech Solutions and Consultancy",
      period: "Jan 2025 – Dec 2025",
      desc: "Designed and built full-stack web applications using the MERN stack, implementing responsive UI, secure authentication, and interactive dashboards to streamline client operations."
    },
    {
      title: "Direct Sales Agent – Jamii Telecommunications LTD",
      period: "Feb 2023 – Dec 2024",
      desc: "Managed customer accounts and optimized sales workflows, achieving a 20% increase in revenue while providing excellent client support and solutions."
    },
    {
      title: "IT Intern – Immigration Services Kenya",
      period: "Nov 2021 – Jan 2022",
      desc: "Supported internal IT operations by maintaining systems, troubleshooting technical issues, and assisting with process improvements to enhance operational efficiency."
    }
  ];

  return (
    <motion.section
      id="experience"
      className="bg-gradient-to-r from-purple-50 via-blue-50 to-teal-50 dark:from-purple-800 dark:via-blue-800 dark:to-teal-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-1 transition-all"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <FaBriefcase /> Experience
      </h2>
      <ul className="space-y-4">
        {experiences.map(exp => (
          <li key={exp.title}>
            <h3 className="font-bold text-blue-800 dark:text-blue-200">{exp.title}</h3>
            <span className="text-gray-500 dark:text-gray-400">{exp.period}</span>
            <p className="text-gray-700 dark:text-gray-200">{exp.desc}</p>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
