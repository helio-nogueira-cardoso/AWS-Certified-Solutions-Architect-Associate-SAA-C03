# Módulo 09: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../09-Monitoring/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## As três perguntas

```mermaid
flowchart LR
  I(["O que você quer saber?"]) -->|"Como está o<br/>desempenho?"| W["CloudWatch<br/>métricas, logs e alarmes"]
  I -->|"Quem fez?"| T["CloudTrail<br/>chamadas de API"]
  I -->|"Como está<br/>configurado?"| C["Config<br/>histórico e regras"]
  I -->|"Onde o pedido<br/>demora?"| X["X-Ray"]
  I -->|"A AWS está<br/>com problema?"| H["Health Dashboard"]
```

## Do sinal à ação no CloudWatch

```mermaid
flowchart LR
  E["EC2"] -->|"CPU e rede,<br/>já vêm"| M["Métricas"]
  AG["CloudWatch agent"] -->|"memória e disco"| M
  L["Logs"] -->|"metric filter:<br/>contar ERROR"| M
  M --> A{"Alarme"}
  A --> S["SNS avisa"]
  A --> AS["Auto Scaling ajusta"]
  A --> R["EC2: recuperar,<br/>reiniciar ou parar"]
```

## Para onde mandar os logs

```mermaid
flowchart LR
  L["CloudWatch Logs"] -->|"consultar agora"| I["Logs Insights"]
  L -->|"tempo real:<br/>subscription filter"| K["Kinesis, Firehose,<br/>Lambda ou OpenSearch"]
  L -->|"arquivar: exportar"| S["S3"]
```

## Config detecta, SCP impede

```mermaid
flowchart LR
  subgraph D["Detectar e corrigir"]
    A["Alguém abre<br/>a porta 22"] --> C["Config avalia<br/>a regra"]
    C -->|"fora do padrão"| R["SSM Automation<br/>fecha a porta"]
  end
  subgraph P["Impedir"]
    B["Alguém tenta<br/>desligar o CloudTrail"] --> S["SCP com Deny"]
    S --> N["Pedido negado"]
  end
```

## Entrar no servidor sem porta aberta

```mermaid
flowchart LR
  P["Administrador"] -->|"permissão no IAM"| S["Session Manager"]
  S <-->|"o agente é quem<br/>abre a conexão"| A["SSM Agent na EC2<br/>em sub-rede privada"]
  S --> L["Registro da sessão<br/>S3 ou CloudWatch Logs"]
```
