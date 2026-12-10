---
title: UOC Logic Assistant
summary: A web tool to practise propositional logic as taught at UOC. An algorithmic engine solves or checks each exercise and explains every step with its rule.
role: Specification, architecture and review; implementation with Claude Code
highlights:
  - An engine in pure Java 21 with no runtime dependencies, which returns every result with a trace of its steps.
  - Acceptance tests from the course's worked solutions, and cross properties between independent algorithms with jqwik.
  - Mutation testing with PIT on the engine, with 74% of 1,361 mutants detected.
  - Built with Claude Code under a written workflow, with an approved plan and a domain review in every phase.
---

## The problem

While studying propositional logic at UOC, I could only check my exercises against the worked solutions in the course notes, which give the answer but not the step where I went wrong. The tools I found used a different notation and different rules, so their answers did not match the course.

## The solution

A website that solves or checks every type of exercise in the module and explains each step with the rule applied: truth tables, validity of arguments with counterexamples, CNF and DNF, resolution with several strategies and a line-by-line natural-deduction checker. It gives hints at three levels, and the engine checks every hint before showing it. There is no AI at runtime: results are exact and reproducible.

## Technical decisions

- **An engine without a framework**: `logic-core` is pure Java 21 with no runtime dependencies. The Spring Boot REST API is a thin layer with limits on size, atoms, steps and time, and errors in the RFC 9457 format.
- **A mandatory trace**: every operation returns its result together with the steps that produce it. Explanations, hints and error messages are built from them, and user errors are values, not exceptions.
- **The UOC notation**: ∧ and ∨ have the same priority and → associates to the left, unlike the usual convention. It is fixed in an ADR and covered by tests written before the parser.
- **Tests that do not confirm themselves**: the reference cases come from the course's solutions, not from the AI. Independent algorithms also watch each other: resolution reaches □ exactly when the truth table says the argument is valid.
- **Measured quality**: about 1,230 engine tests, mutation testing with PIT, JMH benchmarks to set the limits, and component and E2E tests on the Angular frontend.

## How I built it with Claude Code

I decide, specify and review; Claude implements, tests and reviews its own work. Architecture decisions, the review of the exercise bank, disagreements between the engine and the official solutions, and the push are always mine.

Each phase follows the same cycle, written in `CLAUDE.md`: Claude proposes a plan and I approve it, the tests come first and then the implementation in small commits, and a subagent reviews the domain before the phase is closed. That reviewer found a natural-deduction bug the tests missed, and a cross property uncovered a resolution bug when the conclusion is a theorem.

## Current status

It is live and covers the whole propositional logic module. The next step is predicate logic, when the course reaches that module.
