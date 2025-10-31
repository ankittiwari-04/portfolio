import React from "react";

const projects = [
  {
    title: "Drone Delivery System",
    description: "A drone-based delivery automation system with live tracking and route optimization.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/ankittiwari-04/drone-delivery",
  },
  {
    title: "Healthcare Dashboard",
    description: "Power BI dashboard analyzing patient flow and hospital leads.",
    tech: ["Power BI", "Excel", "DAX"],
    link: "https://github.com/ankittiwari-04/healthcare-dashboard",
  },
  {
    title: "Airline Booking System",
    description: "Flight booking backend using Node.js and MySQL with authentication.",
    tech: ["Node.js", "Express", "MySQL"],
    link: "https://github.com/ankittiwari-04/flights-booking-service",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-10 bg-black text-white">
      <h2 className="text-4xl font-bold text-center mb-10">Projects 🚀</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-2xl p-6 hover:scale-105 transition-transform shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-300 mb-4">{p.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tech.map((t, i) => (
                <span key={i} className="text-sm bg-gray-700 px-2 py-1 rounded-lg">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
