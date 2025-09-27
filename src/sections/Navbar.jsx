import React, {useState} from 'react'
import {navLinks} from "../constants/index.js";

const Navbar = () => {

    const NavItems = () => {
        return (
            <ul className="flex flex-col items-center gap-4 sm:flex-row md:gap-6 relative z-20">
                {navLinks.map(({id, ref,href, name}) => (
                    <li key={id}
                        className="font-sans hover:text-white text-neutral-400 max-sm:hover:bf-black-500 max-sm:w-full max-sm:rounded-md py-2 max-sm:px-5"
                        ref={ref}>
                        <a href={href} className="nav-li_a" onClick={() => {
                        }}>{name}</a>
                    </li>
                ))}

            </ul>
        )
    }

    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen((prevIsOpen) => !prevIsOpen);

    return (
        <header className=" fixed top-0 left-0 right-0 z-50 bg-black/90 text-white">

            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center py-5 mx-auto c-space">

                    <a href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">
                        Burak
                    </a>
                    <button
                        className="cursor-pointer  text-neutral-400 hover:text-white focus:outline-none sm:hidden flex "
                        aria-label="Toggle menu" onClick={toggleMenu}>
                        <img className="2-6 h-6" src={isOpen ? "assets/close.svg" : "assets/menu.svg"} alt="toggle"/>
                    </button>
                    <nav className=" sm:flex hidden space-x-10">
                        <NavItems/>
                    </nav>
                </div>
            </div>

            <div className={`nav-sidebar ${isOpen ? 'max-h-screen': 'max-h-0'}`}>
                <nav className="p-5">
                    <NavItems/>
                </nav>
            </div>
        </header>
    )
}
export default Navbar
