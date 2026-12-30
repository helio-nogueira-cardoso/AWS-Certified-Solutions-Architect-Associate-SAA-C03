# Questões do módulo 11

[Teoria](README.md) · [English version](../../11-Analytics/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 19; outras 5 ficaram para o simulado final.

## Questão 1

Uma empresa guarda logs em CSV no S3. Um analista precisa rodar consultas SQL pontuais, sem montar infraestrutura. Qual serviço usar?

- **A.** Amazon EMR
- **B.** Amazon Athena
- **C.** Amazon Redshift
- **D.** AWS Glue

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- SQL direto no S3, sem servidor e pago por dado lido: Athena.

</details>

## Questão 2

Uma arquiteta quer reduzir o custo do Athena. Os dados estão em CSV, e cada consulta lê tudo. O que fazer?

- **A.** Aumentar o timeout
- **B.** Converter para Parquet e particionar pelos campos mais consultados
- **C.** Mover para o Redshift
- **D.** Ativar versionamento no S3

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Athena cobra por TB lido. Parquet lê só as colunas pedidas, e a partição pula pastas inteiras.

</details>

## Questão 3

Uma aplicação precisa receber cliques de um site em tempo real, aplicar lógica própria e gravar no DynamoDB. Qual serviço usar na ingestão?

- **A.** Kinesis Data Streams
- **B.** Kinesis Data Firehose
- **C.** Amazon SQS
- **D.** AWS DataSync

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Tempo real com processamento próprio: Data Streams.
- B: entrega em destinos prontos, e o DynamoDB não é um deles.

</details>

## Questão 6

Uma empresa precisa processar streaming em tempo real com SQL e alertar quando limites forem ultrapassados. Qual serviço usar?

- **A.** Amazon Athena
- **B.** Kinesis Data Analytics
- **C.** Kinesis Data Firehose
- **D.** AWS Glue

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- É análise contínua sobre um fluxo.
- **Nome novo:** Amazon Managed Service for Apache Flink. A versão só com SQL foi descontinuada; hoje se usa Flink, que também aceita SQL.
- A: consulta dados parados no S3.

</details>

## Questão 7

Uma equipe precisa rodar jobs Apache Spark em grandes volumes, com um serviço que cuide da infraestrutura. Qual usar?

- **A.** Amazon Athena
- **B.** Amazon EMR
- **C.** AWS Glue
- **D.** Amazon Kinesis

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Spark, Hadoop, Hive ou HBase com controle do ambiente: EMR.
- C: também roda Spark, sem servidor. Prefira Glue quando o enunciado falar em **ETL** e catálogo.

</details>

## Questão 10

Um Kinesis Data Stream tem 4 shards e recebe 5.000 registros por segundo. Qual é o problema provável e a solução?

- **A.** Shards acima da capacidade; acrescentar shards
- **B.** Retenção curta; aumentar
- **C.** Nenhum, está dentro do limite
- **D.** Usar Firehose no lugar

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Cada shard aceita 1.000 registros ou 1 MB por segundo. Com 4, o teto é 4.000: faltam pelo menos 1.
- O modo on-demand ajusta sozinho.

</details>

## Questão 11

Uma empresa quer painéis interativos com dados do S3, RDS e Redshift. Qual serviço usar?

- **A.** Amazon Athena
- **B.** Amazon QuickSight
- **C.** Amazon CloudWatch
- **D.** Kinesis Data Analytics

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Painel de negócios (BI): QuickSight.
- A AWS agora o apresenta como parte do Amazon Quick, nome usado na lista oficial da prova.

</details>

## Questão 12

Os dados do Kinesis Data Streams precisam ficar 7 dias para reprocessamento. O que configurar?

- **A.** Retenção de 168 horas (7 dias)
- **B.** Firehose com buffer de 7 dias
- **C.** Retenção estendida no S3
- **D.** Não é possível passar de 24 horas

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O padrão é 24 horas, e o máximo, 365 dias.

</details>

## Questão 13

Um pipeline de ETL precisa transformar dados de várias fontes, catalogar metadados e rodar em horários definidos. Qual serviço faz isso?

- **A.** Amazon EMR
- **B.** AWS Glue
- **C.** AWS Data Pipeline
- **D.** Amazon Athena

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- ETL + catálogo + agendamento, sem servidor: Glue.

</details>

## Questão 14

Uma empresa coleta logs no CloudWatch Logs e quer analisá-los com SQL. Qual é a solução MAIS econômica?

- **A.** Manter no CloudWatch e usar Logs Insights
- **B.** Exportar para o S3 e consultar com Athena
- **C.** Enviar ao Kinesis e usar Data Analytics
- **D.** Carregar no Redshift

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Guardar no S3 custa menos do que no CloudWatch Logs, e o Athena cobra só pelo que lê.
- A: hoje o Logs Insights também aceita SQL. É melhor para logs recentes, sem exportar.

</details>

## Questão 15

Um stream do Firehose deve transformar JSON com uma função Lambda antes de gravar no S3. Como configurar?

- **A.** O Firehose não transforma dados
- **B.** Ativar a transformação e informar o ARN da Lambda
- **C.** Usar Kinesis Data Analytics
- **D.** Transformar antes de enviar

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A Lambda recebe cada lote e devolve os registros transformados.
- Para converter JSON em Parquet ou ORC, o Firehose já faz sozinho.

</details>

## Questão 17

Com Athena e Glue Data Catalog, cada equipe só pode consultar os próprios dados. Como controlar?

- **A.** Bucket policies
- **B.** Políticas IAM com permissões do Glue Data Catalog
- **C.** Contas AWS separadas
- **D.** Só workgroups

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Limite por banco e tabela no catálogo, junto com o acesso ao S3.
- Para controle por coluna ou linha, a resposta é o AWS Lake Formation.

</details>

## Questão 18

Uma aplicação em tempo real precisa manter a ordem dos eventos de cada usuário. Que recurso do Kinesis garante isso?

- **A.** Usar o mesmo shard para tudo
- **B.** Usar o ID do usuário como partition key
- **C.** Ativar enhanced fan-out
- **D.** Distribuir entre shards por rodízio

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Mesma partition key, mesmo shard, ordem mantida.
- A: mantém a ordem, mas perde a escala. C: aumenta a vazão de leitura.

</details>

## Questão 19

Uma empresa quer levar VPC Flow Logs ao S3, para analisar com Athena, de forma gerenciada. O que configurar?

- **A.** Kinesis Data Streams com Lambda
- **B.** Firehose como destino dos Flow Logs
- **C.** CloudWatch Logs com exportação manual
- **D.** EC2 com scripts

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Firehose é um destino aceito e grava no S3.
- Mais simples ainda: os Flow Logs podem ir **direto** para o S3. Se essa opção aparecer, escolha-a.

</details>

## Questão 20

Um workgroup do Athena tem um controle de uso de 1 TB **por dia**. Uma consulta leria 1,5 TB. O que acontece?

- **A.** A consulta roda e lê 1,5 TB, sem aviso
- **B.** A consulta é rejeitada
- **C.** A consulta roda, mas lê só 1 TB
- **D.** O usuário é avisado, mas a consulta continua

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- O limite por período do workgroup só **avisa**: ao passar do valor, um alarme notifica um tópico do SNS.
- Quem **cancela** a consulta é o outro controle, o limite **por consulta** (*per-query*).
- O guia original marca B, que seria a resposta para o limite por consulta.

</details>

## Questão 21

Uma empresa financeira quer oferecer a seus analistas conjuntos de dados de terceiros, por assinatura e com atualização automática. Qual serviço usar?

- **A.** AWS Data Exchange
- **B.** Amazon S3
- **C.** AWS Glue Data Catalog
- **D.** Compartilhamento de dados do Redshift

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Dados de terceiros por assinatura: Data Exchange.

</details>

## Questão 22

Uma empresa de saúde quer um data lake seguro, com controle de acesso fino e catálogo. Qual serviço gerencia permissões e catálogo?

- **A.** AWS Lake Formation
- **B.** Amazon S3
- **C.** AWS Glue
- **D.** Amazon Athena

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O Lake Formation controla por banco, tabela, coluna e linha, em cima do Glue Data Catalog.
- C: cataloga, mas sem o controle fino.

</details>

## Questão 23

Uma empresa de mídia precisa buscar e visualizar grandes volumes de logs quase em tempo real. Qual serviço é o mais indicado?

- **A.** Amazon OpenSearch Service
- **B.** Amazon Athena
- **C.** Amazon Redshift
- **D.** AWS Glue

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Busca em texto e painéis de log: OpenSearch.

</details>

## Questão 24

Uma equipe precisa receber streaming do Apache Kafka na AWS. Qual serviço oferece Kafka gerenciado?

- **A.** Amazon MSK
- **B.** Kinesis Data Streams
- **C.** Amazon SQS
- **D.** AWS Glue Streaming

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Kafka: Amazon MSK.

</details>
