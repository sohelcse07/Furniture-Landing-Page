import React from 'react'
import Experiences from '../home/Experiences'
import ContactBackgroundImg from '../../assets/contact-background.jpg'

function Contact() {
    return (
          <div className="min-h-screen">
      
      <div
        className="w-full h-[400px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${ContactBackgroundImg})` }}
      >
        <h1 className="text-5xl font-bold">Contact</h1>
      </div>

      
      <Experiences />
    </div>
    )
}

export default Contact
