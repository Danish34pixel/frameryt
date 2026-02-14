import React from "react";
import { motion } from "framer-motion";

const Para = () => {
  return (
    <div className="min-h-screen flex justify-center px-6 bg-white bg-zinc-300">
      <motion.p
        className="max-w-5xl text-lg text-center text-zinc-800 leading-relaxed drop-shadow-md"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        D-codeverse is a YouTube channel founded by Danish Khan, where he
        creates engaging videos on web development and many more exciting tech
        topics. The channel focuses on modern frontend development using tools
        like React, Tailwind CSS, and animations to help beginners and
        developers learn in a simple and practical way. Through creative
        projects, tutorials, and real-world UI ideas, Danish aims to make coding
        fun, easy to understand, and visually appealing for everyone.
      </motion.p>
    </div>
  );
};

export default Para;
