import React from 'react'
import Mat1 from '../../assets/Material-1.jpg'
import Mat2 from '../../assets/Material-2.jpg'
import Mat3 from '../../assets/Material-3.jpg'
import Button from '../../components/Button'

function Materials() {
    return (
        <section className='my-30 max-w-screen-2xl container mx-auto py-6 px-4'>
           <div className='flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8'>
            <div className='md:w-1/2 mx-auto'>
               <h3 className="text-primary text-lg font-semibold uppercase mb-4">Materials</h3>
               <h1 className='text-4xl font-bold mb-4 lg:w-1/2'>Very Serious Materials For Making Furniture</h1>
               <p className='text-black dark:text-white mb-5 lg:w-1/2 '>Because panto was very serious about designing furniture for our environment, using a very expensive and famous capital but at a relatively low price</p>
               <Button text="More Info" />
            </div>

            
            <div className='md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center'>
               <div className=''>
            <img src={Mat1} alt="" className='w-56 h-56 origin-top-left  rounded-2xl mb-6' />
            <img src={Mat2} alt="" className='w-56 h-80 origin-top-left rounded-2xl mt-5' />
        </div>
        <div className='md:col-span-2 col-span-1'>
        <img src={Mat3} alt="" className='w-full md:h-[541px]w-[629px] h-96 origin-top-left rounded-[20px] mb-10' />
        </div>
            </div>
           </div>
        </section>
    )
}

export default Materials
