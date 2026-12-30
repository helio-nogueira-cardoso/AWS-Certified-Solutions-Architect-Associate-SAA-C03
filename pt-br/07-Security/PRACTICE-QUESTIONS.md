# Questões do módulo 07

[Teoria](README.md) · [English version](../../07-Security/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 19; outras 6 ficaram para o simulado final.

## Questão 1

Uma empresa quer criptografar dados no S3 com controle total das chaves, inclusive rotação personalizada e trilha de auditoria. Qual método usar?

- **A.** SSE-S3
- **B.** SSE-KMS com chave gerenciada pela AWS
- **C.** SSE-KMS com chave gerenciada pelo cliente
- **D.** SSE-C

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Com a customer managed key, você define a política, a rotação e quem usa. O CloudTrail registra cada uso.
- B: a AWS define a política e a rotação.
- D: você guarda a chave fora da AWS, sem trilha no KMS.

</details>

## Questão 3

Uma empresa precisa registrar todas as chamadas de API da organização e guardar por 7 anos. O que configurar?

- **A.** CloudWatch Logs com retenção de 7 anos
- **B.** CloudTrail com S3 e Lifecycle para o Glacier
- **C.** AWS Config com armazenamento longo
- **D.** VPC Flow Logs

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Um organization trail grava todas as contas em um bucket. O Glacier barateia a guarda.
- C: registra configuração, não chamadas. D: registra tráfego de rede.

</details>

## Questão 4

Uma empresa quer detectar ameaças no ambiente AWS automaticamente. Qual serviço oferece detecção inteligente?

- **A.** AWS CloudTrail
- **B.** Amazon GuardDuty
- **C.** AWS Config
- **D.** AWS Security Hub

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O GuardDuty analisa eventos do CloudTrail, VPC Flow Logs e consultas DNS.
- D: junta os achados dos outros serviços.

</details>

## Questão 5

Uma empresa precisa garantir que todos os buckets S3 estejam criptografados e sem acesso público. Qual serviço avalia isso continuamente?

- **A.** AWS CloudTrail
- **B.** AWS Config
- **C.** Amazon GuardDuty
- **D.** AWS Trusted Advisor

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Regras do Config avaliam cada recurso e podem corrigir automaticamente.

</details>

## Questão 6

Uma organização quer reunir achados de segurança de várias contas e serviços. Qual serviço usar?

- **A.** Amazon GuardDuty
- **B.** AWS Security Hub
- **C.** AWS Config
- **D.** Amazon Inspector

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Security Hub é o painel único: recebe GuardDuty, Inspector, Macie e outros.

</details>

## Questão 7

Uma empresa quer descobrir se buckets S3 contêm dados pessoais (PII). Qual serviço usar?

- **A.** Amazon GuardDuty
- **B.** Amazon Macie
- **C.** AWS Config
- **D.** Amazon Inspector

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Macie: dados sensíveis no S3.

</details>

## Questão 8

Uma empresa quer identificar recursos compartilhados com entidades externas. Qual serviço faz isso?

- **A.** IAM Policy Simulator
- **B.** IAM Access Analyzer
- **C.** AWS Trusted Advisor
- **D.** AWS Config

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Access Analyzer aponta buckets, roles, chaves e outros recursos acessíveis de fora da sua zona de confiança.
- A: testa se uma política permite uma ação.

</details>

## Questão 9

Uma aplicação web precisa de proteção contra SQL injection e cross-site scripting (XSS). Qual serviço oferece isso?

- **A.** AWS Shield
- **B.** AWS WAF
- **C.** Security Groups
- **D.** Network ACLs

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O WAF examina o conteúdo da requisição HTTP (camada 7).
- A: DDoS. C e D: IP e porta.

</details>

## Questão 10

Uma empresa quer proteção contra DDoS e contra o aumento de custos durante grandes ataques. Qual serviço oferece isso?

- **A.** AWS WAF
- **B.** AWS Shield Standard
- **C.** AWS Shield Advanced
- **D.** Security Groups

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O Advanced inclui proteção de custos e acesso à equipe de resposta da AWS. Custa US$ 3.000 por mês, com compromisso de 1 ano.
- B: gratuito e automático, sem esses itens.

</details>

## Questão 11

Uma empresa precisa procurar vulnerabilidades de software em instâncias EC2 e imagens de contêiner. Qual serviço usar?

- **A.** Amazon GuardDuty
- **B.** Amazon Inspector
- **C.** AWS Security Hub
- **D.** Amazon Macie

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Vulnerabilidade (CVE): Inspector. Cobre EC2, imagens no ECR e Lambda.
- A: procura comportamento malicioso.

</details>

## Questão 13

Objetos do S3 não podem ser apagados por 7 anos, nem pelo usuário raiz. Que recurso configurar?

- **A.** S3 Versioning com Lifecycle
- **B.** S3 Object Lock em modo Compliance
- **C.** S3 Object Lock em modo Governance
- **D.** MFA Delete

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- No modo Compliance, ninguém apaga nem encurta o prazo.
- C: quem tem `s3:BypassGovernanceRetention` consegue apagar.

</details>

## Questão 15

Uma empresa precisa renovar automaticamente os certificados SSL/TLS dos seus load balancers. Qual serviço usar?

- **A.** AWS Certificate Manager (ACM)
- **B.** AWS Secrets Manager
- **C.** AWS KMS
- **D.** Certificados de servidor no IAM

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O ACM emite e renova sozinho os certificados validados por DNS e ligados a ALB, CloudFront ou API Gateway.
- Certificados importados não são renovados.

</details>

## Questão 16

Uma empresa quer gerenciar de forma central as regras de firewall de várias contas e VPCs. Qual serviço usar?

- **A.** Security Groups
- **B.** Network ACLs
- **C.** AWS Firewall Manager
- **D.** AWS WAF

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O Firewall Manager aplica regras de WAF, Shield Advanced, security groups e Network Firewall em toda a organização.
- Exige AWS Organizations e AWS Config.

</details>

## Questão 17

Um desenvolvedor publicou credenciais da AWS em um repositório público do GitHub. Que ações tomar de imediato? (Escolha TRÊS)

- **A.** Trocar a senha do usuário IAM
- **B.** Desativar e apagar imediatamente as access keys expostas
- **C.** Revisar o CloudTrail em busca de atividade não autorizada
- **D.** Ativar MFA na conta
- **E.** Criar novas access keys antes de apagar as antigas
- **F.** Verificar o Personal Health Dashboard

<details>
<summary>Ver resposta</summary>

**Resposta: B, C, E**

- Ordem segura: **desative** a chave vazada, crie a nova, atualize a aplicação e só então apague a antiga.
- C: mostra o que o invasor fez.
- E não significa deixar a chave vazada ativa enquanto isso.
- Melhor ainda: troque a chave por uma IAM role.

</details>

## Questão 18

Uma empresa quer criptografia em trânsito entre o data center e a AWS. Qual opção de conexão criptografa por padrão?

- **A.** AWS Direct Connect
- **B.** AWS Site-to-Site VPN
- **C.** Internet Gateway
- **D.** AWS PrivateLink

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A VPN usa IPsec.
- A: é privado, mas não criptografado. Some VPN ou MACsec.

</details>

## Questão 19

Uma empresa quer que instâncias EC2 só possam ser iniciadas em VPCs e sub-redes aprovadas. Como impor isso na organização?

- **A.** Condição em política IAM
- **B.** Service Control Policy (SCP) no AWS Organizations
- **C.** Regra do AWS Config
- **D.** Regras de security group

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- "No nível da organização" e "impor": SCP, com condição em `ec2:Vpc` ou na sub-rede.
- C: detecta, não impede.

</details>

## Questão 21

Uma empresa precisa dar a auditores acesso a relatórios de conformidade e contratos da AWS. Qual serviço usar?

- **A.** AWS Artifact
- **B.** AWS Audit Manager
- **C.** AWS Config
- **D.** AWS Security Hub

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- O Artifact traz relatórios **da AWS**, como SOC, ISO e PCI.
- B: junta evidências do **seu** ambiente.

</details>

## Questão 24

Um analista precisa investigar e visualizar a relação entre recursos e atividade suspeita em um incidente. Qual serviço usar?

- **A.** Amazon Detective
- **B.** AWS Security Hub
- **C.** Amazon GuardDuty
- **D.** AWS Config

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Investigar a causa: Detective. Detectar: GuardDuty. Reunir: Security Hub.

</details>

## Questão 25

Uma empresa precisa de autenticação do Microsoft Active Directory para aplicações e recursos na AWS. Qual serviço usar?

- **A.** AWS Directory Service
- **B.** AWS IAM
- **C.** AWS SSO
- **D.** Amazon Cognito

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- AWS Managed Microsoft AD: um AD de verdade, gerenciado. AD Connector: repassa ao seu AD local.
- C: hoje se chama IAM Identity Center e dá login único, usando um diretório como fonte.
- D: login de clientes de aplicativos.

</details>
