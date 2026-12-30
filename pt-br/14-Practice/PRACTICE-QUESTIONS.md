# Questões do módulo 14

[Teoria](README.md) · [English version](../../14-Practice/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 12; outras 3 ficaram para o simulado final.

## Questão 1

Um grupo de Auto Scaling não reage aos alarmes do CloudWatch, embora o alarme dispare. Qual é a causa mais provável?

- **A.** Métrica errada no CloudWatch
- **B.** O grupo está em período de cooldown
- **C.** O tamanho mínimo do grupo é 0
- **D.** A capacidade desejada é 0

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- No cooldown, políticas simples esperam (300 segundos por padrão) antes de uma nova ação.
- A: se a métrica estivesse errada, o alarme não dispararia na hora certa.
- Outras causas reais: o grupo já está no tamanho máximo ou o processo `AlarmNotification` está suspenso.

</details>

## Questão 3

Como obter WORM (escreve uma vez, lê muitas) no S3?

- **A.** Ativar o versionamento
- **B.** Ativar o Object Lock na criação do bucket
- **C.** Usar S3 Glacier
- **D.** Configurar a bucket policy

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- WORM: Object Lock.
- A opção fala em "na criação", mas hoje também é possível ativá-lo em um bucket existente, com versionamento.

</details>

## Questão 4

Você apaga um objeto do S3 (sem versionamento). O que aparece logo depois em uma listagem?

- **A.** O objeto ainda aparece
- **B.** O objeto não aparece mais
- **C.** Pode aparecer ou não, conforme a consistência
- **D.** Aparece um delete marker

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O S3 tem consistência forte para leitura e listagem depois de gravar ou apagar.
- C: era assim até 2020. D: só com versionamento.

</details>

## Questão 5

Que recurso da VPC dá acesso privado ao S3 e ao DynamoDB sem custo?

- **A.** NAT Gateway
- **B.** VPC Peering
- **C.** Gateway endpoints
- **D.** Interface endpoints

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Gateway endpoint: só S3 e DynamoDB, sem cobrança adicional.
- D: cobra por hora e por GB.

</details>

## Questão 6

Requisições a um ALB voltado para a internet falham, embora os destinos estejam saudáveis. Qual é o problema provável?

- **A.** A tabela de rotas da sub-rede do ALB não tem rota para o internet gateway
- **B.** Os destinos estão em sub-rede pública
- **C.** O ALB não tem Elastic IP
- **D.** Cross-zone desativado

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O ALB precisa estar em sub-redes públicas. Se os destinos passam no health check, o trecho interno está bom.
- C: ALB não usa Elastic IP.

</details>

## Questão 8

Uma implantação Multi-AZ do RDS oferece:

- **A.** Escala de leitura
- **B.** Failover automático para alta disponibilidade
- **C.** Recuperação entre Regions
- **D.** Otimização de custos

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Multi-AZ é disponibilidade. Leitura é read replica.
- Exceção: o Multi-AZ **DB cluster** tem duas cópias que aceitam leitura.

</details>

## Questão 9

Uma Lambda precisa gravar no CloudWatch Logs. Que permissões são necessárias? (Escolha 3)

- **A.** logs:CreateLogGroup
- **B.** logs:GetLogEvents
- **C.** logs:CreateLogStream
- **D.** logs:DescribeLogStreams
- **E.** logs:PutLogEvents

<details>
<summary>Ver resposta</summary>

**Resposta: A, C, E**

- São as três da política gerenciada `AWSLambdaBasicExecutionRole`.
- B e D: leitura.

</details>

## Questão 10

Que modo de rede do ECS permite security groups por task?

- **A.** Host
- **B.** Bridge
- **C.** awsvpc
- **D.** Default

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- No awsvpc, cada task tem a própria interface de rede. É obrigatório no Fargate.

</details>

## Questão 11

Como restringir o acesso a um bucket S3 **apenas** a certas IAM roles?

- **A.** Bucket policy com Deny explícito para todos, exceto as roles listadas
- **B.** Bucket policy com Deny explícito para todos os usuários, exceto os listados
- **C.** Bucket policy que permite só a role; os usuários a assumem
- **D.** Bucket policy com NotPrincipal

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Dentro da mesma conta, basta que a política IAM **ou** a do bucket permita. Por isso, um Allow só para a role (C) não barra outro usuário que já tenha acesso ao S3 pelo IAM.
- Só o Deny explícito vence. Use a condição `aws:PrincipalArn` com as roles permitidas.
- D: a AWS não recomenda `NotPrincipal`.
- O guia original marca C.

</details>

## Questão 13

Que serviços ajudam a identificar instâncias EC2 subutilizadas? (Escolha 2)

- **A.** CloudWatch
- **B.** SNS
- **C.** Trusted Advisor
- **D.** CloudTrail
- **E.** Config

<details>
<summary>Ver resposta</summary>

**Resposta: A, C**

- CloudWatch mostra as métricas; o Trusted Advisor já aponta as instâncias.
- O Compute Optimizer também faria isso, mas não está entre as opções.

</details>

## Questão 14

Qual é a conexão MAIS econômica para uma pequena equipe de fornecedores acessar bancos em uma VPC?

- **A.** AWS Client VPN
- **B.** Direct Connect
- **C.** Site-to-Site VPN com VGW
- **D.** Site-to-Site VPN com Transit Gateway

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Poucas pessoas, cada uma no próprio computador: Client VPN.
- C e D: ligam uma rede inteira e exigem equipamento do outro lado.

</details>

## Questão 15

Que arquitetura atende a um processamento de mídia serverless, com fluxo visual?

- **A.** S3 → Lambda → SQS → DynamoDB
- **B.** S3 → Lambda → SWF → DynamoDB
- **C.** S3 → Lambda → processamento → DynamoDB
- **D.** S3 → Lambda → Step Functions → DynamoDB

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- Fluxo visual: Step Functions.
- O enunciado original também pede filas de prioridade. Isso se faz com uma fila SQS para cada prioridade, à frente do fluxo.

</details>
