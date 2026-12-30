# Módulo 13: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../13-Cost-Optimization/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Qual ferramenta de custo

```mermaid
flowchart LR
  I(["O que você quer<br/>saber?"]) -->|"Quanto vai custar<br/>algo que não existe"| P["Pricing Calculator"]
  I -->|"Quanto gastei e<br/>a tendência"| C["Cost Explorer"]
  I -->|"Avisar ao passar<br/>de um valor"| B["AWS Budgets"]
  I -->|"Cada linha<br/>da conta"| R["Cost and Usage Report"]
  I -->|"Gasto fora<br/>do comum"| A["Cost Anomaly Detection"]
  I -->|"Tamanho certo<br/>do recurso"| O["Compute Optimizer"]
  I -->|"O que está ocioso"| T["Trusted Advisor"]
```

## A mistura comum de compra

```mermaid
flowchart LR
  B["Base constante"] --> S["Savings Plan<br/>até 66% ou 72%"]
  V["Variação do dia"] --> O["On-Demand"]
  L["Lotes que toleram<br/>interrupção"] --> P["Spot<br/>até 90%"]
  F["Fargate e Lambda<br/>junto com EC2"] --> C["Compute Savings Plan<br/>o único que cobre os três"]
```

## O que se paga na transferência

```mermaid
flowchart TB
  NET(("Internet")) -->|"entrada: grátis"| E1
  subgraph R["Region"]
    subgraph A["AZ a"]
      E1["EC2"] <-->|"IP privado: grátis"| E2["EC2"]
    end
    subgraph B["AZ b"]
      E3["EC2"]
    end
    E2 <-->|"entre AZs: pago<br/>nos dois sentidos"| E3
  end
  E1 -->|"saída: paga"| NET
  E3 -->|"outra Region: pago"| R2["Outra Region"]
  E1 -->|"grátis"| CF["CloudFront"]
```

## Cortar a conta do NAT

```mermaid
flowchart LR
  subgraph AN["Antes"]
    A1["EC2 privada"] --> N["NAT gateway<br/>paga por hora e por GB"] --> S1["S3"]
  end
  subgraph DE["Depois"]
    A2["EC2 privada"] --> G["Gateway endpoint<br/>sem custo adicional"] --> S2["S3"]
  end
  AN ==> DE
```

## Parou, mas continua pagando

```mermaid
flowchart LR
  A["Parou a EC2"] --> A1["Ainda paga o EBS e o<br/>Elastic IP"]
  B["Parou o RDS"] --> B1["Ainda paga o armazenamento<br/>e ele religa em 7 dias"]
  C["Esqueceu um NAT<br/>gateway ou um ALB"] --> C1["Paga por hora,<br/>mesmo sem uso"]
```
