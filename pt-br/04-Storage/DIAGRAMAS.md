# Módulo 04: diagramas

[Teoria do módulo](README.md) · [Diagramas originais, em inglês](../../04-Storage/DIAGRAMS.md)

São desenhos novos, feitos a partir da teoria já conferida, com os pontos que mais ajudam a decidir na prova. O GitHub mostra cada um como figura.

## Qual tipo de armazenamento

```mermaid
flowchart LR
  I(["Como os dados<br/>serão acessados?"]) -->|"Objetos, por HTTP"| S3["S3"]
  I -->|"Disco de uma instância"| D{"Pode perder<br/>ao parar?"}
  D -->|Não| EBS["EBS<br/>preso a uma AZ"]
  D -->|Sim| IS["Instance store<br/>o mais rápido"]
  I -->|"Arquivos por<br/>várias instâncias"| F{"Qual sistema?"}
  F -->|"Linux, NFS"| EFS["EFS"]
  F -->|"Windows, SMB"| W["FSx for Windows"]
  F -->|"HPC, ligado ao S3"| LU["FSx for Lustre"]
  F -->|"Já usa NetApp"| O["FSx for ONTAP"]
```

## Qual classe do S3

```mermaid
flowchart LR
  I(["Com que frequência lê?"]) -->|"Não sei, ou varia"| IT["Intelligent-Tiering"]
  I -->|Sempre| ST["Standard"]
  I -->|"Raramente, mas na hora"| Z{"Dá para recriar<br/>se perder a AZ?"}
  Z -->|Sim| OZ["One Zone-IA"]
  Z -->|Não| IA["Standard-IA"]
  I -->|Arquivo| T{"Quanto pode<br/>esperar?"}
  T -->|Milissegundos| GI["Glacier Instant Retrieval"]
  T -->|"Minutos a horas"| GF["Glacier Flexible Retrieval"]
  T -->|"12 a 48 horas"| GD["Glacier Deep Archive<br/>o mais barato"]
```

## Lifecycle: a classe muda com a idade

```mermaid
flowchart LR
  A["Dia 0<br/>Standard"] -->|"com 30 dias"| B["Standard-IA"]
  B -->|"com 90 dias"| C["Glacier Flexible<br/>Retrieval"]
  C -->|"com 365 dias"| D["Glacier Deep<br/>Archive"]
  D -->|"com 7 anos"| E["Apagar"]
```

## Levar um volume EBS para outro lugar

O mesmo caminho serve para criptografar um volume que já existe: copie o snapshot com criptografia.

```mermaid
flowchart LR
  V["Volume na<br/>us-east-1a"] -->|"tirar cópia"| S["Snapshot<br/>vale na Region toda"]
  S -->|"criar volume"| V2["Volume na<br/>us-east-1b"]
  S -->|"copiar"| S2["Snapshot em<br/>sa-east-1"]
  S2 -->|"criar volume"| V3["Volume na<br/>sa-east-1a"]
```

## Como levar os dados para a AWS

```mermaid
flowchart LR
  I(["O que você precisa?"]) -->|"Copiar arquivos<br/>pela rede, com agenda"| DS["DataSync"]
  I -->|"Receber de parceiros<br/>por SFTP"| TF["Transfer Family"]
  I -->|"Continuar usando da<br/>rede local, com cache"| SG["Storage Gateway"]
  I -->|"Muitos TB e<br/>link lento"| SN["Snowball Edge<br/>resposta esperada na prova;<br/>fechado a clientes novos"]
  SG --> FG["S3 File Gateway<br/>NFS e SMB"]
  SG --> VG["Volume Gateway<br/>iSCSI"]
  SG --> TG["Tape Gateway<br/>fitas"]
```
