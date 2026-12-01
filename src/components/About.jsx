import { motion as Motion } from "motion/react";
import { ABOUT_METRICS, CORE_PHILOSOPHIES } from "../constants";

const About = () => {
  return (
    <section id="about" className="scroll-mt-24 space-y-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          {/* <span className="font-label-sm text-primary uppercase tracking-widest">
            // SECTION 02
          </span> */}
          <h2 className="font-headline-lg text-on-surface tracking-tight mt-1">
            Engineering with Purpose &amp; Rigor
          </h2>
        </div>
      </div>

      {/* Bento Metric Cards (4 Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ABOUT_METRICS.map((metric, idx) => (
          <Motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="p-6 rounded-[2rem] bg-surface-container-low/70 backdrop-blur-xl shadow-lg hover:bg-surface-container-high/60 transition-all group border border-white/[0.03]"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${metric.iconBg}`}
            >
              <span className="material-symbols-outlined text-xl">
                {metric.icon}
              </span>
            </div>
            <span
              className={`font-headline-lg tracking-tight font-bold block ${metric.accent}`}
            >
              {metric.value}
            </span>
            <h3 className="font-label-md text-on-surface font-semibold mt-1">
              {metric.label}
            </h3>
            <p className="font-body-md text-on-surface-variant mt-2">
              {metric.description}
            </p>
          </Motion.div>
        ))}
      </div>

      {/* Core Philosophies Strip */}
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="p-8 rounded-[2rem] bg-surface-container/60 backdrop-blur-xl shadow-inner grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border border-white/[0.03]"
      >
        {CORE_PHILOSOPHIES.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-2xl mt-0.5">
              {item.icon}
            </span>
            <div>
              <h4 className="font-label-md text-on-surface font-semibold">
                {item.title}
              </h4>
              <p className="font-body-md text-on-surface-variant mt-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </Motion.div>
    </section>
  );
};

export default About;
