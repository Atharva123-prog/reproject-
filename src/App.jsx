import React, { useRef } from 'react';

function App() {
  const sliderRef = useRef(null);

  return (
    <div className="max-w-[1440px] mx-auto font-sans text-[#292E3D]">

      {/* HEADER */}
      <header className="flex justify-between items-center h-[80px] px-7 md:px-[112px]">
        <div className="text-2xl font-bold text-[#2947A9]">⚛️TheBox</div>
        <nav className="flex flex-wrap">
          <a href="#home" className="ml-8 last:text-[#F9995D] text-[#14171F]">Home</a>
          <a href="#about" className="ml-8 last:text-[#F9995D] text-[#14171F]">About Us</a>
          <a href="#services" className="ml-8 last:text-[#F9995D] text-[#14171F]">Services</a>
          <a href="#projects" className="ml-8 last:text-[#F9995D] text-[#14171F]">Projects</a>
          <a href="#contact" className="ml-8 last:text-[#F9995D] text-[#14171F]">Contact Us</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative h-[646px] bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e')] bg-center bg-cover">
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 to-transparent/70"></div>
        <h1 className="absolute left-7 md:left-[112px] top-[220px] text-4xl md:text-6xl font-semibold">
          Building things<br />is our mission.
        </h1>
        <div className="absolute right-0 bottom-10 w-[416px] bg-[#3559C7] text-white p-6 text-center">
          <h3>Feature Projects</h3>
          <p>The National University of <br /> Architecture</p>
        </div>
      </section>

      {/* REPUTATION */}
      <section className="px-7 md:px-[112px] py-20">
        <h2 className="text-3xl md:text-4xl text-center mb-10">Our Reputation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="border border-gray-300 p-6">
            <h3>🎧Best Services</h3>
            <p className="italic">Nullam senectus porttitor in eget.Hey there how are you?</p>
          </div>
          <div className="border border-gray-300 p-6">
            <h3>🎧Best Teams</h3>
            <p className="italic">Cursus semper tellus volutpat aliquet.How is the weather today?</p>
          </div>
          <div className="border border-gray-300 p-6">
            <h3>🎧Best Designs</h3>
            <p className="italic">Ultricies at ipsum nunc, tristique.Are you feeling okay?</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative px-7 md:px-[112px] py-20">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/e/ed/Elon_Musk_Royal_Society.jpg"
          className="w-full max-w-[902px] h-[800px] object-cover"
        />
        <div className="absolute right-0 md:right-[112px] top-[150px] w-full md:w-[488px] bg-[#2947A9] text-white p-10">
          <h2 className="text-2xl md:text-3xl mb-4">About Us</h2>
          <p>
            For more than 30 years we have been delivering world-class construction and we have built many everlasting relationships along the way.<br /><br />
            We have matured into a industry leader and trusted resource for those seeking quality ,innovation and realiablity when building itno the U.S.
          </p>
          <button className="mt-5 px-5 py-3 bg-white text-[#2947A9]">More on Our History</button>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#F6F8F7] px-7 md:px-[112px] py-20">
        <h2 className="text-3xl md:text-4xl text-center mb-10">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white h-[180px] flex flex-col items-center justify-center font-medium text-center">🏢<br />Construction</div>
          <div className="bg-[#2947A9] text-white h-[180px] flex flex-col items-center justify-center font-medium text-center">⚛️<br />Renovation</div>
          <div className="bg-white h-[180px] flex flex-col items-center justify-center font-medium text-center">🤝<br />Consultation</div>
          <div className="bg-[#2947A9] text-white h-[180px] flex flex-col items-center justify-center font-medium text-center">®️<br />Repair</div>
          <div className="bg-white h-[180px] flex flex-col items-center justify-center font-medium text-center">🏗️<br />Architecture</div>
          <div className="bg-[#2947A9] text-white h-[180px] flex flex-col items-center justify-center font-medium text-center">🛜<br />Electric</div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="flex flex-col md:flex-row gap-10 px-7 md:px-[112px] py-20">
        <div className="relative w-full md:w-1/2 h-[420px]">
          <div className="absolute top-10 left-8 w-[260px] bg-white p-6 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold text-[#292E3D]">123</h1>
            <p className="flex items-center gap-2 text-gray-500">
              <span className="w-[6px] h-[28px] bg-[#F9995D] inline-block"></span>Projects Completed
            </p>
          </div>
          <div className="absolute top-0 left-[260px] w-[260px] bg-white p-6 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold text-[#292E3D]">84</h1>
            <p className="flex items-center gap-2 text-gray-500">
              <span className="w-[6px] h-[28px] bg-[#F9995D] inline-block"></span>Happy Clients
            </p>
          </div>
          <div className="absolute top-[180px] left-[260px] w-[260px] bg-white p-6 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold text-[#292E3D]">37</h1>
            <p className="flex items-center gap-2 text-gray-500">
              <span className="w-[6px] h-[28px] bg-[#F9995D] inline-block"></span>Awards Win
            </p>
          </div>
          <div className="absolute top-[240px] left-8 w-[260px] bg-white p-6 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold text-[#292E3D]">30</h1>
            <p className="flex items-center gap-2 text-gray-500">
              <span className="w-[6px] h-[28px] bg-[#F9995D] inline-block"></span>Years in Business
            </p>
          </div>
        </div>
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl text-[#2947A9] mb-5">30 Years<br />Experience</h2>
          <p className="text-gray-600 mb-6">
            Our company has been the<br />
            leading provided construction<br />
            services to clients throughout<br />
            the USA since 1988.
          </p>
          <button className="px-7 py-3 bg-[#2947A9] text-white">Contact Us</button>
        </div>
      </section>

      {/* CONSULTATION */}
      <section id="consultation" className="relative h-[300px] bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd')] bg-center bg-cover text-white">
        <div className="absolute inset-0 bg-black/70"></div>
        <h2 className="absolute left-7 top-10 text-3xl md:text-4xl">
          Free consultation with exceptional quality
          <br />
          <span className="text-xl">Call now at : +84 1102 2703</span>
        </h2>
        <div className="absolute right-7 top-24 bg-white text-[#292E3D] px-5 py-3">
          GET YOUR CONSULTATION
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-7 md:px-[112px] py-20">
        <h2 className="text-3xl md:text-4xl text-center mb-10">Projects</h2>
        <div className="relative">
          <button className="absolute top-1/2 -left-16 w-10 h-10 bg-[#2947A9] text-white"
            onClick={() => sliderRef.current.scrollLeft -= 390}>‹</button>
          <div ref={sliderRef} className="flex gap-6 overflow-x-auto scroll-smooth">
            <div className="min-w-[360px] shadow-lg"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyVHOmVJvOSoirMht7yDxQi0ZZHW9chtnNFw&s" className="w-full h-[240px] object-cover"/></div>
            <div className="min-w-[360px] shadow-lg"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyVHOmVJvOSoirMht7yDxQi0ZZHW9chtnNFw&s" className="w-full h-[240px] object-cover"/></div>
            <div className="min-w-[360px] shadow-lg"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyVHOmVJvOSoirMht7yDxQi0ZZHW9chtnNFw&s" className="w-full h-[240px] object-cover"/></div>
            <div className="min-w-[360px] shadow-lg"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd" className="w-full h-[240px] object-cover"/></div>
          </div>
          <button className="absolute top-1/2 -right-16 w-10 h-10 bg-[#2947A9] text-white"
            onClick={() => sliderRef.current.scrollLeft += 390}>›</button>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-7 md:px-[112px] py-20 bg-[#F6F8F7]">
        <h2 className="text-3xl md:text-4xl text-center mb-4">What can we do for you?</h2>
        <p className="text-center mb-6">
          We are ready to work on a project of any complexity ,<br /> whether its commericial or residential
        </p>
        <form className="max-w-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          <input placeholder="Your Name *" className="p-3 border border-gray-300"/>
          <input placeholder="Email *" className="p-3 border border-gray-300"/>
          <input placeholder="Reason for contacting*" className="p-3 border border-gray-300"/>
          <input placeholder="Phone" className="p-3 border border-gray-300"/>
          <textarea placeholder="Message" className="p-3 border border-gray-300 md:col-span-2"></textarea>
          <button className="md:col-span-2 bg-[#2947A9] text-white p-3">Submit</button>
        </form>
        <h5 className="text-center mt-3">* indicates required field</h5>
      </section>

      {/* FOOTER */}
      <footer className="bg-white mt-20">
        <div className="flex flex-col md:flex-row justify-between px-7 md:px-[112px] py-12 gap-10">
          <div className="">
            <p><span className="font-semibold text-[#2947A9]">ADDRESS:</span> 6391 Elgin St. Celina, Delaware 10299</p>
            <p><span className="font-semibold text-[#2947A9]">PHONE:</span> +84 1102 2703</p>
            <p><span className="font-semibold text-[#2947A9]">EMAIL:</span> hello@thebox.com</p>
            <div className="mt-4 text-2xl text-[#2947A9]">⚛️ <strong>TheBox</strong></div>
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <p className="font-semibold text-[#2947A9] mb-2">NEWSLETTER:</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Your email here" className="p-3 border border-gray-300"/>
                <button className="bg-[#F9995D] text-white px-4 py-2">Subscribe</button>
              </div>
            </div>
            <div>
              <p className="font-semibold text-[#2947A9] mb-2">SOCIAL:</p>
              <div className="flex gap-4">
                <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#292E3D] text-white rounded-full">f</a>
                <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#292E3D] text-white rounded-full">in</a>
                <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#292E3D] text-white rounded-full">🐦</a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#2947A9] text-white text-sm px-7 md:px-[112px] py-3">
          TheBox Company © 2022. All Rights Reserved
        </div>
      </footer>

    </div>
  );
}

export default App;