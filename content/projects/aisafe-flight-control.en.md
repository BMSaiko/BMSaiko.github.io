+++
title = "AISafe: flight control platform"
weight = 1

[extra]
featured = true
contribution = "I built the domain, persistence and flight plan import."
year = "2025/26"
stack = "Java · EAPLI · JPA · ANTLR · C · Maven · JUnit · TCP/UDP"
topics = "DDD · Concurrency · Networking · Formal languages · Scrum"
repo = "https://github.com/BMSaiko/aisafe-flight-control"
+++

## Problem
Managing air traffic and flight plans: a back office, a dedicated language to describe flight plans, flight simulation and remote access. Integrative project of the 4th semester of the Computer Engineering BSc, built by a team of 5 over 3 sprints.

## My contribution
- Core domain and persistence layers (`aisafe.core`, `aisafe.persistence.impl`) and the back-office console.
- Flight-plan import from a DSL file, validated before ANTLR parsing; unit tests migrated to JUnit 5.
- Monthly and simulation reports, thread notification with condition variables and remote access logging over UDP.
- DDD domain model, aggregate justification, sequence diagrams and bootstrap data.

## Solution
A modular DDD Java application on the EAPLI framework, an ANTLR4 grammar for the DSL, a C simulator with processes, threads and shared memory, and TCP/UDP servers.

## Proof
Code, grammar, simulator and per user story documentation (analysis, design and tests) in the repository, with continuous integration testing every Java module.
