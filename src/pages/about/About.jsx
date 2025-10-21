import React from 'react'
import Experiences from '../home/Experiences'
import AboutBackgroundImg from '../../assets/about-background.jpg'

function About() {
    return (
          <div className="min-h-screen">
      
      <div
        className="w-full h-[400px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${AboutBackgroundImg})` }}
      >
        <h1 className="text-5xl font-bold">About Us</h1>
      </div>

      
      <Experiences />
    </div>
    )
}

export default About
