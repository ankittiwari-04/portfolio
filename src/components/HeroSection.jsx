import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        Hi, I’m <span className="text-blue-400">Ankit Tiwari</span> 👋
      </h1>

      <p className="text-lg md:text-2xl max-w-2xl mb-6 text-gray-300">
        Backend Developer learning Blockchain | Open to opportunities | Let’s build something amazing 🚀
      </p>

      <p className="text-gray-400 mb-8">Delhi, India 🇮🇳</p>

      <div className="flex space-x-6 mb-10">
        <a
          href="https://github.com/ankittiwari-04"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-blue-400 transition text-2xl"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/ankittiwari-backenddev/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-blue-400 transition text-2xl"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://x.com/AnkitTiwar84240"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-blue-400 transition text-2xl"
        >
          <FaTwitter />
        </a>
      </div>

      <div className="flex space-x-4">
        {/* View My Projects Button */}
        <a
          href="#projects"
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          View My Projects
        </a>

        {/* Let's Connect Button */}
        <a
          href="#contact"
          className="border border-blue-500 hover:bg-blue-600 hover:text-white text-blue-400 px-6 py-3 rounded-lg font-medium transition"
        >
          Let’s Connect
        </a>
      </div>
    </section>
  );
}
