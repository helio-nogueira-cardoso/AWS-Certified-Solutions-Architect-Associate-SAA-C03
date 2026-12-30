# Módulo 02: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../02-IAM/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Como as peças se ligam

```mermaid
flowchart LR
  U["User<br/>pessoa, credencial fixa"] -->|"faz parte de"| G["Group"]
  G --> P["Policies<br/>o que é permitido"]
  U --> P
  R["Role<br/>credencial temporária"] --> P
  EC2["EC2"] -->|assume| R
  L["Lambda"] -->|assume| R
  F["Pessoa que entra por<br/>federação"] -->|assume| R
```

## Como a AWS decide, na mesma conta

Entre contas diferentes, é preciso Allow nos dois lados. Este é o resumo; há exceções para políticas de recurso que citam uma sessão ou um usuário diretamente.

```mermaid
flowchart TD
  I(["Chega um pedido"]) --> D{"Há Deny explícito<br/>em alguma política?"}
  D -->|Sim| N["Negado"]
  D -->|Não| S{"A SCP permite?"}
  S -->|Não| N
  S -->|Sim| B{"A permissions boundary<br/>permite, se houver?"}
  B -->|Não| N
  B -->|Sim| A{"Há Allow na identidade<br/>ou no recurso?"}
  A -->|Não| N
  A -->|Sim| OK["Permitido"]
```

## Permissions boundary: vale a interseção

```mermaid
flowchart LR
  B["Boundary permite<br/>EC2, S3 e RDS"] --> X{"O que está<br/>nas duas?"}
  P["Política do usuário permite<br/>EC2, S3 e Lambda"] --> X
  X --> R["Permissão efetiva:<br/>EC2 e S3"]
  X -.-> N["Ficam de fora:<br/>RDS (falta na política)<br/>Lambda (falta na boundary)"]
```

## Acesso entre contas

Para um fornecedor externo, a trust policy também exige o external ID.

```mermaid
sequenceDiagram
  autonumber
  participant A as Usuário na conta A
  participant STS as AWS STS
  participant R as Role na conta B
  participant S3 as S3 na conta B
  Note over R: A trust policy aceita a conta A
  Note over A: A política permite sts:AssumeRole
  A->>STS: AssumeRole com o ARN da role
  STS->>R: Confere a trust policy
  R-->>STS: Conta A é confiável
  STS-->>A: Credenciais temporárias, 1 hora por padrão
  A->>S3: Pede o objeto com essas credenciais
  S3-->>A: Entrega, se a role permitir
```

## Quem entra e por onde

```mermaid
flowchart TD
  Q{"Quem precisa entrar?"} -->|"Funcionários,<br/>várias contas AWS"| I["IAM Identity Center"]
  Q -->|"Clientes do<br/>aplicativo"| C["Amazon Cognito"]
  Q -->|"Aplicação na AWS"| R["IAM role"]
  Q -->|"Outra conta<br/>ou fornecedor"| X["Role entre contas"]
  C --> UP["User pool<br/>faz o login"]
  C --> IP["Identity pool<br/>troca o login por<br/>credenciais da AWS"]
```
