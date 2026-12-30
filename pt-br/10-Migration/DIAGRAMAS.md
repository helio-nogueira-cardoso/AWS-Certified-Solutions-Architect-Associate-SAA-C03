# Módulo 10: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../10-Migration/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## As 7 estratégias

```mermaid
flowchart TD
  I(["O que fazer com<br/>a aplicação?"]) --> U{"Alguém<br/>ainda usa?"}
  U -->|Não| RT["Retire: desligar"]
  U -->|Sim| M{"Vale mover<br/>agora?"}
  M -->|Não| RN["Retain: deixar"]
  M -->|Sim| S{"Existe um SaaS<br/>que substitui?"}
  S -->|Sim| RP["Repurchase"]
  S -->|Não| A{"Quanto pode<br/>mudar?"}
  A -->|"Nada"| RH["Rehost<br/>servidor para EC2"]
  A -->|"Nada, e é um<br/>ambiente VMware"| RL["Relocate"]
  A -->|"Pequenos ajustes"| PL["Replatform<br/>banco para RDS"]
  A -->|"A arquitetura"| RF["Refactor"]
```

## O que cada serviço move

```mermaid
flowchart LR
  S["Servidores inteiros"] --> M["Application Migration<br/>Service (MGN)"] --> E["EC2"]
  B["Bancos de dados"] --> D["DMS"] --> R["RDS, Aurora, Redshift"]
  A["Arquivos pela rede"] --> DS["DataSync"] --> F["S3, EFS, FSx"]
  P["Parceiros por SFTP"] --> T["Transfer Family"] --> F2["S3, EFS"]
```

## Migrar um banco com pouca parada

Motores iguais não precisam do SCT.

```mermaid
sequenceDiagram
  autonumber
  participant O as Oracle na origem
  participant S as SCT
  participant D as DMS
  participant A as Aurora PostgreSQL
  O->>S: Esquema e procedures
  S->>A: Cria o esquema convertido
  O->>D: Full load, todos os dados
  D->>A: Grava
  loop CDC, com a origem em uso
    O->>D: Mudanças
    D->>A: Aplica
  end
  Note over O,A: Atraso perto de zero: virar a aplicação para o Aurora
```

## Rede ou dispositivo físico

Exemplo: 50 TB a 100 Mbps são cerca de 46 dias.

```mermaid
flowchart TD
  I(["Muitos dados<br/>para levar"]) --> C["Dias = TB × 8.000.000<br/>÷ Mbps ÷ 86.400"]
  C --> P{"Cabe no prazo?"}
  P -->|Sim| D["DataSync pela rede"]
  P -->|Não| F["Na prova: Snowball Edge"]
  F -.->|"na vida real, para<br/>cliente novo"| T["Data Transfer Terminal<br/>ou parceiro"]
```

## MGN ou DRS

```mermaid
flowchart LR
  O["Servidores na origem"] -->|"replicação contínua"| R["Área de baixo custo<br/>na AWS"]
  R -->|"MGN: testar e virar<br/>uma vez, para mudar"| E1["EC2, novo lar"]
  R -->|"DRS: ligar só se a<br/>origem cair"| E2["EC2, durante o desastre"]
  E2 -.->|"voltar depois"| O
```
