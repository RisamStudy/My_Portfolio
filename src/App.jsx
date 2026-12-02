import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import EducationAndOrg from "./components/EducationAndOrg";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import GridScan from "./components/GridScan";

const App = () => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  return (
    <div className="bg-surface-container-lowest text-on-surface font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container relative min-h-screen overflow-x-hidden">
      {/* Fixed React Bits GridScan Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="w-full h-full relative opacity-85">
          <GridScan
            linesColor="#4d4757"
            scanColor="#7dd3fc"
            cells={8}
            depth={3}
            scanDuration={2.4}
            scanDelay={1.6}
            clickEffect="ping"
          />
        </div>
        {/* Subtle Ambient Glow Orbs */}
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary-container/10 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-secondary-container/10 rounded-full blur-[160px]" />
      </div>

      {/* Floating Pill Header */}
      <Navbar hidden={isGalleryOpen} />

      {/* Main Content */}
      <main className="relative z-10 w-full pt-16">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10 space-y-28 md:space-y-36">
          <Hero />
          <About />
          <Technologies />
          <Experience />
          <EducationAndOrg />
          <Project onModalOpenChange={setIsGalleryOpen} />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
