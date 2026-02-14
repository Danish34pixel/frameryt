import React from "react";
import { motion } from "framer-motion";

// Receive props from App
const Fall = ({ text, charData, onToggle }) => {
  return (
    // Removed 'pointer-events-none' so we can actually click the letters
    <div className="fixed inset-0 overflow-hidden">
      <div className="w-full h-full relative flex justify-center">
        {text.split("").map((char, i) => {
          // Use the data passed from App
          const { randomX, randomRotate } = charData[i];

          return (
            <motion.span
              layoutId={`char-${i}`} // CRITICAL: Must match Assemble.jsx
              key={i}
              onClick={onToggle} // CRITICAL: Triggers the state change
              className="absolute top-0 font-black text-black cursor-pointer select-none"
              style={{
                fontSize: "30vw", // Big falling size
                zIndex: 1,
              }}
              initial={{
                x: randomX,
                y: -200,
                rotate: randomRotate,
                scale: 0.9,
                opacity: 0,
              }}
              animate={{
                x: randomX,
                y: "40vh",
                rotate: randomRotate,
                scale: [0.9, 1.1, 1],
                opacity: 1,
              }}
              transition={{
                delay: i * 0.1,
                type: "spring",
                stiffness: 80,
                damping: 12,
                mass: 1.4,
              }}
            >
              {char}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
};

export default Fall;
