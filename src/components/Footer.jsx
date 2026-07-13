import React from 'react';

function Footer() {
  return (
    <footer className="bg-[#111113] text-white pt-16 pb-8 border-t border-zinc-800">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* ================= BAGIAN UTAS: 4 KOLOM ================= */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Kolom 1: Logo & Nama Perusahaan */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {/* Ganti dengan komponen atau img logo Decranes lo */}
              <div className="w-20 h-20 flex items-center justify-center font-black text-xl italic text-white shadow-md">
                <img src="decranes-logo-2.png" alt="Logo" className="h-24 w-auto object-contain" />
              </div>
              <span className="text-2xl font-black tracking-wider text-white">DECRANES</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Your trusted partner for safe, reliable, and efficient lifting solutions across onshore and offshore industries.
            </p>
          </div>

          {/* Kolom 2: Office Info */}
          <div>
            <h4 className="text-md font-bold uppercase tracking-wider text-zinc-100 mb-4">Office</h4>
            <p className="text-xs text-zinc-400 leading-loose mb-3">
              Jl. Grand Depok City<br />
              Kota Depok, Indonesia
            </p>
            <div className="text-xs text-zinc-400 space-y-1">
              <p><span className="font-semibold text-zinc-300">Whatsapp :</span> +6281318007284</p>
              <p><span className="font-semibold text-zinc-300">email &nbsp;&nbsp;&nbsp;:</span> admin@decranesindonesia.co.id</p>
            </div>
          </div>

          {/* Kolom 3: Site Map / Links */}
          <div>
            <h4 className="text-md font-bold uppercase tracking-wider text-zinc-100 mb-4">Site Map</h4>
            <ul className="grid grid-cols-2 gap-2 text-xs text-zinc-400">
              <li><a href="#home" className="hover:text-red-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-red-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-red-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-red-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-red-500 transition-colors">Contact</a></li>
              <li><a href="#sustainability" className="hover:text-red-500 transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Kolom 4: Social Media */}
          <div>
            <h4 className="text-md font-bold uppercase tracking-wider text-zinc-100 mb-4">Social Media</h4>
            <div className="flex items-center gap-4 text-xl text-zinc-400">
              <a href="https://www.instagram.com/" className="hover:text-white transition-colors"><i className="ri-instagram-line"></i></a>
              <a href="#" className="hover:text-white transition-colors"><i className="ri-youtube-line"></i></a>
              <a href="#" className="hover:text-white transition-colors"><i className="ri-linkedin-box-line"></i></a>
              <a href="#" className="hover:text-white transition-colors"><i className="ri-facebook-box-line"></i></a>
              <a href="#" className="hover:text-white transition-colors"><i className="ri-tiktok-line"></i></a>
            </div>
          </div>

        </div>

        {/* Horizontal Line Break */}
        <hr className="border-zinc-800 my-6" />

        {/* ================= BAGIAN BAWAH: COPYRIGHT & BACK TO TOP ================= */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <p className="text-xs text-zinc-500 text-center md:text-left w-full md:w-auto">
            ©2026 PT Decranes Indonesia. All Rights Reserved.
          </p>

          {/* Tombol Back to Top bulat kuning/merah dipojok kanan bawah */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-red-500 hover:bg-red-300 text-zinc-950 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all md:absolute md:right-0 md:-top-2 hover:-translate-y-1"
            aria-label="Back to top"
          >
            <i className="ri-arrow-up-s-line text-xl font-bold"></i>
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;