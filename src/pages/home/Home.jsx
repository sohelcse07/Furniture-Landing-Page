import React from 'react'
import Hero from './Hero'
import WhyChoose from './WhyChoose'
import Products from '../shop/Products'
import Experiences from './Experiences'
import Materials from './Materials'
import Testimonials from './Testimonials'

function Home() {
    return (
        <>
        <Hero />
        <WhyChoose />
        <Products headline="Best Selling Products" />
        <Experiences />
        <Materials />
        <Testimonials />
        </>
    )
}

export default Home
