# Módulo 01: Fundamentos da AWS

[English version](../../01-AWS-Fundamentals/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Region, Availability Zone e edge location: para que serve cada uma?
2. O que é responsabilidade da AWS e o que é sua no EC2, no RDS e no S3?
3. Quais são os seis pilares do Well-Architected e o que cada um protege?
4. O que uma SCP faz, o que ela não faz e quem escapa dela?
5. Organizations, Control Tower ou RAM: qual resolve cada problema?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Infraestrutura global | [Digital Cloud Training, 6 min](https://youtu.be/0hlZvybbaGk) | [Jean Diogo, 28 min](https://youtu.be/mObxAsGi7VI) |
| Responsabilidade compartilhada | [Digital Cloud Training, 9 min](https://youtu.be/iODPCcQEPto) | Seção 4 desta página |
| Well-Architected | [Be A Better Dev, 19 min](https://youtu.be/5odtVlORq_w) | [Jean Diogo, 10 min](https://youtu.be/EtejeN2V6Eg) |
| Organizations e SCP | [AWS: guia das SCPs](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) | [Adriano Torres, 31 min](https://youtu.be/WDxSZFLoXRw) |

Escolha um idioma por tema. Os vídeos foram escolhidos por tema, canal e audiência; se algum divergir da documentação, vale a documentação.

---

## 1. Infraestrutura global

### 1.1 Region (região)

Uma Region é uma área geográfica com várias Availability Zones. Cada uma é isolada das outras e tem um código, como `us-east-1` (Norte da Virgínia) ou `sa-east-1` (São Paulo).

- Os dados **não saem da Region** a menos que você configure isso.
- O preço muda de uma Region para outra.
- Nem todo serviço existe em todas.

**Como escolher, nesta ordem:**

1. **Conformidade:** a lei ou o contrato exige os dados em algum país?
2. **Latência:** onde estão os usuários?
3. **Serviços:** o que você precisa existe lá?
4. **Preço.**

> 🎯 **Na prova:** se o enunciado fala em lei ou residência de dados, a conformidade decide. Se só fala em usuários distantes, pense em latência.

### 1.2 Availability Zone, ou AZ (zona de disponibilidade)

Uma AZ é **um ou mais data centers** com energia, refrigeração e rede próprias. Toda Region tem no mínimo três, ligadas por rede de baixa latência.

```
Region us-east-1
├── us-east-1a: servidor 1 + banco principal
├── us-east-1b: servidor 2 + banco em espera
└── us-east-1c: servidor 3
```

Se `us-east-1a` cair, a aplicação continua nas outras duas.

O nome da AZ é um apelido da sua conta: a `us-east-1a` de uma conta pode não ser a mesma de outra. Para comparar contas, use o **AZ ID**, como `use1-az1`.

> 🎯 **Na prova:** "continuar no ar se um data center falhar" é **Multi-AZ**. "Continuar no ar se uma Region inteira falhar" é **Multi-Region**.

### 1.3 Edge location (ponto de presença)

É onde a AWS atende o usuário de perto, sem que sua aplicação esteja lá. Existem centenas, muito mais do que Regions. Quem usa:

- **CloudFront:** guarda cópias do conteúdo (cache).
- **Route 53:** responde DNS.
- **WAF e Shield:** filtram ataques.
- **Lambda@Edge e CloudFront Functions:** rodam código na borda.

> 🎯 **Na prova:** edge location não é lugar para hospedar EC2 nem banco.

### 1.4 Local Zone, Wavelength e Outposts

Os três levam a AWS para mais perto de alguém. A palavra-chave é **de quem**:

| Opção | Perto de quem | Pista no enunciado |
|---|---|---|
| **Local Zone** | Usuários de uma cidade | "região metropolitana", "latência de poucos milissegundos" |
| **Wavelength** | Celulares na rede da operadora | "5G" |
| **Outposts** | Seu próprio data center | "on-premises", "no local do cliente" |

---

## 2. Ferramentas de gestão

| Ferramenta | O que é | Use para |
|---|---|---|
| **Console** | Página web | Aprender e tarefas avulsas |
| **CLI** | Linha de comando | Automatizar e repetir |
| **SDK** | Biblioteca (Python, Java, JavaScript e outras) | Chamar a AWS de dentro do código |
| **CloudFormation** | Infraestrutura como código, em YAML ou JSON | Criar ambientes iguais, com versão e rollback |
| **CloudShell** | Terminal no navegador, já autenticado | Rodar a CLI sem instalar nada |

Instale a **CLI versão 2** pelo [instalador oficial](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html). O `pip install awscli` instala a versão 1, que está em modo de manutenção.

```bash
aws s3 ls                      # lista os buckets
aws sts get-caller-identity    # mostra com qual identidade você está
```

Um bucket em CloudFormation:

```yaml
Resources:
  MeuBucket:
    Type: AWS::S3::Bucket
```

O CloudShell guarda 1 GB por Region na sua pasta pessoal.

> 🎯 **Na prova:** script rodando na AWS **não leva chave de acesso no código**. Use uma IAM role (função), que entrega credenciais temporárias.

---

## 3. Well-Architected Framework

São seis pilares. A sigla **CROPSS** ajuda: Cost, Reliability, Operational, Performance, Security, Sustainability.

| Pilar | Pergunta que ele responde | Princípios que mais confundem | Serviços |
|---|---|---|---|
| **Operational Excellence** (excelência operacional) | Consigo operar e melhorar isto? | Operações como código; mudanças pequenas e reversíveis; antecipar falhas | CloudFormation, CloudWatch, Config |
| **Security** (segurança) | Quem acessa o quê, e fica registrado? | Identidade forte; segurança em todas as camadas; rastreabilidade | IAM, KMS, WAF, GuardDuty, CloudTrail |
| **Reliability** (confiabilidade) | Volta sozinho depois de uma falha? | Recuperação automática; escalar na horizontal; **parar de adivinhar a capacidade** | Route 53, ELB, Auto Scaling, RDS Multi-AZ |
| **Performance Efficiency** (eficiência de desempenho) | Uso o recurso certo para a carga? | Tornar global em minutos; usar serverless; experimentar mais | Lambda, CloudFront, ElastiCache |
| **Cost Optimization** (otimização de custos) | Pago só pelo que preciso? | Modelo de consumo; atribuir gastos | Cost Explorer, Budgets, Savings Plans |
| **Sustainability** (sustentabilidade) | Gasto menos energia e recurso? | Aumentar a utilização; usar serviços gerenciados | Auto Scaling, Graviton |

> 🎯 **Na prova:** Multi-AZ é **Reliability**. Read replica (réplica de leitura) é **Performance**.

---

## 4. Modelo de responsabilidade compartilhada

- **AWS: segurança _da_ nuvem** (*of the cloud*). Prédios, hardware, rede e hypervisor.
- **Você: segurança _na_ nuvem** (*in the cloud*). Dados, acessos e configuração.

Quanto mais gerenciado o serviço, menos sobra para você:

| | EC2 | RDS | S3 |
|---|---|---|---|
| Data center e hardware | AWS | AWS | AWS |
| Hypervisor | AWS | AWS | AWS |
| Correções do sistema operacional | **Você** | AWS | AWS |
| Correções do banco ou da plataforma | **Você** | AWS aplica; você escolhe a janela | AWS |
| Regras de rede e de acesso | **Você** | **Você** | **Você** |
| Classificar os dados e escolher a criptografia | **Você** | **Você** | **Você** |

> 🎯 **Na prova:** se você pode configurar, a responsabilidade é sua. Dados e IAM são **sempre** seus.

---

## 5. Contas e governança

### 5.1 Usuário raiz (root user)

É criado com a conta e pode tudo. Ative o MFA, não crie chaves de acesso para ele e use-o só nas poucas tarefas que o exigem.

No dia a dia, a AWS recomenda **credenciais temporárias**: pessoas entram pelo IAM Identity Center e aplicações usam roles. Usuário IAM com chave fixa ficou para casos em que nada disso serve.

### 5.2 AWS Organizations

Reúne várias contas sob uma **management account** (conta de gerenciamento) e as agrupa em **OUs** (unidades organizacionais), com até cinco níveis.

```
Raiz da organização
├── Management account (paga a conta)
├── OU Produção:        app, banco
├── OU Desenvolvimento: dev, teste
└── OU Segurança:       auditoria, logs
```

Você ganha:

- **Consolidated billing** (cobrança consolidada): uma fatura para todas as contas.
- **Desconto por volume:** o uso das contas é somado. Exemplo: no S3 Standard, a primeira faixa de preço vai até 50 TB por mês. Duas contas com 30 TB somam 60 TB, então 10 TB já caem na faixa mais barata.
- **Reserved Instances e Savings Plans** podem valer para as outras contas.
- **SCPs** e criação de contas por API.

### 5.3 Service Control Policy (SCP)

A SCP define o **máximo** que uma conta pode fazer. Ela limita; nunca concede.

**Acesso permitido = o que a SCP permite E o que o IAM permite.** Um Deny explícito em qualquer uma vence.

| A SCP | |
|---|---|
| Vale para a raiz, uma OU ou uma conta | ✅ e desce pela hierarquia |
| Limita o root user das contas-membro | ✅ |
| Concede permissão | ❌ |
| Afeta a management account | ❌ |
| Afeta service-linked roles (funções ligadas a serviços) | ❌ |

Exemplo: impedir que uma conta saia da organização.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Deny",
      "Action": "organizations:LeaveOrganization",
      "Resource": "*"
    }
  ]
}
```

Outros usos comuns: restringir Regions, exigir criptografia no EBS e impedir que alguém desligue o CloudTrail.

**Cuidado ao restringir Regions:** negar `"Action": "*"` fora de uma Region pode bloquear serviços globais, como IAM e Organizations. A própria AWS usa `NotAction` para deixá-los de fora ([exemplo](https://docs.aws.amazon.com/controltower/latest/controlreference/primary-region-deny-policy.html)).

> 🎯 **Na prova:** "impedir em todas as contas, sem que o administrador local desfaça" é **SCP**. "Detectar o que está fora da regra" é **AWS Config**.

### 5.4 AWS Control Tower

Monta sobre o Organizations um ambiente de várias contas já com boas práticas:

- **Landing zone:** a base pronta.
- **Account Factory:** cria contas no padrão.
- **Controls** (antes chamados *guardrails*): **preventivos** impedem (SCP), **detectivos** avisam (Config) e **proativos** checam antes de criar.
- **Painel** de conformidade.

Os controls podem ser obrigatórios, fortemente recomendados ou opcionais.

| Precisa de | Use |
|---|---|
| Ambiente de várias contas pronto, rápido e padronizado | **Control Tower** |
| Só agrupar contas, unificar a fatura e aplicar SCPs | **Organizations** |

### 5.5 AWS Resource Access Manager (RAM)

Compartilha recursos entre contas **sem duplicá-los** e sem custo pelo RAM. O caso clássico é a sub-rede: a conta de rede é dona da VPC e as outras contas criam seus servidores dentro dela.

```
Conta de rede: VPC com sub-redes privadas
        │ compartilha por RAM
        ▼
Conta da aplicação: cria EC2 nessas sub-redes
```

- Compartilhar sub-rede exige que as contas estejam na **mesma organização**.
- Quem recebe cuida dos próprios recursos, mas não altera a VPC.
- Também dá para compartilhar Transit Gateway, regras do Route 53 Resolver, prefix lists e clusters Aurora, entre outros.

> 🎯 **Na prova:** ligar duas VPCs é **peering** ou **Transit Gateway**. Usar a **mesma** sub-rede em várias contas é **RAM**.

### 5.6 Custos

| Ferramenta | Quando |
|---|---|
| **Pricing Calculator** | **Antes** de criar: estimar |
| **Budgets** | Avisar quando passar do limite |
| **Cost Explorer** | Analisar o que já foi gasto e ver a tendência |
| **Cost and Usage Report** | O dado mais detalhado, para analisar por conta própria |
| **Cost Anomaly Detection** | Avisar sobre gasto fora do padrão |

**Tags de alocação de custo**, como `Projeto:Site`, mostram quem gastou.

**Conta nova (Free Tier atual):** US$ 100 em créditos ao criar e até mais US$ 100 por atividades. No plano gratuito, a conta fecha em seis meses ou quando os créditos acabam. Além disso, mais de 30 serviços têm um limite mensal sempre gratuito. Material antigo ainda fala em "12 meses grátis".

---

## 6. Mapa dos serviços

| Categoria | Serviços |
|---|---|
| **Computação** | EC2 (servidor), Lambda (função), ECS e EKS (contêiner), Elastic Beanstalk (plataforma) |
| **Armazenamento** | S3 (objeto), EBS (bloco), EFS (arquivo), S3 Glacier (arquivamento) |
| **Banco de dados** | RDS e Aurora (relacional), DynamoDB (NoSQL), Redshift (data warehouse) |
| **Rede** | VPC, Route 53 (DNS), CloudFront (CDN), Direct Connect (link dedicado) |
| **Segurança** | IAM (acesso), KMS (chaves), WAF (firewall web), GuardDuty (ameaças) |
| **Gestão** | CloudWatch (métricas e logs), CloudTrail (quem fez o quê), Config (como está configurado), Systems Manager (operação) |

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Alta disponibilidade, falha de um data center | Multi-AZ |
| Falha de uma Region inteira | Multi-Region |
| Conteúdo estático para o mundo todo | CloudFront |
| Residência de dados | Escolha da Region |
| 5G | Wavelength |
| Impedir em todas as contas | SCP |
| Várias contas prontas, rápido | Control Tower |
| Compartilhar sub-rede entre contas | RAM |
| Alerta de gasto | Budgets |
| Estimar antes de criar | Pricing Calculator |

## Prática (sem custo)

1. Ative o MFA no usuário raiz.
2. Crie um orçamento de US$ 5 no AWS Budgets, com alerta por e-mail.
3. Abra o CloudShell e rode `aws sts get-caller-identity`.
4. Liste as AZs: `aws ec2 describe-availability-zones --region sa-east-1`. Compare o nome com o AZ ID.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Regions e Availability Zones](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/)
- [Responsabilidade compartilhada](https://aws.amazon.com/compliance/shared-responsibility-model/)
- [Princípios do pilar Reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html)
- [Compartilhar sub-redes da VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html)
- [Free Tier](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| "Stop guessing capacity" é resposta de Performance Efficiency (questão 18) | É princípio de **Reliability**; a própria teoria do original diz isso | [Reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html) |
| 2.000 GB somados já mudam a faixa de preço do S3 | A primeira faixa vai até **50 TB** por mês | [Preços do S3](https://aws.amazon.com/s3/pricing/) |
| Free Tier de 12 meses | Créditos e plano gratuito de até **6 meses** para contas novas | [Free Tier](https://aws.amazon.com/free/) |
| `pip install awscli` | Instalador da **versão 2** | [CLI versão 1](https://docs.aws.amazon.com/cli/v1/userguide/cli-chap-welcome.html) |
| S3 é SaaS | A AWS o chama de serviço **abstraído** | [Responsabilidade compartilhada](https://aws.amazon.com/compliance/shared-responsibility-model/) |
| MFA do usuário raiz é guardrail obrigatório | É control detectivo **fortemente recomendado** | [Controls](https://docs.aws.amazon.com/controltower/latest/controlreference/strongly-recommended-detective-controls.html) |
| Usuário IAM para o dia a dia | Credenciais **temporárias** | [Boas práticas do IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| SCP nega `*` fora de `us-east-1` | Aviso sobre serviços globais | [Region deny](https://docs.aws.amazon.com/controltower/latest/controlreference/primary-region-deny-policy.html) |
| "Peso de cerca de 10% na prova" | Retirado: o guia oficial não divide a prova assim | [Guia da prova](https://aws.amazon.com/certification/certified-solutions-architect-associate/) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
