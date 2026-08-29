import React from 'react';

const HeroSection = ({ setCurrentPage }) => {
  return (
    <section className="relative bg-cover bg-center text-white py-20 px-4" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518709408076-d626541e9699?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")' }}>
      <div className="absolute inset-0 bg-black opacity-70"></div>
      <div className="relative container mx-auto text-center z-10">
        <h2 className="text-5xl font-extrabold mb-6 leading-tight text-yellow-500 drop-shadow-lg">
          El Velo del Futuro se Desvela
        </h2>
        <p className="text-xl mb-8 max-w-3xl mx-auto font-serif">
          Descubre los secretos que el destino tiene para ti a través de la sabiduría ancestral del Tarot y la influencia astral.
        </p>
        <button
          onClick={() => setCurrentPage('lectura')}
          className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-3 px-8 rounded-full text-lg shadow-lg transform transition-all duration-300 hover:scale-105"
        >
          Inicia Tu Lectura Personal
        </button>
      </div>
    </section>
  );
};

export default HeroSection;