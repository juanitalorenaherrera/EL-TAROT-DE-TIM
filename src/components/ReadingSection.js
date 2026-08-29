import React, { useState } from 'react';

const ReadingSection = () => {
  const [selectedCard, setSelectedCard] = useState(null);
  const cards = [
    { name: 'El Mago', meaning: 'Iniciativa, poder, habilidad, manifestación.', image: '/cards/magician.svg' },
    { name: 'La Sacerdotisa', meaning: 'Intuición, misterio, sabiduría oculta, subconsciente.', image: '/cards/high-priestess.svg' },
    { name: 'La Emperatriz', meaning: 'Fertilidad, creatividad, abundancia, naturaleza.', image: '/cards/empress.svg' },
    { name: 'El Emperador', meaning: 'Autoridad, estructura, control, estabilidad.', image: '/cards/emperor.svg' },
    { name: 'El Sumo Sacerdote', meaning: 'Tradición, guía espiritual, conformidad, moralidad.', image: '/cards/hierophant.svg' },
    { name: 'Los Enamorados', meaning: 'Elecciones, relaciones, valores, alineación.', image: '/cards/lovers.svg' },
    { name: 'El Carro', meaning: 'Victoria, control, determinación, fuerza de voluntad.', image: '/cards/chariot.svg' },
    { name: 'La Fuerza', meaning: 'Coraje, compasión, autocontrol, paciencia.', image: '/cards/strength.svg' },
  ];

  const drawCard = () => {
    const randomIndex = Math.floor(Math.random() * cards.length);
    setSelectedCard(cards[randomIndex]);
  };

  return (
    <section className="bg-gray-800 py-16 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-500 mb-10">Tu Lectura del Día</h2>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          Concéntrate en tu pregunta o intención y haz clic en el botón para revelar tu carta del día.
        </p>
        <button
          onClick={drawCard}
          className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-3 px-8 rounded-full text-lg shadow-lg transform transition-all duration-300 hover:scale-105 mb-10"
        >
          Revelar Mi Carta
        </button>

        {selectedCard && (
          <div className="bg-gray-900 p-8 rounded-xl shadow-2xl border border-yellow-600 max-w-md mx-auto animate-fade-in">
            <h3 className="text-3xl font-bold text-yellow-500 mb-4">{selectedCard.name}</h3>
            <img src={selectedCard.image} alt={selectedCard.name} className="w-full h-80 object-cover rounded-lg mb-6 border-2 border-yellow-500" />
            <p className="text-gray-200 text-xl font-serif">{selectedCard.meaning}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReadingSection;