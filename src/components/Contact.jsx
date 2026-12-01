import { useState } from "react";
import { motion as Motion } from "motion/react";
import { CONTACT, PROFILE } from "../constants";

const CATEGORY_LABELS = {
  fullstack: "Fullstack Web Development (Next.js / React / PHP)",
  frontend: "Responsive Landing Page & UI Implementation",
  database: "Database Design & Backend Integration",
  fulltime: "Full-time Engineering Role Inquiries",
  other: "General Inquiries / Say Hello",
};

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "fullstack",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${CATEGORY_LABELS[formData.category] || formData.category} — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCategory: ${CATEGORY_LABELS[formData.category] || formData.category}\n\nMessage:\n${formData.message}`
    );
    return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            category: CATEGORY_LABELS[formData.category] || formData.category,
            message: formData.message,
            _replyto: formData.email,
            _subject: `[Portfolio] New message from ${formData.name}`,
            _template: "table",
          }),
        }
      );

      const data = await response.json();
      if (!response.ok || data?.success === "false" || data?.success === false) {
        throw new Error(data?.message || "Failed to send message.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        category: "fullstack",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.message ||
          "Unable to send via web form right now. You can send directly via email app below."
      );
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 space-y-10">
      <Motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="p-8 sm:p-12 lg:p-16 rounded-[2rem] bg-surface-container-low/80 backdrop-blur-2xl shadow-2xl relative overflow-hidden border border-white/[0.04]"
      >
        {/* Glow accents */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Copy, Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              {/* <span className="font-label-sm text-primary uppercase tracking-widest">
                // SECTION 08
              </span> */}
              <h2 className="font-headline-lg text-on-surface tracking-tight mt-1 font-bold">
                Have a Project in Mind? Let&apos;s Build Something Great.
              </h2>
            </div>

            <p className="font-body-md text-on-surface-variant">
              Currently open for freelance web development, collaborative
              product builds, and fullstack engineering opportunities.
            </p>

            {/* One-Click Copy Email Pill */}
            <div className="p-4 rounded-2xl bg-surface-container-high/70 backdrop-blur-xl flex items-center justify-between shadow-inner gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="material-symbols-outlined text-primary text-xl shrink-0">
                  alternate_email
                </span>
                <span className="font-label-md text-on-surface font-semibold select-all truncate">
                  {CONTACT.email}
                </span>
              </div>
              <button
                type="button"
                aria-label="Copy Email Address"
                onClick={handleCopyEmail}
                className="px-3 py-1.5 rounded-full bg-surface-container-highest hover:bg-surface-bright text-on-surface font-label-sm transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xs">
                  {copied ? "check" : "content_copy"}
                </span>
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>

            {/* Fast Communication Channels */}
            <div className="space-y-3 pt-2">
              <a
                href={PROFILE.phoneHref}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl bg-surface-container-high/40 hover:bg-surface-container-high/80 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">
                    chat
                  </span>
                  <span className="font-label-md text-on-surface">
                    WhatsApp // Direct Message
                  </span>
                </div>
                <span className="font-label-sm text-outline group-hover:text-primary transition-colors">
                  {CONTACT.phoneNo}
                </span>
              </a>

              <div className="p-3.5 rounded-2xl bg-surface-container-high/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">
                    location_on
                  </span>
                  <span className="font-label-md text-on-surface">
                    Location // Base
                  </span>
                </div>
                <span className="font-label-sm text-outline">
                  {CONTACT.address}
                </span>
              </div>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl bg-surface-container-high/40 hover:bg-surface-container-high/80 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">
                    code
                  </span>
                  <span className="font-label-md text-on-surface">
                    GitHub // Open Source Repos
                  </span>
                </div>
                <span className="font-label-sm text-outline group-hover:text-primary transition-colors">
                  @risamaarif
                </span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Glass Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6 sm:p-8 rounded-[2rem] bg-surface-container/60 backdrop-blur-xl shadow-xl border border-white/[0.04]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-label-sm text-on-surface-variant block mb-2 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Budi Santoso"
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest/80 text-on-surface font-body-md placeholder:text-outline/60 focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-label-sm text-on-surface-variant block mb-2 uppercase"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="budi@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest/80 text-on-surface font-body-md placeholder:text-outline/60 focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-type"
                  className="font-label-sm text-on-surface-variant block mb-2 uppercase"
                >
                  Inquiry Category
                </label>
                <select
                  id="project-type"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest/80 text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
                >
                  {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="font-label-sm text-on-surface-variant block mb-2 uppercase"
                >
                  Project Details &amp; Timeline
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your product scope, timeline, and goals..."
                  className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest/80 text-on-surface font-body-md placeholder:text-outline/60 focus:outline-none focus:ring-1 focus:ring-primary shadow-inner resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-label-sm text-outline">
                  Response time: &lt; 24 hours
                </span>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`px-8 py-3.5 rounded-full bg-primary-container text-on-primary-container font-label-md font-semibold hover:bg-primary hover:text-on-primary transition-all shadow-[0_0_24px_rgba(82,141,255,0.4)] flex items-center gap-2 cursor-pointer ${
                    status === "sending" ? "opacity-60 cursor-wait" : ""
                  }`}
                >
                  <span>
                    {status === "sending"
                      ? "Sending..."
                      : "Transmit Message"}
                  </span>
                  <span className="material-symbols-outlined text-base">
                    {status === "sending" ? "hourglass_top" : "send"}
                  </span>
                </button>
              </div>

              {status === "success" && (
                <div className="p-4 rounded-2xl bg-primary-container/20 text-primary font-label-md text-center space-y-1">
                  <p>
                    Message sent to {CONTACT.email}! I will be in touch shortly.
                  </p>
                  {/* <p className="font-label-sm text-on-surface-variant">
                    (Note: If this is the very first submission, check your{" "}
                    {CONTACT.email} inbox/spam once to activate FormSubmit.)
                  </p> */}
                </div>
              )}

              {status === "error" && (
                <div className="p-4 rounded-2xl bg-error-container/30 text-error font-label-md text-center space-y-3">
                  <p>{errorMsg}</p>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-highest text-on-surface font-label-sm hover:bg-surface-bright transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">
                      mail
                    </span>
                    <span>Send via Email App</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </Motion.div>
    </section>
  );
};

export default Contact;
