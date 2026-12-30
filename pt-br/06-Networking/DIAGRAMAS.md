# Módulo 06: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../06-Networking/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Uma VPC com sub-redes públicas e privadas

O NAT gateway só deixa sair. Para alta disponibilidade, crie um por AZ ou use o regional.

```mermaid
flowchart TB
  NET(("Internet")) <--> IGW["Internet gateway"]
  subgraph VPC["VPC 10.0.0.0/16"]
    IGW <--> ALB
    subgraph PUB["Sub-redes públicas: 0.0.0.0/0 vai para o internet gateway"]
      ALB["ALB"]
      NAT["NAT gateway"]
    end
    subgraph PRI["Sub-redes privadas: 0.0.0.0/0 vai para o NAT"]
      APP["EC2 da aplicação"]
      DB[("RDS")]
    end
    ALB --> APP
    APP --> DB
    APP -->|"só saída"| NAT
    NAT --> IGW
    GE["Gateway endpoint"]
    APP --> GE
  end
  GE -->|"sem NAT e sem<br/>custo adicional"| S3["S3 e DynamoDB"]
```

## Security group e network ACL no caminho do pedido

O security group é stateful: a resposta sai sozinha. A NACL é stateless: a volta também precisa de regra, nas portas efêmeras.

```mermaid
sequenceDiagram
  participant C as Cliente
  participant N as NACL da sub-rede
  participant S as Security group
  participant E as EC2
  C->>N: Pedido na porta 443
  Note over N: Regra de entrada, por número
  N->>S: Passou
  Note over S: Só regras Allow
  S->>E: Passou
  E->>S: Resposta
  Note over S: Sai sem precisar de regra
  S->>N: Resposta
  Note over N: Precisa de regra de saída, portas 1024 a 65535
  N->>C: Resposta
```

## Como ligar redes

```mermaid
flowchart LR
  I(["O que você quer ligar?"]) -->|"Duas VPCs"| P["VPC peering<br/>não transitivo"]
  I -->|"Muitas VPCs e<br/>redes locais"| T["Transit Gateway"]
  I -->|"Só um serviço,<br/>não a rede"| L["PrivateLink"]
  I -->|"Mesma sub-rede em<br/>várias contas"| R["AWS RAM"]
  I -->|"Data center<br/>à AWS"| D{"Tem semanas<br/>para esperar?"}
  D -->|"Não, ou basta<br/>a internet"| V["Site-to-Site VPN<br/>criptografada"]
  D -->|"Sim, e quer<br/>desempenho constante"| X["Direct Connect<br/>sem criptografia por padrão"]
  X -.->|"reserva barata"| V
```

## Peering não é transitivo

```mermaid
flowchart LR
  A["VPC A"] <-->|peering| B["VPC B"]
  B <-->|peering| C["VPC C"]
  A x--x|"não se falam"| C
```

## Qual política do Route 53

```mermaid
flowchart LR
  I(["O que decide<br/>o destino?"]) -->|"Peso, para teste<br/>ou troca gradual"| W["Weighted"]
  I -->|"Menor latência"| L["Latency"]
  I -->|"Ativo e reserva"| F["Failover"]
  I -->|"País do usuário"| G["Geolocation"]
  I -->|"Distância, com ajuste"| P["Geoproximity"]
  I -->|"Faixa de IP<br/>do cliente"| IP["IP-based"]
  I -->|"Vários IPs saudáveis"| M["Multivalue answer"]
```

## CloudFront ou Global Accelerator

```mermaid
flowchart TD
  I(["Usuários no<br/>mundo todo"]) --> H{"É conteúdo HTTP<br/>que vale guardar perto?"}
  H -->|Sim| C["CloudFront<br/>cache na borda"]
  H -->|Não| T{"TCP ou UDP, ou<br/>precisa de IP fixo?"}
  T -->|Sim| G["Global Accelerator<br/>dois IPs estáticos, sem cache"]
  T -->|"Não, é HTTP dinâmico"| C
```
