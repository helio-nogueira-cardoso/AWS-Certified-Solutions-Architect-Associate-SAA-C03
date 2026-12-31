# Módulo 12: Padrões de arquitetura

[English version](../../12-Architecture-Patterns/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Como desenhar três camadas que sobrevivem à queda de uma AZ?
2. Quando o serverless ganha das instâncias?
3. Quais são as quatro estratégias de recuperação de desastres?
4. O que são RPO e RTO?
5. Onde colocar cache?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Arquiteturas clássicas | [Well-Architected: Be A Better Dev, 19 min](https://youtu.be/5odtVlORq_w) | [Adriano Torres, 32 min](https://youtu.be/L2UX8BaKSRI) |
| Recuperação de desastres | [AWS Events, 51 min](https://youtu.be/cJZw5mrxryA) | [Jean Diogo, 16 min](https://youtu.be/OxOzj4HIhqc) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

Este módulo junta as peças dos anteriores. A maior parte da prova funciona assim: um cenário, uma restrição e quatro desenhos possíveis.

## 1. Três camadas com alta disponibilidade

```
Usuário
  |
Route 53            DNS
  |
CloudFront + WAF    cache e proteção
  |
ALB                 sub-redes públicas, 2 ou mais AZs
  |
EC2 com Auto Scaling, ou ECS     sub-redes privadas
  |
ElastiCache         cache de consultas e sessão
  |
RDS Multi-AZ ou Aurora           sub-redes privadas
```

- O usuário consulta o **DNS primeiro** e só depois chega ao CloudFront.
- **Um** ALB atende várias AZs; não se cria um por AZ.
- Cada security group aceita só o da camada anterior.
- Os servidores não guardam estado: sessão no cache, arquivos no S3 ou EFS.

## 2. Serverless

Se o conceito ainda não está claro, leia antes [o que é serverless](../01-AWS-Fundamentals/README.md#31-o-que-é-serverless), no módulo 01.

```
Usuário -> CloudFront -> S3 (site)
        -> API Gateway -> Lambda -> DynamoDB
                 |
              Cognito (login)
```

**Escolha serverless quando** o tráfego for imprevisível, a equipe for pequena e as tarefas forem curtas.
**Evite quando** o processo levar horas, exigir controle do sistema operacional ou tiver uso alto e constante, caso em que instâncias reservadas podem custar menos.

## 3. Desacoplar

| Padrão | Serviços | Resolve |
|---|---|---|
| Fila | SQS | Picos e quedas do consumidor |
| Fan-out | SNS + SQS | Um evento, vários serviços |
| Barramento | EventBridge | Regras por conteúdo |
| Orquestração | Step Functions | Etapas com erros e condições |
| Fluxo | Kinesis | Tempo real com releitura |

**Exemplo clássico:** o usuário envia uma imagem ao S3, que avisa uma fila SQS. A Lambda processa e grava no DynamoDB. Falhou várias vezes? Vai para a DLQ.

## 4. Alta disponibilidade ou recuperação de desastres?

- **Alta disponibilidade (HA):** continuar no ar quando uma peça falha. Em geral, **Multi-AZ**.
- **Recuperação de desastres (DR):** voltar depois de um evento grande. Em geral, **outra Region**.

Duas medidas:

- **RPO:** quanto dado posso perder? Olha para **trás**, até o último backup.
- **RTO:** em quanto tempo preciso voltar? Olha para **frente**.

### As quatro estratégias

| Estratégia | Na Region reserva | RPO | RTO | Custo |
|---|---|---|---|---|
| **Backup and restore** | Só os backups | Horas | Até 24 horas | $ |
| **Pilot light** | Dados replicados; servidores **desligados** | Minutos | Dezenas de minutos | $$ |
| **Warm standby** | Tudo ligado, em **tamanho menor** | Segundos | Minutos | $$$ |
| **Multi-site active-active** | Tudo ligado e atendendo | Quase zero | Quase zero | $$$$ |

> 🎯 **Na prova:** escolha a **mais barata que ainda atende** ao RPO e ao RTO. Para separar pilot light de warm standby, pergunte: a reserva consegue atender alguém agora? Se não, é pilot light.

**Ferramentas:** AWS Backup, Elastic Disaster Recovery, S3 CRR, Aurora Global Database, DynamoDB Global Tables, Route 53 com failover e CloudFormation para recriar o ambiente.

## 5. Camadas de cache

| Onde | Serviço |
|---|---|
| Perto do usuário | CloudFront |
| Na API | Cache do API Gateway (REST) |
| Entre a aplicação e o banco | ElastiCache |
| Na frente do DynamoDB | DAX |

## 6. Como ler um cenário

1. Ache a **restrição**: MOST cost-effective, LEAST operational overhead, highly available.
2. Elimine o que **não atende** ao requisito técnico.
3. Entre as que sobraram, decida pela restrição.

| Expressão no enunciado | Puxa para |
|---|---|
| LEAST operational overhead | Gerenciado ou serverless |
| MOST cost-effective | Spot, Lifecycle, gateway endpoint, desligar |
| Highly available | Multi-AZ |
| Fault tolerant | Capacidade de sobra em mais de uma AZ |
| Decouple | SQS, SNS, EventBridge |
| Minimal code changes | Mesmo motor ou protocolo: RDS, Amazon MQ, FSx |
| Near real-time | Firehose |

## 7. O que evitar

- Um único ponto de falha: uma AZ, um NAT gateway, um link.
- Access key dentro do código.
- Arquivos no disco local de um grupo de Auto Scaling.
- Chamadas síncronas em cadeia para tarefas demoradas.

Um **monólito não é erro** por si só. Dividir em microsserviços só vale se resolver um problema do enunciado, como escalar partes de forma independente.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Sobreviver à queda de uma AZ | Multi-AZ, ALB e Auto Scaling |
| Sobreviver à queda da Region | DR em outra Region |
| DR mais barato | Backup and restore |
| Banco replicado, servidores desligados | Pilot light |
| Reserva pequena, mas funcionando | Warm standby |
| RTO quase zero | Active-active |
| Pico imprevisível e pouca operação | Serverless |
| Escrita em várias Regions | DynamoDB Global Tables |

## Prática

1. Desenhe no papel as três camadas em duas AZs, com sub-redes, rotas e security groups.
2. Para cada peça, responda: o que acontece se ela cair?
3. Escolha três questões do simulado que você errou e escreva qual palavra do enunciado decidia a resposta.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Estratégias de DR](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html)
- [DR na nuvem](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)
- [Princípios de Reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html)
- [Elastic Disaster Recovery](https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| CloudFront antes do Route 53 no desenho | O DNS vem **primeiro** | [Como o CloudFront entrega conteúdo](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html) |
| Um ALB por AZ | Um ALB cobre várias AZs | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html) |
| Pilot light com RTO de horas | RTO de **dezenas de minutos** | [Estratégias](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html) |
| Arquitetura monolítica é antipadrão | Depende do problema; o texto foi ajustado | [Arquitetura do workload](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-your-workload-service-architecture.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
