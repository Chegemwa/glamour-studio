const IMAGES = {
  hero: "https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg",
  story: "https://images.pexels.com/photos/7750120/pexels-photo-7750120.jpeg",
  makeup: "https://images.pexels.com/photos/4684193/pexels-photo-4684193.png",
}

const services = [
  // Hair
  { category: "Hair", name: "Braiding (Cornrows)", desc: "1 hr 30 mins", price: "KSh 4,000" },
  { category: "Hair", name: "Full Weaving", desc: "1 hr 30 mins", price: "KSh 4,500" },
  { category: "Hair", name: "Silk Press", desc: "1 hr", price: "KSh 6,500" },
  { category: "Hair", name: "Hair Highlights", desc: "2 hrs", price: "KSh 8,000" },
  { category: "Hair", name: "Blow Dry & Brush", desc: "30 mins", price: "KSh 2,500" },
  { category: "Hair", name: "Natural Hair Treatment", desc: "2 hrs", price: "KSh 3,500" },
  // Nails
  { category: "Nails", name: "Manicure", desc: "30 mins", price: "KSh 1,200" },
  { category: "Nails", name: "Pedicure", desc: "1 hr", price: "KSh 1,800" },
  { category: "Nails", name: "Gel Manicure", desc: "45 mins", price: "KSh 3,000" },
  { category: "Nails", name: "Gel Pedicure", desc: "1 hr", price: "KSh 3,500" },
  { category: "Nails", name: "Nail Art", desc: "10 mins", price: "KSh 500" },
  { category: "Nails", name: "Mani-Pedi Gel", desc: "2 hrs", price: "KSh 5,500" },
  // Beauty
  { category: "Beauty", name: "Makeup", desc: "30 mins", price: "KSh 3,500" },
  { category: "Beauty", name: "Eyelash Extensions Classic", desc: "45 mins", price: "KSh 4,500" },
  { category: "Beauty", name: "Lash Lift", desc: "30 mins", price: "KSh 5,000" },
  { category: "Beauty", name: "Eyebrow Threading", desc: "10 mins", price: "KSh 500" },
  // Massage & Skin
  { category: "Massage & Skin", name: "Swedish Massage", desc: "1 hr", price: "KSh 6,500" },
  { category: "Massage & Skin", name: "Express Facial", desc: "30 mins", price: "KSh 3,500" },
  { category: "Massage & Skin", name: "Facial Lamelle", desc: "1 hr", price: "KSh 6,500" },
  { category: "Massage & Skin", name: "Body Scrub", desc: "1 hr", price: "KSh 6,500" },
]

