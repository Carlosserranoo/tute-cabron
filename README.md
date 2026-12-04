# Tute Cabrón
Prototipo web estático para 3 o 4 participantes contra bots. Sin dependencias ni costes de servidor. Ejecutar `python -m http.server 8000` en esta carpeta y abrir http://localhost:8000. Pruebas: `node test.mjs`.

## Reglas
Variante inspirada en https://www.ludoteka.com/juegos/tute-cabron/reglas y https://es.wikipedia.org/wiki/Tute_cabr%C3%B3n . Sin triunfo inicial, cantes en mesa, 10 de últimas, penalizaciones por ninguna baza, más de 100 y posiciones intermedias/empates (por ese orden). Seis manos perdidas completan CABRÓN. La modalidad de cuatro extiende esos criterios. Si no se puede superar un triunfo y no se puede asistir se admite descarte. Las reglas no son todavía configurables.

## Publicación
Activar Settings > Pages > Deploy from a branch > main / (root). GitHub Pages gratuito para repositorios públicos. El multijugador remoto y la validación en servidor todavía no están implementados. Los bots son heurísticos y las cartas tienen iconos originales sencillos.
