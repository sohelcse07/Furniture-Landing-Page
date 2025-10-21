import React from 'react'
import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBagShopping } from "react-icons/fa6";
import { FaBars } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";

const navItems = [
    { path: "/", label: "Furniture" },
    { path: "/shop", label: "Shop" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
]

const NavItems = ({toggleMenu}) => {
    return(
        <ul className='flex flex-col md:flex-row items-center md:space-x-8 gap-8'>
            {navItems.map((item, index) => (
                <li key={index} onClick={toggleMenu}>
                    <NavLink to={item.path} className={({isActive}) =>
                     isActive
                      ? "text-primary font-bold" : ""}>{item.label}</NavLink>
                </li>
            ))}
        </ul>
    )
}

function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    return (
        <header className={`fixed top-0 left-0 right-0 z-10 transition duration-300 ease-in-out  ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent text-white'}`}>
            <nav className='max-w-screen-2xl container mx-auto flex items-center justify-between py-6 px-4'>
                <div>
                    <Link to="/" className="font-bold">Logo</Link>
                </div>
                  <div onClick={toggleMenu} className='md:hidden text-xl cursor-pointer hover:text-primary'>
                    {
                        isMenuOpen ? null : <FaBars />
                    }
                  </div>
                <div className='hidden md:flex'>
                    <NavItems />
                </div>
                <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
                    <div className='absolute top-4 right-4 text-xl cursor-pointer' onClick={toggleMenu}>
                        <FaTimes/>
                    </div>
                    <NavItems toggleMenu={toggleMenu}/>
                </div>
                <div className='hidden md:block cursor-pointer relative'>
                    <FaBagShopping className='text-xl' />
                    <sup className='absolute -top-3 -right-3 bg-primary text-white w-5 h-5 rounded-full flex items-center justify-center text-xs'>
                        0
                    </sup>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
