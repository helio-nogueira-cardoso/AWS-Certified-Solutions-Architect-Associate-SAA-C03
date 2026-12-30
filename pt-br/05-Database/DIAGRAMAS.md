# Módulo 05: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../05-Database/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Qual banco escolher

```mermaid
flowchart LR
  I(["Que dados são?"]) -->|"Tabelas com<br/>relações"| R{"Transações ou<br/>análise?"}
  R -->|"Análise (OLAP)"| RS["Redshift"]
  R -->|"Transações (OLTP)"| E{"Precisa de mais escala<br/>e failover rápido?"}
  E -->|"Sim, com MySQL<br/>ou PostgreSQL"| AU["Aurora"]
  E -->|Não| RDS["RDS"]
  I -->|"Chave e valor,<br/>escala enorme"| DY["DynamoDB"]
  I -->|"Cache em memória"| EC["ElastiCache"]
  I -->|"Documentos<br/>(MongoDB)"| DO["DocumentDB"]
  I -->|"Cassandra"| KS["Keyspaces"]
  I -->|"Grafo"| NE["Neptune"]
```

## Multi-AZ e read replica resolvem problemas diferentes

```mermaid
flowchart LR
  APP["Aplicação"] -->|"lê e grava"| P[("Principal<br/>AZ a")]
  P ==>|"síncrona"| S[("Reserva Multi-AZ<br/>AZ b<br/>não aceita leitura")]
  P -.->|"assíncrona"| R[("Read replica<br/>mesma ou outra Region")]
  REL["Relatórios"] -->|"só lê"| R
  S -.->|"assume sozinha se o principal cair,<br/>com o mesmo endereço"| APP
```

## Por dentro do Aurora

```mermaid
flowchart TB
  W["Endpoint writer"] --> I1["Instância que grava"]
  RD["Endpoint reader"] --> I2["Réplica 1"]
  RD --> I3["Réplica 2<br/>até 15"]
  I1 --> V[("Volume compartilhado<br/>6 cópias em 3 AZs")]
  I2 --> V
  I3 --> V
  V -.->|"Global Database:<br/>atraso típico abaixo de 1 s"| G[("Outra Region<br/>só leitura")]
```

## Lazy loading e write-through

```mermaid
sequenceDiagram
  participant A as Aplicação
  participant C as ElastiCache
  participant B as Banco
  Note over A,B: Lazy loading: só guarda o que alguém pediu
  A->>C: Tem o item?
  C-->>A: Não
  A->>B: Busca no banco
  B-->>A: Item
  A->>C: Guarda com TTL
  Note over A,B: Write-through: o cache fica sempre atual
  A->>C: Grava no cache
  A->>B: Grava no banco
```

## Muitas Lambdas e um RDS

```mermaid
flowchart LR
  L1["Lambda"] --> P["RDS Proxy<br/>reaproveita conexões"]
  L2["Lambda"] --> P
  L3["Centenas de<br/>Lambdas"] --> P
  P -->|"poucas conexões"| R[("RDS")]
  SM["Secrets Manager"] -.->|"senha"| P
```
