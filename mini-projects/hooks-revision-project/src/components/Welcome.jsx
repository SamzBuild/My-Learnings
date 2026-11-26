import React from "react";
import { AnimatePresence, motion } from "motion/react";

const Welcome = () => {
  return (
    <div className="flex justify-center z-99 bg-transparent items-center h-screen w-full backdrop-blur-2xl">
      {/* inner div */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 2, duration: 2 }}
        className="bg-primary w-full max-w-5xl text-white px-4 py-12 mx-auto flex justify-center items-center flex-col"
      >
        <h2 className="text-4xl">Welcome To The Website</h2>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum,
          magni?
        </p>
      </motion.div>
    </div>
  );
};

export default Welcome;
