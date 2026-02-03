export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-500 via-purple-500 to-teal-400 text-white shadow-md p-6 rounded-b-xl">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center">
        <h1 className="text-3xl font-bold">Willis Ouma Otako</h1>
        <nav className="mt-4 md:mt-0 space-x-4 text-white font-medium">
          <a href="#about" className="hover:text-yellow-300 transition-colors">About</a>
          <a href="#experience" className="hover:text-yellow-300 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-yellow-300 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-yellow-300 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-yellow-300 transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
}
