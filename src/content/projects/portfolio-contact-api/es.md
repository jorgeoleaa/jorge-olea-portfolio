---
title: API de contacto
summary: Servicio en Spring Boot que recibe el formulario de este portfolio y me lo envía por email, con defensas contra spam y abusos.
role: Diseño y desarrollo completo
highlights:
  - Límite de peticiones por IP con Bucket4j, verificación con Cloudflare Turnstile y un tope diario de emails.
  - Al menos un 90 % de cobertura de tests y tests de mutación con PIT sobre la lógica principal.
  - Las reglas de validación se comparten con la web mediante un mismo archivo de casos de prueba.
---

## El problema

Un formulario de contacto público es un blanco fácil para el spam y los scripts. Necesitaba recibir los mensajes de esta web sin guardar datos personales y sin que nadie pudiera usar el servicio para enviar correo masivo.

## La solución

Una API REST pequeña con Spring Boot 4 y Java 21. Tiene un único endpoint, `POST /api/contact`, que valida el mensaje y lo envía a mi email como texto plano a través de Resend. No tiene base de datos: los mensajes no se almacenan.

Cada petición pasa por una cadena de comprobaciones, de la más barata a la más cara: origen (CORS), límite de peticiones, tamaño y formato, campo trampa, Turnstile y, por último, el límite diario de emails.

## Decisiones técnicas

- **Límite por IP**: 5 intentos cada 10 minutos y 20 al día, con Bucket4j y Caffeine. Una red IPv6 /64 cuenta como un solo cliente, y el número de proxies de confianza se configura para que nadie pueda falsear su dirección.
- **Turnstile estricto**: se comprueban el resultado, la acción, el dominio y que el token no se haya usado antes.
- **Arranque seguro**: la aplicación no arranca si falta una variable obligatoria o si usa claves de prueba fuera del perfil de desarrollo.
- **Correo intercambiable**: en desarrollo los mensajes se escriben en el log y en producción se envían con Resend, detrás de la misma interfaz.
- **Contrato con la web**: un mismo archivo `contact-cases.json` comprueba las reglas de los campos en la API y en el frontend, así que no pueden divergir.
- **Tests**: los servicios externos se simulan con WireMock. El build exige un 90 % de cobertura y los tests de mutación con PIT comprueban que los tests detectan cambios en la lógica.

## Estado actual

El código está terminado y probado, y se empaqueta en una imagen Docker. Falta desplegarla y activar el formulario en esta web.
