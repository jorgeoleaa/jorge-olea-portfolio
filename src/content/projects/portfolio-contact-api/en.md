---
title: Contact API
summary: A Spring Boot service that receives the contact form of this portfolio and emails it to me, with defences against spam and abuse.
role: Full design and development
highlights:
  - Per-IP rate limiting with Bucket4j, verification with Cloudflare Turnstile and a daily cap on emails.
  - At least 90% test coverage, plus mutation tests with PIT on the main logic.
  - The validation rules are shared with the website through a single file of test cases.
---

## The problem

A public contact form is an easy target for spam and scripts. I needed to receive the messages from this website without storing personal data, and without anyone being able to use the service to send bulk email.

## The solution

A small REST API built with Spring Boot 4 and Java 21. It has a single endpoint, `POST /api/contact`, which validates the message and sends it to my inbox as plain text through Resend. It has no database: messages are not stored.

Each request goes through a chain of checks, from the cheapest to the most expensive: origin (CORS), rate limit, size and format, honeypot, Turnstile and, finally, the daily email limit.

## Technical decisions

- **Per-IP limits**: 5 attempts every 10 minutes and 20 a day, with Bucket4j and Caffeine. An IPv6 /64 network counts as one client, and the number of trusted proxies is configurable so nobody can forge their address.
- **Strict Turnstile**: the result, the action, the hostname and single use of the token are all checked.
- **Safe startup**: the application refuses to start if a required variable is missing, or if it uses test keys outside the development profile.
- **Swappable mailer**: in development messages go to the log, and in production they are sent with Resend, behind the same interface.
- **Contract with the website**: the same `contact-cases.json` file checks the field rules in the API and in the frontend, so they cannot drift apart.
- **Tests**: external services are simulated with WireMock. The build requires 90% coverage, and mutation tests with PIT check that the tests catch changes to the logic.

## Current status

The code is finished and tested, and it is packaged as a Docker image. It still needs to be deployed and the form switched on in this website.
