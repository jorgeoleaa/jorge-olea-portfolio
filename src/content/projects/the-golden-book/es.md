---
title: The Golden Book
summary: Plataforma de venta de libros nuevos y antiguos, con cinco aplicaciones sobre un mismo núcleo en Java.
role: Diseño y desarrollo completo
highlights:
  - API REST documentada con OpenAPI y Swagger UI, con límite de peticiones por cliente y caché en Redis.
  - Un middleware en Java reúne las reglas de negocio que comparten la API, la tienda web y el escritorio.
  - La SPA y la app móvil usan un cliente tipado, generado a partir de la especificación OpenAPI.
---

## El problema

Una librería necesita vender por web y móvil, y también gestionar el negocio desde un escritorio. Si cada aplicación tuviera sus propias reglas, acabarían dando resultados distintos.

## La solución

Las reglas de negocio y el acceso a datos viven en una única librería Java, el middleware. La API REST, la tienda web con Servlets y JSP y la aplicación de escritorio con Swing dependen de ella. La SPA en React y la app móvil consumen la API.

## Decisiones técnicas

- **API ligera**: valida la entrada, aplica el límite de peticiones y la caché, y delega la lógica en el middleware.
- **Límite de peticiones** con Bucket4j, en un filtro de JAX-RS que responde 429 cuando se supera.
- **Búsquedas con criterios**: el SQL se construye a partir de los filtros y los resultados se paginan.

## Estado actual

Estoy refactorizando el proyecto entero con Spring, que estoy aprendiendo. Lo descrito aquí corresponde a la versión publicada en GitHub. La app móvil está en una fase inicial: tiene la autenticación y la pantalla de inicio.
