# Módulo 08: Integração de aplicações

[English version](../../08-Application-Integration/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Fila, tópico, barramento ou fluxo: qual a diferença?
2. SQS Standard ou FIFO?
3. O que é o visibility timeout e quando ajustá-lo?
4. Data Streams ou Firehose?
5. REST API ou HTTP API?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| SQS, SNS e Kinesis | [Be A Better Dev, 23 min](https://youtu.be/RoKAEzdcr7k) | [Adriano Torres, 35 min](https://youtu.be/JeTHujVo_Do) |
| Kinesis | [Be A Better Dev, 31 min](https://youtu.be/_bRTlb9b59Y) | O mesmo vídeo acima |
| API Gateway | [AWS: REST ou HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html) | [Adriano Torres, 35 min](https://youtu.be/BmR4Rgl0jfM) |
| Step Functions | [AWS: tipos de workflow](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html) | Seção 5 desta página |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. Por que desacoplar

Se o serviço A chama o B direto, a queda de B derruba A. Com uma fila no meio, as mensagens esperam.

| Serviço | Modelo | Quem recebe |
|---|---|---|
| **SQS** | Fila | **Um** consumidor por mensagem |
| **SNS** | Tópico (pub/sub) | **Todos** os assinantes |
| **EventBridge** | Barramento com regras | Destinos escolhidos pelo **conteúdo** |
| **Kinesis Data Streams** | Fluxo contínuo | Vários leitores, com **ordem** e releitura |

## 2. Amazon SQS

| | Standard | FIFO |
|---|---|---|
| Vazão | Quase ilimitada | 300 operações por segundo, ou 3.000 mensagens com lotes; muito mais no modo *high throughput* |
| Ordem | Melhor esforço | **Garantida** por *message group* |
| Entrega | Pelo menos uma vez | Processamento **exatamente uma vez** |
| Nome | Livre | Termina em `.fifo` |

| Item | Valor |
|---|---|
| Tamanho da mensagem | Até **1 MiB** (acima disso, guarde no S3 e envie o endereço) |
| Retenção | 1 minuto a 14 dias; padrão de 4 dias |
| Visibility timeout | Padrão de 30 segundos; máximo de 12 horas |
| Atraso na entrega | Até 15 minutos |

> ⚠️ O limite antigo era de **256 KB**, e muitas questões ainda usam esse número. Para mensagens de vários megabytes, a resposta é a mesma: S3 com ponteiro.

- **Visibility timeout:** a mensagem lida some da fila por um tempo. Se o consumidor não apagá-la, ela volta. Mensagem processada em dobro? **Aumente** esse tempo.
- **Dead-letter queue (DLQ):** recebe as que falharam várias vezes, para análise.
- **Long polling:** espera até 20 segundos por mensagem. Reduz chamadas vazias e custo.

## 3. Amazon SNS

- Assinantes: SQS, Lambda, HTTP, e-mail, SMS, push e Firehose.
- **Filtro de mensagens:** cada assinante recebe só o que interessa.
- **SNS FIFO:** mantém a ordem e entrega em filas SQS, FIFO ou Standard.
- Mensagem de 256 KiB por padrão, que pode subir para 1 MiB.

**Fan-out:** SNS na frente de várias filas SQS. Uma publicação, uma cópia por serviço, e cada um no seu ritmo.

> 🎯 **Na prova:** SNS não guarda mensagens. "Não pode perder" e "vários serviços" juntos pedem SNS + SQS.

## 4. Amazon EventBridge

- Recebe eventos da AWS, de SaaS parceiros e das suas aplicações.
- **Regras** filtram pelo conteúdo e enviam a um ou mais destinos.
- **EventBridge Scheduler:** agenda tarefas, uma vez ou de forma recorrente. As regras agendadas são o jeito antigo.
- **EventBridge Pipes:** liga uma origem a um destino, com filtro e transformação.
- **Archive e replay:** guarda e reenvia eventos.

**SNS ou EventBridge?** SNS para muitos assinantes e entrega rápida, inclusive a pessoas. EventBridge para regras por conteúdo, SaaS e eventos de serviços da AWS.

## 5. AWS Step Functions

Orquestra etapas com fluxo visual, condições, paralelismo, Retry e Catch.

| | Standard | Express |
|---|---|---|
| Duração | Até **1 ano** | Até **5 minutos** |
| Execução | Exatamente uma vez | Pelo menos uma vez (assíncrono) |
| Cobrança | Por transição | Por execução, duração e memória |
| Uso | Pedidos, aprovação humana | IoT, alto volume |

## 6. Streaming

| | Kinesis Data Streams | Amazon Data Firehose |
|---|---|---|
| O que faz | Guarda o fluxo para os **seus** consumidores | **Entrega** em um destino |
| Latência | Tempo real | Quase real: junta por tempo ou tamanho |
| Retenção | 24 horas a 365 dias | Nenhuma |
| Escala | Shards ou on-demand | Automática |
| Destinos | O que você programar | S3, Redshift, OpenSearch, Splunk, HTTP |

- **Shard:** entrada de 1 MB ou 1.000 registros por segundo; saída de 2 MB por segundo.
- **Partition key:** mesma chave, mesmo shard, ordem mantida.
- **Enhanced fan-out:** 2 MB por segundo para cada consumidor.
- **Amazon MSK:** Kafka gerenciado, para quem já usa Kafka.

O Firehose se chamava *Kinesis Data Firehose*, nome que ainda aparece em questões.

> 🎯 **Na prova:** "reprocessar" ou "vários consumidores" é Data Streams. "Levar ao S3 com o mínimo de operação" é Firehose.

## 7. API Gateway e AppSync

O módulo original não explica o API Gateway, que cai na prova.

| | REST API | HTTP API |
|---|---|---|
| Preço | Maior | Menor |
| Cache | Sim | Não |
| API keys e limites por cliente | Sim | Não |
| WAF | Sim | Não |
| API privada | Sim | Não |

- Há também a **WebSocket API**, para chat e painéis ao vivo.
- **Timeout:** 29 segundos por padrão. Para tarefas longas, responda logo e processe com SQS ou Step Functions.
- **Throttling:** 10.000 requisições por segundo por conta e Region, por padrão.
- **Autorização:** IAM, Cognito ou Lambda authorizer.
- **AppSync:** APIs **GraphQL**, com dados em tempo real.

## 8. Outros

| Serviço | Quando |
|---|---|
| **Amazon MQ** | Migrar aplicações com ActiveMQ ou RabbitMQ (JMS, AMQP, MQTT) |
| **AppFlow** | Dados entre SaaS, como Salesforce, e a AWS |
| **Device Farm** | Testar em aparelhos reais |

O **Amazon Pinpoint** foi encerrado em 30/10/2026 e está fora da lista da prova.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Desacoplar, não perder mensagens | SQS |
| Ordem e sem duplicata | SQS FIFO |
| Uma mensagem, vários serviços | SNS + SQS |
| Regras pelo conteúdo, SaaS | EventBridge |
| Tarefa agendada | EventBridge Scheduler |
| Várias etapas com erros e condições | Step Functions |
| Tempo real com releitura | Kinesis Data Streams |
| Entregar no S3 sem código | Firehose |
| JMS ou AMQP | Amazon MQ |
| GraphQL | AppSync |

## Prática

1. Crie um tópico SNS com duas filas SQS e publique uma mensagem. Veja as duas cópias.
2. Leia uma mensagem sem apagar e espere o visibility timeout.
3. Configure uma DLQ com máximo de 2 tentativas.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Cotas de mensagens do SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)
- [SQS FIFO de alta vazão](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/high-throughput-fifo.html)
- [Entrega do SNS FIFO](https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html)
- [Limites do Kinesis](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)
- [REST ou HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Mensagem do SQS até 256 KB | Até **1 MiB** | [Cotas do SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html) |
| SNS até 256 KB | 256 KiB por padrão, até 1 MiB por configuração | [Cotas do SNS](https://docs.aws.amazon.com/general/latest/gr/sns.html) |
| SNS FIFO só entrega em SQS FIFO | Também em SQS **Standard** | [SNS FIFO](https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html) |
| Agendar com regras do EventBridge | Regras agendadas são legado; usar o **Scheduler** | [Agendamento](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html) |
| Kinesis Data Analytics com SQL | Versão SQL **descontinuada**; hoje, Managed Service for Apache Flink | [Descontinuação](https://docs.aws.amazon.com/kinesisanalytics/latest/dev/discontinuation.html) |
| Pinpoint como opção atual | Encerrado em 30/10/2026 | [Pinpoint](https://docs.aws.amazon.com/pinpoint/latest/userguide/welcome.html) |
| Não explica o API Gateway | Seção 7 acrescentada | [API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
