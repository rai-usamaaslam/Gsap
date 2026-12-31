import { IoArrowUpOutline } from "react-icons/io5";
import{ motion } from 'framer-motion'
const LandingPage = () => {

  return (
    <div data-scroll
      data-scroll-section
      data-scroll-speed="-.3"
      className="w-full h-screen pt-1">
      <div className="textstructure mt-40 px-20">
        {["WE CREATE", "Eye-Opening", "Presentations"].map((items, index) => {
          return (
            <div key={index} className="maskers">
              <div className="w-fit flex items-end ">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8vw" }}
                    transition={{ease:[0.76,0,0.24,1],duration:1}}
                    className=" mr-[1vw] h-[5.7vw] relative top-[1.4vw] bg-amber-500 rounded-md"
                  ></motion.div>
                )}
                <h1 className="pt-[1.4vw] -mb-[1vw] uppercase text-[7.5vw] leading-[.75] font-bold">
                  {items}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t-[1px] border-zinc-800 mt-20 flex justify-between items-center py-5 px-20">
        {[
          "Presentation design and storytelling agency",
          "For innovation teams and global brands",
        ].map((items) => (
          <p className="text-md font-light tracking-tight leading-none">
            {items}
          </p>
        ))}
        <div className="start flex items-center gap-2">
          <div className="px-5 capitalize py-1 border-[0.5px] border-zinc-500 rounded-full font-light text-lg">
            start the project
          </div>
          <div className="w-8 h-8 border-[0.5px] border-zinc-500 rounded-full flex items-center justify-center">
            <span className='rotate-[45deg]'>
              <IoArrowUpOutline />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
