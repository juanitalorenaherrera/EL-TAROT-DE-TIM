# El Tarot Astral de Tim

Aplicación web en React con una experiencia de tarot simbólico, carta del día, calculador de fase lunar, signo zodiacal y formulario de contacto demostrativo.

## Ejecutar localmente

Necesitas Node.js instalado. Desde la carpeta raíz del proyecto ejecuta:

```bash
npm install
npm start
```

Para crear la versión de producción:

```bash
npm run build
```

El resultado se genera en la carpeta `build`.

## Publicar gratis en GitHub y Vercel

Crea un repositorio nuevo en GitHub y sube el contenido de esta carpeta completa. El archivo `package.json` debe quedar en la raíz del repositorio.

En Vercel selecciona **Add New Project**, importa el repositorio de GitHub y deja que detecte **Create React App**. Si solicita configuración manual, utiliza `npm run build` como comando de compilación y `build` como directorio de salida. No necesitas comprar un dominio: Vercel asignará una dirección gratuita con formato `nombre-del-proyecto.vercel.app`.

## Tasas y contenido

La carta diaria, la fase lunar y el signo zodiacal se calculan en el navegador. Las imágenes de las cartas están incluidas localmente en `public/cards/`, por lo que ya no dependen de Wikimedia y cargan correctamente en Vercel. El fondo del hero y algunos símbolos de fase lunar o zodiaco todavía usan URLs externas.

El formulario de contacto es demostrativo: muestra una confirmación local, pero todavía no envía correos. Para recibir mensajes reales habría que conectarlo a un servicio de formularios o a una función backend.

## Nota de uso

Las lecturas son contenido simbólico y de entretenimiento. No deben interpretarse como asesoramiento médico, legal, financiero o como predicciones garantizadas.
