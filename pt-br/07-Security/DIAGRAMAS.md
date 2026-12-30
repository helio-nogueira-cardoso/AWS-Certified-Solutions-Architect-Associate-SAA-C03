# Módulo 07: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../07-Security/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Envelope encryption

O KMS criptografa diretamente só até 4 KB. O arquivo grande usa a data key.

```mermaid
sequenceDiagram
  autonumber
  participant A as Aplicação
  participant K as KMS
  participant S as Armazenamento
  A->>K: Pede uma data key
  K-->>A: Data key aberta e a mesma key criptografada
  A->>A: Criptografa o arquivo com a key aberta
  A->>A: Apaga a key aberta da memória
  A->>S: Guarda o arquivo e a key criptografada
  Note over A,S: Para ler
  S-->>A: Arquivo e key criptografada
  A->>K: Pede para abrir a key
  K-->>A: Data key aberta
  A->>A: Abre o arquivo
```

## Qual serviço responde à pergunta

```mermaid
flowchart LR
  Q(["Pergunta"]) --> G1["Há comportamento<br/>malicioso?"] --> GD["GuardDuty"]
  Q --> I1["Há software<br/>vulnerável?"] --> IN["Inspector"]
  Q --> M1["Há dados pessoais<br/>no S3?"] --> MA["Macie"]
  Q --> D1["O que causou<br/>o incidente?"] --> DE["Detective"]
  Q --> A1["Há recurso aberto<br/>para fora?"] --> AA["IAM Access Analyzer"]
  Q --> C1["Quem fez<br/>a chamada?"] --> CT["CloudTrail"]
  Q --> F1["Como o recurso<br/>está e estava?"] --> CF["Config"]
  Q --> H1["Onde vejo<br/>tudo junto?"] --> SH["Security Hub"]
```

## Segurança em camadas

```mermaid
flowchart TB
  U["Usuário"] --> B["Borda<br/>CloudFront, WAF e Shield"]
  B --> R["Rede<br/>sub-redes privadas, security groups e NACLs"]
  R --> C["Computação<br/>roles, patches e Session Manager"]
  C --> D["Dados<br/>KMS em repouso, TLS em trânsito"]
  V["Vigilância<br/>CloudTrail, GuardDuty e Config"] -.-> B
  V -.-> R
  V -.-> C
  V -.-> D
```

## Responder sozinho a uma ameaça

```mermaid
flowchart LR
  L["CloudTrail, VPC Flow Logs<br/>e DNS"] --> G["GuardDuty<br/>acha a ameaça"]
  G --> E["EventBridge<br/>regra"]
  E --> F["Lambda<br/>isola a instância"]
  E --> S["SNS<br/>avisa a equipe"]
```

## Onde guardar segredos e chaves

```mermaid
flowchart TD
  I(["O que guardar?"]) -->|"Senha com<br/>rotação automática"| SM["Secrets Manager"]
  I -->|"Configuração, ou<br/>menor custo"| PS["Parameter Store"]
  I -->|"Chave de<br/>criptografia"| H{"Hardware dedicado ou<br/>controle exclusivo?"}
  H -->|Sim| HS["CloudHSM"]
  H -->|Não| K["KMS"]
  I -->|"Certificado TLS"| AC["ACM<br/>em us-east-1 para o CloudFront"]
```
