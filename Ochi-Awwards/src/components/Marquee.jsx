import {motion} from 'framer-motion'
const Marquee = () => {
  return (
    <div
      className="w-full py-12 rounded-tl-3xl
    rounded-tr-3xl bg-[#004D43] overflow-hidden"
    >
      <div className="text border-t-2 border-b-2 border-zinc-300 flex gap-10 whitespace-nowrap">
        <motion.h1

          className="text-[18vw] leading-none uppercase font-bold text-white"
        >
          we are ochi
        </motion.h1>
        <motion.h1

          className="text-[20vw] leading-none uppercase font-bold text-white"
        >
          we are ochi
        </motion.h1>

      </div>
    </div>
  );
};

export default Marquee;
