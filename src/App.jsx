
import React from 'react'

const phone = "923259114340"

const services = [
  {
    title: "Electrical Installation & Maintenance",
    description: "Professional electrical installation, inspection and maintenance for homes and commercial buildings."
  },
  {
    title: "Solar System Installation",
    description: "Solar panel installation and energy solutions for residential and commercial properties."
  },
  {
    title: "UPS Installation & Maintenance",
    description: "UPS installation, troubleshooting and maintenance to support reliable backup power."
  },
  {
    title: "Complete Electrical Wiring",
    description: "Electrical wiring solutions for new buildings, homes, offices and commercial spaces."
  },
  {
    title: "Commercial Plaza Electrical Work",
    description: "Electrical installation and maintenance solutions for commercial plazas and buildings."
  },
  {
    title: "Electrical Fault Finding & Repair",
    description: "Identification and repair of common electrical faults and power issues."
  },
  {
    title: "Electrical Panels & Distribution Systems",
    description: "Electrical panel installation and power distribution system solutions."
  },
  {
    title: "Residential & Commercial Electrical Solutions",
    description: "Electrical services for residential properties, offices and commercial spaces in Peshawar."
  }
]

function App() {
  return (
    <div className="min-h-screen bg-[#080f1e] text-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080f1e]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold">
            MOHAMMAD <span className="text-orange-500">IBRAR.</span>
          </h1>


          <div className="hidden gap-7 text-sm md:flex">
            <a href="#home" className="hover:text-orange-500">Home</a>
            <a href="#about" className="hover:text-orange-500">About</a>
            <a href="#projects" className="hover:text-orange-500">
              Projects
            </a>
            <a href="#services" className="hover:text-orange-500">Services</a>
            <a href="#contact" className="hover:text-orange-500">Contact</a>
          </div>

          <a href={`https://wa.me/${phone}`}
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-bold hover:bg-orange-600">
            WhatsApp
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="mb-5 font-semibold uppercase tracking-[4px] text-orange-500">
            Electrical & Solar Solutions
          </p>

          <h2 className="text-5xl font-extrabold leading-tight md:text-6xl">
            Mohammad Ibrar
            <span className="block text-orange-500">
              Electrical Engineer
            </span>
            & Solar Specialist in Peshawar
          </h2>



          <div className="mt-12 flex flex-wrap gap-4">
            <a href={`https://wa.me/${phone}`}
              className="rounded-lg bg-orange-500 px-7 py-4 font-bold hover:bg-orange-600">
              Get In Touch →
            </a>
            <a href="#services"
              className="rounded-lg border border-white/20 px-7 py-4 font-bold hover:bg-white/10">
              Our Services
            </a>
          </div>



        </div>


        <div className="flex justify-center">
          <div className="profile-card w-full max-w-md p-6 text-center">
            <img
              src="/profile.jpeg"
              alt="Mohammad Ibrar"
              className="profile-photo mx-auto h-56 w-56 rounded-full border-4 border-orange-500 object-cover"
            />

            <h3 className="mt-7 text-3xl font-bold">
              Mohammad Ibrar
            </h3>

            <p className="mt-2 text-orange-400">
              Electrical Engineer
            </p>

          </div>
        </div>

      </section>

      {/* About */}
      <section id="about" className="bg-[#101a2c] px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-bold uppercase tracking-widest text-orange-500">About Me</p>
          <h2 className="mt-4 text-4xl font-bold">Meet Mohammad Ibrar</h2>
          <p className="mx-auto mt-7 max-w-3xl leading-8 text-gray-400">
            Mohammad Ibrar is an Electrical Engineer and Solar System
            Specialist based in Peshawar, Pakistan. With 5+ years of
            experience, he provides residential and commercial electrical
            services, including solar panel installation, electrical wiring,
            UPS installation, maintenance, electrical panel installation,
            and electrical fault finding and repair.
            His goal is to provide reliable and efficient electrical
            solutions for homes and businesses in Peshawar.
          </p>
        </div>
      </section>
      {/* Experience & Stats */}
      <section className="bg-[#101a2c] px-6 py-14">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">

          <div className="rounded-2xl border border-orange-500/30 bg-white/5 p-8 text-center transition hover:border-orange-500">
            <h3 className="text-5xl font-extrabold text-orange-500">
              05+
            </h3>
            <p className="mt-3 text-lg font-bold text-white">
              Years of Experience
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Professional Electrical Work
            </p>
          </div>

          <div className="rounded-2xl border border-orange-500/30 bg-white/5 p-8 text-center transition hover:border-orange-500">
            <h3 className="text-5xl font-extrabold text-orange-500">
              08
            </h3>
            <p className="mt-3 text-lg font-bold text-white">
              Professional Services
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Electrical & Solar Solutions
            </p>
          </div>

        </div>
      </section>

      {/* Our Projects */}
      <section id="projects" className="bg-[#080f1e] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-orange-500">
              My Recent Work
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Our Projects
            </h2>

            <p className="mt-4 text-gray-400">
              Electrical and Solar Installation Projects
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {/* Project 1 */}
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101a2c] transition duration-300 hover:-translate-y-2 hover:border-orange-500">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600"
                alt="Solar Panel Installation"
                className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="p-6">
                <p className="text-sm text-orange-500">Project 01</p>
                <h3 className="mt-2 text-lg font-bold">Solar Installation</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Solar energy system installation solutions.
                </p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101a2c] transition duration-300 hover:-translate-y-2 hover:border-orange-500">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600"
                alt="Electrical Wiring"
                className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="p-6">
                <p className="text-sm text-orange-500">Project 02</p>
                <h3 className="mt-2 text-lg font-bold">Electrical Wiring</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Residential and commercial wiring solutions.
                </p>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101a2c] transition duration-300 hover:-translate-y-2 hover:border-orange-500">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
                alt="Electrical Equipment"
                className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="p-6">
                <p className="text-sm text-orange-500">Project 03</p>
                <h3 className="mt-2 text-lg font-bold">UPS Installation</h3>
                <p className="mt-2 text-sm text-gray-400">
                  UPS installation and maintenance solutions.
                </p>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101a2c] transition duration-300 hover:-translate-y-2 hover:border-orange-500">
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600"
                alt="Electrical Power Distribution"
                className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="p-6">
                <p className="text-sm text-orange-500">Project 04</p>
                <h3 className="mt-2 text-lg font-bold">Electrical Panels</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Electrical panels and distribution systems.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-orange-500">What I Do</p>
          <h2 className="mt-4 text-4xl font-bold">Professional Services</h2>
          <p className="mt-4 text-gray-400">Electrical and energy solutions for every space.</p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div key={service}
              className="rounded-2xl border border-white/10 bg-[#101a2c] p-7 transition hover:-translate-y-2 hover:border-orange-500">
              <div className="mb-6 text-3xl text-orange-500">⚡</div>
              <span className="text-sm font-bold text-orange-500">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-bold leading-7">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {service.description}
              </p>
              <a href={`https://wa.me/${phone}`}
                className="mt-5 inline-block text-sm text-orange-400 hover:text-orange-300">
                Contact for service →
              </a>
            </div>
          ))}
        </div>
      </section>


      {/* Location Section */}
      <section className="bg-[#101a2c] px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-bold uppercase tracking-widest text-orange-500">
            Our Location
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Electrical & Solar Services in Peshawar
          </h2>
          <p className="mt-3 text-orange-400">
            Serving Residential & Commercial Customers in Peshawar.
          </p>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#080f1e] p-8">
            <div className="text-4xl">📍</div>

            <h3 className="mt-4 text-xl font-bold">
              Mohammad Ibrar
            </h3>

            <p className="mt-3 leading-7 text-gray-400">
              Near TKR, Safaid Dheri, Peshawar,
              Khyber Pakhtunkhwa, Pakistan
            </p>
          </div>
        </div>
      </section>


      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-[#101a2c] p-10 text-center">
          <p className="font-bold uppercase tracking-widest text-orange-500">Contact Me</p>
          <h2 className="mt-4 text-4xl font-bold">Let's Work Together</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Looking for a reliable Electrical Engineer in Peshawar?
            Contact Mohammad Ibrar for electrical installation,
            solar system solutions, UPS maintenance and wiring
            services for residential and commercial properties.
          </p>

          <p className="mt-8 text-lg font-bold">03259114340</p>


          <a href={`https://wa.me/${phone}?text=${encodeURIComponent("Assalamualaikum, I need your electrical services.")}`}
            className="mt-8 inline-block rounded-xl bg-green-600 px-8 py-4 font-bold hover:bg-green-700">
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <h3 className="font-bold">MOHAMMAD <span className="text-orange-500">IBRAR.</span></h3>
        <p className="mt-3 text-sm text-gray-500">
          © 2026 Mohammad Ibrar. All Rights Reserved.
        </p>
      </footer>

    </div>
  )
}

export default App
