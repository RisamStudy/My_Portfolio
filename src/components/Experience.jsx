import { motion as Motion } from "motion/react";
import { EXPERIENCES } from "../constants";

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-24 space-y-10">
      <div>
        {/* <span className="font-label-sm text-primary uppercase tracking-widest">
          // SECTION 04
        </span> */}
        <h2 className="font-headline-lg text-on-surface tracking-tight mt-1">
          Career Trajectory &amp; Roles
        </h2>
        <p className="font-body-md text-on-surface-variant mt-2 max-w-xl">
          Track record of building scalable web applications, mentoring
          students, and collaborating in intensive engineering cohorts.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-10">
        {/* Vertical connector line */}
        <div className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-primary via-primary-container to-surface-container-highest" />

        {EXPERIENCES.map((experience, index) => (
          <Motion.div
            key={`${experience.role}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative group"
          >
            {/* Timeline Node */}
            <div
              className={`absolute -left-6 sm:-left-8 top-1.5 w-4 h-4 rounded-full bg-surface-container-lowest border-2 flex items-center justify-center ${
                experience.active
                  ? "border-primary shadow-[0_0_12px_rgba(82,141,255,0.8)]"
                  : index === 1
                  ? "border-primary-container"
                  : "border-outline"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  experience.active
                    ? "bg-primary"
                    : index === 1
                    ? "bg-primary-container"
                    : "bg-outline"
                }`}
              />
            </div>

            {/* Experience Card */}
            <div className="p-6 sm:p-8 rounded-[2rem] bg-surface-container-low/75 backdrop-blur-xl shadow-lg hover:bg-surface-container-high/60 transition-all border border-white/[0.03]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-headline-md text-on-surface font-bold tracking-tight">
                    {experience.role}
                  </h3>
                  <span className="font-label-md text-primary font-semibold">
                    {experience.company}
                  </span>
                </div>
                <span className="font-label-sm text-on-surface-variant px-3 py-1 rounded-full bg-surface-container-highest/80 w-fit">
                  {experience.year}
                </span>
              </div>

              <p className="font-body-md text-on-surface-variant mb-4">
                {experience.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-surface-container-highest text-on-surface font-label-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
