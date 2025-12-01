import React from 'react'
import { motion } from 'framer-motion'

const NavBar = () => {
  return (
    <>
      <div className='p-4 overflow-hidden sticky top-0 z-50'>

        <motion.div className='flex flex-row justify-between p-[1em]
      bg-[#2A2F36] border-2 border-[#EFEBD8] rounded-md font-extrabold text-lg'
          initial={{ x: 500,  opacity: 0.8}}
          animate={{ x: 0, opacity: 1}}
          transition={{duration: 0.5}}
        >

          <div className='w-[50%] text-[#EFEBD8]'>
            Kaegen Govender
          </div>

          <div className='w-[50%] text-[#EFEBD8]'>
            <ul className='flex flex-row justify-evenly cursor-pointer'>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#education">Education</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </ul>
          </div>

        </motion.div>
      </div>
    </>
  )
}

export default NavBar