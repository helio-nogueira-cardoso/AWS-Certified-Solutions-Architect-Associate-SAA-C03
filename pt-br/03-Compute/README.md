# Módulo 03: Computação

[English version](../../03-Compute/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Como escolher entre EC2, Lambda, Fargate e Beanstalk?
2. Qual modelo de compra para cada tipo de carga?
3. ALB, NLB ou GWLB?
4. Qual política de Auto Scaling combina com cada padrão de tráfego?
5. O que se perde ao parar uma instância?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| EC2 | [Preços: Tiny Technical Tutorials, 9 min](https://youtu.be/-t148tYgnJU) | [Adriano Torres, 1h06](https://youtu.be/31ZmtGG3V8Y) |
| Load balancer | [Digital Cloud Training, 6 min](https://youtu.be/VFwLffElIgc) | [Adriano Torres, 46 min](https://youtu.be/-nf90hOfhH8) |
| Auto Scaling | [Rahul Wagh, 31 min](https://youtu.be/fwfkSxb1T-s) | O mesmo vídeo acima |
| ECS, Fargate e EKS | [AWS: o que é o ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html) | [Adriano Torres, 29 min](https://youtu.be/UHQVBUtVFB8) |
| Lambda e API Gateway | [AWS: o que é a Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) | [Adriano Torres, 35 min](https://youtu.be/BmR4Rgl0jfM) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

O módulo original é um resumo curto. Aqui a teoria foi completada com a documentação da AWS.

## 1. Amazon EC2

### 1.1 Famílias de instância

| Letra | Otimizada para | Exemplo de uso |
|---|---|---|
| **M** | Uso geral | Servidores de aplicação |
| **T** | Uso geral com picos (burstable) | Sites pequenos, desenvolvimento |
| **C** | Computação | Processamento em lote, HPC, jogos |
| **R**, **X** | Memória | Bancos e caches grandes |
| **I**, **D** | Armazenamento local | NoSQL, data warehouse |
| **P**, **G** | GPU | Machine learning, vídeo |

A letra **g** depois do número indica processador Graviton (ARM), em geral com melhor custo.

### 1.2 Modelos de compra

| Modelo | Desconto | Para quê |
|---|---|---|
| **On-Demand** | Nenhum | Curto prazo, imprevisível |
| **Compute Savings Plans** | Até 66% | Qualquer família ou Region, Fargate e Lambda |
| **EC2 Instance Savings Plans** | Até 72% | Uma família em uma Region |
| **Reserved Instances** | Até 72% | Uso constante por 1 ou 3 anos |
| **Spot** | Até 90% | Cargas que toleram interrupção |
| **Dedicated Host** | Varia | Licença por núcleo ou socket |
| **Capacity Reservation** | Nenhum | Garantir vaga em uma AZ, sem prazo |

O Spot avisa **2 minutos** antes de retomar a máquina.

> 🎯 **Na prova:** "tolera interrupção" é Spot. "Precisa garantir capacidade" é Capacity Reservation, não Savings Plan. "Licença por socket" é Dedicated Host.

### 1.3 Placement groups

| Tipo | Como distribui | Uso |
|---|---|---|
| **Cluster** | Juntas, na mesma AZ | Menor latência, HPC |
| **Spread** | Cada uma em hardware distinto; máximo de **7 por AZ** | Poucas instâncias críticas |
| **Partition** | Grupos em racks separados | Hadoop, Kafka, Cassandra |

### 1.4 Ciclo de vida

| Ação | Memória | Instance store | EBS |
|---|---|---|---|
| Reiniciar | Perde | **Mantém** | Mantém |
| Parar | Perde | **Perde** | Mantém |
| Hibernar | Mantém, gravada no EBS | Perde | Mantém |
| Encerrar | Perde | Perde | O volume raiz é apagado por padrão |

- **AMI:** imagem para criar instâncias iguais. É regional; copie para usar em outra Region.
- **User data:** script que roda na primeira inicialização.
- **Metadados:** a instância consulta `169.254.169.254`. Exija **IMDSv2**, que usa token.
- **EFA:** interface de rede para HPC e treinamento de ML.

## 2. Elastic Load Balancing

| | ALB | NLB | GWLB |
|---|---|---|---|
| Camada | 7 (HTTP, HTTPS, gRPC) | 4 (TCP, UDP, TLS) | 3 |
| Destaque | Roteia por caminho, host, cabeçalho | Latência baixíssima, IP estático por AZ | Firewalls de terceiros |
| Destinos | EC2, IP, Lambda, contêineres | EC2, IP, **ALB** | Appliances |

O Classic Load Balancer é legado.

- **Precisa de IP fixo e de roteamento por caminho?** Coloque um NLB na frente de um ALB.
- **Health check:** um alvo novo só recebe tráfego depois de passar no health check inicial.
- **Sticky sessions:** prende o cliente a um destino. Guardar a sessão no ElastiCache é mais resiliente.
- **Cross-zone:** distribui por igual entre as instâncias de todas as AZs.
- **Deregistration delay** (connection draining): termina os pedidos em andamento antes de retirar o alvo.

## 3. Auto Scaling

O grupo mantém a capacidade entre o mínimo e o máximo, e repõe instâncias com defeito.

| Política | Quando |
|---|---|
| **Target tracking** | Manter uma métrica em um valor, como CPU em 50%. É a primeira escolha |
| **Step** | Reagir em degraus, conforme o tamanho do desvio |
| **Simple** | Uma ação e uma pausa; a AWS não recomenda mais |
| **Scheduled** | Horário conhecido |
| **Predictive** | Padrão que se repete, previsto com antecedência |

- **Health check do ELB:** ative-o no grupo. Sem ele, o grupo só vê se a máquina está ligada, não se a aplicação responde.
- **Grace period:** tempo antes de o grupo encerrar uma instância nova que ainda falha. **Não** segura o tráfego.
- **Lifecycle hooks:** pausam a entrada ou a saída para instalar algo ou salvar logs.
- **Standby:** tira a instância do tráfego para manutenção, sem removê-la do grupo.
- **Warm pool:** instâncias já preparadas, para aplicações que demoram a subir.

> 🎯 **Na prova:** para escalar consumidores de uma fila, a métrica é o tamanho da fila SQS por instância, não a CPU.

## 4. AWS Lambda

| Item | Valor |
|---|---|
| Timeout | Padrão de 3 segundos; máximo de **30 minutos** na documentação atual (veja a nota) |
| Memória | 128 MB a 10 GB; a CPU acompanha a memória |
| `/tmp` | 512 MB a 10 GB |
| Concorrência | 1.000 execuções por Region, cota que aumenta |
| Resposta síncrona | Até 6 MB |

> ⚠️ **15 ou 30 minutos?** O limite foi de **15 minutos** por muitos anos, e boa parte das questões e dos vídeos ainda usa esse número. A documentação consultada em 30/12/2026 diz 30. Na prova, um processamento de **horas** não cabe na Lambda em nenhum dos casos: pense em Fargate, Batch ou EC2.
>
> Há duas exceções novas: as *Managed Instances* chegam a 90 minutos em alguns tipos de chamada, e as *durable functions* guardam o progresso e podem durar até um ano. Para fluxos com várias etapas, a resposta clássica continua sendo o Step Functions.

**Como é chamada:**

- **Síncrona:** API Gateway, ALB. Quem chamou espera.
- **Assíncrona:** S3, SNS, EventBridge. A Lambda tenta de novo em caso de erro.
- **Event source mapping:** a Lambda busca em SQS, Kinesis e DynamoDB Streams.

**Concorrência:**

- **Reserved concurrency:** separa uma parte da cota para a função e também a **limita**. Sem custo.
- **Provisioned concurrency:** deixa ambientes prontos e elimina o *cold start*. **É cobrada.**

**Na VPC:** a função ligada a uma sub-rede privada só chega à internet por um NAT gateway. Para muitas conexões ao RDS, use o **RDS Proxy**.

## 5. Contêineres

| Serviço | Papel |
|---|---|
| **ECR** | Guarda as imagens |
| **ECS** | Orquestrador da AWS |
| **EKS** | Kubernetes gerenciado |
| **Fargate** | Onde rodam, **sem servidor**; funciona com os dois |
| **ECS Anywhere, EKS Anywhere** | Nos seus servidores |

No ECS, a **task definition** é a receita, a **task** é a execução, e o **service** mantém a quantidade desejada.

Duas roles que confundem:

- **Task role:** permissões da **aplicação**, como ler o S3.
- **Task execution role:** permissões do **ECS**, para baixar a imagem e gravar logs.

## 6. Outros serviços

| Serviço | Quando |
|---|---|
| **Elastic Beanstalk** | Enviar o código e receber EC2, ALB e Auto Scaling prontos |
| **AWS Batch** | Filas de jobs em lote, sem limite curto de duração |
| **Outposts** | AWS no seu data center |
| **Wavelength** | Borda do 5G |
| **Serverless Application Repository** | Aplicações serverless prontas |

O Lightsail está na lista oficial de serviços **fora** da prova.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Evento curto, sem servidor | Lambda |
| Contêiner sem servidor | Fargate |
| Kubernetes | EKS |
| Só enviar o código | Elastic Beanstalk |
| Lote longo | AWS Batch |
| Roteamento por caminho | ALB |
| IP estático, UDP, latência mínima | NLB |
| Pico em horário conhecido | Scheduled scaling |
| Menor latência entre instâncias | Cluster placement group |
| Eliminar cold start | Provisioned concurrency |

## Prática

1. Crie um launch template e um grupo de Auto Scaling com duas instâncias `t3.micro` em duas AZs, atrás de um ALB.
2. Encerre uma instância e veja o grupo repor.
3. Crie uma Lambda acionada por envio de arquivo ao S3.
4. Apague o ALB e o grupo ao terminar: os dois geram cobrança.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Placement groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html)
- [Health checks do ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)
- [Grace period](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html)
- [Cotas da Lambda](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)
- [Concorrência da Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Grace period segura o tráfego até a instância ficar pronta (questão 17) | Quem segura é o **health check do ELB**; a resposta passou de C para B | [Health checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) |
| Lambda roda até 15 minutos | A documentação atual diz **30 minutos** | [Timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html) |
| Savings Plans até 66% | 66% no Compute e **72%** no EC2 Instance | [Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html) |
| Cooldown como conceito central | A AWS não recomenda políticas simples com cooldown | [Cooldowns](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scaling-cooldowns.html) |
| Lightsail entre os serviços do módulo | Está fora da prova | [Fora do escopo](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-out-of-scope-services.html) |
| QLDB como resposta atual (questão 28) | Serviço encerrado e fora da lista da prova | [Lista da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html) |
| "Peso de 20 a 25% na prova" | Retirado | [Guia da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
