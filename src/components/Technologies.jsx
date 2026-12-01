import { motion as Motion } from "motion/react";
import { SKILL_CATEGORIES } from "../constants";

const Technologies = () => {
  return (
    <section id="skills" className="scroll-mt-24 space-y-10">
      <div>
        {/* <span className="font-label-sm text-primary uppercase tracking-widest">
          // SECTION 03
        </span> */}
        <h2 className="font-headline-lg text-on-surface tracking-tight mt-1">
          Technical Arsenal &amp; Capabilities
        </h2>
        <p className="font-body-md text-on-surface-variant mt-2 max-w-xl">
          Engineered with modern toolchains. Each skill reflects hands-on
          production and laboratory experience without inflated cosmetic meters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <Motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className={`p-6 rounded-[2rem] bg-surface-container-low/70 backdrop-blur-xl shadow-lg hover:bg-surface-container-high/60 transition-all flex flex-col justify-between border border-white/[0.03] ${category.colSpan}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-label-md text-on-surface font-semibold tracking-wide">
                  {category.title}
                </span>
                <span
                  className={`material-symbols-outlined text-xl ${category.iconColor}`}
                >
                  {category.icon}
                </span>
              </div>
              <p className="font-body-md text-on-surface-variant mb-6">
                {category.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                let pillClasses =
                  "bg-surface-container-highest text-on-surface font-medium";
                if (skill.highlighted && skill.variant === "primary") {
                  pillClasses =
                    "bg-primary-container/30 text-primary font-semibold";
                } else if (skill.highlighted && skill.variant === "secondary") {
                  pillClasses =
                    "bg-secondary-container/40 text-secondary font-semibold";
                }
                return (
                  <span
                    key={skill.name}
                    className={`px-3 py-1.5 rounded-full font-label-sm ${pillClasses}`}
                  >
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
