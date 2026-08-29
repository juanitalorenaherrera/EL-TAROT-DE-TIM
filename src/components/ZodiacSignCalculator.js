import React, { useState } from 'react';

const ZodiacSignCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  const [zodiacSign, setZodiacSign] = useState(null);

  const calculateZodiacSign = (dateString) => {
    const birth = new Date(dateString);
    if (isNaN(birth.getTime())) {
      setZodiacSign({ name: 'Fecha inválida', description: 'Por favor, introduce una fecha válida.' });
      return;
    }

    const day = birth.getDate();
    const month = birth.getMonth() + 1; // Enero es 0

    let signName = '';
    let signDescription = '';
    let signImage = '';

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
      signName = 'Aries';
      signDescription = 'Valiente, enérgico, impulsivo y pionero. Liderazgo natural.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Aries_symbol.svg/100px-Aries_symbol.svg.png';
    } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
      signName = 'Tauro';
      signDescription = 'Estable, paciente, sensual y terco. Amante de la comodidad.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Taurus_symbol.svg/100px-Taurus_symbol.svg.png';
    } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
      signName = 'Géminis';
      signDescription = 'Comunicativo, adaptable, curioso y dual. Mente ágil.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Gemini_symbol.svg/100px-Gemini_symbol.svg.png';
    } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
      signName = 'Cáncer';
      signDescription = 'Emocional, protector, intuitivo y hogareño. Muy sensible.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Cancer_symbol.svg/100px-Cancer_symbol.svg.png';
    } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
      signName = 'Leo';
      signDescription = 'Generoso, creativo, dominante y leal. Necesita ser el centro de atención.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Leo_symbol.svg/100px-Leo_symbol.svg.png';
    } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
      signName = 'Virgo';
      signDescription = 'Analítico, práctico, trabajador y perfeccionista. Detallista.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Virgo_symbol.svg/100px-Virgo_symbol.svg.png';
    } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
      signName = 'Libra';
      signDescription = 'Equilibrado, justo, sociable y diplomático. Busca la armonía.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Libra_symbol.svg/100px-Libra_symbol.svg.png';
    } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
      signName = 'Escorpio';
      signDescription = 'Intenso, apasionado, misterioso y determinado. Profundo.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Scorpio_symbol.svg/100px-Scorpio_symbol.svg.png';
    } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
      signName = 'Sagitario';
      signDescription = 'Optimista, aventurero, honesto y filosófico. Amante de la libertad.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Sagittarius_symbol.svg/100px-Sagittarius_symbol.svg.png';
    } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
      signName = 'Capricornio';
      signDescription = 'Disciplinado, ambicioso, responsable y práctico. Orientado a metas.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Capricorn_symbol.svg/100px-Capricorn_symbol.svg.png';
    } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
      signName = 'Acuario';
      signDescription = 'Original, independiente, humanitario y excéntrico. Visionario.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Aquarius_symbol.svg/100px-Aquarius_symbol.svg.png';
    } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
      signName = 'Piscis';
      signDescription = 'Compasivo, artístico, soñador y empático. Muy intuitivo.';
      signImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Pisces_symbol.svg/100px-Pisces_symbol.svg.png';
    } else {
      signName = 'Fecha inválida';
      signDescription = 'Por favor, introduce una fecha válida.';
      signImage = '';
    }

    setZodiacSign({ name: signName, description: signDescription, image: signImage });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    calculateZodiacSign(birthDate);
  };

  return (
    <section className="bg-gray-900 py-16 px-4">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold text-yellow-500 mb-10">Tu Signo Zodiacal</h2>
        <p className="text-lg text-gray-300 mb-8">
          Introduce tu fecha de nacimiento para descubrir tu signo zodiacal y sus características principales.
        </p>
        <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl shadow-2xl border border-yellow-700">
          <div className="mb-6">
            <label htmlFor="birthDateZodiac" className="block text-gray-300 text-lg font-semibold mb-2">
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              id="birthDateZodiac"
              name="birthDateZodiac"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full px-5 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 text-lg bg-gray-700 text-white"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-4 px-6 rounded-lg text-xl shadow-lg transform transition-all duration-300 hover:scale-105"
          >
            Calcular Signo Zodiacal
          </button>
        </form>

        {zodiacSign && (
          <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border border-yellow-600 max-w-md mx-auto mt-10 animate-fade-in">
            <h3 className="text-3xl font-bold text-yellow-500 mb-4">{zodiacSign.name}</h3>
            {zodiacSign.image && (
              <img src={zodiacSign.image} alt={zodiacSign.name} className="w-32 h-32 mx-auto mb-6" />
            )}
            <p className="text-gray-200 text-xl font-serif">{zodiacSign.description}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ZodiacSignCalculator;