# Questões do módulo 12

[Teoria](README.md) · [English version](../../12-Architecture-Patterns/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 16; outras 4 ficaram para o simulado final.

## Questão 1

Uma aplicação web deve aguentar picos imprevisíveis, com o mínimo de operação, escala automática e pagamento por uso. Qual arquitetura é a MAIS adequada?

- **A.** EC2 com Auto Scaling atrás de um ALB
- **B.** Serverless com S3, CloudFront, API Gateway, Lambda e DynamoDB
- **C.** Contêineres ECS em instâncias EC2
- **D.** EC2 com escala manual

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Pagamento por uso + pouca operação + pico imprevisível = serverless.
- A: escala, mas cobra pelas instâncias ligadas.

</details>

## Questão 2

Uma aplicação deve sobreviver à queda de uma AZ inteira, com RTO abaixo de 5 minutos. Que padrão implementar?

- **A.** Uma AZ com backups automáticos
- **B.** Multi-AZ com Auto Scaling e Application Load Balancer
- **C.** Replicação entre Regions com failover manual
- **D.** Uma Region com snapshots diários

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O ALB para de enviar tráfego à AZ que caiu, e o Auto Scaling repõe a capacidade nas outras.
- C: protege de outra coisa, a queda da Region, e o passo manual demora.

</details>

## Questão 3

Uma empresa aceita perder até 1 hora de dados (RPO) e levar 4 horas para voltar (RTO) no banco de produção. Qual estratégia de DR é a MAIS econômica?

- **A.** Multi-site active-active
- **B.** Warm standby
- **C.** Pilot light
- **D.** Backup and restore

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Referência da AWS: backup and restore tem RPO em **horas** e RTO de até **24 horas**. Pilot light tem RPO em **minutos** e RTO em **dezenas de minutos**.
- Pilot light é a mais barata que atende com folga.
- Zona cinzenta: com recuperação a um ponto no tempo, o backup pode chegar a 1 hora de RPO. O risco é não restaurar tudo em 4 horas.

</details>

## Questão 4

Uma aplicação lê muito o banco, e os dados mudam pouco. Que estratégia de cache usar?

- **A.** Write-through
- **B.** Cache-aside (lazy loading) com ElastiCache
- **C.** Só connection pooling
- **D.** Aumentar a instância do banco

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A aplicação olha o cache; se não achar, lê o banco e guarda. Só entra no cache o que é usado.
- A: grava no cache a cada escrita; útil quando o dado não pode ficar velho.

</details>

## Questão 5

Microsserviços precisam ser desacoplados para aguentar picos sem perder mensagens. Que padrão usar?

- **A.** Chamadas diretas de API
- **B.** Filas SQS entre os serviços
- **C.** Banco de dados compartilhado
- **D.** Arquivos no S3

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A fila guarda as mensagens até o consumidor dar conta.

</details>

## Questão 7

Um processamento em lote noturno tolera interrupções. Que computação usar para o menor custo?

- **A.** EC2 On-Demand
- **B.** Reserved Instances
- **C.** Spot Instances
- **D.** Dedicated Hosts

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Tolera interrupção: Spot, com até 90% de desconto.

</details>

## Questão 8

Uma aplicação exige latência abaixo de um milissegundo, com acesso por chave e valor. Qual solução usar?

- **A.** RDS com read replicas
- **B.** DynamoDB com DAX
- **C.** Amazon Aurora
- **D.** Amazon Redshift

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O DynamoDB sozinho responde em milissegundos; com o DAX, em microssegundos.

</details>

## Questão 9

Uma aplicação global precisa servir conteúdo estático com a menor latência possível. Que arquitetura usar?

- **A.** EC2 em várias Regions
- **B.** S3 com CloudFront
- **C.** S3 com Cross-Region Replication
- **D.** ALB em várias Regions

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Estático e global: S3 + CloudFront, com Origin Access Control para manter o bucket privado.

</details>

## Questão 12

Uma aplicação em várias Regions precisa de um banco com escrita em todas elas e resolução automática de conflitos. Qual usar?

- **A.** RDS com read replicas entre Regions
- **B.** Aurora Global Database
- **C.** DynamoDB Global Tables
- **D.** Redshift com snapshots entre Regions

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Todas as réplicas aceitam escrita. No modo padrão, vence a última gravação.
- B: só a Region primária grava.

</details>

## Questão 13

Uma empresa quer pub/sub, com vários consumidores recebendo a mesma mensagem. Qual serviço usar?

- **A.** SQS Standard
- **B.** SQS FIFO
- **C.** Amazon SNS
- **D.** Kinesis Data Streams

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Pub/sub: SNS.
- A e B: cada mensagem vai para um consumidor.

</details>

## Questão 14

Uma aplicação processa imagens enviadas (redimensiona, aplica filtros, atualiza o banco), o que leva alguns minutos. Que arquitetura é confiável?

- **A.** API Gateway → Lambda, processando na hora
- **B.** API Gateway → Lambda → S3 → Lambda (acionada pelo S3) → DynamoDB
- **C.** Instâncias EC2 que consultam o S3
- **D.** Enviar direto para o EC2

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O envio termina rápido, e o processamento segue separado, com novas tentativas.
- A: o API Gateway espera 29 segundos por padrão; não serve para minutos.
- Uma fila SQS com DLQ entre o S3 e a Lambda deixaria ainda mais robusto.

</details>

## Questão 15

Uma aplicação financeira exige transações ACID entre tabelas relacionais e escala de leitura. Qual solução usar?

- **A.** DynamoDB
- **B.** Amazon Aurora com read replicas
- **C.** Amazon Redshift
- **D.** ElastiCache

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Relacional, ACID e até 15 réplicas de leitura: Aurora.
- A: tem transações, mas não é relacional.

</details>

## Questão 16

Uma aplicação web precisa aguentar um salto repentino de 10 vezes no tráfego em lançamentos. Que padrão usar?

- **A.** Capacidade fixa com escala manual
- **B.** Auto Scaling com target tracking por CPU
- **C.** Pré-aquecimento com scheduled scaling
- **D.** Serverless com Lambda e DynamoDB on-demand

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- Escala em segundos, sem planejar capacidade.
- B: reage em minutos, tarde para um salto repentino.
- C: serve se a data e o tamanho do pico forem conhecidos.

</details>

## Questão 17

Uma aplicação usa CloudFront, ALB, EC2 e RDS. Usuários de uma região do mundo relatam lentidão. Qual é a solução MAIS provável?

- **A.** Aumentar a instância EC2
- **B.** Publicar a aplicação na Region desses usuários, com latency-based routing no Route 53
- **C.** Ativar compressão no CloudFront
- **D.** Usar Provisioned IOPS no RDS

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Só um grupo é afetado: o problema é distância, não capacidade.
- O CloudFront já cobre o estático; o dinâmico ainda viaja até a origem.

</details>

## Questão 19

Um processamento lê mensagens de uma fila e só as apaga depois de concluir com sucesso. Que serviço e padrão usar?

- **A.** SNS com exclusão imediata
- **B.** SQS com visibility timeout e exclusão explícita
- **C.** Kinesis com checkpoint
- **D.** EventBridge com Lambda

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A mensagem lida fica invisível. Se o consumidor falhar, ela volta à fila.
- Ajuste o visibility timeout acima do tempo de processamento.

</details>

## Questão 20

Um ambiente de desenvolvimento funciona de segunda a sexta, das 9h às 18h, com EC2, RDS e NAT gateway. Como reduzir o custo?

- **A.** Usar Reserved Instances
- **B.** Usar o Instance Scheduler para ligar e desligar fora do expediente
- **C.** Migrar para serverless
- **D.** Usar Spot Instances

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- São 45 das 168 horas da semana: o ambiente fica desligado 73% do tempo.
- O Instance Scheduler cuida de EC2 e RDS. O **NAT gateway não tem botão de parar**: é cobrado enquanto existir.

</details>
