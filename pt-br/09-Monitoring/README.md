# Módulo 09: Monitoramento e gestão

[English version](../../09-Monitoring/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. CloudWatch, CloudTrail ou Config: qual responde cada pergunta?
2. Por que a memória do EC2 não aparece no CloudWatch?
3. Como gerar um alarme a partir de um texto no log?
4. Como acessar e corrigir instâncias sem SSH?
5. O que o CloudFormation resolve?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| CloudWatch e CloudTrail | [Be A Better Dev, 9 min](https://youtu.be/S5X0PnBwp9I) | [Adriano Torres, 36 min](https://youtu.be/WOKdeaiWrug) |
| Config e afins | [AWS: o que é o Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html) | [Jean Diogo, 21 min](https://youtu.be/HuJqT7QFLaw) |
| Systems Manager | [AWS: Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html) | Seção 4 desta página |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. As três perguntas

| Pergunta | Serviço | Exemplo |
|---|---|---|
| **Como está o desempenho?** | CloudWatch | A CPU está alta? |
| **Quem fez?** | CloudTrail | Quem encerrou a instância? |
| **Como está configurado?** | Config | A porta 22 está aberta? Estava ontem? |

## 2. Amazon CloudWatch

### 2.1 Métricas

- EC2 envia CPU, rede e status a cada **5 minutos**. Com *detailed monitoring*, a cada **1 minuto**.
- **Memória e espaço em disco não vêm por padrão.** Instale o **CloudWatch agent**.
- Métricas próprias: `PutMetricData`, com resolução de até 1 segundo.
- As métricas ficam guardadas por 15 meses.

### 2.2 Alarmes

Estados: OK, ALARM e INSUFFICIENT_DATA. Um alarme pode:

- avisar pelo SNS;
- acionar o Auto Scaling;
- parar, encerrar, reiniciar ou **recuperar** uma instância EC2.

**Composite alarm:** combina vários alarmes e reduz avisos repetidos.

### 2.3 Logs

| Recurso | Para quê |
|---|---|
| **Logs Insights** | Consultar na hora; aceita também SQL |
| **Metric filter** | Transformar texto em métrica: contar "ERROR" e gerar alarme |
| **Subscription filter** | Enviar em **tempo real** a Kinesis, Firehose, Lambda ou OpenSearch |
| **Exportar para o S3** | Arquivar; não é em tempo real |

Os logs **nunca expiram** por padrão: defina a retenção para não pagar à toa.

### 2.4 Outros

- **Dashboards:** juntam várias Regions e contas.
- **AWS X-Ray:** mostra o caminho de um pedido entre serviços e onde ele demora.
- **Synthetics:** scripts que testam o site de tempos em tempos.
- **Managed Grafana** e **Managed Service for Prometheus:** as versões gerenciadas dessas ferramentas.

## 3. AWS CloudTrail

- O **event history** já vem ativo: 90 dias de eventos de gestão.
- Para guardar mais, crie uma **trail** que grave no S3. Um *organization trail* cobre todas as contas.

| Tipo de evento | O que registra | Padrão |
|---|---|---|
| **Management** | Criar, alterar e apagar recursos | Ativo |
| **Data** | Acesso a dados: `GetObject`, execução de Lambda | Desativado; é pago |
| **Insights** | Atividade fora do normal | Desativado; é pago |

**Log file integrity validation** prova que os arquivos não foram alterados.

> ⚠️ O **CloudTrail Lake** não aceita clientes novos desde 31/05/2026. Para consultar anos de logs com SQL em uma conta nova, use o **Athena** sobre a trail no S3.

## 4. AWS Config

- Guarda o histórico de configuração de cada recurso.
- **Regras:** gerenciadas pela AWS ou suas, com Lambda.
- **Correção automática:** por documentos do SSM Automation.
- **Conformance pack:** conjunto de regras pronto.
- **Aggregator:** várias contas e Regions em uma visão.

> 🎯 **Na prova:** Config **detecta**, SCP **impede**. Leia o verbo do enunciado.

## 5. AWS Systems Manager

Cuida de servidores na AWS e fora dela. Precisa do **SSM Agent** e de uma IAM role.

| Recurso | Para quê |
|---|---|
| **Session Manager** | Terminal sem porta 22, chave SSH ou bastion host |
| **Run Command** | Rodar um comando em muitas instâncias |
| **Patch Manager** | Aplicar patches em uma janela |
| **State Manager** | Manter um estado, de forma contínua |
| **Automation** | Roteiros para tarefas comuns |
| **Inventory** | Lista do que está instalado |
| **Parameter Store** | Configurações e segredos |

## 6. Infraestrutura como código e governança

O original não explica o CloudFormation, que está na lista da prova.

| Serviço | Para quê |
|---|---|
| **CloudFormation** | Criar recursos a partir de um arquivo (*template*) |
| **CloudFormation StackSets** | O mesmo template em várias contas e Regions |
| **Service Catalog** | Produtos aprovados que os times criam sozinhos |
| **License Manager** | Controlar licenças de software |
| **Trusted Advisor** | Recomendações de custo, desempenho, segurança, resiliência, cotas e operação |
| **AWS Health Dashboard** | Eventos da AWS que afetam **os seus** recursos |
| **Compute Optimizer** | Tamanho ideal de EC2, EBS, Lambda e outros |

No CloudFormation, três termos ajudam: o **change set** mostra o que vai mudar, o **drift detection** acha alterações feitas à mão, e a **DeletionPolicy** preserva um recurso quando a stack é apagada.

Todas as checagens do Trusted Advisor exigem plano de suporte pago. Os planos Developer e Business terminam em 01/01/2027; o substituto é o **Business Support+**.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Memória ou disco do EC2 | CloudWatch agent |
| Quem fez a alteração? | CloudTrail |
| Está fora do padrão? | Config |
| Contar erros no log e avisar | Metric filter + alarme |
| Logs em tempo real para outro sistema | Subscription filter |
| Sem porta 22 | Session Manager |
| Comando em várias instâncias | Run Command |
| Achar lentidão entre serviços | X-Ray |
| Mesma infraestrutura em várias contas | StackSets |
| Manutenção da AWS nos meus recursos | AWS Health Dashboard |

## Prática

1. Crie um alarme de CPU e force o uso com um laço no terminal.
2. Entre em uma instância pelo Session Manager, sem porta 22 aberta.
3. No event history do CloudTrail, encontre a criação dessa instância.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Conceitos do CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html)
- [Linguagens do Logs Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData_Languages.html)
- [Conceitos do CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html)
- [Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)
- [Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| CloudTrail Lake como solução geral (questão 20) | Fechado a clientes novos desde 31/05/2026; alternativa: **Athena** | [CloudTrail Lake](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html) |
| Logs Insights só com linguagem própria | Aceita também **SQL** e PPL | [Linguagens](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData_Languages.html) |
| Planos de suporte Developer e Business | Terminam em **01/01/2027**; novo: Business Support+ | [Planos](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html) |
| Trusted Advisor com cinco categorias | Seis: há também excelência operacional | [Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html) |
| Não explica CloudFormation, X-Ray nem Service Catalog | Incluídos: estão na lista da prova | [Lista da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