function App() {
  return (
    <main className="bg-white min-h-screen text-gray-800 font-sans antialiased">
      {/* Nav - more elegant */}
      <nav className="fixed top-0 left-0 right-0 flex justify-between items-center px-6 md:px-16 py-5 bg-white/90 backdrop-blur-md shadow-sm z-20 transition-all">
        <span className="text-[#B5436A] font-serif text-2xl font-bold tracking-wide">Glamour Studio</span>
        <div className="hidden md:flex gap-10 text-sm font-medium text-gray-700">
          <a href="#services" className="hover:text-[#B5436A] transition-colors">Services</a>
          <a href="#about" className="hover:text-[#B5436A] transition-colors">About</a>
          <a href="#gallery" className="hover:text-[#B5436A] transition-colors">Gallery</a>
          <a href="#contact" className="hover:text-[#B5436A] transition-colors">Contact</a>
        </div>
        <a href="#contact" className="hidden md:block bg-[#B5436A] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#9c3459] transition shadow-md">Book Now</a>
        <button className="md:hidden text-gray-700 focus:outline-none">☰</button>
      </nav>

      {/* Hero */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center"
        style={{
          backgroundImage: `url(${IMAGES.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-4xl">
          <p className="text-pink-200 font-semibold text-sm uppercase tracking-[0.2em] mb-6">Kilimani, Nairobi</p>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight text-white drop-shadow-lg">
            Where Beauty <span className="text-pink-300">Meets Confidence</span>
          </h1>
          <p className="text-gray-100 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            Premium hair, nail, makeup and skincare services — tailored just for you.
          </p>
          <div className="flex gap-5 mt-10 flex-wrap justify-center">
            <a href="#services" className="bg-[#B5436A] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#9c3459] transition shadow-lg transform hover:scale-105">
              Explore Services
            </a>
            <a href="#contact" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white hover:text-[#B5436A] transition backdrop-blur-sm">
              Book Appointment
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 md:px-16 py-24 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-3 text-gray-800">Our Signature Services</h2>
          <p className="text-center text-gray-500 mb-14 max-w-2xl mx-auto">Luxury beauty treatments performed by certified experts</p>
          <div className="space-y-12">
            {["Hair", "Nails", "Beauty", "Massage & Skin"].map((category) => (
              <div key={category}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-px bg-[#B5436A]/40"></div>
                  <h3 className="text-xl font-bold text-[#B5436A] tracking-wide">{category}</h3>
                  <div className="flex-1 h-px bg-[#B5436A]/40"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {services.filter(s => s.category === category).map((service) => (
                    <div key={service.name} className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-pink-200 flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-800 group-hover:text-[#B5436A] transition">{service.name}</h4>
                        <p className="text-gray-400 text-sm mt-1 flex items-center gap-1">⏱ {service.desc}</p>
                      </div>
                      <span className="text-[#B5436A] font-bold text-base ml-4 whitespace-nowrap bg-pink-50 px-3 py-1 rounded-full">{service.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="#contact" className="inline-block bg-[#B5436A] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#9c3459] transition shadow-md">Book Your Look →</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 md:px-16 py-24 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <div className="relative">
              <img
                src={IMAGES.story}
                alt="Glamour Studio interior"
                className="rounded-2xl shadow-xl object-cover h-96 w-full"
              />
              <div className="absolute -bottom-5 -right-5 bg-[#B5436A] text-white p-4 rounded-xl shadow-lg hidden md:block">
                <p className="text-sm font-semibold">Since 2018</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-5 text-gray-800">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Glamour Studio has been Nairobi's go-to destination for premium beauty services since 2018. Located in the heart of Kilimani, our team of certified stylists and beauty professionals are dedicated to making every client feel their best.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Whether you're preparing for a wedding, a night out, or simply treating yourself — we've got you covered with personalized care and the finest products.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-[#B5436A] text-xl">💎</span>
              </div>
              <p className="text-gray-700 font-medium">"Confidence starts with self-care"</p>
            </div>
            <p className="text-[#B5436A] font-semibold mt-6">📍 Kilimani, Nairobi</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="px-6 md:px-16 py-24 bg-pink-50/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-3 text-gray-800">Our Work</h2>
          <p className="text-center text-gray-500 mb-12">Real transformations, real confidence</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group">
                <img
                  src={i % 2 === 0 ? IMAGES.makeup : IMAGES.story}
                  alt="Gallery"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact - Centered WhatsApp part */}
      <section id="contact" className="px-6 md:px-16 py-24 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 text-gray-800">Book an Appointment</h2>
          <p className="text-gray-500 mb-10">Reserve your spot – we'll confirm within 2 hours</p>
          
          <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-8 shadow-xl border border-pink-100">
            {/* Contact info - centered list */}
            <div className="space-y-4 mb-8 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="text-[#B5436A] text-lg">📍</span>
                <span className="text-gray-700">Kilimani, Nairobi, Kenya</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <span className="text-[#B5436A] text-lg">🕐</span>
                <span className="text-gray-700">Mon–Sat: 8:00 AM – 7:00 PM</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <span className="text-[#B5436A] text-lg">📞</span>
                <span className="text-gray-700">+254 700 000 000</span>
              </div>
            </div>

            {/* WhatsApp button - fully centered */}
            <div className="text-center">
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noreferrer"
                className="inline-block w-full max-w-xs bg-[#25D366] text-white font-semibold py-3 rounded-full text-center hover:bg-[#20bd5a] transition shadow-md"
              >
                💬 Book on WhatsApp
              </a>
              <p className="text-xs text-gray-400 mt-3">Or call us directly – we're happy to help</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center text-sm">
        <div className="max-w-6xl mx-auto px-6">
          <p className="font-serif text-xl text-white mb-3">Glamour Studio</p>
          <p>© 2026 Glamour Studio — Kilimani, Nairobi. All rights reserved.</p>
          <p className="mt-2 text-xs">Designed with 💖 for beauty and confidence.</p>
        </div>
      </footer>
    </main>
  )
}

export default App