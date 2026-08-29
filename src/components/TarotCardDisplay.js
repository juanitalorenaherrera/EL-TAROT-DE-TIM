import React from 'react';

const TarotCardDisplay = () => {
  const cards = [
    { name: 'El Mago', description: 'Iniciativa, poder, habilidad.', image: '/cards/magician.svg' },
    { name: 'La Sacerdotisa', description: 'Intuición, misterio, sabiduría oculta.', image: '/cards/high-priestess.svg' },
    { name: 'La Emperatriz', description: 'Fertilidad, creatividad, abundancia.', image: '/cards/empress.svg' },
    { name: 'El Emperador', description: 'Autoridad, estructura, control.', image: '/cards/emperor.svg' },
  ];

  return (
    <section className="bg-gray-900 py-16 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-500 mb-10">Arcanos Mayores</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-yellow-700 transform hover:scale-105 transition-transform duration-300">
              <img src={card.image} alt={card.name} className="w-full h-64 object-cover rounded-lg mb-4 border-2 border-yellow-500" />
              <h3 className="text-2xl font-semibold text-yellow-500 mb-2">{card.name}</h3>
              <p className="text-gray-300 text-md">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TarotCardDisplay;