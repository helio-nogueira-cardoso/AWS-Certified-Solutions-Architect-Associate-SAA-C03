# Módulo 01: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../01-AWS-Fundamentals/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Do planeta ao servidor

Queda de um data center pede várias AZs. Queda de uma Region inteira pede outra Region.

```mermaid
flowchart TB
  subgraph AWS["Infraestrutura global da AWS"]
    direction TB
    subgraph R1["Region us-east-1"]
      direction LR
      A1["AZ us-east-1a<br/>um ou mais data centers"] <-->|"rede de baixa<br/>latência"| A2["AZ us-east-1b"]
      A2 <--> A3["AZ us-east-1c"]
    end
    R2["Region sa-east-1<br/>isolada da outra"]
    E["Edge locations<br/>CloudFront, Route 53, WAF"]
  end
  U["Usuário"] --> E
  E --> R1
  R1 -.->|"só copia dados<br/>se você configurar"| R2
```

## Como escolher a Region

```mermaid
flowchart TD
  I(["Escolher a Region"]) --> C{"Lei ou contrato exige<br/>os dados em algum país?"}
  C -->|Sim| RC["Fique com as Regions<br/>que atendem à regra"]
  C -->|Não| L["Todas são candidatas"]
  RC --> U["Prefira a mais perto<br/>dos usuários"]
  L --> U
  U --> S{"Os serviços necessários<br/>existem lá?"}
  S -->|Não| P["Tente a próxima<br/>mais perto"]
  P --> S
  S -->|Sim| D["Entre as que sobraram,<br/>compare o preço"]
```

## Serverless ou servidor

```mermaid
flowchart TD
  I(["Preciso rodar um código"]) --> O{"Precisa controlar o<br/>sistema operacional?"}
  O -->|Sim| E["EC2"]
  O -->|Não| T{"Tarefa curta,<br/>acionada por evento?"}
  T -->|Sim| L["Lambda<br/>serverless, por execução"]
  T -->|Não| C{"Roda em contêiner e<br/>você não quer servidores?"}
  C -->|Sim| F["Fargate<br/>serverless, por tempo ligado"]
  C -->|Não| E
```

## Quem cuida de quê

Quanto mais gerenciado o serviço, menos sobra para você. Dados e acessos são sempre seus.

```mermaid
flowchart LR
  subgraph EC2["EC2"]
    direction TB
    E1["Você: dados, acessos e rede"]
    E2["Você: sistema operacional e aplicação"]
    E3["AWS: hypervisor, hardware e prédio"]
    E1 --- E2 --- E3
  end
  subgraph RDS["RDS"]
    direction TB
    B1["Você: dados, acessos e rede"]
    B2["AWS: sistema operacional e banco<br/>você escolhe a janela de manutenção"]
    B3["AWS: hypervisor, hardware e prédio"]
    B1 --- B2 --- B3
  end
  subgraph S3["S3"]
    direction TB
    S1["Você: dados e acessos"]
    S2["AWS: plataforma e sistema operacional"]
    S3b["AWS: hypervisor, hardware e prédio"]
    S1 --- S2 --- S3b
  end
  EC2 -->|"mais gerenciado"| RDS -->|"mais gerenciado"| S3
```

## Contas em uma organização

A SCP desce pela hierarquia, limita até o root user das contas-membro e não afeta a management account.

```mermaid
flowchart TB
  M["Management account<br/>uma fatura para todas"] --> P["OU Produção"]
  M --> D["OU Desenvolvimento"]
  M --> S["OU Segurança"]
  P --> P1["Conta da aplicação"]
  P --> P2["Conta do banco"]
  D --> D1["Conta de testes"]
  S --> S1["Conta de logs"]
  SCP["SCP: proíbe sair<br/>das Regions aprovadas"] -.->|"limita, nunca concede"| P
  SCP -.-> D
```
