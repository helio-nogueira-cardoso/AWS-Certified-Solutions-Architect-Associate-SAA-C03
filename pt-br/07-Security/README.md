# Módulo 07: Segurança e conformidade

[English version](../../07-Security/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Chave gerenciada pela AWS, por você ou CloudHSM?
2. Secrets Manager ou Parameter Store?
3. GuardDuty, Inspector, Macie, Detective e Security Hub: o que cada um faz?
4. WAF, Shield, Firewall Manager e Network Firewall: onde cada um atua?
5. Config ou CloudTrail?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| KMS | [Envelope: CloudWolf AWS, 5 min](https://youtu.be/OPCzAwY3Wj4) | [KMS, WAF e Shield: Jean Diogo, 25 min](https://youtu.be/jx_ajO06YrE) |
| Serviços de detecção | [knowledgeindia, 28 min](https://youtu.be/bYa31ZosBwM) | [Jean Diogo, 21 min](https://youtu.be/HuJqT7QFLaw) |
| Criptografia no S3 | [AWS: criptografia no S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html) | [Adriano Torres, 28 min](https://youtu.be/KFFB2-eH_VE) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. AWS KMS

O KMS (Key Management Service) cria e controla chaves de criptografia. A chave nunca sai do serviço em aberto. É regional, e cada uso fica no CloudTrail.

| Tipo de chave | Quem controla | Rotação | Custo |
|---|---|---|---|
| **AWS owned** | AWS, invisível para você | AWS | Grátis |
| **AWS managed** (`aws/s3`) | AWS, visível | Automática, todo ano | Só o uso |
| **Customer managed** | **Você** | Opcional, com período ajustável | US$ 1 por mês, mais o uso |

- **Key policy:** toda chave tem uma. Para outra conta usar a chave, é preciso permitir na key policy **e** no IAM da outra conta.
- **Apagar:** espera obrigatória de 7 a 30 dias. Na dúvida, só desative.
- **Multi-Region keys:** a mesma chave em várias Regions, para dados replicados.
- **Simétrica:** a mais usada. **Assimétrica:** para assinar, ou para quem criptografa fora da AWS.

**Envelope encryption:** o KMS criptografa diretamente só até 4 KB. Para mais do que isso, ele gera uma *data key*; ela criptografa o arquivo, e o KMS criptografa a data key.

> 🎯 **Na prova:** snapshot criptografado com a chave **gerenciada pela AWS** não pode ser compartilhado com outra conta. É preciso usar uma customer managed key.

### CloudHSM

| | KMS | CloudHSM |
|---|---|---|
| Hardware | Compartilhado | **Dedicado** |
| Quem gerencia as chaves | AWS e você | **Só você** |
| FIPS 140-3 nível 3 | Sim | Sim |
| Alta disponibilidade | Automática | Você cria HSMs em várias AZs |

O nível FIPS já não diferencia os dois. O sinal é "dedicado" ou "controle exclusivo".

## 2. Segredos

| | Secrets Manager | Parameter Store |
|---|---|---|
| Rotação automática | **Sim** | Não |
| Custo | US$ 0,40 por segredo ao mês | Grátis no nível Standard |
| Tamanho | 64 KB | 4 KB (8 KB no Advanced) |
| Outra Region | Replica | Não replica |

> 🎯 **Na prova:** "rotação" é Secrets Manager. "Configuração" ou "menor custo" é Parameter Store.

## 3. Certificados: ACM

- Certificados públicos usados com ELB, CloudFront e API Gateway são gratuitos e renovados sozinhos.
- Para o **CloudFront**, o certificado precisa estar em **us-east-1**.
- **Importado:** a renovação é com você. O ACM avisa do vencimento.
- Para instalar em uma EC2, existem os certificados públicos **exportáveis**, pagos. Muitas questões ainda dizem que isso é impossível.

## 4. Proteção na borda e na rede

| Serviço | Protege contra | Onde |
|---|---|---|
| **WAF** | SQL injection, XSS, robôs, excesso de requisições | CloudFront, ALB, API Gateway REST, AppSync, Cognito |
| **Shield Standard** | DDoS comum | Todos os clientes, grátis |
| **Shield Advanced** | DDoS grande, com equipe de resposta e **proteção de custos** | US$ 3.000 por mês, 1 ano de compromisso |
| **Network Firewall** | Tráfego da VPC, inclusive por domínio | VPC |
| **Firewall Manager** | Gerencia todos os acima em várias contas | Organizations |

O WAF **não** se liga a um NLB. Para limitar requisições por IP, use a *rate-based rule*.

## 5. Quem detecta o quê

| Pergunta | Serviço |
|---|---|
| Há comportamento malicioso? | **GuardDuty** |
| Há software vulnerável? | **Inspector** (EC2, imagens no ECR, Lambda) |
| Há dados pessoais no S3? | **Macie** |
| O que causou o incidente? | **Detective** |
| Onde vejo tudo junto? | **Security Hub** |
| Há recurso aberto para fora? | **IAM Access Analyzer** |

O GuardDuty lê eventos do CloudTrail, VPC Flow Logs e DNS. Você **não** precisa ativar esses logs, nem instalar agente para o básico.

**Resposta automática:** GuardDuty → EventBridge → Lambda.

O antigo Security Hub se chama hoje **Security Hub CSPM** na documentação; ele também avalia padrões como CIS e PCI DSS.

## 6. Auditoria e conformidade

| Pergunta | Serviço |
|---|---|
| **Quem** fez a chamada? | **CloudTrail** |
| **Como** o recurso está e estava? | **Config** |
| Relatórios SOC, ISO e PCI **da AWS** | **Artifact** |
| Evidências do **seu** ambiente | **Audit Manager** (fechado a clientes novos; a AWS indica *conformance packs* do Config) |

O Config **detecta e corrige**, mas não impede. Para impedir em toda a organização, use SCP.

## 7. Identidade

Detalhes no [módulo 02](../02-IAM/README.md).

| Quem entra | Serviço |
|---|---|
| Funcionários, várias contas | IAM Identity Center |
| Clientes do aplicativo | Cognito |
| Precisa de Active Directory | Directory Service |

## 8. Segurança em camadas

1. **Borda:** CloudFront, WAF e Shield.
2. **Rede:** sub-redes privadas, security groups, NACLs.
3. **Computação:** roles, patches e Session Manager, sem porta 22.
4. **Dados:** KMS em repouso e TLS em trânsito.
5. **Vigilância:** CloudTrail em todas as Regions, GuardDuty e Config.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Rotação automática de senha | Secrets Manager |
| Controle da chave e auditoria | KMS, customer managed key |
| HSM dedicado | CloudHSM |
| SQL injection ou XSS | WAF |
| DDoS com proteção de custos | Shield Advanced |
| Regras de firewall em várias contas | Firewall Manager |
| Credencial comprometida | GuardDuty |
| CVE | Inspector |
| Dados pessoais no S3 | Macie |
| Relatórios de conformidade da AWS | Artifact |

## Prática

1. Crie uma customer managed key, criptografe um objeto do S3 e procure o evento `Decrypt` no CloudTrail. A chave custa US$ 1 por mês: agende a exclusão depois.
2. Guarde um parâmetro `SecureString` no Parameter Store.
3. Ative o GuardDuty (30 dias grátis), gere *sample findings* e **desative** antes do fim do teste.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Rotação de chaves](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)
- [Rotação no Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html)
- [Recursos protegidos pelo WAF](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html)
- [Fontes de dados do GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html)
- [Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Rotação do KMS só anual | O período é **ajustável** nas customer managed keys | [Rotação](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html) |
| Certificado do ACM não serve em EC2 | Serve, com os certificados **exportáveis** | [ACM exportável](https://docs.aws.amazon.com/acm/latest/userguide/acm-exportable-certificates.html) |
| WAF em CloudFront, ALB, API Gateway e AppSync | Também em **Cognito**, Verified Access e outros | [Recursos](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html) |
| Toda rotação de segredo usa Lambda | A *managed rotation* não usa | [Rotação](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) |
| Audit Manager como opção atual | Fechado a clientes novos e fora da lista da prova | [Audit Manager](https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html) |
| Security Hub | Nome atual na documentação: Security Hub CSPM | [Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html) |
| Não trata do Network Firewall, do Cognito nem do Artifact | Incluídos: estão na lista da prova | [Lista da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
