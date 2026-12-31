import { motion } from "framer-motion";
const Marquee = () => {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed=".2"
      className="w-full py-12 rounded-tl-3xl rounded-tr-3xl bg-[#004D43] overflow-hidden"
    >
      <div className="text border-t-2 border-b-2 border-zinc-300 flex  whitespace-nowrap">
        <motion.h1
          className="text-[18vw] leading-none uppercase font-bold text-white pr-10"
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
        >
          {" "}
          we are ochi
        </motion.h1>

        <motion.h1
          className="text-[18vw] leading-none uppercase font-bold text-white pr-10"
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
        >
          {" "}
          we are ochi
        </motion.h1>

        <motion.h1
          className="text-[18vw] leading-none uppercase font-bold text-white pr-10"
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
        >
          {" "}
          we are ochi
        </motion.h1>
      </div>
    </div>
  );
};

export default Marquee;
