import React, { useState } from 'react';

const LunarPhaseCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  const [lunarPhase, setLunarPhase] = useState(null);

  const calculateLunarPhase = (dateString) => {
    const birth = new Date(dateString);
    if (isNaN(birth.getTime())) {
      setLunarPhase({ name: 'Fecha inválida', description: 'Por favor, introduce una fecha válida.' });
      return;
    }

    // Fecha de referencia de una luna nueva (2000-01-06 18:14 UTC)
    const newMoonRef = new Date('2000-01-06T18:14:00Z');
    const lunarCycleDays = 29.530588; // Duración promedio de un ciclo lunar

    const diffTime = Math.abs(birth.getTime() - newMoonRef.getTime());
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    const phaseIndex = diffDays % lunarCycleDays;

    let phaseName = '';
    let phaseDescription = '';
    let phaseImage = '';

    if (phaseIndex >= 0 && phaseIndex < 1.84566) {
      phaseName = 'Luna Nueva';
      phaseDescription = 'Un momento de nuevos comienzos, introspección y siembra de intenciones.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/New_Moon.png/120px-New_Moon.png';
    } else if (phaseIndex >= 1.84566 && phaseIndex < 5.53699) {
      phaseName = 'Luna Creciente (Creciente Cóncava)';
      phaseDescription = 'Tiempo para establecer bases, planificar y nutrir tus proyectos.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Waxing_Crescent_Moon.png/120px-Waxing_Crescent_Moon.png';
    } else if (phaseIndex >= 5.53699 && phaseIndex < 9.22831) {
      phaseName = 'Cuarto Creciente';
      phaseDescription = 'Momento de acción, superar obstáculos y tomar decisiones importantes.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/First_Quarter_Moon.png/120px-First_Quarter_Moon.png';
    } else if (phaseIndex >= 9.22831 && phaseIndex < 12.91963) {
      phaseName = 'Luna Gibosa Creciente';
      phaseDescription = 'Perfeccionamiento, ajuste de planes y preparación para la plenitud.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Waxing_Gibbous_Moon.png/120px-Waxing_Gibbous_Moon.png';
    } else if (phaseIndex >= 12.91963 && phaseIndex < 16.61096) {
      phaseName = 'Luna Llena';
      phaseDescription = 'Culminación, manifestación, celebración y liberación de lo que ya no sirve.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Full_Moon.png/120px-Full_Moon.png';
    } else if (phaseIndex >= 16.61096 && phaseIndex < 20.30228) {
      phaseName = 'Luna Gibosa Menguante';
      phaseDescription = 'Reflexión, gratitud y preparación para soltar lo que ya no necesitas.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Waning_Gibbous_Moon.png/120px-Waning_Gibbous_Moon.png';
    } else if (phaseIndex >= 20.30228 && phaseIndex < 23.99361) {
      phaseName = 'Cuarto Menguante';
      phaseDescription = 'Liberación, limpieza y desapego de viejos patrones o situaciones.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Last_Quarter_Moon.png/120px-Last_Quarter_Moon.png';
    } else { // phaseIndex >= 23.99361 && phaseIndex < 29.530588
      phaseName = 'Luna Menguante (Menguante Cóncava)';
      phaseDescription = 'Descanso, introspección profunda y preparación para un nuevo ciclo.';
      phaseImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Waning_Crescent_Moon.png/120px-Waning_Crescent_Moon.png';
    }

    setLunarPhase({ name: phaseName, description: phaseDescription, image: phaseImage });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    calculateLunarPhase(birthDate);
  };

  return (
    <section className="bg-gray-800 py-16 px-4">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold text-yellow-500 mb-10">Tu Fase Lunar de Nacimiento</h2>
        <p className="text-lg text-gray-300 mb-8">
          Introduce tu fecha de nacimiento para descubrir la fase lunar que te acompañó al nacer y su significado.
        </p>
        <form onSubmit={handleSubmit} className="bg-gray-900 p-8 rounded-xl shadow-2xl border border-yellow-700">
          <div className="mb-6">
            <label htmlFor="birthDate" className="block text-gray-300 text-lg font-semibold mb-2">
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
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
            Calcular Fase Lunar
          </button>
        </form>

        {lunarPhase && (
          <div className="bg-gray-900 p-8 rounded-xl shadow-2xl border border-yellow-600 max-w-md mx-auto mt-10 animate-fade-in">
            <h3 className="text-3xl font-bold text-yellow-500 mb-4">{lunarPhase.name}</h3>
            {lunarPhase.image && (
              <img src={lunarPhase.image} alt={lunarPhase.name} className="w-32 h-32 mx-auto mb-6 rounded-full border-2 border-yellow-500" />
            )}
            <p className="text-gray-200 text-xl font-serif">{lunarPhase.description}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LunarPhaseCalculator;