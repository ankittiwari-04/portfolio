import React from "react";
import { FiHome, FiMonitor, FiBriefcase, FiMail } from "react-icons/fi";

const Navbar = () => {
  const navItems = [
    { name: "Home", icon: FiHome, href: "#" },
    { name: "Projects", icon: FiMonitor, href: "#projects" },
    { name: "Work", icon: FiBriefcase, href: "#work" },
    { name: "Contact", icon: FiMail, href: "#contact" },
  ];

  return (
    <nav className="flex justify-center mt-6">
      <div className="flex items-center gap-4 px-6 py-3 rounded-xl border border-gray-700 bg-[#0F1115]/60 backdrop-blur-md shadow-lg">
        {/* GitHub Handle */}
        <a
          href="https://github.com/ankittiwari-04"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-white bg-[#17191E] border border-gray-700 px-3 py-1 rounded-md hover:bg-[#1E2025] transition"
        >
          @ankittiwari-04
        </a>

        {/* Navigation Links */}
        {navItems.map(({ name, icon: Icon, href }) => (
          <a
            key={name}
            href={href}
            className="flex items-center gap-2 text-gray-300 border border-gray-700 px-3 py-1.5 rounded-md hover:bg-[#1E2025] hover:text-white transition text-sm"
          >
            <Icon size={16} />
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
