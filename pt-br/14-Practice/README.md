# Módulo 14: Prática e preparação para a prova

[English version](../../14-Practice/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. Como é a prova e quanto vale cada domínio?
2. Como eliminar opções?
3. Quais números mudaram e ainda aparecem na versão antiga?
4. Quando estou pronto para marcar?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| Questões comentadas | [Alta3 Research, 56 min](https://youtu.be/yh1PvLI3IGg) | [Maik Biazi, 65 questões, 5h45](https://youtu.be/DpV2he0Lp64) |
| Estratégia de prova | [Digital Cloud Training, 24 min](https://youtu.be/XV4Y3ToMsw4) | Seção 2 desta página |
| Guia oficial | [Guia da SAA-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | [Lista oficial de serviços](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html) (em inglês) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. A prova

| Item | Detalhe |
|---|---|
| Questões | 65: 50 valem nota e 15 são teste, sem identificação |
| Tempo | 130 minutos, 2 por questão |
| Nota | 720 de 1.000 |
| Formatos | Uma certa entre 4, ou duas ou mais entre 5 ou mais |
| Validade | 3 anos |
| Idioma | Há versão em português do Brasil |

| Domínio | Peso | Módulos |
|---|---|---|
| Arquiteturas **seguras** | 30% | [02](../02-IAM/README.md), [06](../06-Networking/README.md), [07](../07-Security/README.md) |
| Arquiteturas **resilientes** | 26% | [05](../05-Database/README.md), [08](../08-Application-Integration/README.md), [12](../12-Architecture-Patterns/README.md) |
| Arquiteturas de **alto desempenho** | 24% | [03](../03-Compute/README.md), [04](../04-Storage/README.md), [11](../11-Analytics/README.md) |
| Arquiteturas **econômicas** | 20% | [13](../13-Cost-Optimization/README.md) |

Não há desconto por erro: **nunca deixe em branco**.

## 2. Como eliminar opções

1. Leia a **última frase** primeiro: ela diz o que está sendo pedido.
2. Marque a restrição: *MOST cost-effective*, *LEAST operational overhead*, *highly available*.
3. Corte o que **não funciona** tecnicamente.
4. Corte o que funciona, mas **ignora a restrição**.
5. Entre duas, prefira a gerenciada, a menos que o enunciado peça controle.
6. Passou de 2 minutos? Marque e siga.

**Sinais de opção errada:**

- access key gravada em servidor;
- bucket público para resolver permissão;
- script próprio onde existe recurso pronto;
- "manualmente" em um cenário que pede automação;
- serviço certo com a função errada, como read replica para failover automático.

## 3. Pares que confundem

| Par | Diferença |
|---|---|
| Multi-AZ / read replica | Disponibilidade / leitura |
| Security group / NACL | Stateful, só Allow / stateless, com Deny |
| CloudTrail / Config | Quem fez / como está |
| GuardDuty / Inspector | Comportamento malicioso / software vulnerável |
| SQS / SNS | Um consumidor / vários assinantes |
| Data Streams / Firehose | Você processa / ele entrega |
| Secrets Manager / Parameter Store | Com rotação / sem |
| DataSync / Storage Gateway | Mover / continuar usando |
| CloudFront / Global Accelerator | Cache HTTP / IP fixo TCP e UDP |
| Geolocation / latency | Onde o usuário está / o que responde mais rápido |
| Signed URL / signed cookies | Um arquivo / vários |
| Grace period / health check do ELB | Não encerrar cedo / não enviar tráfego cedo |

## 4. Números que mudaram

As questões podem demorar a acompanhar. Conheça os dois.

| Item | Antigo | Documentação em 30/12/2026 |
|---|---|---|
| Objeto do S3 | 5 TB | **50 TB** |
| Mensagem do SQS | 256 KB | **1 MiB** |
| Timeout da Lambda | 15 minutos | **30 minutos** |
| gp3 | 16.000 IOPS | **80.000 IOPS** |
| NAT gateway | 45 Gbps | **100 Gbps** |
| Aurora | 128 TiB | **256 TiB** |
| Leituras do S3 por prefixo | 5.500 por segundo | **11.000 por segundo** |

**Se o número antigo e o novo estiverem entre as opções,** escolha o atual. Se só houver o antigo, é ele.

## 5. Serviços encerrados ou fechados

| Serviço | Está na lista oficial da prova? |
|---|---|
| Família Snow (fechada a clientes novos) | **Sim** |
| Application Discovery Service (termina em 2027) | **Sim** |
| QLDB, Timestream, Pinpoint | Não |
| Migration Hub, Audit Manager | Não |

## 6. Roteiro final

1. Refaça as questões erradas de cada módulo.
2. Faça um simulado completo, com relógio e sem consulta.
3. Revise **todas**, inclusive as que acertou no chute. Escreva por que cada opção errada está errada.
4. Volte ao módulo do domínio mais fraco.
5. Marque a prova quando passar de **80%** em dois simulados seguidos, com questões inéditas.

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| LEAST operational overhead | Gerenciado ou serverless |
| MOST cost-effective | A mais barata que ainda atende |
| Highly available | Multi-AZ |
| Decouple | SQS ou SNS |
| Minimal changes | Mesmo motor ou protocolo |
| Immediately, near real-time | Streaming ou eventos, não lote |

## Prática

1. Faça as questões abaixo em 30 minutos, sem consulta.
2. Para cada erro, anote a palavra do enunciado que você não viu.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [Guia da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html)
- [Serviços que caem](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html)
- [Serviços que não caem](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-out-of-scope-services.html)
- [Página da certificação](https://aws.amazon.com/certification/certified-solutions-architect-associate/)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| Bucket policy com Allow restringe o bucket a uma role (questão 11) | Só um **Deny explícito** restringe na mesma conta. A resposta passou de C para A | [Avaliação de políticas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-basics.html) |
| Object Lock só na criação do bucket (questão 3) | Também em buckets existentes | [Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-configure.html) |
| Detalhes da prova tirados das notas do repositório | Conferidos no **guia oficial** | [Guia da prova](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) |
| Flashcards, folhas de revisão e resultados anteriores | Continuam só em inglês, no original | [Módulo original](../../14-Practice/README.md) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
