# Módulo 08: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../08-Application-Integration/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Qual serviço de mensagens

```mermaid
flowchart LR
  I(["Quem recebe?"]) -->|"Um consumidor<br/>por mensagem"| Q{"Ordem e sem<br/>duplicata?"}
  Q -->|Sim| FI["SQS FIFO"]
  Q -->|Não| ST["SQS Standard"]
  I -->|"Todos os<br/>assinantes"| SN["SNS"]
  I -->|"Depende do conteúdo<br/>do evento"| EB["EventBridge"]
  I -->|"Vários leitores, com<br/>ordem e releitura"| K["Kinesis Data Streams"]
  I -->|"Só entregar no S3,<br/>Redshift ou OpenSearch"| FH["Amazon Data Firehose"]
  I -->|"Etapas com condições<br/>e novas tentativas"| SF["Step Functions"]
  I -->|"Já usa ActiveMQ<br/>ou RabbitMQ"| MQ["Amazon MQ"]
```

## Fan-out: um evento, vários serviços

O SNS não guarda mensagens. As filas guardam, e cada serviço lê no próprio ritmo.

```mermaid
flowchart LR
  P["Pedido criado"] --> S["Tópico SNS"]
  S --> Q1["Fila SQS<br/>estoque"] --> C1["Serviço de estoque"]
  S --> Q2["Fila SQS<br/>cobrança"] --> C2["Serviço de cobrança"]
  S --> Q3["Fila SQS<br/>e-mail"] --> C3["Serviço de e-mail"]
```

## Visibility timeout e DLQ

Mensagem processada em dobro? Aumente o visibility timeout.

```mermaid
stateDiagram-v2
  state "Na fila, visível" as V
  state "Invisível, em processamento" as I
  state "Apagada" as A
  state "Na DLQ, para análise" as D
  [*] --> V: produtor envia
  V --> I: consumidor lê
  I --> A: consumidor apaga a tempo
  I --> V: tempo acabou sem apagar
  V --> D: passou do limite de leituras
  A --> [*]
```

## API que responde logo e processa depois

O API Gateway espera 29 segundos por padrão. Tarefa longa vai para uma fila.

```mermaid
sequenceDiagram
  participant U as Cliente
  participant G as API Gateway
  participant Q as SQS
  participant L as Lambda
  participant D as DynamoDB
  U->>G: Envia o pedido
  G->>Q: Guarda na fila
  G-->>U: Recebido, com um número
  Q->>L: Entrega em lotes
  L->>D: Grava o resultado
  U->>G: Consulta pelo número
  G-->>U: Situação do pedido
```

## Kinesis: mesma chave, mesmo shard

```mermaid
flowchart LR
  P["Produtores"] -->|"chave cliente-1"| S1["Shard 1<br/>entra 1 MB/s ou<br/>1.000 registros/s"]
  P -->|"chave cliente-2"| S2["Shard 2"]
  S1 --> A["Consumidor: alertas"]
  S2 --> A
  S1 --> B["Consumidor: painel"]
  S2 --> B
```
