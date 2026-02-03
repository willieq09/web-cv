import Header from "./components/Header";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      <ThemeToggle />
      <Header />
      <main className="max-w-5xl mx-auto p-6 space-y-16">
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="text-center py-6 text-gray-500 dark:text-gray-400">
        © 2026 Willis Ouma Otako. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
