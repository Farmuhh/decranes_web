import React, { useState } from 'react';

function WorkingForm() {
  // 1. State untuk menampung seluruh data input dari form
  const [formData, setFormData] = useState({
    companyName: '',
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    message: ''
  });

  // 2. State untuk handle status loading & notifikasi sukses/gagal nanti
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. Fungsi untuk mendeteksi perubahan ketikan di setiap kolom input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // 4. Fungsi saat tombol 'Send Message' diklik
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Sementara kita console.log dulu buat mastiin datanya ketangkap semua
    console.log("Data Form Siap Dikirim:", formData);
    
    // Simulasi loading kirim email 2 detik
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Terima kasih! Permintaan kerja sama Anda telah terekam (Integrasi email di step selanjutnya).");
    }, 2000);
  };

  return (
    <div className="w-full min-h-screen bg-zinc-50 pt-28 pb-16 text-zinc-900">
      <div className="container mx-auto px-4 max-w-3xl">
        
        {/* ================= HEADER HALAMAN ================= */}
        <div className="text-center mb-10">
          <span className="text-red-500 font-bold text-sm uppercase tracking-wider">Partnership</span>
          <h1 className="text-4xl font-black text-zinc-900 mt-2 mb-4">Working With Us</h1>
          <p className="text-zinc-500 text-sm max-w-md mx-auto leading-relaxed">
            Silakan isi formulir di bawah ini untuk mengajukan permintaan kerja sama operasional lifting atau consulting bersama tim ahli Decranes.
          </p>
        </div>

        {/* ================= KONTEN FORM UTAMA ================= */}
        <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-sm border border-zinc-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Grid 2 Kolom untuk Data Instansi/Personal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Kolom Nama Perusahaan */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-700">Company Name</label>
                <input 
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. PT. Angin Ribut"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Kolom Nama Lengkap Kontak */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-700">Contact Person Name</label>
                <input 
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Grid 2 Kolom untuk Kontak Media */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Kolom Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-700">Corporate Email</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. johndoe@company.com"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Kolom Nomor Telepon/WhatsApp */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-700">Phone / WhatsApp Number</label>
                <input 
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 08123456789"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Dropdown Pilihan Kategori Layanan */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-700">Required Service</label>
              <select 
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:bg-white transition-all text-zinc-600"
                required
              >
                <option value="" disabled>-- Select Service Needed --</option>
                <option value="Simulation">Simulation & Rigging Arrangement</option>
                <option value="Lifting Plan">Lifting Plan (3D Simulation)</option>
                <option value="Masterclass">Masterclass Autodesk Inventor</option>
                <option value="Rental">Rental Passenger Lift</option>
                <option value="Other">Other Consulting/Inquiry</option>
              </select>
            </div>

            {/* Textarea Detail Pesan Kebutuhan */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-700">Project Description / Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Jelaskan secara ringkas detail berat muatan, lokasi proyek, atau info pelatihan yang Anda butuhkan..."
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:bg-white transition-all resize-none"
                required
              ></textarea>
            </div>

            {/* Tombol Kirim / Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl text-white font-bold transition-all flex items-center justify-center gap-2 ${
                isSubmitting ? 'bg-zinc-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 active:scale-[0.99]'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending Request...
                </>
              ) : (
                <>
                  <i className="ri-send-plane-fill text-lg"></i> Send Cooperation Request
                </>
              )}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default WorkingForm;