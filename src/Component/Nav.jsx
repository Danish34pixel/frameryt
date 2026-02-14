import { motion } from "framer-motion";
import React from "react";

const Nav = () => {
  return (
    <div className="w-full h-20 bg-white/20 backdrop-blur-lg border border-white/10 flex gap-50">
      <motion.div className="h-[40%] overflow-hidden flex justify-center mt-5 ml-10">
        <motion.div
          className="flex flex-col items-center cursor-pointer font-bold"
          whileHover={{ y: "-60%" }}
          transition={{ duration: 0.3, ease: "easeInout" }}
        >
          <h1>D-Codeverse</h1>
          <h1>D-codeverse</h1>
        </motion.div>
      </motion.div>
      <div className="w-[50%] flex items-center justify-center gap-10 ">
        <motion.div className="w-[55px] h-[30%] overflow-hidden">
          <motion.div
            className="flex flex-col items-center cursor-pointer font-bold"
            whileHover={{ y: "-50%" }}
            transition={{ duration: 0.3, ease: "easeInout" }}
          >
            <h1>Home</h1>
            <h1>Home</h1>
          </motion.div>
        </motion.div>
        <motion.div className="w-[55px] h-[30%] overflow-hidden">
          <motion.div
            className="flex flex-col items-center cursor-pointer font-bold"
            whileHover={{ y: "-50%" }}
            transition={{ duration: 0.3, ease: "easeInout" }}
          >
            <h1>Work</h1>
            <h1>Work</h1>
          </motion.div>
        </motion.div>
        <motion.div className="w-[60px] h-[30%] overflow-hidden">
          <motion.div
            className="flex flex-col items-center cursor-pointer font-bold"
            whileHover={{ y: "-50%" }}
            transition={{ duration: 0.3, ease: "easeInout" }}
          >
            <h1>Services</h1>
            <h1>Services</h1>
          </motion.div>
        </motion.div>
        <motion.div className=" h-[30%] overflow-hidden">
          <motion.div
            className="flex flex-col items-center cursor-pointer font-bold"
            whileHover={{ y: "-50%" }}
            transition={{ duration: 0.3, ease: "easeInout" }}
          >
            <h1>Experties</h1>
            <h1>Experties</h1>
          </motion.div>
        </motion.div>
        <motion.div className="w-[55px] h-[30%] overflow-hidden">
          <motion.div
            className="flex flex-col items-center cursor-pointer font-bold"
            whileHover={{ y: "-50%" }}
            transition={{ duration: 0.3, ease: "easeInout" }}
          >
            <h1>Blogs</h1>
            <h1>Blogs</h1>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Nav;
