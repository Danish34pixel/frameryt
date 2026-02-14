import { motion } from "framer-motion";
const Curtain = ({ onOpen }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-white/10 backdrop-blur border border-2 flex items-center justify-center"
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      {" "}
      <motion.div
        className="text-center"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        {" "}
        <h1 className="text-4xl font-bold mb-4">Welcome to D-Codes</h1>{" "}
        <button
          onClick={onOpen}
          className="
    relative mb-10 px-8 py-3 rounded-full
    bg-blue-700 text-white text-lg font-semibold
    shadow-lg
    hover:scale-110 transition-all duration-300
    before:absolute before:inset-0
    before:rounded-full
    before:bg-blue-500 before:blur-lg
    before:opacity-40 hover:before:opacity-70
  "
        >
          Let’s Go ✨
        </button>
      </motion.div>{" "}
    </motion.div>
  );
};
export default Curtain;
