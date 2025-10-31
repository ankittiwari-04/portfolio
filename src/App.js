import React from "react";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import WorkSection from "./components/WorkSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main className="px-6 md:px-20 py-10 max-w-6xl mx-auto">
        <AboutSection />
        <ProjectsSection />
        <WorkSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
