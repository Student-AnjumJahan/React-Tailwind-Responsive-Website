import React, { useState } from 'react'
import { AiOutlineMenu } from 'react-icons/ai';
import { AiOutlineClose } from 'react-icons/ai';

const Header = () => {

  const [toggle, setToggle] = useState(false);

  return (
    <div className='bg-blue-500 py-8 px-16 flex items-center justify-between'>
      <div>
        <div className="logo text-3xl font-bold">WsCube Tech</div>
      </div>
      {toggle ?
        <AiOutlineClose className='md:hidden block text-2xl text-white'
          onClick={() => setToggle(!toggle)}
        />
        :
        <AiOutlineMenu className='md:hidden block text-2xl text-white'
          onClick={() => setToggle(!toggle)}
        />
      }
      <ul className='hidden md:flex gap-4 text-white text-[17px]'>
        <li>Home</li>
        <li>Company</li>
        <li>Resource</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* responsive menu */}
      <ul className={`md:hidden block gap-4 text-white text-[17px] fixed bg-black top-[100px] ${toggle ? 'left-[0]' : 'left-[-100%]'} w-full h-screen transition-all duration-300`}>
        <li className='p-5 text-center cursor-pointer hover:underline'>Home</li>
        <li className='p-5 text-center cursor-pointer hover:underline'>Company</li>
        <li className='p-5 text-center cursor-pointer hover:underline'>Resource</li>
        <li className='p-5 text-center cursor-pointer hover:underline'>About</li>
        <li className='p-5 text-center cursor-pointer hover:underline'>Contact</li>
      </ul>
    </div>
  )
}

export default Header
