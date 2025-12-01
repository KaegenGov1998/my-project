import React from "react";
import { easeOut, motion, spring } from "framer-motion";

function home() {
  return (
    <>
      <div className="h-[90vh] flex flex-col items-center justify-evenly bg-[#2A2F36] text-[#EFEBD8] font-extrabold">
        <motion.div className="text-[2em] md:text-[4em]">
          Hey, im....
        </motion.div>

        <motion.div
          className="text-[4em] md:text-[6em] text-[#D33434] text-center"
          initial={{ y: 1000 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.8,
            type:'spring',
            stiffness: 100,
            ease: 'easeInOut'
          }}>
          Kaegen Govender
        </motion.div>


        <motion.div className="text-[3em] md:text-[4em] text-[#EFEBD8] text-center"
          initial={{ y: 1000 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.8,
            delay:0.1,
            type:'spring',
            stiffness: 100,
            ease: 'easeInOut'
          }}>
          Full Stack Developer
        </motion.div>

      </div>
    </>
  );
}

export default home;
