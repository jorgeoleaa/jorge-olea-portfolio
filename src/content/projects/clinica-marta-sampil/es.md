---
title: Clínica Marta Sampil
summary: Web de una clínica oftalmológica de Monforte de Lemos, hecha para una clienta real y publicada.
role: Desarrollo de la web
highlights:
  - Sin cookies propias ni de analítica. El mapa de Google solo se carga si el visitante lo pide.
  - Colores de texto con contraste WCAG AA y reglas de accesibilidad en el lint.
  - Tests con Vitest e integración continua con GitHub Actions.
---

## El problema

Una clínica oftalmológica necesita que sus pacientes encuentren la información y puedan pedir cita con facilidad, respetando su privacidad.

## La solución

Una SPA estática con React y TypeScript. Los datos de contacto, los horarios y el registro sanitario se editan en un único archivo.

## Decisiones técnicas

- **Privacidad**: la fuente se sirve desde el propio dominio y no hay cookies propias ni de analítica.
- **Datos coherentes**: un test comprueba que los datos estructurados para buscadores coinciden con los de la web.
- **Rendimiento**: las páginas secundarias se cargan solo cuando hacen falta y las imágenes van en WebP.
