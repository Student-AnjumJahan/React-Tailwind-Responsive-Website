import React from 'react'
import { ReactTyped, Typed } from 'react-typed'

const Banner = () => {
    return (
        <div className='bg-blue-500 py-24'>
            <div className='max-w-full my-24 font-bold mx-auto text-center flex flex-col items-center justify-center gap-4 ' >
                <div className='text-xl md:text-3xl'>
                    Learn with us
                </div>
                <h2 className='text-white text-3xl md:text-7xl'>Grow with us.</h2>
                <div className='text-2xl md:text-5xl text-white'>
                    Learn
                    <ReactTyped className="pl-3"
                        strings={["Web Development", "Digital Marketing", "Ethical Hacking"]}
                        typeSpeed={100}
                        loop={true}
                        backSpeed={50}
                    ></ReactTyped>
                </div>
                <button className='my-10 cursor-pointer px-8 text-sm md:text-xl py-4 bg-black text-white rounded-xl'>Get Started</button>
            </div>

        </div>
    )
}

export default Banner
