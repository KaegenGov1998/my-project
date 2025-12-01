import React from "react";
import { motion, easeOut } from "framer-motion";
import { quizGameImage } from "./images";
import { clockAppImage } from "./images";

const projects = () => {
  return (
    <>
      <div className="text-[#EFEBD8] font-extrabold text-[2em] md:text-[4em] p-10 pt-[10vh]">
        Projects
      </div>
      <div className="flex flex-row gap-2 p-10">
        
        <a href='https://group2quizgame.netlify.app/' target="blank"
        className="h-[auto] sm:w-[50%] w-[100%] pb-4 flex flex-col justify-around items-center gap-1
            border-2 rounded-md border-[#EFEBD8] bg-[#EFEBD8]">
          <motion.div
            
            whileInView={{ x: 0, y: 0, opacity: 1 }}
            initial={{ y: 250, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: easeOut,
            }}
          >
            <div className="flex justify-center mt-auto">
              <img
                src={quizGameImage}
                alt="Quiz Game Image"
                className="w-full h-1/2 overflow-hidden flex justify-center"
              />
            </div>
            <div className="flex flex-col w-[100%] ">

              <div className="font-extrabold text-[1em] md:text-[2em]  text-center">
                Quiz App
              </div>

              <div className="font-bold text-[0.5em] md:text-[1em] text-[#545659]  text-center">
                Application of Classes and Objects with DOM Manipulation
              </div>
            </div>
          </motion.div>
        </a>
        <a href='https://clockmelsoft.netlify.app/' target="blank"
        className="h-[auto] sm:w-[50%] w-[100%] pb-4  flex flex-col justify-around items-center gap-1
            border-2 rounded-md border-[#EFEBD8] bg-[#EFEBD8]">
        <motion.div
          
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          initial={{ y: 250, opacity: 0 }}
          transition={{
            duration: 0.5,
            ease: easeOut,
          }}
        >
          <div className="flex justify-center mb-auto">
            <img
              src={clockAppImage}
              alt="Clock App Image"
              className="w-full h-1/2 overflow-hidden flex justify-center"
            />
          </div>
          <div className="flex flex-col w-[100%] ">

            <div className="font-extrabold text-[1em] md:text-[2em]  text-center">
              Real Time Clock
            </div>

            <div className="font-bold text-[0.5em] md:text-[1em] text-[#545659]  text-center">
              As simple clock app to consolidate DOM Manipulation
            </div>
          </div>
        </motion.div>
      </a>
      </div>

    </>
  );
};

export default projects;
