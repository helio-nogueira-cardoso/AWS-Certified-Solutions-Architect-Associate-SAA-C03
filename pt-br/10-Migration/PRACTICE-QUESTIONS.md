# Questões do módulo 10

[Teoria](README.md) · [English version](../../10-Migration/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 16; outras 4 ficaram para o simulado final.

## Questão 2

É preciso migrar 50 TB de um servidor NFS local para o S3, com uma conexão de 100 Mbps. Qual serviço é o MAIS adequado?

- **A.** AWS DataSync
- **B.** AWS Snowball
- **C.** AWS Direct Connect
- **D.** AWS Transfer Family

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Faça a conta: 50 TB × 8 ÷ 100 Mbps = 4 milhões de segundos, cerca de **46 dias** com o link cheio.
- C: instalar leva semanas. A: usaria o mesmo link.
- **Atenção:** o Snowball não aceita clientes novos desde 07/11/2025, mas a família Snow continua na lista da prova. A AWS indica DataSync, Data Transfer Terminal ou parceiros.

</details>

## Questão 3

Uma empresa quer migrar um Oracle para Aurora PostgreSQL. Esquemas e stored procedures precisam ser convertidos. O que usar?

- **A.** Só o AWS DMS
- **B.** Só o AWS SCT
- **C.** AWS SCT para converter o esquema e AWS DMS para migrar os dados
- **D.** AWS DataSync

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Motores diferentes: converta o esquema (SCT ou DMS Schema Conversion) e depois migre os dados (DMS).
- Mesmo motor: não precisa converter.

</details>

## Questão 4

Uma empresa precisa replicar continuamente um MySQL local para o RDS for MySQL, com a origem funcionando. Qual serviço usar?

- **A.** AWS DataSync
- **B.** AWS DMS com CDC
- **C.** AWS Snowball Edge
- **D.** S3 Transfer Acceleration

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- CDC (change data capture) replica as mudanças enquanto a origem trabalha.

</details>

## Questão 5

É preciso transferir dados todos os dias do Amazon EFS em us-east-1 para o S3 em us-west-2. Qual serviço agenda isso?

- **A.** AWS DataSync
- **B.** AWS Snow Family
- **C.** AWS Transfer Family
- **D.** S3 Cross-Region Replication

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O DataSync copia entre serviços de armazenamento e tem agendamento próprio.
- D: só de S3 para S3.

</details>

## Questão 6

Uma aplicação legada usa uma versão específica de sistema operacional e drivers próprios. A empresa quer mudar o mínimo. Qual estratégia é a MAIS adequada?

- **A.** Refatorar para serverless
- **B.** Replatform para serviços gerenciados
- **C.** Rehost para o EC2
- **D.** Repurchase de um SaaS

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O EC2 dá controle do sistema operacional e dos drivers.

</details>

## Questão 8

É preciso migrar dados de um cluster HDFS local para o S3, criptografados em trânsito. Qual serviço usar?

- **A.** AWS Snowball
- **B.** AWS DataSync
- **C.** AWS Direct Connect
- **D.** AWS Storage Gateway

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O DataSync lê HDFS, NFS, SMB e armazenamento de objetos, e usa TLS.
- C: não criptografa por padrão.

</details>

## Questão 9

Uma migração com AWS DMS tem transações grandes e deve afetar pouco a origem. Como dimensionar a replication instance?

- **A.** Usar a menor, para economizar
- **B.** Escolher conforme a carga da origem e o volume de dados
- **C.** Usar sempre a maior
- **D.** O tamanho não afeta o desempenho

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Transações grandes ocupam memória e disco da replication instance. Subdimensionada, ela atrasa a replicação.

</details>

## Questão 10

Uma empresa quer migrar um SQL Server local, com pouca gestão e mantendo a compatibilidade. Que destino escolher?

- **A.** Amazon RDS for SQL Server
- **B.** SQL Server no EC2
- **C.** Amazon Aurora PostgreSQL
- **D.** Amazon DynamoDB

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Mesmo motor, e a AWS cuida de backup, patch e failover: é um replatform.
- B: compatível, mas você administra tudo.

</details>

## Questão 11

Em uma migração com DMS, que tipo de tarefa faz a carga inicial e depois replica as mudanças?

- **A.** Só Full Load
- **B.** Só CDC
- **C.** Full Load + CDC
- **D.** Várias tarefas Full Load

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- É o padrão para migrar com pouca parada: carrega tudo e segue sincronizando até a virada.

</details>

## Questão 12

Uma empresa tem 500 TB para migrar. O link é de 1 Gbps, mas não pode ser usado por inteiro. Qual solução é a MAIS econômica?

- **A.** DataSync com limite de banda
- **B.** Vários dispositivos AWS Snowball
- **C.** Aumentar o link para 10 Gbps
- **D.** Direct Connect de 10 Gbps

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Mesmo com o link inteiro, seriam uns 46 dias.
- **Atenção:** o Snowball não aceita clientes novos desde 07/11/2025, mas continua na lista da prova.

</details>

## Questão 13

Uma empresa quer migrar um compartilhamento SMB para a AWS e continuar usando SMB. Que solução implementar?

- **A.** DataSync para o S3 e depois S3 File Gateway
- **B.** DataSync para o FSx for Windows File Server
- **C.** Snowball para o EFS
- **D.** Storage Gateway Volume Gateway

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- FSx for Windows fala SMB e aceita permissões do Windows e Active Directory.
- C: EFS é NFS. A: funciona, com um gateway a mais para manter.

</details>

## Questão 14

Uma migração com DMS precisa de dados criptografados em trânsito e em repouso. Como fazer?

- **A.** O DMS não aceita criptografia
- **B.** Ativar SSL/TLS nas conexões e usar RDS criptografado
- **C.** Usar VPN em todas as conexões
- **D.** A criptografia é automática e não pode ser configurada

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Em trânsito: SSL/TLS nos endpoints. Em repouso: KMS no RDS e na replication instance.

</details>

## Questão 15

Uma tarefa do DataSync deve rodar todo dia às 2h UTC. Como configurar?

- **A.** O DataSync não tem agendamento
- **B.** Usar o agendamento do próprio DataSync
- **C.** Usar o EventBridge para acionar a tarefa
- **D.** Usar Lambda com cron

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O agendamento já vem no serviço, com intervalo mínimo de 1 hora.
- C e D funcionam, mas são trabalho desnecessário.

</details>

## Questão 16

Uma empresa quer desligar aplicações legadas que ninguém usa. Que estratégia de migração é essa?

- **A.** Rehost
- **B.** Replatform
- **C.** Retire
- **D.** Retain

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Retire: desligar. Retain: manter onde está, por enquanto.

</details>

## Questão 18

Uma empresa planeja uma migração grande e precisa avaliar o ambiente, planejar e acompanhar o progresso. O que oferece isso?

- **A.** AWS Migration Hub
- **B.** AWS Application Discovery Service
- **C.** Migration Hub e Application Discovery Service
- **D.** AWS CloudEndure

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Discovery levanta servidores e dependências; o Migration Hub acompanha.
- **Atenção:** os dois serão encerrados em 31/03/2027. O substituto é o AWS Transform. Só o Discovery Service está na lista da prova.

</details>

## Questão 20

Uma organização migra para a AWS e transforma um monólito em microsserviços. Que estratégia é essa?

- **A.** Rehost
- **B.** Replatform
- **C.** Refactor/Re-architect
- **D.** Repurchase

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Mudar a arquitetura: refactor. Pequenos ajustes, sem mudar o núcleo: replatform.

</details>
