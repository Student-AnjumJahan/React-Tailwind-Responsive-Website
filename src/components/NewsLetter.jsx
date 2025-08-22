import React from 'react'

const NewsLetter = () => {
    return (
        <div className='w-full bg-blue-500 md:p-36 py-36 px-10 flex md:flex-row flex-col md:items-center md:justify-between mb-36 text-white gap-16'>
            <div className="left">
                <h1 className='md:text-4xl text-3xl font-bold my-3'>Want to learn latest I.T skills?</h1>
                <p className='text-xl'>Sign up to our newsletter stay up to date.</p>
            </div>
            <div className="right flex flex-col gap-4">
                <div className="mail flex gap-5 ">
                    <input type="email"
                        className='p-3 bg-white text-xl text-black focus:outline-none rounded-sm md:w-80'
                        placeholder='Enter Email'
                    />
                    <button className='cursor-pointer md:px-14 px-8 md:text-xl py-2 md:py-4 bg-black text-white rounded-xl'>Norify Me</button>
                </div>
                <p className='md:text-xl'>We care about the protection of your data. Read our
                <br /> 
                    <a href="#" className='text-black'>Privacy policy.</a>
                </p>

            </div>
        </div>
    )
}

export default NewsLetter
