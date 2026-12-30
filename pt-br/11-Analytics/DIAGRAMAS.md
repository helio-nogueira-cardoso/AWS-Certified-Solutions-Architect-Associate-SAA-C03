# Módulo 11: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../11-Analytics/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Um data lake típico

```mermaid
flowchart TB
  F["Fontes"] --> ING["Firehose, DataSync<br/>ou AppFlow"]
  ING --> B[("S3 bruto")]
  B --> J["Glue Job<br/>limpa e converte<br/>em Parquet"]
  J --> T[("S3 tratado")]
  B -.-> CR["Glue Crawler"]
  T -.-> CR
  CR --> C["Glue Data Catalog"]
  LF["Lake Formation<br/>permissão por tabela,<br/>coluna e linha"] --- C
  C --> A["Athena"]
  T --> A
  T --> RS["Redshift Spectrum"]
  C --> RS
  A --> Q["QuickSight"]
  RS --> Q
```

## Qual serviço de streaming

```mermaid
flowchart TD
  I(["Dados chegando<br/>sem parar"]) --> K{"Já usa Kafka?"}
  K -->|Sim| M["Amazon MSK"]
  K -->|Não| E{"Só entregar em<br/>S3, Redshift ou<br/>OpenSearch?"}
  E -->|Sim| F["Firehose<br/>quase em tempo real"]
  E -->|"Não, vou processar<br/>ou reler"| D["Kinesis Data Streams"]
  D -->|"médias por minuto,<br/>anomalias"| FL["Managed Service for<br/>Apache Flink"]
  D -->|"código simples"| L["Lambda"]
  M --> FL
```

## Onde consultar

```mermaid
flowchart TD
  I(["Que consulta é?"]) -->|"SQL de vez em quando,<br/>direto no S3"| A["Athena"]
  I -->|"SQL pesado e<br/>constante"| R["Redshift"]
  I -->|"Busca em texto<br/>e logs"| O["OpenSearch"]
  I -->|"Painel para<br/>o negócio"| Q["QuickSight"]
```

## Glue ou EMR

```mermaid
flowchart TD
  I(["Transformar dados"]) --> H{"Já tem código Hadoop<br/>ou precisa ajustar<br/>o cluster?"}
  H -->|Sim| E["EMR"]
  H -->|Não| G["Glue<br/>ETL sem servidor"]
  E --> P["Primary<br/>coordena: On-Demand"]
  E --> C["Core<br/>guarda HDFS: On-Demand"]
  E --> T["Task<br/>só processa: Spot"]
```

## Gastar menos no Athena

```mermaid
flowchart LR
  A["CSV inteiro<br/>lê tudo"] -->|"converter em Parquet"| B["Lê só as<br/>colunas pedidas"]
  B -->|"particionar por data"| C["Lê só os<br/>dias pedidos"]
  C -->|"comprimir"| D["Menos TB lidos,<br/>conta menor"]
```
