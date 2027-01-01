+++
title = "Jogo de rede ferroviária"
weight = 10

[extra]
featured = false
summary = "Jogo em que se constrói uma rede ferroviária, com algoritmos de grafos medidos."
year = "2024/25"
stack = "Java 17 · Maven · JUnit · Python · Jupyter · PlantUML"
topics = "Grafos · Algoritmos · Dijkstra · Análise de desempenho · UML · Scrum"
repo = "https://github.com/BMSaiko/railway-network-game"
+++

## Problema
Simular a construção e a exploração de uma rede ferroviária e medir o desempenho dos algoritmos que a analisam. Projeto Integrador do 2.º semestre da LEI, feito por uma equipa de 5 em 3 sprints.

## O meu contributo
- Cidades e indústrias nos mapas, com testes e diagramas de sequência.
- Caminho mais curto com pontos de passagem, com Dijkstra e fecho transitivo, incluindo a interface.
- Medição do desempenho dos algoritmos de conectividade e de rotas de manutenção, com cenários, resultados em CSV e gráficos.

## Solução
Aplicação Java em camadas com editor de mapas, estações, linhas, comboios, carga, manutenção e resultados financeiros, e um notebook Jupyter para a componente matemática.

## Prova
Testes JUnit, cenários de medição e documentação por user story no repositório.
