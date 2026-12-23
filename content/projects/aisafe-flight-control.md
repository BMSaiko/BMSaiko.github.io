+++
title = "AISafe: plataforma de controlo de voos"
weight = 1

[extra]
featured = true
contribution = "Fiz o domínio, a persistência e a importação de planos de voo."
year = "2025/26"
stack = "Java · EAPLI · JPA · ANTLR · C · Maven · JUnit · TCP/UDP"
topics = "DDD · Concorrência · Redes · Linguagens formais · Scrum"
repo = "https://github.com/BMSaiko/aisafe-flight-control"
+++

## Problema
Gerir tráfego aéreo e planos de voo: um back office, uma linguagem própria para descrever planos de voo, simulação de voos e acesso remoto. Projeto Integrador do 4.º semestre da LEI, feito por uma equipa de 5 em 3 sprints.

## O meu contributo
- Camadas de domínio e persistência (`aisafe.core`, `aisafe.persistence.impl`) e a consola de back office.
- Importação de planos de voo a partir de um ficheiro DSL, com validação antes do parsing em ANTLR; migração dos testes para JUnit 5.
- Relatórios mensais e de simulação, notificação entre threads com variáveis de condição e registo remoto de acessos por UDP.
- Modelo de domínio em DDD, justificação dos agregados, diagramas de sequência e dados de arranque.

## Solução
Aplicação Java modular em DDD sobre a framework EAPLI, uma gramática ANTLR4 para a DSL, um simulador em C com processos, threads e memória partilhada, e servidores TCP/UDP.

## Prova
Código, gramática, simulador e documentação por user story (análise, desenho e testes) no repositório, com integração contínua a testar todos os módulos Java.
