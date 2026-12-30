# Questões do módulo 03

[Teoria](README.md) · [English version](../../03-Compute/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 22; outras 6 ficaram para o simulado final.

## Questão 2

Uma aplicação tem picos previsíveis toda segunda-feira às 9h. Qual é a abordagem de Auto Scaling MAIS econômica?

- **A.** Target Tracking Scaling
- **B.** Simple Scaling
- **C.** Step Scaling
- **D.** Scheduled Scaling

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- Horário conhecido: agende o aumento para antes do pico e a redução para depois.
- A, B e C reagem à métrica, quando o pico já começou.

</details>

## Questão 4

Microsserviços precisam de um load balancer para milhões de requisições por segundo, com latência ultrabaixa e IPs estáticos. Qual usar?

- **A.** Application Load Balancer
- **B.** Network Load Balancer
- **C.** Classic Load Balancer
- **D.** CloudFront

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O NLB trabalha na camada 4 e dá um IP estático por AZ.
- A: o ALB não tem IP fixo.

</details>

## Questão 5

Uma empresa quer executar código em resposta a eventos, sem gerenciar servidores, só quando acionado e com escala automática. Qual serviço usar?

- **A.** Amazon EC2 com Auto Scaling
- **B.** AWS Lambda
- **C.** Amazon ECS
- **D.** AWS Elastic Beanstalk

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Evento, sem servidor e pagamento por uso: Lambda.
- A e D mantêm instâncias ligadas.

</details>

## Questão 6

Uma aplicação em EC2 tem tráfego variável e deve manter a CPU média em 50%. Qual política de Auto Scaling usar?

- **A.** Simple Scaling
- **B.** Step Scaling
- **C.** Target Tracking Scaling
- **D.** Predictive Scaling

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Target tracking funciona como um termostato: você informa o alvo, e o grupo se ajusta.
- D: prevê a demanda pelo histórico; não mantém um alvo sozinha.

</details>

## Questão 8

Instâncias EC2 de um mesmo cluster precisam de baixa latência e alta vazão entre si. Qual placement group usar?

- **A.** Cluster
- **B.** Spread
- **C.** Partition
- **D.** Nenhum

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Cluster deixa as instâncias próximas, na mesma AZ.
- Spread separa em hardware distinto, com no máximo 7 instâncias por AZ.
- Partition separa em grupos, para Hadoop, Kafka e Cassandra.

</details>

## Questão 9

Uma empresa quer publicar uma aplicação web com escala, balanceamento e monitoramento automáticos, sem cuidar da infraestrutura. Qual serviço usar?

- **A.** AWS Lambda
- **B.** Amazon EC2 com Auto Scaling
- **C.** AWS Elastic Beanstalk
- **D.** Amazon Lightsail

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- No Beanstalk, você envia o código, e ele monta EC2, ALB e Auto Scaling.
- B: você montaria tudo.
- D: simples e com preço fixo, mas fora do escopo da prova.

</details>

## Questão 10

Uma aplicação exige capacidade EC2 garantida em uma AZ específica, sem compromisso de longo prazo. Qual opção usar?

- **A.** Reserved Instances
- **B.** Savings Plans
- **C.** On-Demand Capacity Reservations
- **D.** Spot Instances

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A Capacity Reservation garante a vaga e pode ser cancelada quando você quiser. Você paga mesmo sem usar.
- A: a RI zonal reserva capacidade, mas exige 1 ou 3 anos.
- B: dá desconto, não reserva capacidade.

</details>

## Questão 11

Uma função Lambda dá timeout depois de 3 segundos ao processar arquivos grandes. O que mudar?

- **A.** Aumentar a memória da função
- **B.** Aumentar o timeout da função
- **C.** Usar Lambda layers
- **D.** Trocar por EC2

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- 3 segundos é o timeout padrão. Basta aumentá-lo.
- A: mais memória traz mais CPU e pode acelerar, mas não muda o limite de tempo.

</details>

## Questão 12

Por conformidade, uma empresa precisa de servidores físicos dedicados para suas instâncias EC2. Qual opção usar?

- **A.** Dedicated Instances
- **B.** Dedicated Hosts
- **C.** Reserved Instances
- **D.** Spot Instances

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Dedicated Host dá o servidor físico inteiro, com visão de sockets e núcleos.
- É a resposta quando há licença por núcleo ou socket (BYOL).
- A: isola o hardware, mas sem controle do servidor.

</details>

## Questão 13

Um grupo de Auto Scaling tem 10 instâncias. Um administrador encerra 3 manualmente. O que acontece?

- **A.** O Auto Scaling encerra mais 3
- **B.** O Auto Scaling inicia 3 novas
- **C.** Nada
- **D.** O Auto Scaling envia um alerta

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O grupo mantém a capacidade desejada (10) e repõe as que faltam.

</details>

## Questão 14

Um processamento em lote usa funções Lambda e precisa coordenar várias etapas, com tratamento de erros e novas tentativas. Qual serviço usar?

- **A.** Amazon SQS
- **B.** Amazon SNS
- **C.** AWS Step Functions
- **D.** Amazon EventBridge

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Step Functions orquestra as etapas, com Retry, Catch e fluxo visual.
- A e B transportam mensagens. D encaminha eventos.

</details>

## Questão 15

Uma aplicação precisa de uma CPU de base constante e de picos ocasionais acima dela. Qual tipo de instância usar?

- **A.** M5 (uso geral)
- **B.** C5 (otimizada para computação)
- **C.** T3 (burstable)
- **D.** R5 (otimizada para memória)

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A família T acumula créditos de CPU quando está ociosa e gasta nos picos.

</details>

## Questão 16

Uma empresa quer rodar contêineres com Kubernetes sem gerenciar o control plane. Qual serviço usar?

- **A.** Amazon ECS
- **B.** Amazon EKS
- **C.** AWS Fargate
- **D.** AWS Elastic Beanstalk

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- EKS é o Kubernetes gerenciado.
- A: orquestrador próprio da AWS. C: é onde os contêineres rodam, não o orquestrador.

</details>

## Questão 17

Um grupo de Auto Scaling precisa garantir que as novas instâncias estejam prontas antes de receber requisições. O que configurar?

- **A.** EC2 Status Checks
- **B.** ELB Health Checks
- **C.** Auto Scaling Health Check Grace Period
- **D.** Alarmes do CloudWatch

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O load balancer só envia tráfego a um alvo novo depois que ele passa no health check inicial.
- C faz outra coisa: impede o Auto Scaling de **encerrar** cedo demais uma instância que ainda está subindo. Não segura o tráfego.
- O guia original marca C; a documentação da AWS sustenta B.
- Na prática, use os dois. Para preparar a instância antes, há também os lifecycle hooks.

</details>

## Questão 18

Uma empresa quer migrar aplicações Windows para a AWS por lift-and-shift, sem refatorar. Qual opção é a MAIS adequada?

- **A.** AWS Lambda
- **B.** Amazon ECS
- **C.** Amazon EC2
- **D.** AWS Fargate

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O EC2 aceita a aplicação como ela é.
- As outras exigem adaptar para função ou contêiner.

</details>

## Questão 19

Uma aplicação Lambda é acionada por eventos do S3. No pico, milhares de arquivos chegam ao mesmo tempo. Como a Lambda lida com isso?

- **A.** Aumentando a memória
- **B.** Com reserved concurrency
- **C.** Escalando automaticamente, em paralelo
- **D.** Com Step Functions

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Cada evento pode abrir uma execução nova. O padrão é de 1.000 execuções simultâneas por Region.
- Acima disso há throttling. Eventos assíncronos, como os do S3, ficam na fila e são tentados de novo.
- B: reserva e também **limita** a função.

</details>

## Questão 20

Uma aplicação web em várias instâncias EC2, atrás de um ALB, precisa manter a sessão do usuário. Como guardar esse estado?

- **A.** No disco local da instância
- **B.** Com sticky sessions no ALB
- **C.** No Amazon ElastiCache ou no DynamoDB
- **D.** Usando NLB no lugar do ALB

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Com a sessão fora do servidor, qualquer instância atende, e nada se perde se uma cair.
- B: funciona, mas a sessão some junto com a instância.

</details>

## Questão 21

Uma empresa precisa rodar serviços da AWS no próprio data center, por exigência de residência de dados, com experiência híbrida consistente. Qual serviço usar?

- **A.** AWS Outposts
- **B.** Amazon EC2 Dedicated Hosts
- **C.** AWS Snowball Edge
- **D.** AWS Direct Connect

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O Outposts é hardware da AWS instalado no seu prédio, com as mesmas APIs.
- B: fica no data center da AWS. D: é só a conexão.

</details>

## Questão 23

Uma equipe quer publicar e usar aplicações serverless prontas, da AWS e de terceiros. Qual serviço usar?

- **A.** AWS Serverless Application Repository
- **B.** AWS Marketplace
- **C.** AWS Lambda Layers
- **D.** AWS CloudFormation StackSets

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- É um repositório de aplicações serverless empacotadas com AWS SAM.
- C: compartilha bibliotecas entre funções. D: replica stacks em contas e Regions.

</details>

## Questão 25

Uma empresa global precisa de computação e armazenamento da AWS na borda das redes móveis, com latência ultrabaixa. Qual serviço usar?

- **A.** AWS Wavelength
- **B.** AWS Outposts
- **C.** Amazon CloudFront
- **D.** AWS Direct Connect

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Rede móvel ou 5G: Wavelength.
- B: no seu data center. C: cache de conteúdo.

</details>

## Questão 26

Uma empresa quer rodar cargas de Amazon ECS e EKS na própria infraestrutura, fora da AWS. Quais soluções usar?

- **A.** Amazon ECS Anywhere e Amazon EKS Anywhere
- **B.** AWS Outposts
- **C.** AWS Fargate
- **D.** Amazon EC2 Dedicated Hosts

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- As duas usam o seu hardware.
- No ECS Anywhere, o control plane fica na AWS. No EKS Anywhere, o cluster inteiro roda com você.
- B: exige hardware da AWS.

</details>

## Questão 28

Uma instituição financeira precisa de um banco de registros (ledger) gerenciado, imutável e verificável por criptografia. Qual serviço usar?

- **A.** Amazon QLDB
- **B.** Amazon Aurora
- **C.** Amazon RDS
- **D.** Amazon DynamoDB

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- **Questão histórica:** o QLDB foi encerrado em 2025 e não está na lista oficial de serviços da prova.
- Entre as opções, só ele era um ledger. Hoje, o caminho sugerido pela AWS é o Aurora PostgreSQL com auditoria.

</details>
