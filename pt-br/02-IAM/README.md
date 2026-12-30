# Módulo 02: IAM, identidade e acesso

[English version](../../02-IAM/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Usuário, grupo, role e política: o que cada um é?
2. Como a AWS decide se um pedido é permitido?
3. Quando usar role em vez de access key?
4. Como dar acesso a outra conta ou a um fornecedor?
5. SCP, permissions boundary e política IAM: qual concede e qual só limita?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| IAM do zero | [Be A Better Dev, 22 min](https://youtu.be/_ZCTvmaPgao) | [Adriano Torres, 52 min](https://youtu.be/VW2z_nXx3vI) |
| Várias contas e Identity Center | [AWS: IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html) | [Adriano Torres, 31 min](https://youtu.be/WDxSZFLoXRw) |
| Políticas a fundo (opcional) | [AWS, 56 min](https://youtu.be/YQsK4MtsELU) | Seção 3 desta página |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. O que é o IAM

O IAM (Identity and Access Management) controla **quem** entra (autenticação) e **o que** pode fazer (autorização). É um serviço global e gratuito.

Mudanças no IAM **não são instantâneas**: levam um tempo para chegar a todas as Regions (consistência eventual). Não dependa de uma permissão recém-criada no meio de um processo crítico.

## 2. As quatro peças

| Peça | O que é | Detalhe que cai |
|---|---|---|
| **User** (usuário) | Identidade permanente, com senha ou access key | Máximo de 5.000 por conta e 2 access keys por usuário |
| **Group** (grupo) | Conjunto de usuários | Não aceita grupo dentro de grupo; cada usuário entra em até 10 |
| **Role** (função) | Identidade sem senha, que alguém **assume** por um tempo | Credenciais temporárias, entregues pelo STS |
| **Policy** (política) | Documento JSON com permissões | Associada a usuário, grupo ou role |

### 2.1 Role em vez de access key

A access key é permanente: se vazar, funciona até alguém desativá-la. A role entrega credenciais que expiram.

- **EC2:** associe a role por meio de um *instance profile*. O SDK encontra as credenciais sozinho.
- **Lambda:** é a *execution role*.
- **Pessoas:** entrem por federação, de preferência com o IAM Identity Center.

Toda role tem duas partes:

- **Trust policy:** quem pode assumi-la.
- **Permissions policy:** o que ela pode fazer.

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Service": "ec2.amazonaws.com" },
    "Action": "sts:AssumeRole"
  }]
}
```

> 🎯 **Na prova:** "aplicação no EC2 precisa acessar o S3" tem sempre a mesma resposta: IAM role. Opções que guardam access key no servidor estão erradas.

## 3. Políticas

### 3.1 Partes de uma política

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::meu-bucket/*",
    "Condition": { "Bool": { "aws:SecureTransport": "true" } }
  }]
}
```

- **Effect:** Allow ou Deny.
- **Action:** o que se faz.
- **Resource:** em quê. No S3, `ListBucket` usa o ARN do bucket, e `GetObject` usa o ARN com `/*`.
- **Condition:** em que situação.
- **Principal:** quem. Só aparece em políticas de recurso.

### 3.2 Tipos

| Tipo | Concede? | Para quê |
|---|---|---|
| **Baseada em identidade** | Sim | Permissões de usuário, grupo ou role |
| **Baseada em recurso** | Sim | Permissão no próprio recurso (bucket policy, fila SQS, chave KMS); pode citar outra conta |
| **Permissions boundary** | Não, só limita | Teto de um usuário ou role |
| **SCP** | Não, só limita | Teto de contas inteiras, no Organizations |
| **Session policy** | Não, só limita | Teto de uma sessão temporária |

As políticas de identidade podem ser gerenciadas pela AWS, gerenciadas por você ou *inline* (presas a uma identidade).

### 3.3 Como a AWS decide

1. Existe um **Deny explícito** em algum lugar? Negado, fim.
2. A SCP e a boundary permitem? Se não, negado.
3. Existe um **Allow**? Permitido.
4. Nenhum Allow? Negado (*deny implícito*).

**Mesma conta:** basta o Allow na política de identidade **ou** na do recurso.
**Contas diferentes:** é preciso Allow **nos dois lados**.

> 🎯 **Na prova:** um Allow na bucket policy para uma role não bloqueia as outras. Para restringir de verdade, use Deny explícito com a condição `aws:PrincipalArn`.

### 3.4 Condições úteis

| Chave | Uso |
|---|---|
| `aws:SourceIp` | Limitar por IP público |
| `aws:MultiFactorAuthPresent` | Exigir MFA |
| `aws:RequestedRegion` | Limitar Regions |
| `aws:PrincipalOrgID` | Aceitar só contas da sua organização |
| `aws:CurrentTime` | Prazo com data e hora; não serve para horário que se repete todo dia |
| `ec2:ResourceTag/...` | Permitir por tag (ABAC) |

**ABAC** é o acesso por atributos: a regra compara a tag da pessoa com a do recurso. Escala melhor do que uma política por projeto.

## 4. MFA e usuário raiz

- A AWS **exige** MFA do usuário raiz em todos os tipos de conta.
- Tipos: passkey ou chave de segurança (FIDO2), aplicativo autenticador e token físico. A AWS recomenda os resistentes a phishing, como passkeys.
- Não crie access keys para o usuário raiz e não o use no dia a dia.

## 5. STS e acesso entre contas

O STS (Security Token Service) emite as credenciais temporárias.

| Chamada | Para quem |
|---|---|
| `AssumeRole` | Roles na mesma conta ou em outra |
| `AssumeRoleWithSAML` | Federação corporativa (SAML 2.0) |
| `AssumeRoleWithWebIdentity` | Provedores OIDC, como GitHub Actions |
| `GetSessionToken` | Sessão com MFA para um usuário IAM |

Uma sessão de role dura 1 hora por padrão e no máximo 12 horas.

**Acesso entre contas, passo a passo:**

1. Na conta B, crie a role com as permissões e uma trust policy que aceite a conta A.
2. Na conta A, permita `sts:AssumeRole` nessa role.
3. O usuário de A assume a role e age em B.

**Fornecedor externo:** acrescente um **external ID** à trust policy. Ele evita o *confused deputy*, em que alguém usa o fornecedor para chegar à sua conta. O external ID não é uma senha.

## 6. Pessoas e diretórios

| Situação | Serviço |
|---|---|
| Funcionários em várias contas AWS, com login único | **IAM Identity Center** (antigo AWS SSO) |
| Só uma conta, com provedor SAML próprio | Federação SAML direto no IAM |
| Clientes do seu aplicativo web ou móvel | **Amazon Cognito** |
| Active Directory gerenciado na AWS | **AWS Managed Microsoft AD** |
| Usar o AD local sem copiá-lo | **AD Connector** |

No Cognito, o **user pool** autentica, e o **identity pool** troca o login por credenciais da AWS.

## 7. Boas práticas

1. Credenciais temporárias para pessoas e aplicações.
2. Menor privilégio. O **IAM Access Analyzer** gera políticas a partir do uso real e aponta acesso externo.
3. MFA para quem ainda usa usuário IAM.
4. Remova o que não é usado: veja o *credential report* e o *last accessed*.
5. Se precisar de access key, troque-a quando houver motivo, como a saída de alguém ou suspeita de vazamento.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| EC2 ou Lambda acessa outro serviço | IAM role |
| Fornecedor acessa sua conta | Role entre contas com external ID |
| Login corporativo em várias contas | IAM Identity Center |
| Login de clientes do aplicativo | Cognito |
| Limitar todas as contas, até administradores | SCP |
| Deixar um time criar roles com limite | Permissions boundary |
| Allow e Deny ao mesmo tempo | Deny vence |
| Quem de fora acessa meus recursos? | IAM Access Analyzer |

## Prática

1. Crie uma role para EC2 com leitura em um bucket e teste em uma instância.
2. No simulador de políticas do IAM, teste um Allow junto com um Deny.
3. Gere o *credential report* da conta e procure chaves sem uso.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Boas práticas do IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Lógica de avaliação de políticas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)
- [Cotas do IAM e do STS](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html)
- [Acesso de terceiros e external ID](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html)
- [O que é o Amazon Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Mudanças valem em todas as Regions na hora | Há consistência eventual | [Solução de problemas do IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot.html) |
| Rotacionar access keys a cada 90 dias | Preferir credenciais temporárias; trocar chaves quando necessário | [Boas práticas](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| MFA do usuário raiz é recomendado | É **obrigatório** em todos os tipos de conta | [MFA do usuário raiz](https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html) |
| Condição de horário resolve "das 9h às 17h" (questão 5) | A chave compara datas completas; o horário repetido exige automação | [Chaves de condição](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html) |
| AWS SSO | Nome atual: IAM Identity Center | [Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html) |
| "Peso de 15 a 20% na prova" | Retirado: o guia oficial só dá peso aos quatro domínios | [Guia da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
