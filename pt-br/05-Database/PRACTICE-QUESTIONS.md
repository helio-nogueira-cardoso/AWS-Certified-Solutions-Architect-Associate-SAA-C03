# Questões do módulo 05

[Teoria](README.md) · [English version](../../05-Database/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 17; outras 5 ficaram para o simulado final.

## Questão 1

Uma empresa precisa de um banco relacional com escala automática, alta disponibilidade em várias AZs, failover automático e o mínimo de administração. Qual serviço usar?

- **A.** Amazon RDS MySQL
- **B.** Amazon Aurora
- **C.** Amazon DynamoDB
- **D.** Amazon Redshift

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Aurora mantém 6 cópias em 3 AZs, e o armazenamento cresce sozinho.
- A: atende em parte, mas com menos automação.
- C: não é relacional. D: é data warehouse.

</details>

## Questão 2

Uma aplicação exige latência muito baixa em leitura e escrita, com escala automática para milhões de requisições por segundo. Qual banco usar?

- **A.** Amazon RDS
- **B.** Amazon DynamoDB
- **C.** Amazon Aurora
- **D.** Amazon DocumentDB

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Milhões de requisições por segundo, com escala automática: DynamoDB.
- O enunciado em inglês fala em latência abaixo de 1 ms. A AWS promete **milissegundos de um dígito**. Para microssegundos na leitura, acrescente o DAX.

</details>

## Questão 3

Uma empresa quer guardar em cache o resultado de consultas, para aliviar a leitura no RDS. Qual serviço usar?

- **A.** Amazon CloudFront
- **B.** Amazon ElastiCache
- **C.** DynamoDB Accelerator (DAX)
- **D.** Amazon S3

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- ElastiCache é o cache em memória para qualquer banco.
- C: só funciona com DynamoDB. A: cache de conteúdo HTTP.

</details>

## Questão 4

Um data warehouse exige consultas analíticas complexas sobre petabytes. Qual serviço é o MAIS adequado?

- **A.** Amazon RDS
- **B.** Amazon DynamoDB
- **C.** Amazon Redshift
- **D.** Amazon Aurora

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Data warehouse e análise (OLAP): Redshift, com armazenamento em colunas.
- A e D: transações do dia a dia (OLTP).

</details>

## Questão 7

Uma empresa precisa de um RDS com failover automático para uma instância em outra AZ. O que configurar?

- **A.** Read replicas
- **B.** Multi-AZ
- **C.** Snapshots
- **D.** Replicação entre Regions

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Multi-AZ mantém uma cópia síncrona em espera. O failover leva em geral de 60 a 120 segundos, e o endereço não muda.
- A: serve para leitura, é assíncrona, e a promoção é manual.

</details>

## Questão 8

Uma aplicação com DynamoDB precisa consultar por atributos que não fazem parte da chave primária. Que recurso usar?

- **A.** DynamoDB Streams
- **B.** Global Secondary Index (GSI)
- **C.** Auto Scaling
- **D.** DAX

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O GSI cria outra chave de partição e pode ser adicionado a qualquer momento.
- O LSI muda só a sort key e precisa nascer com a tabela.

</details>

## Questão 9

Uma empresa quer latência de microssegundos nas leituras do DynamoDB. Que recurso ativar?

- **A.** DynamoDB Streams
- **B.** Global Tables
- **C.** DynamoDB Accelerator (DAX)
- **D.** Auto Scaling

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O DAX é um cache em memória compatível com a API do DynamoDB.
- Ele acelera leituras com consistência eventual.

</details>

## Questão 10

Um RDS precisa atender mais leituras. A escrita é baixa. Qual é a solução MAIS econômica?

- **A.** Trocar por uma instância maior
- **B.** Ativar Multi-AZ
- **C.** Criar read replicas
- **D.** Usar ElastiCache

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- As réplicas dividem a leitura sem mudar as consultas; basta apontar para outro endpoint.
- B: a cópia em espera não atende leitura.
- D: também ajuda quando as consultas se repetem, mas exige mudar o código.

</details>

## Questão 11

Uma aplicação global precisa de tabelas DynamoDB em várias Regions, com leitura e escrita locais de baixa latência. Que recurso usar?

- **A.** DynamoDB Streams
- **B.** DynamoDB Global Tables
- **C.** DynamoDB Cross-Region Replication
- **D.** AWS DMS

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Global Tables: todas as réplicas aceitam leitura e escrita.
- A: é o fluxo de mudanças de uma tabela.

</details>

## Questão 12

Uma empresa precisa manter backups do RDS por 90 dias. O que configurar?

- **A.** Backups automáticos com retenção de 90 dias
- **B.** Snapshots manuais
- **C.** Backups automáticos (35 dias) e snapshots manuais
- **D.** Replicação entre Regions

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O backup automático vai até 35 dias. O snapshot manual fica até você apagar.
- Na prática, o AWS Backup faz isso com um plano e retenção longa.

</details>

## Questão 15

Uma empresa usa RDS MySQL e quer criptografar um banco que nasceu sem criptografia. Qual é o caminho correto?

- **A.** Ativar a criptografia no banco existente
- **B.** Copiar o snapshot com criptografia e restaurar em uma nova instância
- **C.** Usar o KMS para criptografar no lugar
- **D.** Exportar e importar em uma instância criptografada

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A criptografia só é definida na criação. O caminho: snapshot, cópia criptografada, restauração, troca do endereço.
- D: funciona, com mais trabalho e parada.

</details>

## Questão 16

Uma tabela DynamoDB tem tráfego variável ao longo do dia. Que modo de capacidade usar para otimizar custos?

- **A.** Provisioned
- **B.** On-Demand
- **C.** Reserved
- **D.** Auto Scaling

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- On-demand é o modo padrão e o recomendado pela AWS para a maioria dos casos. Você paga por requisição.
- A: compensa com tráfego estável e previsível, combinado com auto scaling.

</details>

## Questão 17

Uma aplicação exige transações ACID entre várias tabelas do DynamoDB. Que recurso usar?

- **A.** DynamoDB Streams
- **B.** DynamoDB Transactions
- **C.** Operações em lote
- **D.** Global Tables

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Tudo ou nada: `TransactWriteItems` e `TransactGetItems`. Consome o dobro de capacidade.
- C: um lote pode falhar em parte.

</details>

## Questão 19

Um cluster Aurora precisa rodar consultas analíticas sem afetar a produção. O que configurar?

- **A.** Aurora Replicas
- **B.** Aurora Serverless
- **C.** Aurora Global Database
- **D.** RDS Read Replicas

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Mande a análise para uma réplica. Um **custom endpoint** separa as réplicas de análise das demais.

</details>

## Questão 20

Uma aplicação serverless precisa de um banco que ajuste a capacidade sozinho. Qual opção é a MAIS adequada?

- **A.** RDS com Auto Scaling
- **B.** Aurora Serverless
- **C.** DynamoDB On-Demand
- **D.** B e C

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- Relacional: Aurora Serverless. Chave-valor: DynamoDB on-demand.
- A: o auto scaling do RDS aumenta só o armazenamento.

</details>

## Questão 21

Uma equipe precisa de um banco gerenciado e altamente disponível, compatível com Apache Cassandra. Qual serviço usar?

- **A.** Amazon Keyspaces
- **B.** Amazon DynamoDB
- **C.** Amazon RDS for PostgreSQL
- **D.** Amazon Aurora

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Cassandra ou CQL: Keyspaces.

</details>

## Questão 22

Uma instituição financeira precisa de um banco de registros (ledger) imutável e verificável por criptografia. Qual serviço usar?

- **A.** Amazon QLDB
- **B.** Amazon Aurora
- **C.** Amazon RDS
- **D.** Amazon DynamoDB

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- **Questão histórica:** o QLDB foi encerrado em 2025 e não está na lista oficial de serviços da prova.
- Hoje, o caminho sugerido pela AWS é o Aurora PostgreSQL com auditoria.

</details>
