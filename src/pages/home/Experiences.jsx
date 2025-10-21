import React from 'react'
import IndorImg from '../../assets/IndorImg1.png'
import Button from '../../components/Button'

function Experiences() {
    return (
        <section className='my-30 max-w-screen-2xl container mx-auto py-6 px-4'>
           <div className='flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8'>
            <div className='md:w-1/2 md:h-[541px]'>
               <img src={IndorImg} alt="" className="w-full h-full"/>
            </div>
            <div className='md:w-1/2 mx-auto'>
               <h3 className="text-primary text-lg font-semibold uppercase mb-4">Experience</h3>
               <h1 className='text-4xl font-bold mb-4'>We Provide You The <br /> Best Experience</h1>
               <p className='text-black dark:text-white mb-5 lg:w-2/3 '>You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
               <Button text="More Info" />
            </div>
           </div>
        </section>
    )
}

export default Experiences
