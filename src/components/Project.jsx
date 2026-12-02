import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion as Motion } from "motion/react";
import { PROFILE, PROJECTS } from "../constants";
import ReflectiveCard from "./ReflectiveCard";
import CircularGallery from "./CircularGallery";

const FILTER_TABS = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Fullstack" },
  { id: "frontend", label: "Frontend" },
  { id: "mobile", label: "Mobile" },
];

const Project = ({ onModalOpenChange }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const isOpen = Boolean(selectedProject);
    onModalOpenChange?.(isOpen);
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject, onModalOpenChange]);

  const activeProject = PROJECTS[carouselIndex];
  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.toLowerCase() === activeFilter);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const formatCounter = (idx) =>
    `${String(idx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(
      2,
      "0"
    )}`;

  return (
    <section id="projects" className="scroll-mt-24 space-y-12">
      {/* Section Header + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          {/* <span className="font-label-sm text-primary uppercase tracking-widest">
            // SECTION 07
          </span> */}
          <h2 className="font-headline-lg text-on-surface tracking-tight mt-1">
            Featured Projects &amp; Lab Work
          </h2>
          <p className="font-body-md text-on-surface-variant mt-2 max-w-xl">
            Interactive dossier showcase featuring fullstack web applications,
            responsive landing platforms, and inventory management tools.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-surface-container-low/80 backdrop-blur-xl shadow-inner border border-white/[0.04] w-fit">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full font-label-sm transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary-container text-on-primary-container font-semibold shadow-md"
                    : "font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* CIRCULAR SHOWCASE ROTATOR */}
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="p-6 md:p-10 rounded-[2rem] bg-surface-container-low/60 backdrop-blur-2xl shadow-2xl relative overflow-hidden border border-white/[0.04]"
      >
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Spotlight Info */}
          <div className="flex-1 w-full">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
              <span className="font-label-sm text-primary uppercase tracking-wider font-semibold">
                {activeProject.tag}
              </span>
            </div>
            <h3 className="font-headline-lg text-on-surface font-bold tracking-tight">
              {activeProject.title}
            </h3>
            <p className="font-body-lg text-on-surface-variant mt-2 max-w-xl">
              {activeProject.description}
            </p>

            <div className="flex flex-wrap gap-2 my-5">
              {activeProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-surface-container-highest text-on-surface font-label-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {activeProject.demo?.startsWith("http") ? (
                <a
                  href={activeProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label-md font-semibold hover:bg-primary transition-colors shadow-md cursor-pointer"
                >
                  <span>Live Preview</span>
                  <span className="material-symbols-outlined text-sm">
                    open_in_new
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label-md font-semibold hover:bg-primary transition-colors shadow-md cursor-pointer"
                >
                  <span>Live Preview</span>
                  <span className="material-symbols-outlined text-sm">
                    open_in_new
                  </span>
                </button>
              )}
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-highest text-on-surface font-label-md hover:bg-surface-bright transition-colors"
              >
                <span className="material-symbols-outlined text-sm">code</span>
                <span>GitHub Source</span>
              </a>
            </div>
          </div>

          {/* Circular Nav Wheel Ring Visual */}
          <div className="flex flex-col items-center justify-center relative w-72 h-72 sm:w-80 sm:h-80 select-none shrink-0">
            <div className="w-full h-full rounded-full border border-dashed border-outline-variant/60 flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
              {PROJECTS.map((proj, idx) => {
                const angle =
                  (idx / PROJECTS.length) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + Math.cos(angle) * 50;
                const y = 50 + Math.sin(angle) * 50;
                const isSelected = idx === carouselIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    aria-label={`Select ${proj.title}`}
                    onClick={() => setCarouselIndex(idx)}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`absolute w-6 h-6 rounded-full flex items-center justify-center text-xs shadow cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-primary-container text-on-primary-container font-bold"
                        : "bg-surface-container-highest text-on-surface hover:bg-surface-bright"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Central Hub Core */}
            <div className="absolute w-44 h-44 rounded-full bg-surface-container p-2 shadow-2xl flex flex-col items-center justify-center text-center border border-white/[0.04]">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-primary-container/20 to-secondary-container/20 flex flex-col items-center justify-center p-4">
                <span className="material-symbols-outlined text-primary text-3xl mb-1">
                  {activeProject.icon}
                </span>
                <span className="font-label-sm text-on-surface font-bold">
                  {formatCounter(carouselIndex)}
                </span>
                <span className="font-label-sm text-outline mt-0.5">
                  Showcase Hub
                </span>
              </div>
            </div>

            {/* Controller Buttons */}
            <div className="absolute -bottom-4 flex items-center gap-3 z-10">
              <button
                type="button"
                aria-label="Previous Project"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-surface-container-highest hover:bg-surface-bright text-on-surface flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                aria-label="Next Project"
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-primary-container hover:bg-primary text-on-primary-container flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      </Motion.div>

      {/* Dossier Grid of Production Projects with ReflectiveCard */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <Motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="w-full"
          >
            <ReflectiveCard
              width="100%"
              height={480}
              radius={32}
              theme="dark"
              webcam={false}
              tint="#ffffff"
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              shine={1}
              glare={0.5}
              tiltStrength={8}
              className="group"
            >
              <div className="flex flex-col h-full justify-between">
                {/* Project Preview Image */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className={`relative h-52 rounded-2xl overflow-hidden border border-white/[0.06] shrink-0 cursor-pointer ${
                    project.category === "mobile"
                      ? "bg-gradient-to-b from-surface-container-highest/90 to-surface-container-lowest/95 p-2"
                      : "bg-surface-container-highest"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      project.category === "mobile"
                        ? "object-contain rounded-xl"
                        : "object-cover"
                    }`}
                  />
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md font-label-sm font-semibold ${
                      project.category.toLowerCase() === "fullstack"
                        ? "text-primary"
                        : "text-secondary"
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                {/* Project Info */}
                <div className="flex-1 flex flex-col justify-between pt-4 min-h-0">
                  <div>
                    <h3 className="font-headline-md text-on-surface font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-body-md text-on-surface-variant mt-2 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-surface-container-highest/80 text-on-surface font-label-sm backdrop-blur-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between relative z-10">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-label-sm text-primary hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <span>
                          {project.gallery
                            ? `Open Gallery (${project.gallery.length} Screens)`
                            : "View Project Details"}
                        </span>
                        <span className="material-symbols-outlined text-xs">
                          arrow_forward
                        </span>
                      </button>
                      <div className="flex items-center gap-3">
                        {project.demo?.startsWith("http") && (
                          <a
                            aria-label={`Visit ${project.title}`}
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary hover:text-on-surface transition-colors flex items-center gap-1 font-label-sm font-semibold"
                          >
                            <span>Live</span>
                            <span className="material-symbols-outlined text-base">
                              open_in_new
                            </span>
                          </a>
                        )}
                        <a
                          aria-label="GitHub Repository"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">
                            code
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ReflectiveCard>
          </Motion.div>
        ))}
      </div>

      {/* Project Preview Modal (portaled above main & navbar) */}
      {selectedProject &&
        createPortal(
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
          {selectedProject.gallery ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-[2rem] bg-surface-container-low/95 border border-white/[0.08] overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06] shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-secondary font-label-sm font-semibold shrink-0">
                    {selectedProject.badge}
                  </span>
                  <h3 className="font-headline-md text-on-surface font-bold truncate">
                    {selectedProject.title}
                  </h3>
                  <span className="font-label-sm text-outline hidden md:inline shrink-0">
                    ({selectedProject.gallery.length} Screens)
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close Gallery"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-bright font-label-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-base">
                    close
                  </span>
                  <span>Tutup</span>
                </button>
              </div>

              <div className="h-[460px] sm:h-[540px] relative bg-surface-container-lowest/70">
                <CircularGallery
                  items={selectedProject.gallery}
                  bend={2.5}
                  textColor="#e2e2e9"
                  font="600 18px Geist"
                  borderRadius={0.05}
                  scrollEase={0.05}
                  itemAspect={0.55}
                  itemSize={0.9}
                  gap={0.45}
                />
              </div>

              <div className="px-5 py-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-on-surface-variant font-label-sm shrink-0">
                <span>
                  Geser atau scroll untuk jelajahi layar • Klik gambar untuk
                  memperbesar
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-primary hover:underline font-semibold cursor-pointer"
                >
                  Kembali ke Projects
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[2rem] bg-surface-container-low border border-white/[0.08] overflow-hidden shadow-2xl"
            >
              <div className="relative h-64 sm:h-80 bg-surface-container-highest">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Close Preview"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/80 text-on-surface hover:bg-surface-bright flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">
                    close
                  </span>
                </button>
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-sm text-primary uppercase tracking-widest">
                    {selectedProject.tag}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-highest font-label-sm text-on-surface-variant">
                    {selectedProject.badge}
                  </span>
                </div>
                <h3 className="font-headline-md text-on-surface font-bold">
                  {selectedProject.title}
                </h3>
                <p className="font-body-md text-on-surface-variant">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-surface-container-highest text-on-surface font-label-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {selectedProject.demo?.startsWith("http") && (
                  <div className="pt-2">
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label-md font-semibold hover:bg-primary transition-colors shadow-md"
                    >
                      <span>Visit Live Site</span>
                      <span className="material-symbols-outlined text-sm">
                        open_in_new
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
          </div>,
          document.body
        )}
    </section>
  );
};

export default Project;
