import { useEffect, useRef, useState } from "react";
import { motion as Motion } from "motion/react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import logo from "../assets/R.png";
import profilePic from "../assets/profile.jpg";
import { HERO_CONTENT, PROFILE } from "../constants";

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

const Hero = () => {
  const containerRef = useRef(null);
  const strapPivotRef = useRef(null);
  const cardHingeRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({
    transform:
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
  });
  const [glareStyle, setGlareStyle] = useState({
    background: "transparent",
  });

  const physicsRef = useRef({
    theta1: 0,
    omega1: 0,
    theta2: 0,
    omega2: 0,
    stretch: 0,
    vStretch: 0,
    dragging: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
    nextImpulseDir: 1,
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let rafId = 0;
    let lastNow = performance.now();

    const step = (now) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const p = physicsRef.current;

      if (!p.dragging) {
        // Two-joint damped pendulum: strap (theta1) + dangling card hinge (theta2)
        const k1 = 36;
        const d1 = 2.6;
        const k2 = 52;
        const d2 = 3.2;

        const alpha1 = -k1 * p.theta1 - d1 * p.omega1 + 8 * p.theta2;
        p.omega1 += alpha1 * dt;
        p.theta1 += p.omega1 * dt;

        const alpha2 = -k2 * p.theta2 - d2 * p.omega2 - 0.55 * alpha1;
        p.omega2 += alpha2 * dt;
        p.theta2 += p.omega2 * dt;

        // Vertical strap bounce spring
        const aStretch = -190 * p.stretch - 14 * p.vStretch;
        p.vStretch += aStretch * dt;
        p.stretch += p.vStretch * dt;
      }

      const t = now / 1000;
      const idleStrap = p.dragging ? 0 : Math.sin(t * 1.15) * 1.1;
      const idleCard = p.dragging ? 0 : Math.cos(t * 1.15 - 0.6) * 0.9;

      const strapDeg = clamp(p.theta1 + idleStrap, -42, 42);
      const cardDeg = clamp(p.theta2 + idleCard, -32, 32);
      const stretchPx = clamp(p.stretch, -6, 26);

      if (strapPivotRef.current) {
        strapPivotRef.current.style.transform = `translate3d(0, ${stretchPx.toFixed(
          2
        )}px, 0) rotate(${strapDeg.toFixed(3)}deg)`;
      }
      if (cardHingeRef.current) {
        cardHingeRef.current.style.transform = `rotate(${cardDeg.toFixed(
          3
        )}deg)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current || physicsRef.current.dragging) return;
    const bounds = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - bounds.left;
    const mouseY = e.clientY - bounds.top;
    const xPct = mouseX / bounds.width - 0.5;
    const yPct = mouseY / bounds.height - 0.5;

    const rotateX = -yPct * 18;
    const rotateY = xPct * 22;
    const glareX = 50 + xPct * 80;
    const glareY = 50 + yPct * 80;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    });
    setGlareStyle({
      background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22) 0%, transparent 65%)`,
    });
  };

  const handleMouseLeave = () => {
    if (physicsRef.current.dragging) return;
    setTiltStyle({
      transform:
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    });
    setGlareStyle({
      background: "transparent",
    });
  };

  const handleCardPointerDown = (e) => {
    const p = physicsRef.current;
    p.dragging = true;
    p.pointerId = e.pointerId;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.lastX = e.clientX;
    p.lastTime = performance.now();
    p.moved = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCardPointerMove = (e) => {
    const p = physicsRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;

    const dxTotal = e.clientX - p.startX;
    const dyTotal = e.clientY - p.startY;
    if (Math.hypot(dxTotal, dyTotal) > 4) {
      p.moved = true;
    }

    const now = performance.now();
    const dt = Math.max(0.008, (now - p.lastTime) / 1000);
    const vx = (e.clientX - p.lastX) / dt;
    p.lastX = e.clientX;
    p.lastTime = now;

    // Dragging right tilts the strap counter-clockwise around the top pivot
    const targetTheta1 = clamp(-dxTotal * 0.14, -34, 34);
    const targetTheta2 = clamp(-dxTotal * 0.08 + clamp(-vx * 0.012, -14, 14), -24, 24);

    p.omega1 = (targetTheta1 - p.theta1) / dt;
    p.omega2 = (targetTheta2 - p.theta2) / dt;
    p.theta1 = targetTheta1;
    p.theta2 = targetTheta2;
    p.stretch = clamp(dyTotal * 0.14, -4, 22);
    p.vStretch = 0;
  };

  const releaseCard = (e) => {
    const p = physicsRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;
    p.dragging = false;
    p.pointerId = null;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!p.moved) {
      // Clicked without dragging: kick a realistic pendulum swing left/right
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      let dir;
      if (Math.abs(relX) > 0.1) {
        // Clicking right pushes card left (+theta1), clicking left pushes right (-theta1)
        dir = relX > 0 ? 1 : -1;
      } else {
        dir = p.nextImpulseDir;
        p.nextImpulseDir *= -1;
      }

      p.omega1 += dir * 135;
      p.omega2 -= dir * 85;
      p.vStretch += 48;
    } else {
      // Clamp release velocity so fling feels weighty and natural
      p.omega1 = clamp(p.omega1 * 0.45, -220, 220);
      p.omega2 = clamp(p.omega2 * 0.55, -200, 200);
    }
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="pt-8 md:pt-14 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8"
    >
      {/* Left Column: Headline, Bio, CTAs, Socials */}
      <Motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex flex-col items-start gap-6 max-w-2xl"
      >
        {/* Live Availability Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-md shadow-inner border border-white/[0.04]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
          </span>
          <span className="font-label-sm text-primary uppercase tracking-widest">
            {PROFILE.availability}
          </span>
        </div>

        {/* High-Impact Headline */}
        <h1 className="font-headline-xl text-on-surface tracking-tight leading-tight">
          Building{" "}
          <span className="bg-gradient-to-r from-primary via-primary-container to-secondary bg-clip-text text-transparent">
            Digital Experiences
          </span>{" "}
          That Matter.
        </h1>

        {/* Narrative Subtitle */}
        <p className="font-body-lg text-on-surface-variant max-w-xl">
          {HERO_CONTENT}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-primary-container text-on-primary-container font-label-md font-semibold hover:bg-primary hover:text-on-primary shadow-[0_0_24px_rgba(82,141,255,0.4)] transition-all"
          >
            <span>Explore My Work</span>
            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-high/70 hover:bg-surface-container-highest text-on-surface font-label-md transition-all shadow-md backdrop-blur-xl border border-white/[0.04]"
          >
            <span className="material-symbols-outlined text-base">download</span>
            <span>Request CV</span>
          </a>
        </div>

        {/* Social Proof & Quick Links */}
        <div className="pt-4 flex items-center gap-3 flex-wrap">
          <span className="font-label-sm text-outline uppercase tracking-wider mr-2">
            Network //
          </span>
          <a
            aria-label="GitHub Profile"
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-transform hover:-translate-y-1 shadow-sm"
          >
            <FaGithub className="text-lg" />
          </a>
          <a
            aria-label="LinkedIn Profile"
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-transform hover:-translate-y-1 shadow-sm"
          >
            <FaLinkedin className="text-lg" />
          </a>
          <a
            aria-label="Email Risa"
            href={`mailto:${PROFILE.email}`}
            className="w-10 h-10 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-transform hover:-translate-y-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-lg">mail</span>
          </a>
          <a
            aria-label="Instagram Profile"
            href={PROFILE.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-transform hover:-translate-y-1 shadow-sm"
          >
            <FaInstagram className="text-lg" />
          </a>
        </div>
      </Motion.div>

      {/* Right Column: Tactile 3D Interactive Pendulum Lanyard ID Card */}
      <Motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="flex-1 flex justify-center items-center relative w-full lg:max-w-md py-6"
      >
        {/* Ambient Backdrop Ring */}
        <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-primary-container/20 to-secondary-container/20 blur-2xl pointer-events-none" />

        {/* Fixed Top Anchor Pin */}
        <div className="relative flex flex-col items-center">
          <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-200 to-slate-500 shadow-md border border-white/40 z-30 -mb-1.5" />

          {/* Joint 1: Lanyard Strap Pivot (swings from top anchor) */}
          <div
            ref={strapPivotRef}
            style={{ transformOrigin: "top center" }}
            className="relative flex flex-col items-center will-change-transform"
          >
            {/* Lanyard Strap */}
            <div className="w-7 h-24 bg-gradient-to-b from-error-container via-error-container to-[#601217] shadow-lg rounded-sm relative flex items-center justify-center overflow-hidden">
              <div className="w-1 h-full bg-white/20" />
              <span className="absolute text-[8px] font-label-sm tracking-widest text-white/50 rotate-90 uppercase whitespace-nowrap">
                PASS · VERIFIED
              </span>
            </div>

            {/* Metallic Clasp Clip */}
            <div className="relative -mt-1 z-20 flex flex-col items-center">
              <div className="w-8 h-4 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-500 rounded-sm shadow-md" />
              <div className="w-4 h-5 rounded-full border-2 border-slate-300 -mt-1 shadow-inner bg-surface-container-lowest" />
            </div>

            {/* Joint 2: Card Hinge Pivot (dangles from the clasp ring) */}
            <div
              ref={cardHingeRef}
              style={{ transformOrigin: "top center" }}
              className="relative -mt-2 will-change-transform"
            >
              {/* Suspended Digital Pass */}
              <div
                onPointerDown={handleCardPointerDown}
                onPointerMove={handleCardPointerMove}
                onPointerUp={releaseCard}
                onPointerCancel={releaseCard}
                style={tiltStyle}
                title="Klik atau tarik untuk mengayunkan kartu"
                className={`relative w-[310px] sm:w-[330px] rounded-[2rem] bg-surface-container-low/75 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] border border-white/[0.06] p-6 transition-transform duration-150 ease-out select-none overflow-hidden touch-pan-y ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                {/* Dynamic Gloss Highlight Sweep */}
                <div
                  style={glareStyle}
                  className="absolute inset-0 pointer-events-none opacity-60 transition-opacity"
                />

                {/* Card Top Bar */}
                <div className="flex items-center justify-between pb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-sm">
                      badge
                    </span>
                    <span className="font-label-sm text-outline uppercase tracking-wider">
                      MEMBER CARD
                    </span>
                  </div>
                  <span className="font-label-sm text-primary tracking-widest">
                    {PROFILE.cardId}
                  </span>
                </div>

                {/* Avatar & Identity */}
                <div className="relative flex flex-col items-center pt-2 pb-4">
                  <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-primary to-secondary shadow-lg">
                    <img
                      src={profilePic}
                      alt={PROFILE.name}
                      draggable={false}
                      className="w-full h-full object-cover rounded-full pointer-events-none"
                    />
                    <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-surface-container-lowest flex items-center justify-center">
                      <span className="w-3.5 h-3.5 rounded-full bg-primary" />
                    </span>
                  </div>
                  <h2 className="font-headline-md text-on-surface mt-3 text-center tracking-tight">
                    {PROFILE.name}
                  </h2>
                  <span className="font-label-md text-primary font-medium text-center mt-0.5">
                    {PROFILE.role}
                  </span>
                  <span className="font-label-sm text-on-surface-variant text-center mt-1">
                    {PROFILE.location}
                  </span>
                </div>

                {/* Technical Chip & Department */}
                <div className="mt-2 p-3.5 rounded-2xl bg-surface-container-high/60 backdrop-blur-md flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-outline">
                      DEPARTMENT
                    </span>
                    <span className="font-label-md text-on-surface font-semibold">
                      {PROFILE.department}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-6 rounded-md bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 flex items-center justify-center p-1 shadow">
                      <div className="w-full h-full bg-amber-400/40 rounded-sm" />
                    </div>
                    <span
                      className="material-symbols-outlined text-primary text-xl"
                      title="NFC Enabled"
                    >
                      contactless
                    </span>
                  </div>
                </div>

                {/* Footer Details */}
                <div className="mt-4 pt-3 flex items-center justify-between text-on-surface-variant border-t border-white/[0.04]">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={logo}
                      alt="Monogram"
                      draggable={false}
                      className="w-4 h-4 object-contain rounded pointer-events-none"
                    />
                    <span className="font-label-sm uppercase tracking-wider text-outline">
                      {PROFILE.badgeBrand}
                    </span>
                  </div>
                  <span className="font-label-sm text-outline">
                    {PROFILE.verifiedLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Motion.div>
    </section>
  );
};

export default Hero;
