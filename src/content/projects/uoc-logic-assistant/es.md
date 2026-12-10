---
title: Asistente de Lógica UOC
summary: Web para practicar la lógica de enunciados de la UOC. Un motor algorítmico resuelve o corrige cada ejercicio y explica cada paso con la regla aplicada.
role: Especificación, arquitectura y revisión; implementación con Claude Code
highlights:
  - Motor en Java 21 puro, sin dependencias en ejecución, que devuelve cada resultado con la traza de sus pasos.
  - Tests de aceptación a partir del solucionario del módulo y propiedades cruzadas entre algoritmos independientes con jqwik.
  - Tests de mutación con PIT sobre el motor, con un 74 % de 1.361 mutantes detectados.
  - Desarrollado con Claude Code bajo un flujo escrito, con un plan aprobado y una revisión de dominio en cada fase.
---

## El problema

Estudiando _Lógica de enunciados_ en la UOC, solo podía comprobar mis ejercicios con el solucionario de los apuntes, que da la respuesta pero no dice en qué paso me había equivocado. Las herramientas que encontraba usaban otra notación y otras reglas, así que sus respuestas no coincidían con las del curso.

## La solución

Una web que resuelve o corrige cada tipo de ejercicio del módulo y explica cada paso con la regla aplicada: tablas de verdad, validez de razonamientos con contraejemplos, FNC y FND, resolución con varias estrategias y un verificador de deducción natural línea a línea. Da pistas en tres niveles, y el motor comprueba cada pista antes de mostrarla. No hay IA en ejecución: los resultados son exactos y reproducibles.

## Decisiones técnicas

- **Motor sin framework**: `logic-core` es Java 21 puro y no tiene dependencias en ejecución. La API REST con Spring Boot es una capa fina con límites de tamaño, átomos, pasos y tiempo, y errores en formato RFC 9457.
- **Traza obligatoria**: cada operación devuelve su resultado junto con los pasos que lo producen. Con ellos se construyen las explicaciones, las pistas y los mensajes de error, y los errores del usuario son valores, no excepciones.
- **La notación de la UOC**: ∧ y ∨ tienen la misma prioridad y → asocia por la izquierda, al contrario de lo habitual. Está fijado en un ADR y cubierto por tests escritos antes del parser.
- **Tests que no se confirman a sí mismos**: los casos de referencia salen del solucionario del curso, no de la IA. Además, algoritmos independientes se vigilan entre sí: la resolución llega a □ exactamente cuando la tabla de verdad dice que el razonamiento es válido.
- **Calidad medida**: unos 1.230 tests del motor, tests de mutación con PIT, benchmarks con JMH para fijar los límites, y tests de componentes y E2E en el frontend con Angular.

## Cómo lo construí con Claude Code

Yo decido, especifico y reviso; Claude implementa, prueba y revisa su propio trabajo. Las decisiones de arquitectura, la revisión del banco de ejercicios, los desacuerdos entre el motor y el solucionario y el push siempre son míos.

Cada fase sigue el mismo ciclo, escrito en `CLAUDE.md`: Claude propone un plan y yo lo apruebo, primero se escriben los tests y después la implementación en commits pequeños, y un subagente revisa el dominio antes de cerrar la fase. Ese revisor encontró un error de deducción natural que los tests no veían, y una propiedad cruzada destapó un fallo de la resolución cuando la conclusión es un teorema.

## Estado actual

Está publicada y cubre todo el módulo de lógica de enunciados. El siguiente paso es la lógica de predicados, cuando llegue su módulo en el curso.
