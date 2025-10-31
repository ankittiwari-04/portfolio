import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="mt-20 py-10 border-t border-gray-700 text-center text-gray-300"
    >
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-400 mb-6">
        Best way to reach me is through:{" "}
        <a
          href="mailto:ankittiwari468468@gmail.com"
          className="text-blue-400 hover:underline"
        >
          ankittiwari468468@gmail.com
        </a>
      </p>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mb-8">
        <a
          href="https://github.com/ankittiwari-04"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition"
        >
          <FaGithub size={24} />
        </a>
        <a
          href="https://linkedin.com/in/ankittiwari-04"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          href="mailto:ankittiwari468468@gmail.com"
          className="text-gray-400 hover:text-white transition"
        >
          <FaEnvelope size={24} />
        </a>
      </div>

      {/* Footer Credits */}
      <div className="text-sm text-gray-500 mt-10">
        <p>
          Built with <span className="text-white">TypeScript</span>,{" "}
          <span className="text-white">Tailwind</span> •{" "}
          <a
            href="https://github.com/ankittiwari-04"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            Code on GitHub
          </a>
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
