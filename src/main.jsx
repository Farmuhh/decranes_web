import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom' // Pastikan ketiiga ini di-import
import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar.jsx'

import Footer from './components/Footer.jsx'
import WorkingForm from './WorkingForm.jsx'

import 'remixicon/fonts/remixicon.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        
        {/* ================= 1. HALAMAN UTAMA (LANDING PAGE) ================= */}
        {/* Tampilan di rute ini akan 100% persis sama seperti kode asli lo (Screenshot 1) */}
        <Route 
          path="/" 
          element={
            <div 
              className="w-full min-h-screen bg-no-repeat"
              style={{ 
                backgroundImage: `url('/assets/cranes-bg-image.jpg')`,
                backgroundSize: '100% auto', 
                backgroundPosition: 'top center' 
              }}
            >
              <div className="container mx-auto px-4">
                <Navbar />
                <App />
              </div>
              <Footer />
            </div>
          } 
        />
        
        {/* ================= 2. HALAMAN FORM KERJA SAMA ================= */}
        {/* Halaman ini bersih, menggunakan background bawaan dari WorkingForm */}
        <Route 
          path="/work-with-us" 
          element={
            <div className="w-full min-h-screen bg-zinc-50 flex flex-col justify-between">
              {/* Kita panggil Navbar di sini agar form-nya tetap punya navigasi */}
              <Navbar />
              <div className="container mx-auto px-4">
                 
                <WorkingForm />
              </div>
              <Footer />
            </div>
          } 
        />

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)