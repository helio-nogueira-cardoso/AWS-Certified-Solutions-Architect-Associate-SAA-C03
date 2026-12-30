# Questões do módulo 13

[Teoria](README.md) · [English version](../../13-Cost-Optimization/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 16; outras 4 ficaram para o simulado final.

## Questão 1

Uma aplicação web usa 20 instâncias EC2, 24 horas por dia, com uso constante, e deve rodar por pelo menos mais 2 anos. Qual modelo de preço é o MAIS econômico?

- **A.** On-Demand
- **B.** Reserved Instances de 1 ano, No Upfront
- **C.** Reserved Instances de 3 anos, All Upfront
- **D.** Spot Instances

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Uso constante e longo: 3 anos com pagamento adiantado dá o maior desconto.
- D: pode ser interrompida.

</details>

## Questão 2

Processamentos em lote de 4 a 6 horas por dia podem ser interrompidos e retomados sem perda. Qual opção é a MAIS econômica?

- **A.** On-Demand
- **B.** Reserved Instances
- **C.** Spot Instances
- **D.** Dedicated Hosts

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Pode interromper e retomar: Spot.

</details>

## Questão 3

É preciso reduzir o custo de 500 TB de logs no S3. Depois de 30 dias, quase não são lidos, mas devem ficar 7 anos. O que fazer?

- **A.** Manter tudo no S3 Standard
- **B.** Usar Lifecycle para mover ao S3 Glacier Deep Archive após 30 dias
- **C.** Apagar após 30 dias
- **D.** Usar Intelligent-Tiering em tudo

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Idade conhecida e acesso raro: Lifecycle para Deep Archive, de US$ 0,023 para cerca de US$ 0,001 por GB ao mês.

</details>

## Questão 4

Uma aplicação combina instâncias EC2 de várias famílias e Regions, além de Fargate e Lambda, com uso estável. Qual modelo dá MAIS flexibilidade e economia?

- **A.** EC2 Reserved Instances
- **B.** Compute Savings Plans
- **C.** EC2 Instance Savings Plans
- **D.** On-Demand

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Compute Savings Plan cobre EC2 de qualquer família e Region, Fargate e Lambda: até 66%.
- C: até 72%, mas preso a uma família em uma Region.

</details>

## Questão 5

Uma empresa quer saber quais instâncias EC2 estão subutilizadas e podem diminuir. Que ferramenta recomenda isso?

- **A.** AWS Budgets
- **B.** Cost Explorer, com recomendações de right-sizing
- **C.** AWS Trusted Advisor
- **D.** B e C

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- As duas apontam subutilização.
- A ferramenta especializada é o AWS Compute Optimizer. Se ele estiver entre as opções, costuma ser a resposta.

</details>

## Questão 8

Uma aplicação guarda 1 PB no S3 com acesso imprevisível. Qual é a solução MAIS econômica?

- **A.** S3 Standard para tudo
- **B.** S3 Intelligent-Tiering
- **C.** Mover os objetos à mão
- **D.** S3 Glacier para tudo

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Padrão imprevisível ou desconhecido: Intelligent-Tiering.

</details>

## Questão 10

Uma empresa roda 50 instâncias m5.large sem parar em us-east-1. Que Reserved Instance dá o MAIOR desconto?

- **A.** Standard, 1 ano, No Upfront
- **B.** Standard, 3 anos, All Upfront
- **C.** Convertible, 3 anos, All Upfront
- **D.** Convertible, 1 ano, Partial Upfront

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Três regras: Standard > Convertible, 3 anos > 1 ano, All Upfront > os demais.

</details>

## Questão 11

Um RDS funciona sem parar, mas só precisa de Multi-AZ no horário comercial. Como otimizar o custo?

- **A.** Não é possível; o Multi-AZ não pode ser alternado
- **B.** Desativar o Multi-AZ fora do expediente e reativar depois
- **C.** Usar Aurora Serverless
- **D.** Usar read replicas no lugar

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Dá para converter nos dois sentidos, e o modo com uma AZ custa cerca da metade.
- Só faça isso fora de produção: a conversão pode afetar o desempenho, e à noite não há failover.

</details>

## Questão 12

Uma empresa quer acompanhar custos por departamento. Como implementar?

- **A.** Criar contas separadas
- **B.** Usar cost allocation tags e ativá-las no console de Billing
- **C.** Usar uma Region por departamento
- **D.** Criar VPCs separadas

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Tag criada não basta: é preciso **ativar**, e ela leva até 24 horas para aparecer.
- A: também separa custos, com muito mais trabalho.

</details>

## Questão 13

Uma função Lambda tem 3008 MB de memória, usa só 512 MB e roda 10 milhões de vezes por mês. Como otimizar o custo?

- **A.** Aumentar para 10 GB
- **B.** Reduzir a memória para 512 MB
- **C.** Trocar por EC2
- **D.** Manter como está

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A cobrança é memória × tempo.
- **Cuidado:** a CPU acompanha a memória. Com menos memória, a função pode demorar mais. Teste antes, com o Compute Optimizer ou o Lambda Power Tuning.

</details>

## Questão 14

As Reserved Instances de uma empresa vão vencer. Que relatório do Cost Explorer ajuda a decidir a renovação?

- **A.** Previsão de custos
- **B.** Relatório de utilização de RIs
- **C.** Recomendações de right-sizing
- **D.** Recomendações de Savings Plans

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Utilização: quanto da reserva foi usado. Cobertura: quanto do uso estava reservado.

</details>

## Questão 15

Uma aplicação serve conteúdo estático para o mundo todo, com alto custo de transferência. Como reduzir?

- **A.** S3 Transfer Acceleration
- **B.** CloudFront como CDN
- **C.** Mover para o Glacier
- **D.** Instâncias EC2 maiores

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Transferir da origem na AWS para o CloudFront é grátis, e o cache reduz os pedidos à origem.
- A: aumenta o custo.

</details>

## Questão 16

Uma empresa quer um orçamento de US$ 10.000 por mês, com alertas em 80% e 100%. Que serviço usar?

- **A.** AWS Cost Explorer
- **B.** AWS Budgets
- **C.** CloudWatch Alarms
- **D.** AWS Trusted Advisor

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Budgets alerta pelo gasto real ou previsto, e pode executar ações.

</details>

## Questão 17

Uma empresa tem RIs Convertible e Standard e precisa mudar de família de instância. Quais permitem isso?

- **A.** Só as Standard
- **B.** Só as Convertible
- **C.** As duas
- **D.** Nenhuma

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A Convertible pode ser **trocada** por outra família, sistema ou locação.
- A Standard só aceita modificações, como o tamanho dentro da mesma família (Linux).

</details>

## Questão 18

Um banco precisa de 3.000 IOPS constantes e usa gp3 com 16.000 IOPS provisionados. Como otimizar o custo?

- **A.** Trocar por gp2
- **B.** Reduzir para 3.000 IOPS no gp3
- **C.** Trocar por armazenamento magnético
- **D.** Manter como está

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- 3.000 IOPS e 125 MiB/s já vêm no preço do gp3. Acima disso é que se paga a mais.

</details>

## Questão 20

Uma aplicação web tem picos imprevisíveis de até 10 vezes. A empresa quer custo mínimo sem perder desempenho. Que arquitetura usar?

- **A.** Número fixo de instâncias On-Demand
- **B.** Auto Scaling com target tracking e Spot Instances
- **C.** Reserved Instances grandes
- **D.** Escala manual com alarmes

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Entre as opções, é a única que cresce e encolhe sozinha.
- Misture On-Demand e Spot, para não depender só do Spot.
- Se houver uma opção serverless, ela reage melhor a saltos instantâneos.

</details>
