import React from "react";
import { motion } from "framer-motion";

const workData = [
  {
    title: "My Developer Journey 🚀",
    description:
      "I’ve built several projects showcased on my GitHub — from blockchain-based wallets to backend systems like Flight Booking and Contact Manager Apps. These represent my current learning and growth, and I’m constantly working on adding more impactful projects.",
  },
  {
    title: "Leadership & Collaboration 👑",
    description:
      "As the President of Spark Creations — the official fashion society of my college — I’ve led creative direction, event planning, and team coordination. Managing people and ideas has taught me leadership, discipline, and the power of collaboration.",
  },
];

export default function WorkSection() {
  return (
    <section
      id="work"
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white py-20 px-6"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">
        My Journey & Goals 🌟
      </h2>

      <div className="max-w-5xl mx-auto space-y-10">
        {workData.map((work, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-blue-500/30 transition"
          >
            <h3 className="text-2xl font-semibold text-blue-300">
              {work.title}
            </h3>
            <p className="text-gray-300 mt-2">{work.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
