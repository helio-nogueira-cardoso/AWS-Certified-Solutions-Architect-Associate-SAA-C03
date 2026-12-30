# Questões do módulo 08

[Teoria](README.md) · [English version](../../08-Application-Integration/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 12; outras 4 ficaram para o simulado final.

## Questão 1

Microsserviços precisam de comunicação assíncrona em que vários serviços processem a mesma mensagem de forma independente. Qual serviço é o MAIS adequado?

- **A.** Fila SQS Standard
- **B.** Amazon SNS
- **C.** Amazon Kinesis Data Streams
- **D.** AWS Step Functions

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Uma mensagem para vários assinantes: SNS (pub/sub).
- A: cada mensagem da fila é processada por um consumidor.
- C: permite vários leitores, mas é para fluxo contínuo de dados.

</details>

## Questão 2

Uma aplicação precisa desacoplar componentes com uma fila. As mensagens devem ser processadas exatamente uma vez e em ordem estrita. O que usar?

- **A.** SQS Standard
- **B.** SQS FIFO
- **C.** Amazon SNS
- **D.** Amazon Kinesis Data Streams

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- FIFO garante ordem (por *message group*) e elimina duplicatas.
- A: pode duplicar e trocar a ordem.

</details>

## Questão 3

Uma aplicação serverless precisa processar em tempo real dados de milhares de dispositivos IoT, um envio por segundo cada. Qual serviço é o MAIS adequado?

- **A.** Amazon SQS
- **B.** Amazon SNS
- **C.** Amazon Kinesis Data Streams
- **D.** Amazon MQ

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Fluxo contínuo, tempo real e ordem por dispositivo: Kinesis Data Streams.

</details>

## Questão 4

Uma mensagem do SNS aciona várias filas SQS, uma por serviço. Como se chama essa arquitetura?

- **A.** SQS Message Chaining
- **B.** Fan-out de SNS para SQS
- **C.** Kinesis Fan-out
- **D.** EventBridge Routing

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Fan-out: publique uma vez, e cada fila recebe a sua cópia.
- Cada serviço processa no próprio ritmo, e nada se perde se um deles cair.

</details>

## Questão 5

Um fluxo serverless precisa coordenar várias funções Lambda, com condições, execução paralela e tratamento de erros. Qual serviço usar?

- **A.** Várias filas SQS
- **B.** SNS com filtro de mensagens
- **C.** AWS Step Functions
- **D.** Amazon EventBridge

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Estados Choice, Parallel, Retry e Catch fazem exatamente isso.

</details>

## Questão 6

Uma aplicação precisa carregar dados de streaming no S3, no Redshift e no OpenSearch com o mínimo de código. Qual serviço é o MAIS adequado?

- **A.** Kinesis Data Streams com consumidores próprios
- **B.** Amazon Data Firehose
- **C.** Lambda acionada pelo Kinesis
- **D.** SQS com Lambda

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Firehose entrega nesses destinos sem código. Seu nome antigo é Kinesis Data Firehose.
- A, C e D: você escreve e mantém o consumidor.

</details>

## Questão 7

Uma empresa quer encaminhar eventos de vários serviços da AWS para destinos diferentes, conforme o conteúdo. Qual serviço centraliza isso?

- **A.** Amazon SNS
- **B.** Amazon SQS
- **C.** Amazon EventBridge
- **D.** AWS Step Functions

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O EventBridge recebe eventos da AWS, de SaaS e seus, e regras filtram pelo conteúdo.

</details>

## Questão 41

Uma empresa de SaaS precisa automatizar a transferência de dados do Salesforce para o S3, com serviço gerenciado e pouco código. Qual usar?

- **A.** Amazon AppFlow
- **B.** AWS Glue
- **C.** Amazon Kinesis Data Firehose
- **D.** AWS DataSync

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Dados entre um SaaS e a AWS, sem código: AppFlow.
- D: move arquivos entre armazenamentos.

</details>

## Questão 42

Uma equipe constrói uma API GraphQL para um aplicativo móvel e quer gerenciar o mínimo de backend. Qual serviço usar?

- **A.** AWS AppSync
- **B.** Amazon API Gateway
- **C.** AWS Lambda
- **D.** Amazon Cognito

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- GraphQL: AppSync, com dados em tempo real.
- B: REST, HTTP e WebSocket.

</details>

## Questão 43

Uma empresa precisa rodar contêineres em servidores próprios e gerenciá-los com serviços da AWS. Que solução usar?

- **A.** Amazon ECS Anywhere
- **B.** Amazon EKS Anywhere
- **C.** AWS Outposts
- **D.** AWS Fargate

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- No ECS Anywhere, os seus servidores entram em um cluster cujo control plane fica na AWS.
- B: é para Kubernetes, e o cluster roda com você.
- C: exige hardware da AWS. D: roda na AWS.

</details>

## Questão 44

Uma equipe quer testar o aplicativo em muitos aparelhos reais, na nuvem. Qual serviço usar?

- **A.** AWS Device Farm
- **B.** AWS Amplify
- **C.** Amazon Pinpoint
- **D.** Amazon API Gateway

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Device Farm: celulares e navegadores reais para teste.

</details>

## Questão 46

Uma empresa precisa integrar cargas Apache Kafka à AWS. Qual serviço oferece Kafka gerenciado e altamente disponível?

- **A.** Amazon MSK
- **B.** Amazon Kinesis Data Streams
- **C.** Amazon SQS
- **D.** AWS Glue Streaming

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Kafka: Amazon MSK.
- B: parecido na ideia, mas com outra API.

</details>
