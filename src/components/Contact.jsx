import React from 'react'

const Contact = () => {
  return (
    <>
      <div className='pt-[10vh] px-10'>
        <div className="text-[#EFEBD8] font-extrabold text-[2em] md:text-[4em]">
          Contact
        </div>
        <div className='flex flex-col justify-center items-center h-[20vh]'>
          <div className="text-[#D33434] font-extrabold text-[1em] md:text-[1em] my-4">
            If you're an employer, a software lover, or simply someone who wants to chat, I’d love to hear from you.
          </div>
          <a href="mailto:kaegeng@gmail.com">
            <button
              className='bg-[#545659] text-[#EFEBD8] h-[50px] w-[100px] border-2 border-[#EFEBD8] rounded-md'>
              e-mail
            </button>
          </a>
        </div>
      </div>
    </>
  )
}

export default Contact