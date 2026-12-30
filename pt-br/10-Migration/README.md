# Módulo 10: Migração e transferência

[English version](../../10-Migration/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Quais são as 7 estratégias de migração?
2. MGN, DMS ou DataSync: o que cada um move?
3. Quando é preciso converter o esquema do banco?
4. Rede ou dispositivo físico: como decidir?
5. O que o AWS Backup centraliza?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Estratégias (os Rs) | [AWS: 7 Rs](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html) | [Jean Diogo, 6 min](https://youtu.be/_b4GOcTXlhs) |
| Serviços de transferência | [Digital Cloud Training, 6 min](https://youtu.be/6pBa97pF7to) | [Adriano Torres, 26 min](https://youtu.be/LlEshXbSgzQ) |
| DMS | [freeCodeCamp, a partir de 23h24](https://youtu.be/c3Cn4xYfxJY?t=84257) | Seção 3 desta página |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. As 7 estratégias

| Estratégia | O que é | Exemplo |
|---|---|---|
| **Rehost** (lift and shift) | Mover como está | Máquina virtual para EC2 |
| **Relocate** | Mover a plataforma inteira | Ambiente VMware para a AWS |
| **Replatform** | Pequenos ajustes | Banco próprio para RDS |
| **Refactor** | Mudar a arquitetura | Monólito para microsserviços |
| **Repurchase** | Trocar por outro produto | CRM próprio para SaaS |
| **Retain** | Deixar onde está | Ainda não compensa |
| **Retire** | Desligar | Ninguém usa mais |

> 🎯 **Na prova:** "rápido" e "sem mudanças" é rehost. "Menos administração, sem mudar o código" é replatform.

## 2. O que cada serviço move

| O que mover | Serviço |
|---|---|
| Servidores inteiros | **Application Migration Service (MGN)** |
| Bancos de dados | **DMS** |
| Arquivos, pela rede | **DataSync** |
| Arquivos enviados por parceiros (SFTP, FTPS, AS2) | **Transfer Family** |
| Muitos TB com link lento | **Snowball Edge** (veja a seção 5) |

O **MGN** instala um agente na origem, replica os discos sem parar o servidor, permite testar e faz a virada com pouca interrupção. A documentação atual o chama de *AWS Transform MGN*. Ele substituiu o SMS e o CloudEndure Migration.

## 3. AWS DMS

Migra bancos com a origem **funcionando**.

- **Replication instance:** a máquina que faz o trabalho. Há também o DMS Serverless.
- **Full load:** copia tudo.
- **CDC** (change data capture): replica as mudanças.
- **Full load + CDC:** o padrão para migrar com pouca parada.

| Migração | Precisa converter? |
|---|---|
| **Homogênea**: MySQL para MySQL | Não |
| **Heterogênea**: Oracle para PostgreSQL | **Sim**: SCT ou DMS Schema Conversion |

Destinos incluem RDS, Aurora, Redshift, S3, DynamoDB, OpenSearch e Kinesis.

> 🎯 **Na prova:** o DMS move **dados**; o SCT converte **esquema e procedures**. Motor diferente pede os dois.

## 4. AWS DataSync

- Origem: NFS, SMB, HDFS ou outro armazenamento de objetos, com um **agente** na rede local.
- Destino: S3, EFS ou FSx. Também copia entre serviços da AWS.
- Verifica a integridade, criptografa em trânsito, limita a banda e **agenda** (intervalo mínimo de 1 hora).

| Confusão comum | Diferença |
|---|---|
| DataSync ou Storage Gateway | Mover dados, ou **continuar usando** da rede local |
| DataSync ou Transfer Family | Você copia, ou **parceiros enviam** por SFTP |
| DataSync ou S3 Replication | Várias origens, ou só de S3 para S3 |

## 5. Rede ou dispositivo físico?

Dias = terabytes × 8.000.000 ÷ Mbps ÷ 86.400

| Volume | 100 Mbps | 1 Gbps | 10 Gbps |
|---|---|---|---|
| 10 TB | 9 dias | 1 dia | 2 horas |
| 50 TB | 46 dias | 5 dias | 11 horas |
| 500 TB | 463 dias | 46 dias | 5 dias |

A tabela supõe o link inteiro livre, o que raramente acontece.

> ⚠️ **Família Snow:** fechada a clientes novos. Na vida real, use DataSync, Data Transfer Terminal ou um parceiro. Na prova, a família Snow **ainda está na lista**: link lento e muitos TB apontam para Snowball.

## 6. Descobrir e acompanhar

| Serviço | Papel | Situação |
|---|---|---|
| **Application Discovery Service** | Levanta servidores e dependências | Na lista da prova; termina em 31/03/2027 |
| **Migration Hub** | Painel das migrações | Fechado a clientes novos; termina em 31/03/2027; fora da lista |
| **AWS Transform** | Substituto dos dois | Atual |

## 7. AWS Backup

Política única de backup para EC2, EBS, EFS, FSx, RDS, Aurora, DynamoDB, S3 e outros.

- **Backup plan:** quando copiar, por quanto tempo guardar, quando mover para armazenamento frio.
- **Backup vault:** onde ficam as cópias.
- **Seleção por tag:** tudo com `Backup=diario` entra no plano.
- **Cópia** para outra Region e outra conta.
- **Vault Lock** em modo compliance: ninguém apaga antes do prazo.

## 8. Elastic Disaster Recovery

O **DRS** replica servidores continuamente para uma área de baixo custo e os liga na AWS se a origem cair. MGN é para **mudar**; DRS é para **se proteger**.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Mover servidores sem mudanças | MGN |
| Banco com pouca parada | DMS com CDC |
| Oracle para PostgreSQL | SCT + DMS |
| NFS ou SMB para a AWS, com agenda | DataSync |
| Parceiros enviam por SFTP | Transfer Family |
| Muitos TB e link lento | Snowball |
| Backup único para vários serviços | AWS Backup |
| Recuperar servidores na AWS | Elastic Disaster Recovery |

## Prática

1. Refaça a tabela da seção 5 com o seu próprio link de internet.
2. Crie um plano no AWS Backup que copie um volume EBS por tag. Apague as cópias depois.
3. Para cada um dos 7 Rs, escreva um exemplo do seu trabalho.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Estratégias de migração](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
- [DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html)
- [DMS Schema Conversion](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html)
- [AWS Backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html)
- [MGN](https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| 6 Rs | **7 Rs**, com Relocate | [7 Rs](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html) |
| Migration Hub como painel recomendado | Fechado a clientes novos; termina em **31/03/2027** | [Mudança no Migration Hub](https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html) |
| Snowcone, Snowball e Snowmobile disponíveis | Nenhum para clientes novos | [Família Snow](https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html) |
| SMS e CloudEndure entre as ferramentas | Substituídos pelo **MGN** | [MGN](https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html) |
| Preço fixo de US$ 0,0125 por GB no DataSync | Varia conforme o modo da tarefa | [Preços do DataSync](https://aws.amazon.com/datasync/pricing/) |
| Mainframe Modernization como opção atual | Retirado: a versão autogerenciada fechou a clientes novos e o serviço não está na lista da prova | [Mainframe Modernization](https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
