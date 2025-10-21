import React from 'react'
import bannerImg from '../../assets/banner.jpg'
import { FaSearch } from "react-icons/fa";

function Hero() {
    return (
        <section style={{ backgroundImage: `url(${bannerImg})` }} className='h-screen bg-cover bg-center text-white relative'>
            <div className='md:pt-44 pt-24 px-2 text-center space-y-6 mx-auto md:w-1/2'>
                <h1 className='text-4xl lg:text-6xl font-medium lg:leading-tight leading-snug'>Make your interior more<br />minimalistic & modern</h1>
                <p className='text-2xl font-normal lg:w-1/2 mx-auto'>Turn your room with panto into a lot more minimalist and modern with ease and speed</p>
                <div className='relative inline-block z-20 mt-8'>
                    <input type="text" placeholder='Search furniture' className='w-full md:w-80 px-6 py-2 bg-white/25 placeholder:text-white rounded-full border border-gray-300 focus:outline-none  ' />
                    <div  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-primary rounded-full cursor-pointer ">
                             <FaSearch />
                    </div>

                    

                    
                   
                </div>
                <div className='absolute inset-x-0 bottom-0 h-3/4 -mb-2 bg-gradient-to-t from-white via-transparent to-transparent blur-sm'>
                </div>
            </div>

        </section>
    )
}

export default Hero
