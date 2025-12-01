import React from "react";
import { useState } from "react";
import { reactLogo, tailwindLogo, githubLogo, framerMotionLogo } from "./images/index";
import { anticipate, easeOut, motion } from "framer-motion";



const Skills = () => {
  const [index, setIndex] = useState(0);

  const displayCardArray = [
    { iconImage: reactLogo, iconName: "React.js" },
    { iconImage: tailwindLogo, iconName: "Tailwind CSS" },
    { iconImage: framerMotionLogo, iconName: "Framer Motion" },
    { iconImage: githubLogo, iconName: "GitHub" },
  ];

  return (
    <div>
      <div
        id="container"
        className="h-[auto]  p-10 pt-[15vh] gap-2 flex flex-row overflow-hidden"
      >
        <motion.div
          id="box-1"
          className="flex flex-col w-[100%] sm:w-[60%] border-2 border-[#EFEBD8]"
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          initial={{ x: -250, opacity: 0 }}
          transition={{
            duration: 0.5,
            ease: easeOut
          }}
        >
          <div id="front-end-row">
            <h2
              className="flex justify-center items-center gap-3
            text-xl h-[3em] bg-[#2A2F36] text-[#EFEBD8] font-bold border-b-2 border-[#EFEBD8]"
            >
              Frontend Skills
            </h2>

            <div
              id="front-end-icons"
              className="flex flex-wrap justify-around items-center gap-3 bg-[#2A2F36] p-[0.5em] "
            >
              <div className="flex flex-col justify-center cursor-pointer hover:z-10 hover:scale-[1.1] duration-100 bg-[#545659] border-0 rounded-md px-6">
                <img
                  src={reactLogo}
                  alt="react logo"
                  className="h-[2em] sm:h-[4.5em] "
                  onClick={() => setIndex(0)}
                />
                <p className="flex sm:hidden text-[#EFEBD8]">
                  React.JS</p>
              </div>

              <div className="flex flex-col justify-center 
              cursor-pointer hover:z-10 hover:scale-[1.1] duration-100 
              bg-[#545659] border-0 rounded-md px-6">
                <img
                  src={tailwindLogo}
                  alt="tailwind logo"
                  className="h-[2em] sm:h-[4.5em]"
                  onClick={() => setIndex(1)}
                />
                <p className="flex sm:hidden text-[#EFEBD8]">
                  React.JS</p>

              </div>

              <div className="flex flex-col justify-center cursor-pointer hover:z-10 hover:scale-[1.1] duration-100 bg-[#545659] 
              border-0 rounded-md px-6">
                <img
                  src={framerMotionLogo}
                  alt="Framer Motion"
                  className="h-[2em] sm:h-[4.5em]"
                  onClick={() => setIndex(2)}
                />
                <p className="flex sm:hidden text-[#EFEBD8]">
                  React.JS</p>

              </div>

            </div>
          </div>

          <div id="back-end-row">
            <h2
              className="flex justify-center items-center 
            text-xl h-[3em] bg-[#2A2F36] text-[#EFEBD8] font-bold border-y-2 border-[#EFEBD8]"
            >
              Backend Skills
            </h2>

            <div
              id="back-end-icons"
              className="h-[5em] flex justify-center items-center 
            text-xl ] text-[#545659] bg-[#2A2F36] font-bold"
            >
              Coming Soon
            </div>
          </div>

          <div id="database-row">
            <h2
              className="flex justify-center items-center 
            text-xl h-[3em] bg-[#2A2F36] text-[#EFEBD8] font-bold border-y-2 border-[#EFEBD8]"
            >
              Database Skills
            </h2>

            <div
              id="database-icons"
              className="h-[5em] flex justify-center items-center 
            text-xl  text-[#545659] bg-[#2A2F36] font-bold"
            >
              Coming Soon
            </div>
          </div>

          <div id="version-control-row">
            <h2
              className="flex justify-center items-center 
            text-xl h-[3em] bg-[#2A2F36] text-[#EFEBD8] font-bold border-y-2 border-[#EFEBD8]"
            >
              Version Control
            </h2>

            <div
              id="version-control-icons"
              className="flex flex-wrap justify-around items-center gap-3 bg-[#2A2F36] p-[0.5em]"
            >
              <div className="flex flex-col justify-center 
              cursor-pointer hover:z-10 hover:scale-[1.1] duration-100 
              bg-[#545659] border-0 rounded-md px-6">
                <img
                  src={githubLogo}
                  alt="Github Logo"
                  className="h-[2em] sm:h-[4.5em]"
                  onClick={() => setIndex(3)}
                />
                <p className="flex sm:hidden text-[#EFEBD8]">
                  GitHub</p>

              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          id="box-2"
          className="hidden sm:flex justify-center items-center sm:w-[40%] border-2 border-[#EFEBD8] "
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          initial={{ x: 250, opacity: 0 }}
          transition={{
            duration: 0.5,
            ease: easeOut
          }}
        >
          <div className="flex flex-col justify-evenly items-center h-[fill] w-[fill] border-0 rounded-md m-2 bg-[#545659]">
            <motion.img
              src={displayCardArray[index].iconImage}
              alt=""
              className="h-[25.5em] w-[80%]"
              animate={{ scale: [1, 1.1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            <h2
              className="w-[100%] flex justify-center items-center
          text-[4em] font-extrabold text-[#D33434] "
            >
              {displayCardArray[index].iconName}
            </h2>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
