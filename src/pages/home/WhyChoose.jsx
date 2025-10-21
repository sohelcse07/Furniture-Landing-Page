import React from 'react'
import Button from '../../components/Button'

function WhyChoose() {
    return (
        <section className='max-w-screen-2xl container mx-auto py-6 px-4'>
            <div className='grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6 my-24 items-center gap-8 md:gap-12 text-left '>
                <div>
                    <h2 className='text-4xl font-bold mb-4'>Why Choose <br /> Us</h2>
                </div>
                <div className=''>
                    <h3 className='text-2xl font-semibold mb-3'>Luxury facilities</h3>
                    <p className='text-base mb-2'>The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.</p>
                    <Button text="More Info" />
                </div>
                <div>
                    <h3 className='text-2xl font-semibold mb-3'>Affordable Price</h3>
                    <p className='text-base mb-2'>You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.</p>
                    <Button text="More Info" />
                </div>
                <div>
                    <h3 className='text-2xl font-semibold mb-3'>Many Choices</h3>
                    <p className='text-base mb-2'>We provide many unique work space choices so that you can choose the workspace to your liking.</p>
                    <Button text="More Info" />
                </div>
            </div>
        </section>
    )
}

export default WhyChoose
