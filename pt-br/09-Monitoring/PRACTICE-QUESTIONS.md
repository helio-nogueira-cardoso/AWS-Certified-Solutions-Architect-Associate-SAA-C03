# Questões do módulo 09

[Teoria](README.md) · [English version](../../09-Monitoring/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 16; outras 4 ficaram para o simulado final.

## Questão 1

Uma empresa quer monitorar o uso de memória das instâncias EC2 e disparar um alarme acima de 80%. Que combinação usar?

- **A.** Ativar detailed monitoring e criar um alarme na métrica padrão de memória
- **B.** Instalar o CloudWatch agent, enviar a métrica de memória e criar um alarme
- **C.** Ver a memória pelo Session Manager e criar alertas à mão
- **D.** Ativar o CloudTrail e consultar a memória no Logs Insights

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O EC2 não envia memória nem uso de disco por padrão: a AWS não enxerga dentro do sistema operacional.
- A: detailed monitoring só muda o intervalo para 1 minuto.

</details>

## Questão 2

Uma equipe precisa descobrir qual usuário IAM encerrou uma instância EC2 crítica na semana passada. Qual serviço usar?

- **A.** Amazon CloudWatch Logs
- **B.** AWS Config
- **C.** AWS CloudTrail
- **D.** AWS Systems Manager

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- **Quem** fez a chamada de API: CloudTrail. O histórico de 90 dias já vem ativo.
- B: mostra o que mudou no recurso.

</details>

## Questão 4

Uma arquiteta precisa acessar instâncias EC2 sem abrir a porta 22 nem gerenciar chaves SSH. Qual serviço oferece isso?

- **A.** AWS CloudShell
- **B.** Systems Manager Session Manager
- **C.** EC2 Instance Connect
- **D.** AWS Direct Connect

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Session Manager usa o SSM Agent e uma IAM role, sem porta de entrada. As sessões podem ser registradas.
- C: dispensa guardar chaves, mas ainda usa SSH.

</details>

## Questão 5

Uma empresa quer aplicar patches em todas as instâncias EC2 em uma janela de manutenção. Qual serviço usar?

- **A.** CloudFormation com scripts
- **B.** Systems Manager Patch Manager
- **C.** EventBridge com Lambda
- **D.** Config com correção

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Patch Manager com maintenance window. A *patch baseline* define o que é aprovado.

</details>

## Questão 6

Uma aplicação grava logs no CloudWatch Logs. A equipe quer um alerta quando "ERROR" aparecer mais de 10 vezes em 5 minutos. Como configurar?

- **A.** Consultar no Logs Insights e verificar à mão
- **B.** Criar um metric filter que conte "ERROR" e um alarme nessa métrica
- **C.** Exportar para o S3 e consultar com Athena
- **D.** Usar o CloudTrail para acompanhar erros

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O metric filter transforma texto de log em número, e o alarme observa o número.

</details>

## Questão 7

Uma empresa precisa acompanhar as mudanças em security groups, em várias contas e Regions. Qual é a solução MAIS eficiente?

- **A.** Ativar o CloudTrail em cada conta e Region
- **B.** Criar Lambdas que monitorem os security groups
- **C.** Usar AWS Config com um aggregator
- **D.** Usar CloudWatch Events em cada Region

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O aggregator junta a configuração e a conformidade de várias contas e Regions em uma visão só.

</details>

## Questão 8

Uma arquiteta precisa rodar um script em todas as instâncias EC2, sem SSH, para instalar atualizações. Qual serviço permite isso?

- **A.** Systems Manager Run Command
- **B.** Lambda com a API do EC2
- **C.** CloudWatch Events
- **D.** Config Remediation

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Run Command executa um documento em muitas instâncias, com controle de ritmo e de erros.

</details>

## Questão 9

Uma organização quer detectar atividade incomum de API, como um salto na criação de instâncias. Que recurso do CloudTrail ativar?

- **A.** Data events
- **B.** Management events
- **C.** Insights events
- **D.** Trails de várias Regions

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O Insights aprende o padrão normal e aponta desvios de volume ou de erros. É pago.
- A: acessos a dados, como GET no S3. B: operações de gestão.

</details>

## Questão 10

Uma empresa precisa guardar logs do CloudWatch por 10 anos. Qual é a abordagem MAIS econômica?

- **A.** Manter no CloudWatch Logs com retenção de 10 anos
- **B.** Exportar para o S3 e mover para o S3 Glacier Deep Archive
- **C.** Exportar para o S3 com Intelligent-Tiering
- **D.** Enviar pelo Firehose ao Redshift

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Guarda longa e acesso raro: Deep Archive.

</details>

## Questão 11

Uma equipe precisa consultar logs do CloudWatch Logs para investigar problemas pontuais. Que recurso usar?

- **A.** CloudWatch Metrics
- **B.** CloudWatch Logs Insights
- **C.** CloudWatch Dashboards
- **D.** CloudWatch Alarms

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Logs Insights consulta direto os log groups, sem exportar. Aceita também SQL.

</details>

## Questão 13

É preciso guardar configurações sensíveis, como senhas de banco, com criptografia e histórico de versões, para uso por EC2 e Lambda. Qual serviço usar?

- **A.** AWS Secrets Manager
- **B.** Systems Manager Parameter Store
- **C.** Amazon S3 com versionamento
- **D.** AWS Config

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Parameter Store cobre os três pedidos e é gratuito no nível Standard.
- A também cobriria, com custo. Escolha A quando o enunciado pedir **rotação automática**.

</details>

## Questão 15

Uma equipe precisa coletar dados das instâncias EC2: aplicações instaladas, sistema operacional e rede. Que recurso do Systems Manager usar?

- **A.** Session Manager
- **B.** Inventory
- **C.** Patch Manager
- **D.** Run Command

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Inventory coleta esses metadados e permite consultá-los.

</details>

## Questão 16

Uma empresa precisa provar que os logs do CloudTrail não foram adulterados. Que recurso ativar?

- **A.** Trails de várias Regions
- **B.** Log file integrity validation
- **C.** CloudTrail Insights
- **D.** Data events

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O CloudTrail grava resumos assinados (hash) que revelam arquivos alterados ou apagados.

</details>

## Questão 18

Uma empresa quer saber quando uma política IAM foi associada a uma role e ver o histórico completo da configuração. O que oferece isso?

- **A.** Só o CloudTrail
- **B.** Só o Config
- **C.** CloudTrail e Config
- **D.** IAM Access Analyzer

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- CloudTrail: quem associou e quando. Config: como a role estava antes e depois.

</details>

## Questão 19

Instâncias EC2 precisam manter um estado desejado, com certo software sempre instalado. Que recurso do Systems Manager usar?

- **A.** Run Command
- **B.** State Manager
- **C.** Automation
- **D.** Patch Manager

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- State Manager reaplica a configuração de tempos em tempos.
- A: executa uma vez, quando você manda.

</details>

## Questão 20

Uma empresa precisa consultar 5 anos de logs do CloudTrail para investigar incidentes. Qual é a solução MAIS eficiente?

- **A.** Baixar os logs do S3 e usar ferramentas locais
- **B.** Usar o Athena para consultar os logs no S3
- **C.** Usar o CloudTrail Lake para consultar com SQL
- **D.** Importar os logs no Elasticsearch

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O CloudTrail Lake guarda por anos e consulta com SQL, sem preparar tabelas.
- **Atenção:** desde 31/05/2026 ele não aceita clientes novos. Em uma conta nova, a solução prática é a B, Athena sobre os logs no S3.

</details>
