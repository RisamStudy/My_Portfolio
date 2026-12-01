import { motion as Motion } from "motion/react";
import { EDUCATION, ORGANIZATIONS } from "../constants";

const EducationAndOrg = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* SECTION 05: EDUCATION */}
      <Motion.section
        id="education"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="scroll-mt-24 space-y-6"
      >
        <div>
          {/* <span className="font-label-sm text-primary uppercase tracking-widest">
            // SECTION 05
          </span> */}
          <h2 className="font-headline-md text-on-surface tracking-tight mt-1">
            Formal Education &amp; Honors
          </h2>
        </div>

        <div className="p-6 rounded-[2rem] bg-surface-container-low/75 backdrop-blur-xl shadow-lg space-y-4 border border-white/[0.03]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="px-2.5 py-1 rounded-full bg-primary-container/20 text-primary font-label-sm font-semibold inline-block">
                {EDUCATION.badge}
              </span>
              <h3 className="font-headline-md text-on-surface mt-2 font-bold">
                {EDUCATION.degree}
              </h3>
              <p className="font-label-md text-on-surface-variant">
                {EDUCATION.institution}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="font-headline-md text-primary font-bold">
                {EDUCATION.statusLabel}
              </span>
              <span className="font-label-sm text-outline block">
                {EDUCATION.statusSub}
              </span>
            </div>
          </div>

          <p className="font-body-md text-on-surface-variant">
            {EDUCATION.description}
          </p>

          <div className="pt-2">
            <span className="font-label-sm text-outline block mb-2 uppercase">
              Key Focus &amp; Academic Areas:
            </span>
            <div className="flex flex-wrap gap-2">
              {EDUCATION.focusTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Motion.section>

      {/* SECTION 06: ORGANIZATION */}
      <Motion.section
        id="organization"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="scroll-mt-24 space-y-6"
      >
        <div>
          {/* <span className="font-label-sm text-secondary uppercase tracking-widest">
            // SECTION 06
          </span> */}
          <h2 className="font-headline-md text-on-surface tracking-tight mt-1">
            Community &amp; Leadership
          </h2>
        </div>

        <div className="space-y-4">
          {ORGANIZATIONS.map((org) => (
            <div
              key={org.organization}
              className="p-6 rounded-[2rem] bg-surface-container-low/75 backdrop-blur-xl shadow-lg hover:bg-surface-container-high/60 transition-all border border-white/[0.03]"
            >
              <div className="flex items-center justify-between mb-2 gap-2">
                <h3 className="font-label-md text-on-surface font-semibold">
                  {org.role}
                </h3>
                <span className="font-label-sm text-secondary shrink-0">
                  {org.period}
                </span>
              </div>
              <span className="font-label-sm text-primary block mb-2 font-medium">
                {org.organization}
              </span>
              <p className="font-body-md text-on-surface-variant">
                {org.description}
              </p>
            </div>
          ))}
        </div>
      </Motion.section>
    </div>
  );
};

export default EducationAndOrg;
