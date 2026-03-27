/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUp, Heart, Menu } from "lucide-react";
import { useRef } from "react";
import { Analytics } from "@vercel/analytics/react";

const Navbar = ({ scrollYProgress }: { scrollYProgress: any }) => {
  const opacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0.1, 0.2], [20, 0]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-between items-center mix-blend-difference">
      <motion.div
        style={{ opacity, y }}
        className="text-2xl font-display uppercase tracking-widest"
      >
        Ghouse
      </motion.div>
    </nav>
  );
};

const Hero = ({ scrollYProgress }: { scrollYProgress: any }) => {
  const nameY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const nameOpacity = useTransform(scrollYProgress, [0.1, 0.2], [1, 0]);
  const nameScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-between px-6 md:px-10 pt-24 pb-12 overflow-hidden snap-start"
    >
      <div className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start">
          <motion.div
            style={{ y: nameY, opacity: nameOpacity, scale: nameScale }}
            className="lg:col-span-8"
          >
            <h1 className="text-massive text-[16vw] lg:text-[10vw]">
              Hi ! I'm Ghouse
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-4 lg:pt-4"
          >
            <p className="text-base md:text-base max-w-xs opacity-70 leading-relaxed">
              I'm a passionate individual with a knack for picking up new skills
              rapidly. I craft digital experiences that are both functional and
              delightful.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 mt-4 lg:mt-8 items-end">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="lg:col-span-4 order-2 lg:order-1"
          >
            <p className="text-base md:text-base max-w-xs opacity-70 leading-relaxed">
              Constantly evolving and adapting to the latest technologies to
              build ambitious projects.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-8 order-1 lg:order-2"
          >
            <h2 className="text-massive text-[12vw] lg:text-[10vw] text-right lg:text-left tracking-normal italic">
              Quick Learner
            </h2>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-[14px] uppercase tracking-[0.3em] font-medium opacity-50">
          Scroll down
        </span>
        <div className="w-[1px] h-12 bg-line relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-ink"
          />
        </div>
      </motion.div>
    </section>
  );
};

const ProcessStep = ({ number, title, index }: any) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    whileHover={{
      scale: 1.02,
      zIndex: 20,
      backgroundColor: "#E4E3E0",
      color: "#141414",
    }}
    viewport={{ once: true }}
    transition={{
      duration: 0.8,
      delay: index * 0.1,
      scale: { duration: 0.3 },
      backgroundColor: { duration: 0.3 },
      color: { duration: 0.3 },
    }}
    className={`outline-box w-full md:w-[70%] lg:w-[60%] ${index % 2 === 0 ? "self-start" : "self-end"} -mt-12 md:-mt-20 first:mt-0 relative bg-bg cursor-pointer group`}
  >
    <motion.span
      variants={{
        hover: { color: "#141414", opacity: 0.8 },
      }}
      className="text-sm md:text-lg font-display opacity-50 mb-2 block transition-colors duration-300 group-hover:text-bg group-hover:opacity-80"
    >
      {number}
    </motion.span>
    <h3 className="text-massive text-6xl md:text-8xl lg:text-9xl transition-colors duration-300 group-hover:text-bg">
      {title}
    </h3>
  </motion.div>
);

