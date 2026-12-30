# Módulo 04: Armazenamento

[English version](../../04-Storage/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Objeto, bloco ou arquivo: qual serviço para cada um?
2. Qual classe do S3 usar conforme o acesso?
3. Como impedir que um objeto seja apagado?
4. gp3, io2, st1 ou sc1?
5. Como levar muitos dados para a AWS?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Comparação geral | [AWS with Chetan, 30 min](https://youtu.be/6vNC_BCqFmI) | [EBS e EFS: Adriano Torres, 34 min](https://youtu.be/6dPyOJl_AU4) |
| S3 | [Classes: Digital Cloud Training, 5 min](https://youtu.be/EqqtzKqewaA) | [Adriano Torres, 33 min](https://youtu.be/JKRFDEVjbRY) |
| S3 avançado | [Lifecycle: Be A Better Dev, 6 min](https://youtu.be/CPUjRhrsMiI) | [Adriano Torres, 33 min](https://youtu.be/rr1rpjVgpW0) |
| FSx, Storage Gateway e DataSync | [Migração: Digital Cloud Training, 6 min](https://youtu.be/6pBa97pF7to) | [Adriano Torres, 26 min](https://youtu.be/LlEshXbSgzQ) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. Três formas de guardar

| Tipo | Serviço | Acesso | Alcance |
|---|---|---|---|
| **Objeto** | S3 | HTTP/API | Region |
| **Bloco** | EBS | Disco de uma instância | **Uma AZ** |
| **Arquivo, Linux** | EFS | NFS, muitas instâncias | Region |
| **Arquivo, Windows** | FSx for Windows | SMB | Uma ou várias AZs |
| **Disco local** | Instance store | Só a instância | O servidor físico; **efêmero** |

## 2. Amazon S3

- Capacidade ilimitada, com objetos de até **50 TB**.
- Durabilidade de 99,999999999% (onze noves).
- **Consistência forte:** depois de gravar ou apagar, a leitura e a listagem já mostram o resultado.

> ⚠️ O limite por objeto era de **5 TB**, número que ainda aparece em muitas questões.

### 2.1 Classes

| Classe | Acesso | Disponibilidade | Mínimo | Leitura |
|---|---|---|---|---|
| **Standard** | Frequente | 99,99% | Nenhum | Milissegundos |
| **Intelligent-Tiering** | Desconhecido ou variável | 99,9% | Nenhum | Milissegundos |
| **Standard-IA** | Raro, mas rápido | 99,9% | 30 dias | Milissegundos |
| **One Zone-IA** | Raro e recriável | 99,5% | 30 dias | Milissegundos |
| **Express One Zone** | Latência mínima, uma AZ | 99,95% | Nenhum | Poucos milissegundos |
| **Glacier Instant Retrieval** | Uma vez por trimestre | 99,9% | 90 dias | Milissegundos |
| **Glacier Flexible Retrieval** | Uma vez por ano | 99,99% | 90 dias | 1 minuto a 12 horas |
| **Glacier Deep Archive** | Quase nunca | 99,99% | 180 dias | 12 a 48 horas |

As classes IA e Glacier cobram por GB lido.

> 🎯 **Na prova:** acesso **desconhecido** é Intelligent-Tiering. Regra por **idade** é Lifecycle. "Arquivo que precisa abrir na hora" é Glacier Instant Retrieval.

### 2.2 Proteger os dados

| Recurso | Protege contra |
|---|---|
| **Versioning** | Apagar ou sobrescrever por engano. Depois de ativado, só pode ser suspenso |
| **MFA Delete** | Apagar versões sem MFA |
| **Object Lock** | Qualquer exclusão durante o prazo (WORM) |
| **Replication** | Perda de uma Region (CRR) ou cópia na mesma Region (SRR) |

**Object Lock** tem dois modos:

- **Compliance:** ninguém apaga nem encurta o prazo, nem o usuário raiz.
- **Governance:** só quem tem permissão especial.

Ele exige versionamento e pode ser ativado também em buckets existentes.

A **replicação** exige versionamento nos dois lados, é assíncrona e só pega objetos novos. Para os antigos, use o S3 Batch Replication.

### 2.3 Criptografia

| Método | Chave | Quando |
|---|---|---|
| **SSE-S3** | Do S3 | Padrão automático |
| **SSE-KMS** | No KMS | Auditoria e controle da chave |
| **DSSE-KMS** | No KMS, duas camadas | Exigência regulatória |
| **SSE-C** | Você envia em cada pedido | Raro; desativado em buckets novos desde abril de 2026 |
| **No cliente** | Sua | A AWS nunca vê o dado aberto |

### 2.4 Acesso

- **Block Public Access:** ativo por padrão. Deixe assim.
- **Bucket policy:** regra do bucket, inclusive para outras contas.
- **ACL:** legado, desativada por padrão.
- **Access points:** um endereço com regra própria para cada aplicação.
- **Presigned URL:** link temporário para um objeto.

### 2.5 Desempenho

- **Multipart upload:** recomendado a partir de 100 MB, obrigatório acima de 5 GB.
- **Transfer Acceleration:** envio de longe, pela borda da AWS.
- **Por prefixo:** pelo menos 3.500 gravações e 11.000 leituras por segundo. Distribua em vários prefixos para passar disso. (O número antigo de leituras era 5.500.)
- **Eventos:** avisam SNS, SQS, Lambda ou EventBridge.

O S3 Select não aceita clientes novos. Para consultar com SQL, use o Athena.

## 3. Amazon EBS

É o disco de rede da instância. Fica em **uma AZ**.

| Tipo | Máximo | Uso |
|---|---|---|
| **gp3** | 80.000 IOPS, 2.000 MiB/s, 64 TiB | Primeira escolha. 3.000 IOPS incluídos no preço |
| **gp2** | 16.000 IOPS, 250 MiB/s | Antigo; o desempenho depende do tamanho |
| **io2** | 256.000 IOPS, 4.000 MiB/s | Bancos críticos; durabilidade de 99,999% |
| **st1** (HDD) | 500 MiB/s | Leitura sequencial: big data, logs |
| **sc1** (HDD) | 250 MiB/s | Raro e barato |

HDD **não** serve como disco de inicialização. A documentação já lista também os tipos adaptativos **gp3a** e **io2a**, com os mesmos máximos de gp3 e io2.

- **Snapshot:** cópia incremental. É assim que se leva um volume para outra AZ ou Region.
- **Snapshots Archive:** até 75% mais barato, com mínimo de 90 dias.
- **Data Lifecycle Manager:** agenda e apaga snapshots.
- **Criptografar um volume existente:** snapshot, cópia criptografada, volume novo.
- **Multi-Attach:** só io1 e io2, até 16 instâncias, na mesma AZ.

> 🎯 **Na prova:** o io2 deixou de ser obrigatório acima de 16.000 IOPS, porque o gp3 agora chega a 80.000. Muitas questões ainda usam o limite antigo. Os sinais de io2 são "missão crítica", "latência consistente" e "maior durabilidade".

## 4. Amazon EFS

Sistema de arquivos NFS para Linux, que cresce sozinho e atende milhares de instâncias em várias AZs.

- **Classes:** Standard, IA e Archive, com lifecycle entre elas. Há a opção One Zone.
- **Vazão:** *Elastic* se ajusta sozinha; *Provisioned* é fixa; *Bursting* depende do tamanho.
- **Modo de desempenho:** use General Purpose. O Max I/O tem latência maior, e a AWS não o recomenda.

## 5. Amazon FSx

| Opção | Quando |
|---|---|
| **Windows File Server** | SMB, Active Directory |
| **Lustre** | HPC, ML; liga-se ao S3 |
| **NetApp ONTAP** | Quem já usa NetApp; NFS, SMB e iSCSI juntos |
| **OpenZFS** | Migrar de ZFS |

## 6. Híbrido e transferência

**Storage Gateway** liga a rede local à nuvem, com cache local:

- **S3 File Gateway:** arquivos NFS ou SMB que viram objetos no S3.
- **Volume Gateway:** discos iSCSI. *Cached* guarda tudo na AWS; *stored* guarda tudo com você.
- **Tape Gateway:** substitui fitas de backup.

**Como levar os dados:**

| Situação | Serviço |
|---|---|
| Copiar pela rede, com agenda e verificação | **DataSync** |
| Parceiros enviam por SFTP | **Transfer Family** |
| Uso contínuo com cache local | **Storage Gateway** |
| Volume grande demais para o link | **Snowball Edge** (veja a nota) |

**Faça a conta:** dias = terabytes × 8.000.000 ÷ Mbps ÷ 86.400.
50 TB a 100 Mbps levam cerca de 46 dias. A 10 Mbps, cerca de **463 dias**.

> ⚠️ **Família Snow:** nenhum dispositivo está disponível para clientes novos. A AWS indica DataSync, **Data Transfer Terminal** (você leva os discos a um local da AWS) ou parceiros. Mas a família Snow **continua na lista oficial da prova**: se o enunciado trouxer muitos terabytes e link lento, Snowball segue sendo a resposta esperada.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Acesso desconhecido no S3 | Intelligent-Tiering |
| Guardar 7 anos, quase sem ler | Glacier Deep Archive |
| Ninguém pode apagar | Object Lock, modo Compliance |
| Arquivos para Linux em várias AZs | EFS |
| SMB e Active Directory | FSx for Windows |
| HPC ou ML | FSx for Lustre |
| Banco com IOPS alto e constante | EBS io2 |
| Cache temporário, o mais rápido | Instance store |
| Copiar arquivos pela rede com agenda | DataSync |
| Muitos TB e link lento | Snowball |

## Prática

1. Crie um bucket com versionamento, apague um objeto e recupere-o.
2. Crie uma regra de Lifecycle que mova objetos para Standard-IA aos 30 dias.
3. Gere uma presigned URL: `aws s3 presign s3://bucket/arquivo --expires-in 300`.
4. Tire um snapshot de um volume e crie outro volume em uma AZ diferente.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Classes do S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)
- [Tipos de volume do EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)
- [Desempenho do EFS](https://docs.aws.amazon.com/efs/latest/ug/performance.html)
- [Mudança na família Snow](https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Objetos de até 5 TB | Até **50 TB** | [Envio de objetos](https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html) |
| gp3 até 16.000 IOPS e 1.000 MB/s | Até **80.000** IOPS e **2.000** MiB/s | [Volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html) |
| io2 até 64.000 IOPS | Até **256.000** | [Volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html) |
| 50 TB a 10 Mbps levam 46 dias | Levam cerca de **463 dias**; 46 é a conta para 100 Mbps | [Conta refeita aqui](#6-híbrido-e-transferência) |
| 5.500 leituras por segundo por prefixo | Pelo menos **11.000** | [Desempenho do S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html) |
| Snowcone, Snowball e Snowmobile como opções atuais | Nenhum disponível para clientes novos | [Mudança](https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html) |
| S3 Select como recurso atual | Fechado a clientes novos | [S3 Select](https://docs.aws.amazon.com/AmazonS3/latest/userguide/selecting-content-from-objects.html) |
| Object Lock só na criação do bucket | Também em buckets existentes | [Configurar](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-configure.html) |
| EFS com duas classes | Há também a **Archive** | [Recursos do EFS](https://docs.aws.amazon.com/efs/latest/ug/features.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
