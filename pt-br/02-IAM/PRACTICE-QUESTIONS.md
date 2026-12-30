# Questões do módulo 02

[Teoria](README.md) · [English version](../../02-IAM/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 15; outras 5 ficaram para o simulado final.

## Questão 2

Uma empresa precisa dar acesso temporário a auditores externos, para revisar logs do CloudTrail no S3. O acesso deve expirar em 7 dias. Qual é a MELHOR solução?

- **A.** Criar usuários IAM para os auditores e apagá-los depois de 7 dias
- **B.** Criar IAM roles e fornecer credenciais temporárias pelo AWS STS
- **C.** Compartilhar as credenciais do usuário raiz por 7 dias
- **D.** Criar uma presigned URL do S3 válida por 7 dias

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A role dá só a permissão necessária, com credenciais que expiram.
- Cada sessão da role dura no máximo 12 horas. O limite de 7 dias entra como condição de data na política.
- A: depende de alguém lembrar de apagar.
- D: uma presigned URL vale para um objeto; não serve para navegar pelos logs.

</details>

## Questão 3

Uma arquiteta escreve uma política IAM para negar acesso a todos os buckets S3, exceto um chamado "production-data". A política abaixo permite `s3:*` nesse bucket e nega buckets de outras contas:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:*",
      "Resource": [
        "arn:aws:s3:::production-data",
        "arn:aws:s3:::production-data/*"
      ]
    },
    {
      "Effect": "Deny",
      "Action": "s3:*",
      "Resource": "*",
      "Condition": {
        "StringNotEquals": {
          "s3:ResourceAccount": "${aws:PrincipalAccount}"
        }
      }
    }
  ]
}
```

Qual é a abordagem correta?

- **A.** Usar Allow só para o bucket específico
- **B.** Usar Deny para todos os buckets, menos um
- **C.** Usar Allow para o bucket específico e contar com o Deny implícito para os demais
- **D.** Usar uma política baseada em recurso no bucket

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- No IAM, tudo o que não é permitido já é negado (deny implícito). Basta permitir o bucket certo.
- O Deny explícito do exemplo é uma camada extra: impede o uso de buckets de outras contas.
- A descreve quase o mesmo, mas não cita o deny implícito, que é o conceito cobrado.

</details>

## Questão 4

Uma empresa exige que todos os usuários IAM usem MFA antes de apagar qualquer objeto do S3. Como impor isso?

- **A.** Ativar o MFA Delete no bucket
- **B.** Criar uma política IAM com uma condição que exija MFA
- **C.** Usar Service Control Policies do AWS Organizations
- **D.** Configurar a bucket policy para exigir MFA

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Use um Deny em `s3:DeleteObject` com `BoolIfExists` e `aws:MultiFactorAuthPresent: false`.
- A: o MFA Delete só protege versões e só pode ser ativado pelo usuário raiz.
- D também funcionaria para um bucket. O enunciado fala de todos os usuários e qualquer objeto, por isso a política IAM.

</details>

## Questão 5

Uma equipe precisa de leitura em todas as instâncias EC2, mas a escrita só deve ser liberada no horário comercial (9h às 17h). Como implementar?

- **A.** Usar condições de horário em políticas IAM
- **B.** Associar e remover políticas à mão no horário comercial
- **C.** Usar AWS Lambda para alterar as políticas conforme o horário
- **D.** Criar dois grupos IAM e mover os usuários entre eles

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O gabarito quer que você lembre das chaves de condição `aws:CurrentTime` e `aws:EpochTime`.
- **Cuidado:** elas comparam datas completas, não um horário que se repete todo dia. Na vida real, o horário comercial exige automação, como o EventBridge Scheduler acionando uma Lambda (opção C).
- B e D: trabalho manual, sujeito a esquecimento.

</details>

## Questão 6

Uma empresa quer que os usuários possam trocar a própria senha e nada mais. Qual política gerenciada pela AWS deve ser usada?

- **A.** IAMFullAccess
- **B.** IAMUserChangePassword
- **C.** IAMReadOnlyAccess
- **D.** PowerUserAccess

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- `IAMUserChangePassword` permite só isso.
- A e D: permissões demais.
- C: só leitura; não troca senha.

</details>

## Questão 7

Uma organização tem várias contas AWS e quer gerenciar permissões de forma centralizada. Qual é a MELHOR solução?

- **A.** Criar políticas IAM idênticas em cada conta
- **B.** Usar AWS Organizations com Service Control Policies (SCPs)
- **C.** Usar IAM roles em cada conta
- **D.** Compartilhar usuários IAM entre contas

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A SCP define o teto de permissões das contas ou OUs. Ela não concede nada: ainda é preciso uma política IAM.
- A e C: gestão repetida, conta por conta.
- D: usuários IAM não são compartilhados.

</details>

## Questão 10

Uma função Lambda precisa acessar tabelas do DynamoDB. Qual é a forma correta de conceder a permissão?

- **A.** Criar um usuário IAM para a função
- **B.** Criar uma execution role para a função
- **C.** Adicionar permissões diretamente na função
- **D.** Usar uma política baseada em recurso no DynamoDB

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A execution role diz o que a função pode fazer.
- A política de recurso da Lambda é outra coisa: diz quem pode invocar a função.
- D: o DynamoDB aceita política de recurso, mas o padrão dentro da mesma conta é a execution role.

</details>

## Questão 11

O que faz a condição abaixo em uma política IAM com efeito Allow?

```json
"Condition": {
  "IpAddress": {
    "aws:SourceIp": "203.0.113.0/24"
  }
}
```

- **A.** Permite acesso apenas a partir da faixa de IP indicada
- **B.** Nega acesso a partir da faixa de IP indicada
- **C.** Registra os acessos da faixa de IP indicada
- **D.** Encaminha o tráfego pela faixa de IP indicada

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- A condição limita quando a regra vale. Com Allow, só permite pedidos vindos dessa faixa.
- Com Deny, a mesma condição bloquearia a faixa.
- `aws:SourceIp` vê o IP público. Por VPC endpoint, use `aws:SourceVpce` ou `aws:VpcSourceIp`.

</details>

## Questão 12

Uma empresa quer impedir que usuários IAM criem instâncias EC2 maiores que t3.medium. Como impor isso?

- **A.** Usar uma política IAM com condição sobre o tipo de instância
- **B.** Usar regras do AWS Config
- **C.** Usar AWS Budgets
- **D.** Usar limites de instâncias do EC2

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- A chave `ec2:InstanceType` permite listar os tipos aceitos.
- B: o Config detecta depois; não impede.
- C: controla gasto. D: controla quantidade.

</details>

## Questão 14

Um desenvolvedor publicou por engano access keys da AWS em um repositório público do GitHub. O que fazer IMEDIATAMENTE?

- **A.** Trocar a senha do usuário IAM
- **B.** Apagar o repositório
- **C.** Desativar e apagar as access keys expostas
- **D.** Ativar MFA na conta

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A chave vazada continua valendo até ser desativada. Depois, veja no CloudTrail o que foi feito com ela.
- A: a senha é do console; não afeta a access key.
- B: o conteúdo pode já ter sido copiado.

</details>

## Questão 15

Qual entidade do IAM pode ter, ao mesmo tempo, trust policy e política de permissões?

- **A.** Usuário IAM
- **B.** Grupo IAM
- **C.** IAM role
- **D.** Política IAM

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A trust policy diz **quem** pode assumir a role. A política de permissões diz **o que** ela pode fazer.

</details>

## Questão 16

Uma empresa precisa dar a fornecedores acesso a buckets S3 específicos, sem criar usuários IAM. Qual é a MELHOR abordagem?

- **A.** Compartilhar as credenciais do usuário raiz
- **B.** Criar roles entre contas com external ID
- **C.** Tornar os buckets públicos
- **D.** Usar presigned URLs do S3

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O fornecedor assume a role a partir da conta dele.
- O external ID evita o problema do *confused deputy*: um terceiro ser induzido a usar o acesso de outro cliente.
- D: serve para objetos isolados, não para acesso contínuo.

</details>

## Questão 17

Qual é o efeito padrão quando nenhuma política IAM permite nem nega uma ação?

- **A.** Permitir
- **B.** Negar
- **C.** Pedir aprovação
- **D.** Registrar a ação

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- É o deny implícito: sem um Allow, a ação é negada.
- Ordem: Deny explícito vence; depois vale o Allow; sem Allow, nega.

</details>

## Questão 18

Uma empresa quer dar acesso temporário, por 1 hora, a objetos do S3 para usuários não autenticados. O que usar?

- **A.** Credenciais de usuário IAM
- **B.** Presigned URLs do S3
- **C.** Bucket policy
- **D.** IAM role

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A URL já leva a assinatura de quem a criou e expira no prazo definido.
- C: deixaria o acesso aberto a quem casar com a regra, sem link individual.
- A e D: exigem uma identidade na AWS.

</details>

## Questão 20

Quais destas ações exigem MFA para o usuário raiz, segundo as boas práticas da AWS? (Escolha DUAS)

- **A.** Entrar no console da AWS
- **B.** Alterar configurações da conta
- **C.** Iniciar instâncias EC2
- **D.** Apagar buckets S3
- **E.** Ver informações de cobrança

<details>
<summary>Ver resposta</summary>

**Resposta: A, B**

- A AWS hoje **obriga** o MFA no login do usuário raiz, em todos os tipos de conta.
- Alterar a conta, como e-mail ou plano de suporte, é tarefa típica do raiz.
- C, D e E: devem ser feitas com outra identidade, não com o raiz.

</details>
