# Módulo 11: Analytics

[English version](../../11-Analytics/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Athena, Redshift, EMR ou Glue: quando usar cada um?
2. Como gastar menos no Athena?
3. O que o Glue Data Catalog faz para os outros serviços?
4. Como controlar acesso por coluna em um data lake?
5. Data Streams, Firehose ou MSK?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Athena | [Tiny Technical Tutorials, 19 min](https://youtu.be/Wkpl66NaqEA) | [Athena, Redshift, Glue e EMR: Adriano Torres, 27 min](https://youtu.be/dygZTR48Hwc) |
| Kinesis | [Be A Better Dev, 31 min](https://youtu.be/_bRTlb9b59Y) | [Adriano Torres, 35 min](https://youtu.be/JeTHujVo_Do) |
| Lake Formation | [AWS: o que é](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html) | Seção 5 desta página |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

O original traz muitos detalhes de configuração. Aqui ficou o que ajuda a **escolher** o serviço, que é o que a prova cobra.

## 1. Mapa dos serviços

| Etapa | Serviço |
|---|---|
| **Receber** | Kinesis Data Streams, Firehose, MSK, AppFlow, DataSync |
| **Guardar** | S3 (data lake), Redshift (data warehouse) |
| **Catalogar** | Glue Data Catalog |
| **Transformar** | Glue, EMR, Managed Service for Apache Flink |
| **Consultar** | Athena, Redshift, OpenSearch |
| **Mostrar** | QuickSight |
| **Governar** | Lake Formation |

## 2. Amazon Athena

SQL direto no S3, sem servidor. Cobra pelo volume **lido**, a partir de US$ 5 por TB em us-east-1.

**Para gastar menos e responder mais rápido:**

1. Use formato em colunas: **Parquet** ou ORC.
2. **Particione** pelo que você filtra, como ano, mês e dia.
3. **Comprima.**
4. Junte arquivos pequenos: mire em 128 MB ou mais.
5. Selecione só as colunas necessárias.

**Workgroups** separam equipes, custos e resultados. Eles têm dois limites diferentes:

| Limite | O que faz |
|---|---|
| **Por consulta** | **Cancela** a consulta que passar |
| **Por período** (hora ou dia) | Só **avisa**, pelo SNS |

Típico: logs do CloudTrail, do ALB, VPC Flow Logs e relatórios de custo.

## 3. AWS Glue

ETL (extrair, transformar e carregar) sem servidor.

| Peça | Papel |
|---|---|
| **Data Catalog** | Guarda os esquemas; usado por Athena, EMR e Redshift Spectrum |
| **Crawler** | Descobre o esquema e atualiza o catálogo |
| **Job** | Transforma, com Spark ou Python |
| **Job bookmark** | Lembra o que já foi processado |
| **DataBrew** | Limpeza visual, sem código |

> 🎯 **Na prova:** "converter CSV em Parquet com o mínimo de operação" é Glue. Se os dados estão chegando em **streaming**, o Firehose já converte.

## 4. Amazon EMR

Spark, Hadoop, Hive, HBase e outros, com controle do ambiente. Roda em EC2, EKS, Outposts ou serverless.

| Nó | Papel | Spot? |
|---|---|---|
| **Primary** | Coordena | Não |
| **Core** | Processa e guarda (HDFS) | Com cuidado |
| **Task** | Só processa | **Sim** |

Guarde os dados no S3, não só no HDFS: assim o cluster pode ser desligado.

**Glue ou EMR?** Glue para ETL simples de operar. EMR para quem já tem código Hadoop ou precisa ajustar o cluster.

## 5. AWS Lake Formation

Monta e governa um data lake no S3. Dá permissão por banco, tabela, **coluna** e **linha**, em um só lugar, para Athena, Redshift e outros.

> 🎯 **Na prova:** "acesso fino", "por coluna" ou "data lake com permissões centralizadas" é Lake Formation.

## 6. Streaming

O comparativo entre Data Streams e Firehose está no [módulo 08](../08-Application-Integration/README.md).

| Serviço | Quando |
|---|---|
| **Kinesis Data Streams** | Processamento próprio em tempo real |
| **Firehose** | Entregar em S3, Redshift ou OpenSearch |
| **Managed Service for Apache Flink** | Calcular **sobre o fluxo**: médias por minuto, anomalias |
| **MSK** | Já usa Kafka |
| **Kinesis Video Streams** | Vídeo de câmeras |

**Conta de shards:** cada um recebe 1 MB **ou** 1.000 registros por segundo, o que estourar primeiro. Com 5.000 registros pequenos por segundo, são 5 shards.

O antigo *Kinesis Data Analytics* virou **Managed Service for Apache Flink**. A versão só com SQL foi descontinuada.

## 7. Consultar e mostrar

| Serviço | Quando |
|---|---|
| **Redshift** | Consultas complexas e frequentes sobre dados estruturados |
| **OpenSearch** | Busca em texto e análise de logs quase em tempo real |
| **QuickSight** | Painéis para o negócio, com o motor em memória **SPICE** |
| **Data Exchange** | Assinar dados de terceiros |

O QuickSight agora faz parte do **Amazon Quick**, nome que aparece na lista oficial da prova. Muitas questões ainda dizem QuickSight.

**Athena ou Redshift?** Athena para perguntas esporádicas, sem infraestrutura. Redshift para uso intenso e constante, com muitas junções.

## 8. Um data lake típico

```
Fontes -> Firehose, DataSync ou AppFlow
              |
        S3: bruto -> tratado -> pronto
              |            |
        Glue Crawler    Glue Job
              |
        Data Catalog + Lake Formation
              |
        Athena, Redshift Spectrum, QuickSight
```

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| SQL no S3, sem servidor | Athena |
| Reduzir o custo do Athena | Parquet + partições |
| ETL sem servidor | Glue |
| Spark ou Hadoop com controle | EMR |
| Permissão por coluna | Lake Formation |
| Busca em logs | OpenSearch |
| Painel de negócios | QuickSight |
| Calcular sobre o fluxo | Managed Service for Apache Flink |
| Kafka | MSK |
| Dados de terceiros | Data Exchange |

## Prática

1. Envie um CSV ao S3, rode um crawler do Glue e consulte no Athena.
2. Crie uma cópia em Parquet com `CREATE TABLE AS SELECT` e compare o volume lido.
3. Crie um workgroup com limite por consulta de 100 MB.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Limites dos workgroups](https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html)
- [Tipos de nó do EMR](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html)
- [Lake Formation](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html)
- [Destinos dos VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)
- [Crawlers acionados por eventos](https://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| O limite diário do workgroup rejeita a consulta (questão 20) | Ele só **avisa**; quem cancela é o limite por consulta. A resposta passou de B para D | [Limites](https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html) |
| Kinesis Data Analytics com SQL | **Descontinuado**; hoje, Managed Service for Apache Flink | [Descontinuação](https://docs.aws.amazon.com/kinesisanalytics/latest/dev/discontinuation.html) |
| Registro do Kinesis até 1 MB | Até **10 MiB**; a vazão por shard continua a mesma | [Limites do Kinesis](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html) |
| Firehose só a partir de 60 segundos | Retirado: o mínimo depende do destino e da configuração | [Buffer do Firehose](https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html) |
| Spot Blocks e "master node" no EMR | Spot Blocks não existe mais; o nome atual é **primary node** | [Nós do EMR](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html) |
| QuickSight | Faz parte do **Amazon Quick** | [Lista da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html) |
| Preços do QuickSight | Retirados: mudam e não caem na prova | [Preços do QuickSight](https://aws.amazon.com/quick/quicksight/pricing/) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
