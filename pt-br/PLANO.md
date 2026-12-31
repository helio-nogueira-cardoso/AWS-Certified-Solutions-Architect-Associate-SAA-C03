# AWS SAA-C03: plano de 10 semanas

Prova: 65 questões, 130 minutos, 720 de 1.000 para passar, US$ 150. Ritmo sugerido: 6 a 8 horas por semana. Sem data marcada: a semana 1 começa quando você começar.

Os comandos `saa` são opcionais; veja [como instalar](README.md#estudar-pelo-terminal). Sem eles, siga as mesmas semanas pelas páginas de cada módulo.

Antes da semana 1, faça `saa diagnostico`: 20 questões que mostram em quais módulos ir mais devagar.

## Como estudar cada módulo

1. `saa videos` mostra os vídeos e o curso da semana; veja um idioma por tema. Lista completa em [VIDEOS.md](VIDEOS.md).
2. `saa ler`: leia a teoria em português. `saa ler --en` abre a original em inglês, e `saa ler --diagramas` mostra os desenhos.
3. Sem olhar, escreva em `saa anotar` a resposta das perguntas do módulo abaixo.
4. Confira no link oficial o que ficou estranho. O guia é da comunidade; se divergir da AWS, vale a AWS.
5. `saa questoes`: responda sem consulta. Marque `c` quando acertar no chute.
6. Faça a prática da semana.
7. `saa feito` quando acertar 75% ou mais e souber responder as perguntas do módulo.

Comece todo dia por `saa erros` e `saa revisar`. O segundo mostra até 20 cartões "se o enunciado diz, pense em" dos módulos concluídos. Erros e cartões voltam em 1, 7 e 21 dias.

**Não abra os PRACTICE-QUESTIONS.md em inglês, o simulador do site nem a pasta `questoes/`, nem o arquivo `simulado-2.json`.** Lá estão as questões guardadas para os seus dois simulados. As páginas de questões em português já saem sem elas.

## Antes de praticar na AWS

- Ative MFA no usuário raiz e não o use no dia a dia.
- Crie um orçamento de US$ 5 com alerta por e-mail.
- Apague tudo ao terminar cada prática. NAT Gateway, balanceador, RDS e IP público cobram parados.

## Semana 1: Fundamentos (01) e IAM (02)

- Região, zona de disponibilidade e ponto de presença: para que serve cada um?
- O que é responsabilidade da AWS e o que é sua?
- O que é serverless? Se o servidor existe, o que deixa de ser trabalho seu?
- O que é mechanical sympathy? Por que uma Lambda com mais memória pode custar o mesmo?
- Quando usar função (role) em vez de usuário? O que vence: permitir ou negar?
- **Prática (sem custo):** criar um grupo, uma política restrita a um bucket e uma função para EC2.
- **Leitura desta semana:** seções [3.1, serverless](01-AWS-Fundamentals/README.md#31-o-que-é-serverless), e [3.2, mechanical sympathy](01-AWS-Fundamentals/README.md#32-o-que-é-mechanical-sympathy). As semanas 3 e 8 partem delas.
- Oficial: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html

## Semana 2: Redes (06)

- O que torna uma sub-rede pública?
- Security group ou NACL: qual guarda estado e qual permite negar?
- NAT Gateway, endpoint de gateway ou endpoint de interface?
- Peering, Transit Gateway, VPN ou Direct Connect?
- **Prática:** VPC com sub-redes públicas e privadas em duas zonas. Desenhe antes de criar; não precisa ligar o NAT.
- Oficial: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html

## Semana 3: Computação (03)

- On-Demand, Reserved, Savings Plans ou Spot?
- ALB, NLB ou GWLB?
- Lambda, Fargate ou EC2: o que faz você descartar cada um?
- **Prática:** Auto Scaling com ALB em duas zonas. Derrube uma instância, veja a reposição e apague tudo.
- Oficial: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html e https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html

## Semana 4: Armazenamento (04)

- Bloco, arquivo ou objeto: EBS, EFS, FSx ou S3?
- Qual classe do S3 para cada padrão de acesso?
- **Prática:** bucket com versionamento, regra de ciclo de vida e bloqueio de acesso público.
- Oficial: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html

## Semana 5: Banco de dados (05)

- Multi-AZ ou réplica de leitura: qual é disponibilidade e qual é desempenho?
- RDS, Aurora ou DynamoDB?
- DAX ou ElastiCache?
- **Prática:** tabela no DynamoDB com índice secundário; compare consulta (query) e varredura (scan).
- Oficial: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html e https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html

## Semana 6: Integração (08)

- SQS, SNS, EventBridge ou Kinesis?
- Fila padrão ou FIFO? Para que serve a fila de mensagens mortas?
- **Prática:** SNS espalhando para duas filas SQS, uma delas com Lambda.
- Oficial: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html

## Semana 7: Segurança (07) e Monitoramento (09)

Segurança é o domínio de maior peso: 30%.

- SSE-S3, SSE-KMS ou SSE-C?
- Secrets Manager ou Parameter Store?
- GuardDuty, Inspector ou Macie: o que cada um procura?
- CloudWatch, CloudTrail ou Config?
- **Prática:** alarme no CloudWatch e busca de uma ação sua no CloudTrail.
- Oficial: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html

## Semana 8: Padrões de arquitetura (12) e Migração (10)

- As quatro estratégias de recuperação de desastre, da mais barata à mais rápida. O que são RTO e RPO?
- DataSync, DMS, Storage Gateway ou transferência física?
- **Prática (no papel):** desenhe um site de três camadas que sobreviva à queda de uma zona e depois à de uma região.
- Oficial: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html

## Semana 9: Analytics (11) e Custos (13)

- Athena, Redshift ou EMR?
- Kinesis Data Streams ou Firehose?
- Cost Explorer, Budgets ou relatório de custo e uso?
- **Prática:** consultar um CSV no S3 com o Athena.
- Oficial: https://docs.aws.amazon.com/athena/latest/ug/what-is.html

## Semana 10: Prática (14), simulado e decisão

1. `saa questoes 14` e `saa erros` até zerar os vencidos.
2. `saa simulado`, em horário e silêncio de prova. Revise os módulos com pior resultado.
3. Alguns dias depois, `saa simulado 2`: 65 questões novas, com o resultado por domínio da prova.
4. **Marque a prova com 80% ou mais nos dois.** Faça também as questões oficiais do Skill Builder e, se puder, um pacote pago de simulados.

## Créditos

Plano baseado no guia de ChathurangaVKD, licença MIT: https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03
