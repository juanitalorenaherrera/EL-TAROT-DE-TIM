# Corrección de cartas

Las imágenes de las ocho cartas se incorporaron como archivos SVG locales dentro de `public/cards/` para evitar fallos de carga por dependencias externas.

`TarotCardDisplay.js` y `ReadingSection.js` ahora utilizan rutas locales como `/cards/magician.svg` y `/cards/strength.svg`.

El build de producción volvió a compilar correctamente con `npm run build`.

En el navegador se verificó que las cuatro cartas de la sección `Arcanos Mayores` aparecen con `complete: true`, dimensiones naturales de 100x150 y sin cartas rotas. No quedan URLs de Wikimedia para las imágenes de cartas.

Las imágenes remotas de fase lunar y símbolos zodiacales aún pertenecen a otros componentes y no son las cartas que estaban fallando.
