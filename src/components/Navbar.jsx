import { useEffect, useState } from "react";
import logo from "../assets/R.png";
import profilePic from "../assets/profile.jpg";
import { NAV_ITEMS, PROFILE } from "../constants";

const Navbar = ({ hidden = false }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      aria-hidden={hidden}
      className={`fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 pt-4 transition-all duration-200 ${
        hidden
          ? "opacity-0 -translate-y-6 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="h-16 w-full max-w-[1320px] bg-surface-container-lowest/75 backdrop-blur-2xl rounded-full px-5 flex items-center justify-between shadow-[0_12px_40px_-10px_rgba(0,0,0,0.5)] border border-white/[0.04]">
        {/* Brand & Availability */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="flex items-center gap-3 group"
        >
          <img
            src={logo}
            alt="Risam Monogram"
            className="h-8 w-8 rounded-lg object-contain"
          />
          <div className="flex flex-col">
            <span className="font-label-md text-on-surface tracking-tight font-semibold group-hover:text-primary transition-colors">
              {PROFILE.brand}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="font-label-sm text-primary tracking-wide hidden sm:inline-block">
                Available for hire
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1 p-1 bg-surface-container-low/60 rounded-full border border-white/[0.03]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full font-label-md transition-all ${
                  isActive
                    ? "bg-surface-container-highest text-on-surface font-semibold shadow-inner"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-label-md font-semibold hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors shadow-[0_0_20px_rgba(82,141,255,0.3)]"
          >
            Get in Touch
          </a>
          <div className="flex items-center p-0.5 rounded-full bg-surface-container-high">
            <img
              src={profilePic}
              alt={PROFILE.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden w-9 h-9 rounded-full bg-surface-container-high/80 hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-lg">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden mt-2 w-full max-w-[1320px] rounded-3xl bg-surface-container-low/95 backdrop-blur-2xl p-4 shadow-2xl border border-white/[0.06] flex flex-wrap gap-2 justify-center">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`px-4 py-2 rounded-full font-label-md transition-all ${
                  isActive
                    ? "bg-primary-container text-on-primary-container font-semibold"
                    : "bg-surface-container-high/70 text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;
