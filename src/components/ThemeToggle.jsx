import { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-3 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 text-white shadow-lg hover:scale-110 transform transition fixed top-4 right-4"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}
