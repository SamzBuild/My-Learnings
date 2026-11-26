import { MoveRight } from "lucide-react";
import React from "react";
import { motion } from "motion/react";

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };
  return (
    <section
      id="home"
      className="flex min-h-screen w-full items-center justify-center"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto flex w-full max-w-7xl flex-col items-start justify-center px-4 pt-20 md:items-center md:gap-4"
      >
        <motion.span
          variants={item}
          className="bg-accent rounded-md px-4 py-2 text-xs lg:text-sm"
        >
          CREATIVE THINKING. DIGITAL EXECUTION.
        </motion.span>
        <motion.h1
          variants={item}
          className="text-primary leading-24 mt-2 max-w-sm text-6xl font-semibold capitalize sm:max-w-xl md:max-w-4xl md:text-center lg:text-8xl"
        >
          We build digital <br />{" "}
          <span className="text-accent"> experiences </span> <br /> that move
          people.
        </motion.h1>
        <motion.p
          variants={item}
          className="text-primary leading-6 tracking-tighter mt-8 text-sm md:max-w-xl md:text-center md:text-lg"
        >
          Good ideas deserve more than just a good-looking website. We bring
          strategy, design, technology, and creativity together to help brands
          stand out, connect with their audience, and grow.
        </motion.p>
        <motion.div variants={item} className="mt-8 flex gap-2">
          <a href="#contact">
            <button
              type="button"
              className="bg-accent cursor-pointer rounded-md px-4 py-2 text-xl transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Let's Talk
            </button>{" "}
          </a>
          <a href="#portfolio">
            <button
              type="button"
              className="text-accent flex cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-xl transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Explore Our Work <MoveRight />
            </button>{" "}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
