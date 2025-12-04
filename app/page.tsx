/** @format */

import Image from "next/image";
import { Phone, Mail, Linkedin, Github } from "lucide-react";
const PROJECTS = [
  {
    title: "FutbolifyApp",
    desc: "red social mostrar videos, interaccionar, explorar etc.. hbjuguy buhguy bhuuguh uguyg",
    tags: ["React"],
    link: "#",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Futbolify",
    desc: "Generador de imágenes y frases de fútbol con IA bhuyu bhub buyb buh hbuh hb buhbiu hub.",
    tags: ["React", "API"],
    link: "#",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Pozi",
    desc: "sistema pos.",
    tags: ["React"],
    link: "#",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Xuchitutut Website",
    desc: "Landing minimalista para marca artesanal ghhsjbxkhjxs bjbjk jhshjbjs jhsbjs.",
    tags: ["Next.js", "Tailwind"],
    link: "#",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen flex justify-center">
      {/* 🔹 ÚNICO contenedor para toda la página */}
      <div className="w-full max-w-7xl px-5 sm:px-8 flex flex-col">
        {/* NAVBAR */}
        <header className="flex h-14 items-center justify-between">
          <nav className="hidden sm:flex gap-6 text-sm">
            <a href="#projects" className="hover:text-slate-500">
              Proyectos
            </a>
            <a href="#about" className="hover:text-slate-500">
              Sobre mí
            </a>
            <a href="#experience" className="hover:text-slate-500">
              Experiencia
            </a>
          </nav>
        </header>
        <section id="about" className="section md:mt-28">
          <div
            className="
    container 
    grid gap-12 
    md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] 
    items-start
  "
          >
            {/* ——— TEXTO (AHORA MÁS RECOGIDO) ——— */}
            <div className="md:col-span-1 max-w-svw">
              <p className="md:text-4xl text-3xl font-semibold">
                Pedro Vasquez
              </p>

              <p className="p mt-4 leading-relaxed text-xs md:text-sm ">
                Soy desarrollador <strong>fullstack</strong> de El Salvador con
                experiencia en
                <strong> React, Next.js, Tailwind, TypeScript</strong> en el
                frontend, y<strong> NestJS, MongoDB y Apollo Server</strong> en
                el backend. Me enfoco en UX, performance y código limpio. He
                trabajado con integraciones de APIs, GraphQL y despliegues
                optimizados en Vercel.
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-xs md:text-sm">
                <li className="card">⚡ SPA/SSR con React & Next.js</li>
                <li className="card">🎨 UI limpia con Tailwind</li>
                <li className="card">🚀 Deploy en Vercel</li>
                <li className="card">🔌 Integraciones con APIs y GraphQL</li>
                <li className="card">🗄️ Backend con NestJS & MongoDB</li>
                <li className="card">📦 Apollo Server & Apollo Client</li>
              </ul>
            </div>

            {/* ——— AVATAR + ICONOS (CENTRADOS EN COLUMNA) ——— */}
            <div className="flex flex-col items-center md:items-center gap-5">
              {/* Avatar */}
              <div className="h-48 w-48 overflow-hidden rounded-full shadow-lg">
                <Image
                  src="/perfil.png"
                  alt="Avatar"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Iconos */}
              <div className="flex gap-6 text-2xl justify-center">
                {[
                  {
                    icon: <Phone size={22} strokeWidth={1.7} />,
                    link: "tel:+50369930769",
                  },
                  {
                    icon: <Mail size={22} strokeWidth={1.7} />,
                    link: "mailto:pvasquez9944@gmail.com",
                  },
                  {
                    icon: <Linkedin size={22} strokeWidth={1.7} />,
                    link: "https://www.linkedin.com/in/tuusuario/",
                  },
                  {
                    icon: <Github size={22} strokeWidth={1.7} />,
                    link: "https://github.com/AlexanDer2876",
                  },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    className="
              p-3 rounded-full 
              bg-slate-800 text-slate-300
              dark:bg-slate-800 dark:text-slate-300
              shadow-sm
              hover:bg-slate-700 dark:hover:bg-slate-700
              hover:shadow-md 
              transition duration-300 ease-out hover:scale-105
            "
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/*  */}
        <section id="projects" className="mt-28  rounded-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-slate-800 dark:text-white">
            Proyectos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="rounded-xl  group p-2 overflow-hidden transition hover:scale-[1.01]
             border-[1px] border-b-red-200 dark:border-b-emerald-200 "
              >
                <Image
                  src={p.img}
                  alt={p.title}
                  width={1200}
                  height={800}
                  className="w-full h-44 sm:h-40 md:h-48 lg:h-40 object-cover rounded-xl"
                />

                <div className="p-4 md:p-5">
                  <h3 className="font-semibold text-lg md:text-xl text-gray-900 dark:text-white">
                    {p.title}
                  </h3>

                  <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm md:text-base line-clamp-3">
                    {p.desc}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs md:text-sm px-2 py-1 rounded-md bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="mt-28  rounded-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-slate-800 dark:text-white">
            Experiencia
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="rounded-xl  group p-2 overflow-hidden transition hover:scale-[1.01]
             border-[1px] border-b-red-200 dark:border-b-emerald-200 "
              >
                <Image
                  src={p.img}
                  alt={p.title}
                  width={1200}
                  height={800}
                  className="w-full h-44 sm:h-40 md:h-48 lg:h-40 object-cover rounded-xl"
                />

                <div className="p-4 md:p-5">
                  <h3 className="font-semibold text-lg md:text-xl text-gray-900 dark:text-white">
                    {p.title}
                  </h3>

                  <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm md:text-base line-clamp-3">
                    {p.desc}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs md:text-sm px-2 py-1 rounded-md bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SOBRE MÍ */}
      </div>
    </main>
  );
}
