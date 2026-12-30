# Questões do módulo 04

[Teoria](README.md) · [English version](../../04-Storage/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 16; outras 4 ficaram para o simulado final.

## Questão 1

Uma empresa precisa guardar dados acessados com frequência, com a menor latência e a maior vazão. Custo não é a prioridade. Qual classe do S3 usar?

- **A.** S3 Standard
- **B.** S3 Intelligent-Tiering
- **C.** S3 Standard-IA
- **D.** S3 One Zone-IA

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Standard: acesso frequente, em milissegundos, sem taxa de leitura.
- C e D: cobram por GB lido.
- Se a opção S3 Express One Zone aparecer, ela é a de menor latência, em uma só AZ.

</details>

## Questão 2

Uma empresa guarda dados pouco acessados no S3 Standard-IA e precisa deles de imediato quando pedir. Qual é o tempo de recuperação?

- **A.** 12 horas
- **B.** 3 a 5 horas
- **C.** 1 a 5 minutos
- **D.** Milissegundos

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- As classes IA têm a mesma velocidade da Standard. O que muda é o preço: armazenamento mais barato e taxa por GB lido.
- A, B e C são tempos das classes Glacier que exigem restauração.

</details>

## Questão 3

Uma empresa precisa guardar dados de conformidade por 7 anos, acessados uma ou duas vezes por ano, com o menor custo. Qual solução é a MAIS econômica?

- **A.** S3 Standard
- **B.** S3 Glacier Flexible Retrieval
- **C.** S3 Glacier Deep Archive
- **D.** S3 Intelligent-Tiering

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- É a classe mais barata do S3, com mínimo de 180 dias.
- A recuperação leva até 12 horas (Standard) ou 48 horas (Bulk). O enunciado não pede rapidez.

</details>

## Questão 4

Uma aplicação web serve conteúdo estático (imagens, CSS, JS) do S3 para usuários do mundo todo. Qual é a MELHOR forma de reduzir a latência?

- **A.** Ativar S3 Transfer Acceleration
- **B.** Usar CloudFront com o S3 como origem
- **C.** Ativar Cross-Region Replication
- **D.** Usar a classe S3 Standard

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O CloudFront guarda cópias perto dos usuários.
- A: acelera principalmente **uploads** de longa distância; não faz cache.
- C: copia para outra Region, mas não direciona o usuário.

</details>

## Questão 5

Uma instância EC2 com banco de dados precisa de armazenamento em bloco com IOPS alto e constante. Qual opção usar?

- **A.** Instance Store
- **B.** EBS General Purpose SSD (gp3)
- **C.** EBS Provisioned IOPS SSD (io2)
- **D.** Amazon EFS

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- io2 é a escolha para IOPS alto e consistente: até 256.000 IOPS e durabilidade de 99,999%.
- B: hoje o gp3 vai a 80.000 IOPS e atende muitos bancos por menos. Mas "consistente e alto" ainda aponta para io2.
- A: perde os dados ao parar. D: é arquivo, não bloco.

</details>

## Questão 6

Várias instâncias EC2, em várias AZs, precisam de arquivos compartilhados por NFS. Qual serviço usar?

- **A.** Amazon EBS
- **B.** Amazon S3
- **C.** Amazon EFS
- **D.** Instance Store

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- NFS, Linux e várias AZs: EFS.
- A: fica preso a uma AZ.

</details>

## Questão 7

Uma empresa quer mover objetos do S3 para classes mais baratas conforme o padrão de acesso, sem gerenciar isso. O que usar?

- **A.** S3 Lifecycle
- **B.** S3 Intelligent-Tiering
- **C.** Scripts manuais
- **D.** Funções Lambda

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Intelligent-Tiering observa o acesso a cada objeto e o move de camada, sem taxa de leitura.
- A: o Lifecycle move pela **idade** do objeto, não pelo uso.

</details>

## Questão 8

Uma empresa precisa criptografar objetos do S3 em repouso e quer que a AWS gerencie as chaves. Qual método usar?

- **A.** SSE-C (chaves do cliente)
- **B.** SSE-S3 (chaves gerenciadas pelo S3)
- **C.** SSE-KMS (chaves no KMS)
- **D.** Criptografia no cliente

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- SSE-S3 é o padrão automático de todo objeto novo, sem custo extra.
- C: use quando pedirem auditoria do uso da chave ou controle sobre ela.
- A: você envia a chave em cada pedido. Desde abril de 2026, vem desativada em buckets novos.

</details>

## Questão 10

Uma aplicação gera dados temporários e precisa de armazenamento muito rápido. Os dados podem se perder se a instância parar. O que usar?

- **A.** EBS General Purpose SSD
- **B.** EBS Provisioned IOPS SSD
- **C.** Instance Store
- **D.** Amazon EFS

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O disco fica no próprio servidor físico: é o mais rápido, mas efêmero.
- Os dados sobrevivem a uma reinicialização, mas não a parar ou encerrar a instância.

</details>

## Questão 12

Uma aplicação Windows no EC2 precisa de arquivos compartilhados por SMB. Qual serviço usar?

- **A.** Amazon EFS
- **B.** Amazon FSx for Windows File Server
- **C.** Amazon EBS
- **D.** Amazon S3

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- SMB, Windows e Active Directory: FSx for Windows.
- A: EFS é NFS, para Linux.

</details>

## Questão 13

Uma empresa precisa guardar petabytes para treinar modelos de machine learning, com a maior vazão possível. Qual serviço é o MAIS adequado?

- **A.** Amazon S3
- **B.** Amazon EFS
- **C.** Amazon FSx for Lustre
- **D.** Amazon EBS

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- HPC e treinamento de ML: Lustre, com latência abaixo de um milissegundo e vazão muito alta.
- Ele se liga a um bucket S3, que guarda os dados a longo prazo.

</details>

## Questão 14

Uma empresa quer mover snapshots do EBS pouco acessados para um armazenamento mais barato. Que recurso usar?

- **A.** S3 Lifecycle
- **B.** EBS Snapshots Archive
- **C.** Volumes EBS Cold HDD
- **D.** Amazon S3 Glacier

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O arquivamento custa até 75% menos, com mínimo de 90 dias. Restaurar leva de 24 a 72 horas.
- A e D: os snapshots não ficam em um bucket seu.
- Para automatizar, use o Amazon Data Lifecycle Manager.

</details>

## Questão 15

Uma aplicação grava no S3 com frequência, e a empresa quer ser avisada assim que objetos são criados. O que configurar?

- **A.** S3 Event Notifications
- **B.** CloudWatch Logs
- **C.** AWS Config
- **D.** CloudTrail

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Os destinos são SNS, SQS, Lambda e EventBridge.
- D: registra quem fez, para auditoria.

</details>

## Questão 16

Por exigência regulatória, objetos do S3 nunca podem ser apagados nem sobrescritos. Qual recurso usar?

- **A.** S3 Versioning
- **B.** S3 Object Lock
- **C.** MFA Delete
- **D.** S3 Lifecycle

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- WORM: escreve uma vez, lê muitas.
- Modo **Compliance**: ninguém apaga, nem o usuário raiz. Modo **Governance**: quem tem permissão especial pode.

</details>

## Questão 18

Uma empresa quer acessar o S3 a partir de instâncias EC2 sem internet gateway nem NAT. O que configurar?

- **A.** Conexão VPN
- **B.** AWS Direct Connect
- **C.** VPC gateway endpoint para o S3
- **D.** VPC Peering

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O gateway endpoint é uma rota na tabela da sub-rede, sem custo adicional.
- Para acessar o S3 da rede local por VPN ou Direct Connect, use o interface endpoint.

</details>

## Questão 19

Um backup de banco de dados está no S3. A empresa quer garantir que ele possa ser recuperado se necessário. Que recurso ativar?

- **A.** S3 Transfer Acceleration
- **B.** S3 Versioning
- **C.** S3 Cross-Region Replication
- **D.** "S3 Retrieval" direto

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O versionamento protege contra apagar ou sobrescrever o backup por engano.
- C: protege da queda de uma Region, mas não é o foco aqui.
- D: esse recurso não existe.
- A velocidade depende da classe: em Standard ou IA, a leitura é imediata.

</details>
