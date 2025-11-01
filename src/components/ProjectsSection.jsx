import React from "react";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "solana-token-launchpad",
    description:
      "Launchpad platform for creating, deploying, and managing Solana-based tokens with ease. Built using JavaScript and Solana Web3 tools.",
    tech: ["Solana", "JavaScript", "Blockchain", "Web3.js"],
    link: "https://github.com/ankittiwari-04/solana-token-launchpad",
  },
  {
    title: "create-solana-token",
    description:
      "Solana blockchain project to create & deploy your own SPL token using Rust and Anchor.",
    tech: ["Solana", "Rust", "Anchor", "Blockchain"],
    link: "https://github.com/ankittiwari-04/create-solana-token",
  },
  {
    title: "Creating-web-wallet",
    description:
      "Web‐based crypto wallet for Solana transactions built using JavaScript and Web3.",
    tech: ["JavaScript", "Solana", "Web3.js"],
    link: "https://github.com/ankittiwari-04/Creating-web-wallet",
  },
  {
    title: "my-web-wallet",
    description:
      "Responsive Solana web wallet with blockchain integration and user interface.",
    tech: ["React", "Solana", "Tailwind", "JavaScript"],
    link: "https://github.com/ankittiwari-04/my-web-wallet",
  },
  {
    title: "Contact_Manager-APP",
    description:
      "Full-stack contact management system with CRUD using Node.js, Express & MongoDB.",
    tech: ["Node.js", "Express.js", "MongoDB", "React"],
    link: "https://github.com/ankittiwari-04/Contact_Manager-APP",
  },
  {
    title: "Flight-Booking-Service",
    description:
      "Backend API for flight booking operations with Node.js, Express & MySQL.",
    tech: ["Node.js", "Express.js", "MySQL"],
    link: "https://github.com/ankittiwari-04/Flight-Booking-Service",
  },
  {
    title: "Flights-Service",
    description:
      "Microservice-based flight management system built for scaling and backend architecture learning.",
    tech: ["Node.js", "Express.js", "MySQL"],
    link: "https://github.com/ankittiwari-04/Flights-Service",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-16 px-6 md:px-0">
    <h2 className="text-3xl font-bold mb-8 text-white">Projects</h2>
    <div className="space-y-6">
      {projects.map((proj, idx) => (
        <a
          key={idx}
          href={proj.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-6 border border-gray-700 rounded-2xl bg-[#0f1115] hover:bg-[#13161d] transition duration-300"
        >
          <div className="flex items-center gap-2 text-xl font-semibold text-white mb-2">
            {proj.title} <FiExternalLink size={18} />
          </div>
          <p className="text-gray-400 mb-3">{proj.description}</p>
          <div className="flex flex-wrap gap-2">
            {proj.tech.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 text-sm border border-gray-700 rounded-full text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default ProjectsSection;
