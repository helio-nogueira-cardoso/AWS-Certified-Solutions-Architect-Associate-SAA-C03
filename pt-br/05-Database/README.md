# Módulo 05: Bancos de dados

[English version](../../05-Database/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Multi-AZ ou read replica: disponibilidade ou leitura?
2. O que o Aurora faz que o RDS não faz?
3. Quando DynamoDB é melhor que um banco relacional?
4. GSI ou LSI? DAX ou ElastiCache?
5. Qual banco para grafo, documento, Cassandra ou análise?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| RDS, Aurora e ElastiCache | [Multi-AZ e réplicas: BeSA, 7 min](https://youtu.be/fW_prKJR79Y) | [Adriano Torres, 42 min](https://youtu.be/qDzi5bVpchg) |
| DynamoDB | [Scan e query: Be A Better Dev, 11 min](https://youtu.be/U-yApJ2_FCE) e [GSI, 8 min](https://youtu.be/_qSDFDnALtI) | [Jean Diogo, 31 min](https://youtu.be/KLzk44Pxqg0) |
| Como escolher | [AWS: guia de decisão](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html) | [Adriano Torres, 28 min](https://youtu.be/k8gBispJBUI) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. Escolha rápida

| Necessidade | Serviço |
|---|---|
| Relacional comum | **RDS** (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Db2) |
| Relacional com mais escala e disponibilidade | **Aurora** (MySQL ou PostgreSQL) |
| Chave-valor, escala enorme, serverless | **DynamoDB** |
| Cache em memória | **ElastiCache** |
| Data warehouse, análise | **Redshift** |
| Compatível com MongoDB | **DocumentDB** |
| Compatível com Cassandra | **Keyspaces** |
| Grafo | **Neptune** |

**OLTP** são muitas transações pequenas (RDS, Aurora). **OLAP** são poucas consultas enormes (Redshift).

## 2. Amazon RDS

A AWS cuida de instalação, patches, backup e failover. Você não acessa o sistema operacional. A exceção é o **RDS Custom**, para Oracle e SQL Server.

### 2.1 Multi-AZ e read replica

| | Multi-AZ (uma reserva) | Read replica |
|---|---|---|
| Para quê | **Disponibilidade** | **Leitura** |
| Replicação | Síncrona | Assíncrona |
| Aceita leitura | **Não** | Sim |
| Failover | Automático, em geral de 60 a 120 s | Promoção manual |
| Endereço | O mesmo | Um por réplica |
| Outra Region | Não | Sim |

Há ainda o **Multi-AZ DB cluster**: um escritor e **duas** cópias que aceitam leitura, em três AZs.

MySQL, MariaDB e PostgreSQL aceitam até 15 réplicas.

> 🎯 **Na prova:** "alta disponibilidade" é Multi-AZ. "Relatórios deixam o banco lento" é read replica. Se pedir os dois, use os dois.

### 2.2 Backup

- **Automático:** de 1 a 35 dias, com restauração a qualquer ponto (logs a cada 5 minutos). O valor 0 desativa.
- **Snapshot manual:** fica até você apagar.
- Toda restauração cria uma instância **nova**, com outro endereço.

### 2.3 Segurança

- A criptografia é definida **na criação**. Para um banco já existente: snapshot, cópia criptografada, restauração.
- Senha: Secrets Manager com rotação, ou autenticação por IAM.
- **RDS Proxy:** reaproveita conexões. É a resposta para "muitas Lambdas esgotam as conexões".

### 2.4 Economia

Uma instância parada volta sozinha depois de **7 dias**. Para pausas longas, tire um snapshot e apague.

## 3. Amazon Aurora

Compatível com MySQL e PostgreSQL, com armazenamento próprio.

- **6 cópias em 3 AZs**, com reparo automático.
- Armazenamento cresce sozinho até **256 TiB** nas versões recentes (128 TiB nas anteriores).
- Até **15 réplicas**, que também servem de failover, em geral em menos de 60 segundos.

| Endpoint | Leva a |
|---|---|
| **Cluster (writer)** | Instância que grava |
| **Reader** | Réplicas, com distribuição |
| **Custom** | Um grupo que você escolhe, como as de relatórios |

| Recurso | Quando |
|---|---|
| **Aurora Serverless** | Carga variável; pode chegar a **zero** quando parado |
| **Global Database** | DR entre Regions: atraso típico abaixo de 1 segundo; até **10** Regions secundárias, só leitura |
| **Backtrack** | Voltar no tempo no mesmo cluster, até 72 horas; só MySQL |
| **Cloning** | Cópia rápida para teste |
| **I/O-Optimized** | Muito acesso a disco, com custo previsível |

O **Aurora DSQL** é um serviço à parte: relacional, distribuído e serverless, com escrita em mais de uma Region.

## 4. Amazon DynamoDB

NoSQL serverless, com latência de **milissegundos de um dígito** em qualquer escala.

### 4.1 Chaves e índices

- **Partition key:** decide onde o item fica. Escolha um valor bem variado, como o ID do usuário.
- **Sort key** (opcional): ordena os itens da mesma partição.
- Item de até **400 KB**. Arquivos grandes vão para o S3, e a tabela guarda o endereço.

| | GSI | LSI |
|---|---|---|
| Partition key | **Outra** | A mesma |
| Quando criar | A qualquer momento | **Só na criação da tabela** |
| Limite | 20 (cota padrão) | 5 |
| Leitura forte | Não | Sim |

**Query** usa a chave e é eficiente. **Scan** lê a tabela inteira: evite.

### 4.2 Capacidade

- **On-demand:** paga por requisição. É o padrão e o recomendado pela AWS para a maioria dos casos.
- **Provisioned:** você define leituras e gravações por segundo, com auto scaling. Compensa com tráfego estável.

Contas que aparecem:

- **1 RCU** = 1 leitura forte por segundo, ou 2 eventuais, de até 4 KB.
- **1 WCU** = 1 gravação por segundo, de até 1 KB.
- Transações consomem o dobro.

### 4.3 Recursos

| Recurso | Para quê |
|---|---|
| **DAX** | Cache próprio, com leitura em **microssegundos** |
| **Streams** | Mudanças das últimas 24 horas; aciona Lambda |
| **Global Tables** | Várias Regions, todas com leitura e escrita |
| **TTL** | Apaga itens vencidos, sem custo de gravação |
| **PITR** | Restaura qualquer ponto dos últimos 35 dias |
| **Transactions** | Tudo ou nada, entre tabelas |

As Global Tables têm dois modos: eventual (padrão, vence a última gravação) e **consistência forte** entre Regions.

## 5. Amazon ElastiCache

| | Valkey / Redis OSS | Memcached |
|---|---|---|
| Estruturas | Listas, conjuntos, rankings | Texto simples |
| Réplica e failover | Sim | Não |
| Backup | Sim | Só na versão serverless |
| Multithread | Não | Sim |

O **Valkey** é o motor aberto derivado do Redis. Nas questões, "Redis" costuma ser a resposta quando há persistência, ranking ou alta disponibilidade.

**Estratégias:**

- **Lazy loading** (cache-aside): lê do cache; se faltar, busca no banco e guarda. O dado pode ficar velho.
- **Write-through:** grava no cache junto com o banco. Sempre atual, mas guarda o que ninguém lê.
- Use **TTL** nas duas.

**DAX ou ElastiCache?** DAX só para DynamoDB, quase sem mudar o código. ElastiCache para qualquer banco, com mudança no código.

## 6. Amazon Redshift

- Data warehouse em **colunas**, para consultas em petabytes.
- Nós **RA3** ou **RG**, ou **Redshift Serverless**, sem cluster para administrar.
- **Spectrum:** consulta dados no S3 sem carregá-los.
- **Concurrency Scaling:** capacidade extra nos picos.
- Snapshots podem ser copiados para outra Region.

## 7. Serviços que mudaram

| Serviço | Situação em 30/12/2026 |
|---|---|
| **QLDB** (ledger) | Encerrado; fora da lista da prova |
| **Timestream for LiveAnalytics** | Fechado a clientes novos; a AWS indica o Timestream for InfluxDB; fora da lista da prova |
| **Aurora Multi-Master** | Não existe mais; para escrita em várias Regions, DynamoDB Global Tables ou Aurora DSQL |

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Failover automático | Multi-AZ |
| Leitura pesada ou relatórios | Read replica |
| Consultas repetidas | ElastiCache |
| Milhões de requisições, chave-valor | DynamoDB |
| Leitura em microssegundos no DynamoDB | DAX |
| Escrita em várias Regions | DynamoDB Global Tables |
| Relacional com DR global | Aurora Global Database |
| Lambdas esgotam conexões | RDS Proxy |
| MongoDB | DocumentDB |
| Análise em petabytes | Redshift |

## Prática

1. Crie uma tabela DynamoDB on-demand, grave alguns itens e compare Query com Scan.
2. Acrescente um GSI e consulte por ele.
3. Se for criar um RDS, use `db.t4g.micro` sem Multi-AZ e **apague ao terminar**: ele é cobrado por hora.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Multi-AZ no RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)
- [Read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)
- [Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html)
- [Índices do DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)
- [Modos de capacidade](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Aurora até 128 TB | Até **256 TiB** nas versões recentes | [Limites do Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html) |
| Aurora Multi-Master como recurso atual | Retirado: não existe mais | [Aurora: alta disponibilidade](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html) |
| Provisioned é o modo padrão; on-demand custa 2,5 vezes mais | **On-demand** é o padrão e o recomendado; a comparação de preço foi retirada | [Capacidade](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html) |
| DynamoDB abaixo de 1 ms (questão 2) | **Milissegundos de um dígito**; abaixo disso, com DAX | [DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) |
| Backup do RDS na janela de manutenção | Na **janela de backup** | [Backups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) |
| Multi-AZ nunca atende leitura | Vale para uma reserva; o DB cluster atende | [DB cluster](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html) |
| Global Tables só com consistência eventual | Há também o modo de **consistência forte** | [Global Tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html) |
| Nós dc2 e ds2 no Redshift | Hoje: **RA3** e **RG**, ou Serverless | [Clusters](https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html) |
| QLDB e Timestream como opções atuais | Fora da lista oficial da prova | [Lista da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
