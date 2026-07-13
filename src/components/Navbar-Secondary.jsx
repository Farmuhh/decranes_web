import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [active, setActive] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 150) {
                setActive(true);
            } else {
                setActive(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="navbar py-7 flex items-center justify-between">
            <div className="logo flex items-center gap-3">
                <img src="decranes-logo-2.png" alt="Logo" className="h-24 w-auto object-contain" />
                <Link to="/">
                    <h1 className="text-5xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white cursor-pointer">DECRANES</h1>
                </Link>
            </div>
            <ul className={`menu flex items-center md:ml-auto sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:translate-x-0 md:opacity-100 bg-white/30 
                backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transition-none ${active ? 'top-0 opacity-100' : '-top-10 opacity-0'}`}>
                <li>
                    <Link to="/" className="sm:text-lg text-base font-medium hover:text-red-500">Home</Link>
                </li>
                <li>
                    <a href="/#about" className="sm:text-lg text-base font-medium hover:text-red-500">About</a>
                </li>
                <li>
                    <a href="/#services" className="sm:text-lg text-base font-medium hover:text-red-500">Services</a>
                </li>
                <li>
                    <a href="#" className="sm:text-lg text-base font-medium hover:text-red-500">Gallery</a>
                </li>
                <li>
                    <Link to="/work-with-us" className="bg-red-500 font-bold p-4 rounded-3xl hover:bg-zinc-600 transition-all">Work With Us</Link>
                </li>
            </ul>
        </div>
    )
}

export default NavbarSecondary