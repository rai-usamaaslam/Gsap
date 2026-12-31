import { motion, useAnimation } from "framer-motion";

const Featured = () => {
  const cards = [useAnimation(), useAnimation()];

  const handleHover = (index) => {
    cards[index].start({ y: "0" });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };
  return (
    <div className="w-full py-10">
      <div className="w-full px-20 border-b-[1px] border-zinc-700 pb-20">
        <h1 className="text-7xl tracking-tight font-semibold">
          Featured Projects
        </h1>
      </div>

      <div className="cards w-full flex gap-10 mt-10 px-20">
        <motion.div
          onHoverStart={() => handleHover(0)}
          onHoverEnd={() => handleHoverEnd(0)}
          className="card-container w-1/2  h-[80vh]  relative"
        >
          <h1 className=" flex absolute left-full -translate-x-1/2 -translate-y-1/2 top-1/2 leading-none tracking-tight z-[9] text-8xl font-semibold text-[#CDEA68] overflow-hidden">
            {"FYDE".split("").map((item, index) => (
              <motion.span
                initial={{ y: "100%" }}
                animate={cards[0]}
                transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                className="inline-block \
              "
              >
                {item}
              </motion.span>
            ))}
          </h1>

          <div className="card w-full h-full rounded-lg  overflow-hidden">
            <img
              className="w-full h-full bg-cover"
              src="https://ochi.design/wp-content/uploads/2026/11/salience-labs-red-dot-winner-2026-photonic-chip-e1794613791312-663x551.avif"
              alt=""
            />
          </div>
        </motion.div>

        <motion.div
          onHoverStart={() => handleHover(1)}
          onHoverEnd={() => handleHoverEnd(1)}
          className=" relative card-container w-1/2 rounded-lg  h-[80vh]"
        >
          <h1 className=" flex absolute right-full translate-x-1/2 -translate-y-1/2 top-1/2 leading-none tracking-tight z-[9] text-8xl font-semibold text-[#CDEA68] overflow-hidden ">
            {"VISE".split("").map((item, index) => (
              <motion.span
                initial={{ y: "100%" }}
                animate={cards[1]}
                transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                className="inline-block"
              >
                {item}
              </motion.span>
            ))}
          </h1>
          <div className="card w-full h-full rounded-lg  overflow-hidden">
            <img
              className="w-full h-full bg-cover"
              src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
              alt=""
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Featured;
