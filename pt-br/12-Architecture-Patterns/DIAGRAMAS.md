# Módulo 12: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../12-Architecture-Patterns/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Três camadas com alta disponibilidade

```mermaid
flowchart TB
  U["Usuário"] -.->|"pergunta o endereço"| DNS["Route 53"]
  U --> CF["CloudFront + WAF"]
  CF --> ALB["ALB<br/>um só, em várias AZs"]
  subgraph AZA["AZ a, sub-redes privadas"]
    A1["EC2 do grupo<br/>de Auto Scaling"]
    D1[("RDS principal")]
  end
  subgraph AZB["AZ b, sub-redes privadas"]
    A2["EC2 do grupo<br/>de Auto Scaling"]
    D2[("RDS reserva")]
  end
  ALB --> A1
  ALB --> A2
  A1 --> D1
  A2 --> D1
  D1 ==>|"síncrona"| D2
  A1 --> C["ElastiCache<br/>sessão e consultas"]
  A2 --> C
```

## Aplicação serverless

```mermaid
flowchart LR
  U["Usuário"] --> CF["CloudFront"]
  CF --> S["S3<br/>site estático"]
  U -->|login| CO["Cognito"]
  U -->|"pedido com token"| G["API Gateway"]
  G -->|"confere o token"| CO
  G --> L["Lambda"]
  L --> D[("DynamoDB")]
```

## Processar imagens sem perder pedidos

```mermaid
flowchart LR
  U["Usuário"] -->|"envia a imagem"| S["S3"]
  S -->|"evento"| Q["Fila SQS"]
  Q --> L["Lambda"]
  L --> D[("DynamoDB")]
  L --> T["S3<br/>miniaturas"]
  Q -.->|"falhou várias vezes"| DLQ["DLQ"]
```

## Qual estratégia de recuperação de desastres

Escolha a mais barata que ainda atende. Para separar pilot light de warm standby: a reserva consegue atender alguém agora?

```mermaid
flowchart LR
  A["Backup and restore<br/>só os backups<br/>RTO até 24 horas<br/>$"] --> B["Pilot light<br/>dados replicados,<br/>servidores desligados<br/>RTO dezenas de minutos<br/>$$"]
  B --> C["Warm standby<br/>tudo ligado,<br/>em tamanho menor<br/>RTO minutos<br/>$$$"]
  C --> D["Active-active<br/>tudo ligado e atendendo<br/>RTO quase zero<br/>$$$$"]
```

## RPO olha para trás, RTO olha para a frente

```mermaid
flowchart LR
  B["Último backup<br/>10h"] ---|"RPO: 1 hora de<br/>dados perdidos"| D["Desastre<br/>11h"]
  D ---|"RTO: 2 horas<br/>fora do ar"| V["Serviço de volta<br/>13h"]
```

## Onde pôr cache

```mermaid
flowchart LR
  U["Usuário"] --> A["CloudFront<br/>perto do usuário"]
  A --> G["API Gateway REST<br/>cache da API"]
  G --> P["Aplicação"]
  P --> E["ElastiCache"] --> R[("RDS")]
  P --> X["DAX"] --> D[("DynamoDB")]
```
