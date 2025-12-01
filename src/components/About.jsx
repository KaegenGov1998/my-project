import React from "react";
import { motion, easeOut } from "framer-motion";

const About = () => {
  return (
    <>
      <div className="flex justify-center items-center bg-[#2A2F36] sm:h-[100vh] h:[120vh]  p-10 pt-[10vh] overflow-hidden
      sm:flex-row flex-col h-auto">
        <motion.div className="sm:h-[80vh] sm:w-[50%] w-[100%] border-2  border-[#EFEBD8]"
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          initial={{ y: 250, opacity: 0 }}
          transition={{
            duration: 0.5,
            ease: easeOut
          }}
        >
          <div className="flex items-center justify-center sm:h-[50%] h-[100] bg-[#EFEBD8] sm:text-[26vh] text-[2em] font-bold text-[#2A2F36]">
            About
          </div>
          <div className="flex items-center justify-center sm:h-[50%] h-[100] sm:text-[26vh] text-[2em] font-bold text-[#EFEBD8]">
            Me
          </div>
        </motion.div>

        <motion.div className="h-[auto] sm:h-[80vh] sm:w-[50%] w-[100%] border-2 border-[#EFEBD8] text-[#EFEBD8]
        flex flex-col justify-evenly items-center p-4 text-[1em]"
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          initial={{ y: 250, opacity: 0 }}
          transition={{
            duration: 0.5,
            ease: easeOut
          }}
        >

          <div>I’m driven by a passion for creating seamless and engaging web
            experiences, and my goal is to become a skilled full stack developer.
            I particularly enjoy working with React, JavaScript, Tailwind CSS, and
            Framer Motion, as they allow me to build dynamic, responsive, and
            visually captivating interfaces. Every project I take on is an
            opportunity to experiment, learn, and push the boundaries of what a
            website can offer. Beyond coding, I’m someone who thrives on balance
            and personal growth. </div>

          <div>Running keeps me energized and focused, while
            gardening allows me to connect with nature and unwind from the digital
            world. These activities not only refresh my mind but also inspire
            creativity in my work, helping me approach problems with a fresh
            perspective. When I’m not coding or outdoors, you’ll often find me
            immersed in video games.</div>

          <div>I love the challenge, strategy, and
            storytelling that games offer—they’re a fun way to explore different
            worlds and sharpen problem-solving skills. Together, these passions
            fuel my curiosity, drive, and excitement for a future in full stack
            development.
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default About;
