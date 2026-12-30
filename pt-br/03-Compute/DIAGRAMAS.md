# Módulo 03: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../03-Compute/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Onde rodar a aplicação

```mermaid
flowchart TD
  I(["O que você tem?"]) --> F{"Tarefa curta,<br/>disparada por evento?"}
  F -->|Sim| L["Lambda"]
  F -->|Não| C{"Já está em<br/>contêiner?"}
  C -->|Sim| K{"Precisa de<br/>Kubernetes?"}
  K -->|Sim| EKS["EKS"]
  K -->|Não| ECS["ECS"]
  EKS --> FG{"Quer cuidar<br/>dos servidores?"}
  ECS --> FG
  FG -->|Não| FA["Fargate"]
  FG -->|Sim| EN["Nós EC2"]
  C -->|Não| J{"São jobs em lote,<br/>com fila?"}
  J -->|Sim| B["AWS Batch"]
  J -->|Não| P{"Quer só enviar<br/>o código web?"}
  P -->|Sim| EB["Elastic Beanstalk"]
  P -->|Não| EC2["EC2"]
```

## Como pagar pelo EC2

```mermaid
flowchart TD
  I(["Qual é a carga?"]) --> S{"Tolera<br/>interrupção?"}
  S -->|Sim| SP["Spot<br/>até 90% de desconto"]
  S -->|Não| H{"Licença por núcleo<br/>ou socket?"}
  H -->|Sim| DH["Dedicated Host"]
  H -->|Não| C{"Uso constante por<br/>1 ou 3 anos?"}
  C -->|Não| OD["On-Demand"]
  C -->|Sim| V{"Pode mudar de família<br/>ou usar Fargate e Lambda?"}
  V -->|Sim| CSP["Compute Savings Plan<br/>até 66%"]
  V -->|Não| ESP["EC2 Instance Savings Plan<br/>ou Reserved Instance, até 72%"]
  OD -.->|"precisa garantir vaga em uma AZ"| CR["Capacity Reservation"]
```

## Qual load balancer

```mermaid
flowchart TD
  I(["Que tráfego chega?"]) -->|"HTTP, HTTPS, gRPC"| A["ALB, camada 7<br/>roteia por caminho e host"]
  I -->|"TCP, UDP, TLS"| N["NLB, camada 4<br/>IP estático por AZ"]
  I -->|"Passar por firewalls<br/>de terceiros"| G["GWLB, camada 3"]
  A -.-> X{"Também precisa<br/>de IP fixo?"}
  X -->|Sim| NA["NLB na frente do ALB"]
```

## Auto Scaling em volta de um ALB

Ative no grupo o health check do ELB. Sem ele, o grupo só vê se a máquina está ligada.

```mermaid
flowchart LR
  U["Usuários"] --> ALB["ALB"]
  subgraph ASG["Grupo de Auto Scaling: mínimo 2, máximo 6"]
    subgraph AZ1["AZ a"]
      I1["EC2"]
    end
    subgraph AZ2["AZ b"]
      I2["EC2"]
    end
  end
  ALB --> I1
  ALB --> I2
  ASG -->|"CPU média"| CW["CloudWatch"]
  CW -->|"target tracking:<br/>manter em 50%"| ASG
```

## Os três jeitos de chamar uma Lambda

```mermaid
flowchart LR
  subgraph S["Síncrona: quem chama espera"]
    A["API Gateway ou ALB"] <-->|"pedido e resposta"| L1["Lambda"]
  end
  subgraph AS["Assíncrona: a Lambda tenta de novo se falhar"]
    B["S3, SNS ou EventBridge"] -->|evento| L2["Lambda"]
    L2 -.->|"falhou várias vezes"| D["DLQ ou destino de falha"]
  end
  subgraph E["Event source mapping: a Lambda busca"]
    Q["SQS, Kinesis ou<br/>DynamoDB Streams"] -->|"lotes"| L3["Lambda"]
  end
```

## Parar, hibernar ou encerrar

```mermaid
flowchart LR
  R["Rodando"] -->|parar| P["Parada<br/>perde memória e instance store<br/>mantém EBS"]
  R -->|hibernar| H["Hibernada<br/>memória gravada no EBS<br/>perde instance store"]
  R -->|encerrar| T["Encerrada<br/>volume raiz apagado por padrão"]
  P -->|iniciar| R
  H -->|iniciar| R
```
