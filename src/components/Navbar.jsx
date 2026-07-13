import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    // 1. State bawaan lo untuk handle menu pas scroll di mobile
    const [active, setActive] = useState(false);
    
    // 2. Ambil data URL aktif saat ini untuk deteksi halaman
    const location = useLocation();
    const isHomePage = location.pathname === '/';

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
        /* 3. LOGIC BACKGROUND DI SINI:
           - Jika di Home (isHomePage true) -> Tetap kosong/transparan sesuai kode awal lo.
           - Jika BUKAN di Home (Halaman Form) -> Langsung ganti ke bg-zinc-900 solid dengan padding yang disesuaikan.
        */
        <div className={`navbar py-10 px-20 flex items-center  justify-between w-full ${
            isHomePage 
                ? '' 
                : 'bg-zinc-900 px-6 border border-zinc-800 text-white shadow-md'
        }`}>
            <div className="logo flex items-center gap-3">
                <img src="decranes-logo-2.png" alt="Logo" className="h-24 w-auto object-contain" />
                <Link to="/">
                    <h1 className="text-5xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white cursor-pointer">DECRANES</h1>
                </Link>
            </div>
            
            {/* Class menu bawaan lo tetap aman menggunakan state `active` */}
            <ul className={`menu flex items-center md:ml-auto sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:translate-x-0 md:opacity-100 bg-white/30 
                backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transition-none ${active ? 'top-0 opacity-100' : '-top-10 opacity-0'}`}>
                <li>
                    <Link to="/" className="sm:text-lg text-base font-medium hover:text-red-500 text-white">Home</Link>
                </li>
                <li>
                    <a href="/#about" className="sm:text-lg text-base font-medium hover:text-red-500 text-white">About</a>
                </li>
                <li>
                    <a href="/#services" className="sm:text-lg text-base font-medium hover:text-red-500 text-white">Services</a>
                </li>
                <li>
                    <a href="#" className="sm:text-lg text-base font-medium hover:text-red-500 text-white">Gallery</a>
                </li>
                <li>
                    <Link to="/work-with-us" className="bg-red-500 font-bold p-4 rounded-3xl hover:bg-zinc-600 transition-all text-white">Work With Us</Link>
                </li>
            </ul>
        </div>
    )
}

export default Navbar