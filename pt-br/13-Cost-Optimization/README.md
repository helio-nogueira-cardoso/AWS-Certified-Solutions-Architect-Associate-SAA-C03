# Módulo 13: Otimização de custos

[English version](../../13-Cost-Optimization/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Qual modelo de compra para cada padrão de uso?
2. Compute ou EC2 Instance Savings Plan?
3. Budgets, Cost Explorer ou CUR: qual responde o quê?
4. Onde estão os custos escondidos de rede?
5. Como cortar custo sem perder requisito?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Savings Plans e RIs | [AWS Events, 55 min](https://youtu.be/KW5Ny0I3T8E) ou [Tiny Technical Tutorials, 9 min](https://youtu.be/-t148tYgnJU) | Seção 2 desta página |
| Cobrança e orçamento | [AWS: Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) | [Jean Diogo, 13 min](https://youtu.be/USfgWbzg0Hg) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

Este domínio vale **20%** da prova. Quase sempre a pergunta é: qual é a opção **mais barata que ainda atende** ao enunciado?

Os preços abaixo são de us-east-1 e servem para comparar. Confirme no [Pricing Calculator](https://calculator.aws/).

## 1. O que a AWS cobra

- **Computação:** por segundo ou hora ligada.
- **Armazenamento:** por GB ao mês.
- **Transferência:** entrada grátis; saída para a internet, paga.

| Tráfego | Custo |
|---|---|
| Internet para a AWS | Grátis |
| Mesma AZ, por IP privado | Grátis |
| **Entre AZs** | Pago, nos dois sentidos |
| **Entre Regions** | Pago |
| AWS para o CloudFront | Grátis |
| AWS para a internet | Pago, por faixa |

## 2. Modelos de compra

| Modelo | Compromisso | Desconto | Cobre |
|---|---|---|---|
| **Compute Savings Plan** | US$ por hora, 1 ou 3 anos | Até 66% | EC2 de qualquer tipo e Region, **Fargate e Lambda** |
| **EC2 Instance Savings Plan** | US$ por hora, 1 ou 3 anos | Até 72% | Uma família em uma Region |
| **Database Savings Plan** | US$ por hora | Até 35% | RDS, Aurora, DynamoDB, ElastiCache e outros |
| **Standard RI** | Instância, 1 ou 3 anos | Até 72% | Família fixa |
| **Convertible RI** | Instância, 1 ou 3 anos | Menor que a Standard | Pode ser **trocada** por outra família |
| **Spot** | Nenhum | Até 90% | Tolera interrupção |

- **Desconto maior:** 3 anos, All Upfront, Standard.
- **RI zonal** reserva capacidade em uma AZ. **RI regional** só dá desconto.
- RDS, Redshift, ElastiCache e OpenSearch também têm reservas.

**Montagem comum:** base constante em Savings Plan, variação em On-Demand, lotes em Spot.

> 🎯 **Na prova:** apareceu Fargate ou Lambda junto com EC2? Só o **Compute Savings Plan** cobre os três.

## 3. Ferramentas

| Pergunta | Ferramenta |
|---|---|
| Quanto **vai** custar algo que ainda não existe? | **Pricing Calculator** |
| Quanto gastei, e qual a tendência? | **Cost Explorer**: 13 meses de histórico, previsão de até 18 |
| Avise quando passar de um valor | **AWS Budgets** |
| Quero **cada linha** da conta | **Cost and Usage Report (CUR 2.0)**, no S3, lido com Athena |
| Houve um gasto fora do comum? | **Cost Anomaly Detection** |
| Qual o tamanho certo da instância? | **Compute Optimizer** |
| Que recursos estão ociosos? | **Trusted Advisor** |

- **Budgets** alerta por gasto real ou **previsto** e pode agir, por exemplo aplicando uma política que bloqueia novas instâncias. Só os orçamentos **com ação** são cobrados, a partir do terceiro.
- **Compute Optimizer** precisa do CloudWatch agent para enxergar a memória do EC2.
- **Cost allocation tags** precisam ser **ativadas** no Billing e levam até 24 horas para aparecer.
- **Organizations:** conta única, soma de volume e descontos compartilhados.

## 4. Onde cortar

### Computação

- Ajuste o tamanho com o Compute Optimizer.
- Desligue o que não é usado à noite (**Instance Scheduler**).
- Teste Graviton.
- Na Lambda, ajuste a memória. **Provisioned concurrency é cobrada; reserved concurrency não.**

### Armazenamento

- Lifecycle para idade conhecida, Intelligent-Tiering para acesso desconhecido.
- Apague uploads multipart incompletos e versões antigas.
- Troque gp2 por gp3.
- Apague volumes soltos e snapshots velhos.

| Classe do S3 | US$ por GB ao mês, aproximado |
|---|---|
| Standard | 0,023 |
| Standard-IA | 0,0125 |
| One Zone-IA | 0,01 |
| Glacier Instant Retrieval | 0,004 |
| Glacier Flexible Retrieval | 0,0036 |
| Glacier Deep Archive | 0,00099 |

### Rede

- **Gateway endpoint** no lugar de NAT para S3 e DynamoDB.
- CloudFront para conteúdo repetido.
- Mantenha na mesma AZ o que conversa muito, se a disponibilidade permitir.
- Libere IPv4 públicos: **todos** são cobrados, em uso ou não.

### Banco de dados

- Aurora Serverless ou DynamoDB on-demand para uso irregular.
- Reservas ou Database Savings Plans para uso constante.
- Multi-AZ só onde a disponibilidade exige.

## 5. O que continua cobrando

| Você fez | Ainda paga |
|---|---|
| Parou a EC2 | EBS e IPv4 público reservado |
| Parou o RDS | Armazenamento; ele **religa sozinho em 7 dias** |
| Esqueceu um NAT gateway | Por hora, mesmo sem tráfego |
| Esqueceu um ALB | Por hora |

## 6. Free Tier

Contas novas recebem **créditos** e podem ficar em um plano gratuito por até **6 meses**. Detalhes no [módulo 01](../01-AWS-Fundamentals/README.md). Questões antigas ainda falam em "12 meses grátis".

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Uso constante por 3 anos | RI ou Savings Plan de 3 anos |
| EC2, Fargate e Lambda | Compute Savings Plan |
| Tolera interrupção | Spot |
| Só no horário comercial | Instance Scheduler |
| Alerta de orçamento | Budgets |
| Tendência e previsão | Cost Explorer |
| Detalhe linha a linha | CUR + Athena |
| Custo alto de NAT para o S3 | Gateway endpoint |
| Custo por equipe | Cost allocation tags ativadas |
| Acesso imprevisível no S3 | Intelligent-Tiering |

## Prática

1. Crie um orçamento de US$ 5 com alerta por gasto previsto.
2. No Pricing Calculator, compare uma `m7g.large` em On-Demand e em Savings Plan de 1 e 3 anos.
3. Procure na conta volumes soltos, IPs reservados e NAT gateways.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Tipos de Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html)
- [Tipos de Reserved Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-types.html)
- [Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)
- [Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Princípios de custo](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/design-principles.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Reserved concurrency da Lambda é cobrada sem uso | **Não** é cobrada; a cobrada é a **provisioned** | [Concorrência](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html) |
| Budgets: 2 grátis, depois US$ 0,02 por dia | A cobrança é só para orçamentos **com ação**: 2 grátis, depois US$ 0,10 por dia | [Preços do Budgets](https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/) |
| t3.medium a US$ 0,0416 por hora dá US$ 304 por ano | Dá cerca de **US$ 364** (0,0416 × 8.760) | [Preços do EC2](https://aws.amazon.com/ec2/pricing/on-demand/) |
| 100 TB de saída a um preço único | A saída é cobrada por **faixas** | [Preços do EC2](https://aws.amazon.com/ec2/pricing/on-demand/) |
| Cost Explorer com 12 meses e previsão de 12 | **13** meses e previsão de até **18** | [Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) |
| Free Tier de 12 meses | Créditos e plano de até **6 meses** | [Free Tier](https://aws.amazon.com/free/) |
| TCO Calculator | Retirado: hoje se usa o Pricing Calculator | [Pricing Calculator](https://calculator.aws/) |
| Não cita Database Savings Plans nem a cobrança de IPv4 | Incluídos | [Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
