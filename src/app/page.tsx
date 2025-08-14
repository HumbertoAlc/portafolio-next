"use client";

import { useRef } from "react";

export default function HomePage() {
  const proyectosRef = useRef<HTMLElement>(null);
  const sobreRef = useRef<HTMLElement>(null);
  const contactoRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans">
      {/* Navbar interna con scroll */}
      <nav className="fixed top-0 w-full bg-white shadow z-50 flex justify-between items-center px-6 py-4">
        <div className="font-bold text-xl">Humberto.DEV</div>
        <div className="flex gap-6 text-sm">
          <button onClick={() => scrollTo(proyectosRef)} className="hover:underline">
            Proyectos
          </button>
          <button onClick={() => scrollTo(sobreRef)} className="hover:underline">
            Sobre mí
          </button>
          <button onClick={() => scrollTo(contactoRef)} className="hover:underline">
            Contáctame
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-white pt-24">
        <h1 className="text-5xl font-bold mb-4 text-brand">Hola, soy Humberto</h1>
        <p className="text-lg text-gray-600 mb-6">
          UX/UI Designer & Full Stack Developer
        </p>
        <button
          onClick={() => scrollTo(contactoRef)}
          className="bg-accent text-white px-6 py-3 rounded-xl font-medium hover:bg-accent/90 transition"
        >
          Hablemos de tu proyecto
        </button>
      </section>

      {/* Skills */}
      <section className="py-16 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-10">Mis habilidades</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">UX/UI Design</h3>
            <p>Creación de interfaces intuitivas y centradas en el usuario.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">Front-End Development</h3>
            <p>React, Next.js, Tailwind y componentes accesibles.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">Back-End Development</h3>
            <p>Node.js, Prisma, bases de datos y APIs escalables.</p>
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section ref={proyectosRef} className="py-16">
        <h2 className="text-3xl font-semibold text-center mb-10">Proyectos Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
            <img src="/placeholder-proyecto.jpg" alt="Proyecto 1" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2">Proyecto 1</h3>
              <p className="text-gray-600 text-sm">Breve descripción del proyecto.</p>
            </div>
          </div>
          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
            <img src="/placeholder-proyecto.jpg" alt="Proyecto 2" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2">Proyecto 2</h3>
              <p className="text-gray-600 text-sm">Breve descripción del proyecto.</p>
            </div>
          </div>
          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
            <img src="/placeholder-proyecto.jpg" alt="Proyecto 3" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2">Proyecto 3</h3>
              <p className="text-gray-600 text-sm">Breve descripción del proyecto.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre mí */}
      <section ref={sobreRef} className="py-16 bg-gray-200">
        <h2 className="text-3xl font-semibold text-center mb-10">Sobre mí</h2>
        <div className="max-w-4xl mx-auto text-center px-6">
          <p className="text-gray-700">
            Soy diseñador UX/UI y desarrollador full stack con experiencia creando experiencias digitales centradas en el usuario y soluciones escalables.
          </p>
        </div>
      </section>

      {/* Contacto */}
      <section ref={contactoRef} className="py-16 bg-gray-100 flex justify-center items-center">
        <div className="w-full max-w-xl">
          <h2 className="text-3xl font-bold mb-6 text-center">Contáctame</h2>
          <form className="flex flex-col gap-4">
            <input type="text" name="name" placeholder="Nombre" className="border p-3 rounded" />
            <input type="email" name="email" placeholder="Email" className="border p-3 rounded" />
            <textarea name="message" placeholder="Mensaje" className="border p-3 rounded h-32"></textarea>
            <button
              type="submit"
              className="bg-accent text-white py-3 rounded font-medium hover:bg-accent/90 transition"
            >
              Enviar
            </button>
          </form>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-brand text-white text-center">
        <h2 className="text-3xl font-semibold mb-4">¿Quieres trabajar conmigo?</h2>
        <button
          onClick={() => scrollTo(contactoRef)}
          className="bg-accent text-white px-6 py-3 rounded-xl font-medium hover:bg-accent/90 transition"
        >
          Contáctame
        </button>
      </section>
    </div>
  );
}
