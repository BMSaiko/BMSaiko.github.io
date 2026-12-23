+++
title = "kaizen-flow"
weight = 4

[extra]
featured = true
contribution = "Solo open source project: design, Rust code, tests and releases."
year = "2026"
stack = "Rust · Cargo · GitHub Actions"
topics = "Command line · AI agents · Continuous integration · Open source"
repo = "https://github.com/BMSaiko/kaizen-flow"
+++

## Problem
When working with coding agents, context gets explained again on every task, "done" is left to the agent's judgement and cost is hard to see.

## My contribution
A solo open source project (MIT licence). I handle the design of the work cycle, the Rust binary, the tests, continuous integration and releases.

## Solution
A single Rust binary (`kf`): stories in 8 fixed sections, an execution cycle with mandatory checks and a reflect step, and local analysis of tokens and cost, with no telemetry.

## Proof
Public continuous integration, released binaries with checksums and an end to end demo (`kf demo`).
