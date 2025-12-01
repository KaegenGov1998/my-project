import React from "react";
import { motion, easeOut } from "framer-motion";
import { melsoftLogo, fnbLogo, ciscoLogo, wtcLogo } from "./images";

const Education = () => {
  return (
    <>
      <div className="flex flex-col overflow-hidden p-10 pt-[10vh] gap-2">
        <div className="text-[#EFEBD8] font-extrabold text-[2em] md:text-[4em]">
          Education
        </div>

        <div className="text-[#D33434] font-extrabold text-[1em] md:text-[1em] my-4">
          Formal Qualification
        </div>

        <div className="flex flex-col gap-2">
          <motion.div
            className="h-[auto] w-[100%] p-4 flex sm:flex-row flex-col sm:justify-evenly justify-center gap-1
            border-2 rounded-md border-[#EFEBD8] bg-[#EFEBD8]"
            whileInView={{ x: 0, y: 0, opacity: 1 }}
            initial={{ x: -250, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: easeOut
            }}
          >
            <div className="flex flex-col sm:w-[70%] w-[100%] sm:order-1 order-2">
              <div className="font-medium text-[0.5em] md:text-[1em] text-[#545659] sm:text-left text-center">
                FEB 2026
              </div>

              <div className="font-extrabold text-[1em] md:text-[2em] sm:text-left text-center">
                Occupational Certicate (NQF5) <br/>Sofware Development
              </div>

              <div className="font-bold text-[0.5em] md:text-[1em] text-[#545659] sm:text-left text-center">
                Melsoft Academy
              </div>
            </div>
            <div className="sm:w-[30%] w-[100%] flex justify-center sm:order-2 order-">
              <img
                src={melsoftLogo}
                alt="Melsoft Logo"
                className="sm:w-[200px] sm:h-[200px] w-[100px] h-[100px]"
              />
            </div>
          </motion.div>

        </div>

        <motion.div className="text-[#D33434] font-extrabold text-[1em] md:text-[1em] my-4">
          Short Courses & Certificates
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-2 justify-between">
          <motion.div
            className="h-[auto] sm:w-[30%] w-[100%] p-4  flex flex-col justify-around items-center gap-1
            border-2 rounded-md border-[#EFEBD8] bg-[#EFEBD8]"
            whileInView={{ x: 0, y: 0, opacity: 1 }}
            initial={{ x: -250, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: easeOut
            }}
          >
            <div className="sm:w-[30%] w-[100%] flex justify-center">
              <img
                src={fnbLogo}
                alt="FNB Logo"
                className="w-[100px] h-[100px]"
              />
            </div>
            <div className="flex flex-col sm:w-[70%] w-[100%] ">
              <div className="font-medium text-[0.5em] md:text-[1em] text-[#545659] text-center">
                FEB 2025
              </div>

              <div className="font-extrabold text-[1em] md:text-[2em] text-center">
                Full Stack Web Development
              </div>

              <div className="font-bold text-[0.5em] md:text-[1em] text-[#545659] text-center">
                Melsoft Academy
              </div>
            </div>
          </motion.div>

          <motion.div
            className="h-[auto] sm:w-[30%] w-[100%] p-4 flex flex-col justify-around items-center gap-1
            border-2 rounded-md border-[#EFEBD8] bg-[#EFEBD8]"
            whileInView={{ x: 0, y: 0, opacity: 1 }}
            initial={{ x: -250, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: easeOut
            }}
          >
            <div className="flex justify-center">
              <img
                src={wtcLogo}
                alt="We Think Code Logo"
                className="w-[100px] h-[100px]"
              />
            </div>
            <div className="flex flex-col sm:w-[70%] w-[100%] ">
              <div className="font-medium text-[0.5em] md:text-[1em] text-[#545659] text-center">
                OCT 2025
              </div>

              <div className="font-extrabold text-[1em] md:text-[2em] text-center">
                GenAI Course for Software Engineers
              </div>

              <div className="font-bold text-[0.5em] md:text-[1em] text-[#545659] text-center">
                WeThinkCode
              </div>
            </div>
          </motion.div>

          <motion.div
            className="h-[auto] sm:w-[30%] w-[100%] p-4 flex flex-col justify-around items-center gap-1
            border-2 rounded-md border-[#EFEBD8] bg-[#EFEBD8]"
            whileInView={{ x: 0, y: 0, opacity: 1 }}
            initial={{ x: -250, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: easeOut
            }}
          >
            <div className="flex justify-center">
              <img
                src={ciscoLogo}
                alt="Cisco Networking Academy Logo"
                className="w-[100px] h-[100px]"
              />
            </div>
            <div className="flex flex-col sm:w-[70%] w-[100%] ">
              <div className="font-medium text-[0.5em] md:text-[1em] text-[#545659] text-center">
                SEP 2025
              </div>

              <div className="font-extrabold text-[1em] md:text-[2em] text-center">
                HTML Essentials
              </div>

              <div className="font-bold text-[0.5em] md:text-[1em] text-[#545659] text-center">
                Cisco Networking Academy
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </>
  );
};

export default Education;
