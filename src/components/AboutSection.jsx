import React from "react";
import {
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiGit,
  SiSolana,
  SiEthereum,
  SiRust,
  SiHtml5,
  SiCss3,
  SiTypescript,
  SiDocker,
  SiTailwindcss,
  SiReact,
  SiSolidity,
} from "react-icons/si";

const techStack = [
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiExpress, name: "Express.js" },
  { icon: SiMysql, name: "MySQL" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiGit, name: "Git" },
  { icon: SiSolana, name: "Solana" },
  { icon: SiEthereum, name: "Ethereum" },
  { icon: SiRust, name: "Rust" },
  { icon: SiSolidity, name: "Solidity" },
  { icon: SiHtml5, name: "HTML5" },
  { icon: SiCss3, name: "CSS3" },
  { icon: SiDocker, name: "Docker" },
  { icon: SiTailwindcss, name: "TailwindCSS" },
  { icon: SiReact, name: "React" },
];

const AboutSection = () => {
  return (
    <section className="flex flex-col md:flex-row gap-10 mt-10">
      {/* Left Card */}
      <div className="bg-[#17191E] p-6 rounded-xl w-full md:w-1/3 border border-gray-700 shadow-lg">
        <h2 className="text-xl font-semibold mb-2">Ankit Tiwari</h2>
        <p className="text-gray-400 leading-relaxed">
          👋 Hi, I'm Ankit — a <strong>Backend & Blockchain Developer</strong>.
          I’ve built projects like <strong>Drone Delivery System</strong>,{" "}
          <strong>Flight Booking Backend</strong>, and{" "}
          <strong>Web Wallets</strong> using technologies such as{" "}
          <strong>Node.js, Express.js, TypeScript, and MongoDB</strong>.
          Currently exploring <strong>Solana</strong> and{" "}
          <strong>Ethereum Blockchain</strong>. 🚀
        </p>
        <a
          href="https://github.com/ankittiwari-04"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline block mt-4"
        >
          My GitHub
        </a>
      </div>

      {/* Right Section */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-2">Hi There 👋</h1>
        <p className="text-gray-400 mb-6">Eat. Sleep. Code. Repeat.</p>

        <div className="flex flex-wrap gap-6 mb-8">
          <button className="bg-white text-black px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-gray-200 transition">
            💬 Get in Touch
          </button>
          <div>
            <h4 className="font-bold">Fresher</h4>
            <p className="text-gray-400 text-sm">Experience</p>
          </div>
          <div>
            <h4 className="font-bold">Delhi, India</h4>
            <p className="text-gray-400 text-sm">Location</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm text-gray-400 mb-3 uppercase tracking-wider">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-3">
            {techStack.map(({ icon: Icon, name }, index) => (
              <div
                key={index}
                className="bg-[#1E2025] px-3 py-2 rounded-lg flex items-center gap-2 border border-gray-700 text-sm text-gray-300 hover:bg-[#24262B] transition"
              >
                <Icon size={16} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
