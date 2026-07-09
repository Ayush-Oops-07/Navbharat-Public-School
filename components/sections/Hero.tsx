"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { school } from "@/lib/data/school";
import { Button } from "@/components/ui/Button";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.25 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// The H1 is the page's Largest Contentful Paint element — it must never
// start at opacity 0, or the browser can't count it as "painted" until the
// animation finishes, badly delaying LCP. It only animates position, not
// opacity, so it's visible immediately while still feeling motion-designed.
const heading: Variants = {
  hidden: { y: 16 },
  show: {
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950"
    >
      {/* Background media — slow cinematic zoom, poster crossfades to video */}
      <div className="hero-media absolute inset-0">
        <Image
          src="/hero/hero-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <video
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out"
          style={{ opacity: videoReady ? 1 : 0 }}
          autoPlay
          muted
          loop
          playsInline
          poster="/hero/hero-poster.jpg"
          onCanPlay={() => setVideoReady(true)}
        >
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Layered overlay — darkest at the bottom for CTA legibility, lighter up top for a more cinematic frame */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/45 to-navy-950/90" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8"
      >
        <motion.span
          variants={item}
          className="relative mb-7 h-20 w-20 overflow-hidden rounded-full shadow-[0_0_0_4px_rgba(255,255,255,0.15),0_8px_30px_-8px_rgba(0,0,0,0.6)] sm:h-24 sm:w-24"
        >
          <Image
            src="/logo.jpeg"
            alt={`${school.name} logo`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </motion.span>

        <motion.p
          variants={item}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-500 drop-shadow-sm"
        >
          {school.board} &middot; {school.classRange} &middot; Est. {school.established}
        </motion.p>

        <motion.h1
          variants={heading}
          className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)] sm:text-6xl lg:text-[4.5rem]"
        >
          {school.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-lg italic text-white/90 drop-shadow-sm sm:text-xl"
        >
          &ldquo;{school.motto}&rdquo;
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Button href="#admissions" size="lg">
            Admissions Open
          </Button>
          <Button href="#about" size="lg" variant="outline-light">
            Discover the School
          </Button>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
            Scroll
          </span>
          <ChevronDown size={20} />
        </motion.span>
      </motion.a>
    </section>
  );
}
