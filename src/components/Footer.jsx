import logo from "../assets/R.png";
import { PROFILE } from "../constants";

const Footer = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="relative z-10 w-full bg-surface-container-lowest/80 backdrop-blur-xl mt-24 border-t border-white/[0.04]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="Risam Monogram"
              className="h-6 w-6 rounded object-contain"
            />
            <span className="font-headline-md text-on-surface">
              {PROFILE.brand}
            </span>
          </div>
          <p className="font-body-md text-on-surface-variant text-center md:text-left">
            Engineering modern, scalable web applications with precision and craft.
          </p>
        </div>

        <div className="flex items-center gap-6 text-on-surface-variant font-label-md">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "home")}
            className="hover:text-on-surface transition-colors"
          >
            Overview
          </a>
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="hover:text-on-surface transition-colors"
          >
            Showcase
          </a>
          <a
            href="#experience"
            onClick={(e) => scrollToSection(e, "experience")}
            className="hover:text-on-surface transition-colors"
          >
            Trajectory
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="hover:text-on-surface transition-colors"
          >
            Inquire
          </a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-1">
          <span className="font-label-sm text-outline">
            DESIGNED &amp; BUILT IN CIREBON
          </span>
          <span className="font-label-sm text-on-surface-variant">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
