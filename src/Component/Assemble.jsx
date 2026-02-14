import React from "react";
import { motion } from "framer-motion";

const Assemble = ({ text, onToggle }) => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex space-x-2 relative top-[-10vh]">
        {text.split("").map((char, i) => (
          <motion.span
            layoutId={`char-${i}`} // CRITICAL: Matches Fall.jsx
            key={i}
            onClick={onToggle}
            className="font-black text-black cursor-pointer select-none"
            style={{ fontSize: "14vw" }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 12,
              mass: 1.4,
              delay: i * 0.05,
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default Assemble;