const DesignProcess = () => {
  const steps = [
    { number: "01.", title: "Define" },
    { number: "02.", title: "Ideate" },
    { number: "03.", title: "Prototype" },
    { number: "04.", title: "Test" },
    { number: "05.", title: "Iterate" },
  ];

  return (
    <section className="min-h-screen py-32 px-6 md:px-10 snap-start">
      <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-8">
        <h2 className="text-massive text-7xl md:text-9xl max-w-2xl">
          My <br /> Design Process
        </h2>
        <p className="text-base md:text-base max-w-xs opacity-70 lg:pt-12">
          Each project is different, but the process is pretty much the same
          each time. Here is how I tackle challenges
        </p>
      </div>

      <div className="flex flex-col gap-0 relative">
        {steps.map((step, i) => (
          <ProcessStep
            key={step.title}
            number={step.number}
            title={step.title}
            index={i}
          />
        ))}
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    {
      name: "Technical Skills",
      items: ["Python", "Java", "SQL", "HTML/CSS", "Javascript"],
    },
    {
      name: "Tools",
      items: [
        "Amazon Web Service (AWS)",
        "Git",
        "Github",
        "Linux",
        "Docker",
        "Figma",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-32 px-6 md:px-10 snap-start flex flex-col justify-center"
    >
      <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-8">
        <h2 className="text-massive text-7xl md:text-9xl max-w-2xl">
          My <br /> Skill Set
        </h2>
        <p className="text-base md:text-base max-w-xs opacity-70 lg:pt-12">
          A collection of technologies and methodologies I've mastered through
          rapid learning and practical application.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="outline-box p-8 border border-line/20 hover:border-line transition-colors"
          >
            <span className="text-base uppercase tracking-[0.3em] font-bold opacity-50 block mb-6">
              {category.name}
            </span>
            <ul className="flex flex-col gap-3">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="text-xl md:text-2xl font-display uppercase tracking-wider"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen py-32 px-6 md:px-10 snap-start flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <span className="text-base uppercase tracking-[0.3em] font-medium opacity-50 block mb-4">
            Get in touch
          </span>
          <h2 className="text-massive text-6xl md:text-8xl lg:text-[9vw] mb-12">
            Syed Mohammed <br /> Ghouse
          </h2>

          <div className="space-y-8">
            <div>
              <span className="text-base uppercase tracking-[0.3em] font-bold opacity-50 block mb-2">
                Education
              </span>
              <p className="text-2xl md:text-4xl font-display uppercase tracking-wider">
                Master of Science, Computer Science
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              <div>
                <span className="text-base uppercase tracking-[0.3em] font-bold opacity-50 block mb-2">
                  Email
                </span>
                <a
                  href="mailto:syedmdghouse02@gmail.com"
                  className="text-xl md:text-2xl font-display uppercase tracking-wider hover:opacity-50 transition-opacity"
                >
                  syedmdghouse02@gmail.com
                </a>
              </div>
              <div>
                <span className="text-base uppercase tracking-[0.3em] font-bold opacity-50 block mb-2">
                  Phone
                </span>
                <a
                  href="tel:+918903653039"
                  className="text-xl md:text-2xl font-display uppercase tracking-wider hover:opacity-50 transition-opacity"
                >
                  +91 8903653039
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-end lg:pb-12">
          <p className="text-base md:text-lg opacity-70 leading-relaxed max-w-sm">
            I'm always open to discussing new projects, creative ideas or
            opportunities to be part of your visions.
          </p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const scrollToTop = () => {
    const container = document.getElementById("scroll-container");
    if (container) {
      container.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-ink text-bg pt-32 pb-10 px-6 md:px-10 snap-start">
      <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-8">
        <div>
          <span className="text-[14px] uppercase tracking-[0.3em] font-medium opacity-50 block mb-4">
            Interested?
          </span>
          <h2 className="text-massive text-7xl md:text-[10vw]">
            Drop me a line
          </h2>
        </div>
        <div className="text-right lg:pt-12">
          <span className="text-[14px] uppercase tracking-[0.3em] font-medium opacity-50 block mb-2">
            Open
          </span>
          <span className="text-[16px] font-medium">TO WORK</span>
        </div>
      </div>

      <div className="w-full h-[1px] bg-bg/20 mb-20" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-32">
        <div className="flex flex-col gap-6">
          <div className="text-4xl font-display uppercase tracking-widest">
            Ghouse
          </div>
          <p className="text-x uppercase tracking-widest opacity-50 leading-relaxed">
            Hand Crafted <br /> with{" "}
            <Heart size={12} className="inline fill-current" />
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] font-bold border border-bg/20 rounded-full px-6 py-3 hover:bg-bg hover:text-ink transition-all w-fit group"
          >
            Back to top
            <ArrowUp
              size={14}
              className="group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-[14px] uppercase tracking-[0.3em] font-bold mb-4">
            Sitemap
          </span>
          {["Home", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[14px] uppercase tracking-widest hover:opacity-50 transition-opacity"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-[14px] uppercase tracking-[0.3em] font-bold mb-4">
            Social
          </span>
          {[
            { label: "GitHub",
              url: "https://www.github.com/smg02/"
            },
            { label: "LinkedIn",
              url: "https://www.linkedin.com/in/ghouse02/" },
            {
              label: "LeetCode",
              url: "https://leetcode.com/u/esuo02/",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] uppercase tracking-widest hover:opacity-50 transition-opacity"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });

  return (
    <div
      id="scroll-container"
      ref={containerRef}
      className="relative h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
    >
      <Navbar scrollYProgress={scrollYProgress} />
      <main>
        <Hero scrollYProgress={scrollYProgress} />
        <DesignProcess />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
