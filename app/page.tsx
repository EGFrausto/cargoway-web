"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Mail, Phone, Instagram } from "lucide-react"

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="bg-white text-black">

      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 
        ${scrolled 
          ? "backdrop-blur-md bg-white/80 shadow-sm" 
          : "bg-white"}
      `}
      >
        <div className="max-w-7xl mx-auto px-6 h-14 flex justify-between items-center">

          <Image
            src="/logo-cargoway.png"
            alt="CargoWay"
            width={150}
            height={40}
            priority
            className="object-contain"
          />

          <a
            href="https://app.cargoway.com"
            className="group relative overflow-hidden bg-yellow-500 text-black font-semibold tracking-wider text-sm px-6 py-2 rounded-md transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">INICIAR SESIÓN</span>
            <span className="absolute inset-0 bg-yellow-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"></span>
          </a>

        </div>
      </nav>

      {/* ================= HERO VIDEO ================= */}
      <section className="relative h-screen w-full overflow-hidden">
        <video
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </section>

      {/* ================= QUIÉNES SOMOS ================= */}
      <section className="py-24 px-6 bg-gray-50 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold mb-6"
          >
            ¿Quiénes somos?
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-yellow-500 mx-auto mb-8 origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 leading-relaxed"
          >
            CargoWay desarrolla tecnología logística enfocada en control,
            visibilidad y supervisión en tiempo real.
          </motion.p>

        </div>
      </section>

      {/* ================= FOOTER COMPACTO ANIMADO ================= */}
      <footer className="bg-black text-white text-sm">

        <div className="max-w-7xl mx-auto px-6 py-4 grid md:grid-cols-3 gap-4 items-center">

          {/* MARCA */}
          <div className="flex items-center gap-4 group">

            <Image
              src="/logo-cargoway.png"
              alt="CargoWay"
              width={130}
              height={35}
              className="brightness-0 invert"
            />

            <div className="flex items-center gap-2">
              
              {/* Barra amarilla animada */}
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: 24 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="w-1 bg-yellow-500 rounded-full group-hover:bg-yellow-400 transition-all"
              />

              <p className="text-gray-400 text-xs group-hover:text-white transition">
                Control total en tiempo real.
              </p>

            </div>
          </div>

          {/* CONTACTO */}
          <div className="flex justify-center gap-6 text-gray-400 text-xs">

            <div className="flex items-center gap-2 group cursor-pointer transition">
              <Mail 
                size={14} 
                className="text-yellow-500 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300" 
              />
              <span className="group-hover:text-white transition">
                contacto@cargoway.com
              </span>
            </div>

            <div className="flex items-center gap-2 group cursor-pointer transition">
              <Phone 
                size={14} 
                className="text-yellow-500 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300" 
              />
              <span className="group-hover:text-white transition">
                +52 000 000 0000
              </span>
            </div>

          </div>

          {/* REDES */}
          <div className="flex justify-end">
            <div className="flex items-center gap-2 text-gray-400 text-xs group cursor-pointer transition">
              
              <Instagram 
                size={14} 
                className="text-yellow-500 group-hover:scale-125 group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.9)] transition-all duration-300" 
              />

              <span className="group-hover:text-white transition">
                Instagram
              </span>

            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 py-2 text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} CargoWay. Todos los derechos reservados.
        </div>

      </footer>

    </main>
  )
}
