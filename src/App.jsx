import DataImage from "./data";
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import library style AOS
import CounterItem from "./components/CounterItem"; // Sesuaikan path file-nya


function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Durasi animasi (dalam milidetik), 1000 = 1 detik
      once: true,     // Animasi cuma jalan sekali pas di-scroll (ga bakal ngulang pas di-scroll ke atas lagi)
      offset: 100,    // Jarak (pixel) pemicu animasi muncul dari bawah layar
    });
  }, []);
  
  return (
    <>
    {/* <div 
      className="w-full min-h-full scale-x-[-1] bg-no-repeat bg-zinc-900"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(24,24,27,0.65), rgba(24,24,27,0.85)), url('/assets/cranes-bg-image-new.JPG')`,
        backgroundSize: '100% auto', // Lebar mentok 100% kanan-kiri, tinggi auto ngikutin proporsi gambar & konten
        backgroundPosition: 'top center' // Nempel ke atas dan rata tengah
      }}
      > */}
      
      {/* Hero Section */}
      <div div className="w-full min-h-full mt-32 flex flex-col justify-between">
        <div className="container mx-auto px-10 min-h-full">
          <div className="hero grid md:grid-cols-2 items-center xl:gap-0 gap-6 grid-cols-1">
            <div>
              <div data-aos="fade-up" data-aos-delay="0" className="flex items-center gap-3 mb-6 backdrop-blur-md border border-white/10 w-fit p-4 rounded-3xl">
                {/* <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" /> */}
                <p className="font-black text-red-500">Decranes - <span className="font-black text-white">Lifting Consulting</span></p>
              </div>
              <h1 data-aos="fade-up" data-aos-delay="200" className="text-6xl/tight font-bold mb-6">Lifting Solution Delivery <span className="text-red-500">Excellence</span></h1>
              <p data-aos="fade-up" data-aos-delay="400"className="text-md text-base/loose mb-6 opacity-90">
              With experienced teams, modern equipment, and a commitment to safety, we deliver every lift with precision and integrity.
              </p>
              <div data-aos="fade-up" data-aos-delay="600" className="flex items-center sm:gap-4 gap-2">
                <a href="#" className="text-red-500 font-bold bg-white p-4 rounded-3xl hover:bg-red-500 hover:text-white transition-all">
                  Get Started {/*<i className="ri-download-cloud-line ri-lg"></i> */}
                  </a>
                <a href="#" className="bg-red-500 font-bold p-4 rounded-3xl hover:bg-zinc-600 transition-all">
                  Our Services {/*<i className="ri-arrow-down-line ri-lg"></i>*/}</a> 
              </div>

            </div>
            <div className="flex md:justify-end justify-center w-full">
              <img 
                src={DataImage.HeroImage} 
                alt="Hero Image" 
                className="w-full max-w-[600px] h-[750px] object-contain" 
              />
            </div>
          </div>
        </div>
      </div>
    {/* </div> */}

    {/* about section */}
    <div className="about mt-32 py-10 mb-20 border-b border-gray-300 opacity-90 pb-20"> 
      <div className="container mx-auto px-20 flex flex-col md:flex-row justify-between items-start md:gap-16 gap-6">
        <h1 data-aos="fade-up" data-aos-delay="0"className="text-6xl/tight font-bold text-black md:w-1/2 w-full">Trusted by Big Companies</h1>
        <p data-aos="fade-up" data-aos-delay="200"className="mt-10 text-md text-base/loose text-gray-600 opacity-90 md:w-1/2 w-full"> 
          Our services has been used by many big companies in Indonesia, and we are proud to be a trusted partner in their lifting and rigging needs.
        </p> 
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
      
        {/* Kotak Logo 1 */}
        <div data-aos="fade-right" data-aos-delay="0" className="w-full max-w-[160px] mt-20 aspect-video bg-white/10 rounded-xl flex items-center justify-center p-4 hover:bg-white/15 transition-all">
          {/* Nanti ganti pake tag <img> lo, contoh: */}
          <img src="assets/companies/slb.png" alt="Company 1" className="max-h-20 max-w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-all" />
          {/* <span className="text-sm opacity-40 font-medium">Logo 1</span> */}
        </div>
        {/* Kotak Logo 2 */}
        <div data-aos="fade-right" data-aos-delay="200" className="w-full max-w-[160px] mt-20 aspect-video bg-white/10 rounded-xl flex items-center justify-center p-4 hover:bg-white/15 transition-all">
          {/* Nanti ganti pake tag <img> lo, contoh: */}
          <img src="assets/companies/pertamina.svg" alt="Company 2" className="max-h-20 max-w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-all" />
          {/* <span className="text-sm opacity-40 font-medium">Logo 1</span> */}
        </div>
        {/* Kotak Logo 3 */}
        <div data-aos="fade-right" data-aos-delay="400" className="w-full max-w-[160px] mt-20 aspect-video bg-white/10 rounded-xl flex items-center justify-center p-4 hover:bg-white/15 transition-all">
          {/* Nanti ganti pake tag <img> lo, contoh: */}
          <img src="assets/companies/bp.png" alt="Company 3" className="max-h-20 max-w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-all" />
          {/* <span className="text-sm opacity-40 font-medium">Logo 1</span> */}
        </div>
        {/* Kotak Logo 4 */}
        <div data-aos="fade-right" data-aos-delay="600" className="w-full max-w-[160px] mt-20 aspect-video bg-white/10 rounded-xl flex items-center justify-center p-4 hover:bg-white/15 transition-all">
          {/* Nanti ganti pake tag <img> lo, contoh: */}
          <img src="assets/companies/shell.png" alt="Company 4" className="max-h-20 max-w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-all" />
          {/* <span className="text-sm opacity-40 font-medium">Logo 1</span> */}
        </div>
      </div>
    </div>   



    {/* About Part 2 Section */}
    <div className="about-part2 mt-20 py-10">
      <div className="container mx-auto px-4">
        {/* ================= BAGIAN ATAS: GRID UTAMA ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
          
          {/* Sisi Kiri: Gambar Pekerja Terbuka */}
          <div className="flex justify-center md:justify-start">
            <img 
              src="/assets/lifting-operator.jpg" // Sesuaikan dengan path gambar lo nanti
              alt="Lifting Operation" 
              className="w-full max-w-[500px] aspect-square object-cover rounded-[40px] shadow-lg"
            />
          </div>

          {/* Sisi Kanan: Teks & Statistik */}
          <div>
            <span data-aos="fade-up" data-aos-delay="0" className="text-red-500 font-medium text-xl block mb-3">About Decranes</span>
            <h2 data-aos="fade-up" data-aos-delay="200" className="text-5xl font-bold mb-6 text-black">Your Trusted Partner</h2>
            <p data-aos="fade-up" data-aos-delay="400" className="text-base/loose opacity-90 text-gray-600 mb-10 max-w-[500px]">
              For safe, reliable, and efficient lifting solutions across onshore and offshore industries. 
              With experienced teams, modern equipment, and a commitment to safety, we deliver every lift with precision and integrity.
            </p>

            {/* Baris Statistik */}
            <div className="flex gap-12">
              <div>
                <h3 className="text-5xl font-black text-black mb-1">
                  <CounterItem endNumber={100}/><span className="text-red-500">+</span>
                </h3>
                <p className="text-md text-gray-600 opacity-90 font-medium">Clients</p>
              </div>
              <div>
                <h3 className="text-5xl font-black text-black mb-1">
                  <CounterItem endNumber={95}/><span className="text-red-500">%</span>
                </h3>
                <p className="text-md text-gray-600 opacity-90 font-medium">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BAGIAN BAWAH: 3 PILAR KARTU ================= */}
        {/* grid-cols-1 di mobile, md:grid-cols-3 di desktop */}
        <div className="grid grid-cols-1 mt-20 mb-20 md:grid-cols-3 gap-20">
            
          {/* Kartu 1: Integrity */}
          <div data-aos="fade-up" data-aos-delay="0" className="bg-red-500/5 border border-white/5 p-8 rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all hover:bg-red-500/10 hover:border-red-500/20 group relative overflow-hidden">
            <div>
              <h4 className="text-2xl font-bold mb-6 text-black">Integrity</h4>
              <p className="text-md/loose opacity-90 text-gray-600 group-hover:opacity-70 transition-all">
                  For safe, reliable, and efficient lifting solutions across onshore and offshore industries. 
                  With experienced teams, modern equipment, and a commitment to safety, we deliver every lift with precision and integrity.
              </p>
            </div>
            {/* Efek Garis Merah Tebal di Bawah Kartu */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600 rounded-b-[32px]"></div>
          </div>
          {/* Kartu 2: Precision */}
          <div data-aos="fade-up" data-aos-delay="200" className="bg-red-500/5 border border-white/5 p-8 rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all hover:bg-red-500/10 hover:border-red-500/20 group relative overflow-hidden">
            <div>
              <h4 className="text-2xl font-bold mb-6 text-black">Precision</h4>
              <p className="text-md/loose opacity-90 text-gray-600 group-hover:opacity-70 transition-all">
                  For safe, reliable, and efficient lifting solutions across onshore and offshore industries. 
                  With experienced teams, modern equipment, and a commitment to safety, we deliver every lift with precision and integrity.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600 rounded-b-[32px]"></div>
          </div>

          {/* Kartu 3: Safety */}
          <div data-aos="fade-up" data-aos-delay="400" className="bg-red-500/5 border border-white/5 p-8 rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all hover:bg-red-500/10 hover:border-red-500/20 group relative overflow-hidden">
            <div>
              <h4 className="text-2xl font-bold mb-6 text-black">Safety</h4>
              <p className="text-md/loose opacity-90 text-gray-600 group-hover:opacity-70 transition-all">
                  For safe, reliable, and efficient lifting solutions across onshore and offshore industries. 
                  With experienced teams, modern equipment, and a commitment to safety, we deliver every lift with precision and integrity.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600 rounded-b-[32px]"></div>
          </div>
        </div>
      </div>
    </div>

    {/* Lifting Services Section */}
    {/* Pakai bg-red-500/5 atau warna pink pastel soft sesuai background mockup lo */}
    <div className="services bg-[#FFF0F0] text-zinc-900 mt-20 py-24 rounded-[32px]">
      <div className="container mx-auto px-20">
        
        {/* ================= BAGIAN ATAS: TEKS UTAMA ================= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:gap-16 gap-6 mb-16">
          <div className="md:w-1/2 w-full">
            <span data-aos="fade-up" data-aos-delay="0"  className="text-red-500 font-bold text-xl block mb-3">Our Services</span>
            <h2 data-aos="fade-up" data-aos-delay="200" className="text-5xl font-black text-zinc-900 tracking-tight">Lifting Services</h2>
          </div>
          <p data-aos="fade-up" data-aos-delay="400" className="text-base/loose text-zinc-500 mt-10 md:w-1/2 w-full pt-2"> 
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        {/* ================= BAGIAN BAWAH: GRID KARTU SERVICES ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Kartu 1: Simulation */}
          <div data-aos="fade-up" data-aos-delay="0" className="bg-white p-6 rounded-[28px] border border-zinc-100 flex flex-col sm:flex-row gap-6 items-center relative overflow-hidden transition-all hover:shadow-md group">
            {/* Gambar Ilustrasi */}
            <div className="w-full sm:w-[160px] h-[120px] bg-zinc-50 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="/assets/tools/autocad.png" alt="Simulation" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
            </div>
            {/* Konten Teks */}
            <div className="flex-1 pr-6">
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Simulation</h3>
              <p className="text-xs/relaxed text-zinc-400">
                Rigging Arrangement Simulation<br />
                Lifting Appliances Simulation
              </p>
            </div>
            {/* Icon Pojok Kanan Atas */}
            <div className="absolute top-5 right-5 text-zinc-400 group-hover:text-red-500 transition-colors">
              <i className="ri-settings-line text-xl"></i> {/* Lo bisa ganti pake icon hook/crane remixicon atau svg asli lo */}
            </div>
            {/* Border tebal merah di bawah kartu */}
            <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-red-600"></div>
          </div>

          {/* Kartu 2: Lifting Plan (3D Simulation) */}
          <div data-aos="fade-up" data-aos-delay="0" className="bg-white p-6 rounded-[28px] border border-zinc-100 flex flex-col sm:flex-row gap-6 items-center relative overflow-hidden transition-all hover:shadow-md group">
            <div className="w-full sm:w-[160px] h-[120px] bg-zinc-50 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="/assets/tools/autocad.png" alt="Lifting Plan" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
            </div>
            <div className="flex-1 pr-6">
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Lifting Plan (3D Simulation)</h3>
              <p className="text-xs/relaxed text-zinc-400">
                Lifting Drawing<br />
                Lifting Calculation<br />
                Lifting Simulation
              </p>
            </div>
            <div className="absolute top-5 right-5 text-zinc-400 group-hover:text-red-500 transition-colors">
              <i className="ri-settings-line text-xl"></i>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-red-600"></div>
          </div>

          {/* Kartu 3: Masterclass Autodesk Inventor */}
          <div data-aos="fade-up" data-aos-delay="200" className="bg-white p-6 rounded-[28px] border border-zinc-100 flex flex-col sm:flex-row gap-6 items-center relative overflow-hidden transition-all hover:shadow-md group">
            <div className="w-full sm:w-[160px] h-[120px] bg-zinc-50 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="/assets/tools/autocad.png" alt="Autodesk Inventor" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
            </div>
            <div className="flex-1 pr-6">
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Masterclass Autodesk Inventor</h3>
              <p className="text-xs/relaxed text-zinc-400">Masterclass Autodesk</p>
            </div>
            <div className="absolute top-5 right-5 text-zinc-400 group-hover:text-red-500 transition-colors">
              <i className="ri-settings-line text-xl"></i>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-red-600"></div>
          </div>

          {/* Kartu 4: Rental Passenger Lift */}
          <div data-aos="fade-up" data-aos-delay="200" className="bg-white p-6 rounded-[28px] border border-zinc-100 flex flex-col sm:flex-row gap-6 items-center relative overflow-hidden transition-all hover:shadow-md group">
            <div className="w-full sm:w-[160px] h-[120px] bg-zinc-50 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="/assets/tools/autocad.png" alt="Rental Passenger Lift" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
            </div>
            <div className="flex-1 pr-6">
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Rental Passenger Lift</h3>
              <p className="text-xs/relaxed text-zinc-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            <div className="absolute top-5 right-5 text-zinc-400 group-hover:text-red-500 transition-colors">
              <i className="ri-settings-line text-xl"></i>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-red-600"></div>
          </div>
        </div>
      </div>
    </div>

    {/* Testimonial Section */}
    <div className="testimonials bg-white text-zinc-900 mt-20 mb-20 py-24">
      <div className="container mx-auto px-20">
        
        {/* ================= BAGIAN ATAS: TEKS UTAMA ================= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:gap-16 gap-6 mb-16">
          <div className="md:w-1/2 w-full">
            <span data-aos="fade-up" data-aos-delay="0" className="text-red-500 font-bold text-xl block mb-3">What they say about</span>
            <h2 data-aos="fade-up" data-aos-delay="200" className="text-5xl font-black text-zinc-900 tracking-tight leading-none">
              Working With<br />Decranes
            </h2>
          </div>
          <p data-aos="fade-up" data-aos-delay="400" className="text-base/loose text-zinc-500 md:w-1/2 w-full pt-20"> 
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* ================= BAGIAN BAWAH: 3 KARTU TESTIMONIAL ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          
          {/* Kartu Testi 1 */}
          <div data-aos="fade-right" data-aos-delay="0" className="bg-[#FFF0F0] p-8 rounded-[32px] flex flex-col justify-between min-h-[340px] relative overflow-hidden transition-all hover:shadow-md">
            <div>
              {/* Header Kartu: Foto & Nama */}
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" // Ganti pake path foto lokal lo nanti
                  alt="John Zenin" 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="text-lg font-bold text-zinc-900 leading-tight">John Zenin</h4>
                  <p className="text-xs text-zinc-400">CEO of PT ABC</p>
                </div>
              </div>

              {/* Rating Bintang */}
              <div className="flex items-center gap-1 text-red-500 mb-4">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>

              {/* Isi Review */}
              <p className="text-xs/relaxed text-zinc-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* List Merah di Bawah Kartu */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600"></div>
          </div>
          {/* Kartu Testi 2 */}
          <div data-aos="fade-right" data-aos-delay="200" className="bg-[#FFF0F0] p-8 rounded-[32px] flex flex-col justify-between min-h-[340px] relative overflow-hidden transition-all hover:shadow-md">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" 
                  alt="John Zenin" 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="text-lg font-bold text-zinc-900 leading-tight">John Zenin</h4>
                  <p className="text-xs text-zinc-400">CEO of PT ABC</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-red-500 mb-4">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>

              <p className="text-xs/relaxed text-zinc-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600"></div>
          </div>

          {/* Kartu Testi 3 */}
          <div data-aos="fade-right" data-aos-delay="400" className="bg-[#FFF0F0] p-8 rounded-[32px] flex flex-col justify-between min-h-[340px] relative overflow-hidden transition-all hover:shadow-md">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" 
                  alt="John Zenin" 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="text-lg font-bold text-zinc-900 leading-tight">John Zenin</h4>
                  <p className="text-xs text-zinc-400">CEO of PT ABC</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-red-500 mb-4">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>

              <p className="text-xs/relaxed text-zinc-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600"></div>  
            </div>

          </div>
      </div>
    </div>

    

    
    </>
  )
}

export default App
