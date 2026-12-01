# IA en la educación · Mapa mental interactivo

Mapa mental del **Grupo 2** sobre el uso de la inteligencia artificial en la educación. Responde cinco preguntas de investigación a partir de las lecturas de clase y de cinco informes generados con [Consensus](https://consensus.app) (350 artículos científicos incluidos).

🔗 **Ver el mapa:** https://mapa-mental-ia-educacion.vercel.app

## Cómo usarlo

- **Clic** en el centro o en una pregunta para desplegar sus ideas; clic en una idea para ver el detalle y las referencias.
- **Presentar** recorre el mapa paso a paso (flechas ← → para avanzar, Esc para salir).
- **Referencias** muestra la bibliografía completa; cada cita abre su DOI.
- Arrastra para moverte, rueda o pellizco para hacer zoom. Funciona en computador y celular, en modo claro u oscuro.

## Estructura

```
index.html        Página del mapa
favicon.svg       Ícono de la pestaña (mini mapa con los colores de P1–P5)
css/styles.css    Estilos
js/app.js         Lógica del mapa (layout, cámara, panel, presentación)
js/data.js        Contenido: preguntas, ideas, temas y referencias
js/data-v2.js     Ajustes de contenido de la versión 2
fuentes/          Informes Consensus (P1–P5) y ejercicio de clase en PDF
```

Sitio estático en HTML, CSS y JavaScript puro, sin dependencias ni paso de compilación. Para verlo en local basta con abrir `index.html` en el navegador.
