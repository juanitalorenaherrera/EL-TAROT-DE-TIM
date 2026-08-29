import React from 'react';

const AboutSection = () => {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-10">¿Quiénes Somos?</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Somos una organización sin fines de lucro dedicada a mejorar las condiciones de vida
              y promover los derechos humanos de las personas en prisión. Creemos firmemente en la
              segunda oportunidad y en el potencial de cada individuo para reintegrarse positivamente
              a la sociedad.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nuestra labor se centra en programas educativos, de capacitación laboral, apoyo psicológico
              y asistencia legal, buscando construir un futuro más justo y equitativo para todos.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1518709408076-d626541e9699?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Ayuda Humanitaria"
              className="rounded-xl shadow-2xl max-w-full h-auto transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;