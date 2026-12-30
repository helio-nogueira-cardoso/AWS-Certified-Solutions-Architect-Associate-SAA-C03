# Questões do módulo 01

[Teoria](README.md) · [English version](../../01-AWS-Fundamentals/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 21; outras 6 ficaram para o simulado final.

## Questão 2

Um arquiteto de soluções precisa reduzir ao mínimo a latência para usuários do mundo todo que acessam conteúdo estático. Qual combinação de serviços deve ser usada?

- **A.** Amazon S3 com Cross-Region Replication
- **B.** Amazon CloudFront com o S3 como origem
- **C.** Amazon S3 com Transfer Acceleration
- **D.** Várias instâncias EC2 em Regions diferentes

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O CloudFront é a CDN da AWS: guarda cópias do conteúdo em edge locations perto dos usuários.
- O S3 fica como origem dos arquivos.
- A: replica os dados, mas não leva cada usuário à cópia mais próxima.
- C: acelera transferências de longa distância com o bucket, principalmente uploads; não faz cache.
- D: custa mais e dá mais trabalho.

</details>

## Questão 3

Segundo o modelo de responsabilidade compartilhada, qual destes itens é responsabilidade da AWS?

- **A.** Criptografia dos dados em repouso no S3
- **B.** Correções do sistema operacional das instâncias EC2
- **C.** Segurança física dos data centers
- **D.** Configuração dos security groups

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A AWS cuida da segurança DA nuvem: prédios, hardware e instalações.
- Você cuida da segurança NA nuvem: dados, sistema operacional do EC2 e configurações.
- A: o S3 já criptografa objetos novos por padrão, mas escolher o tipo de criptografia e as chaves continua sendo decisão sua.

</details>

## Questão 4

Uma startup quer implantar uma aplicação sem gerenciar servidores, sistemas operacionais ou ambientes de execução. Qual categoria de serviço atende melhor?

- **A.** Infraestrutura como serviço (IaaS)
- **B.** Plataforma como serviço (PaaS)
- **C.** Software como serviço (SaaS)
- **D.** Função como serviço (FaaS)

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Em PaaS, como o Elastic Beanstalk, você entrega o código da aplicação e a plataforma cuida do resto.
- A: em IaaS, como o EC2, o sistema operacional é seu.
- C: SaaS é um programa pronto para usar, não um lugar para implantar o seu.
- D: FaaS, como o Lambda, também dispensa servidores, mas roda funções acionadas por eventos.
- Atenção: a questão é ambígua, porque o Lambda também atenderia. A pista é "implantar uma aplicação".

</details>

## Questão 5

Uma empresa tem exigências regulatórias de que os dados guardados na AWS não saiam de uma localização geográfica. Como conseguir isso?

- **A.** Ativar o Amazon GuardDuty
- **B.** Escolher a Region adequada e não ativar recursos entre Regions
- **C.** Usar o AWS Organizations com Service Control Policies
- **D.** Ativar o AWS CloudTrail

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Os dados ficam na Region escolhida, a menos que você configure o contrário.
- Sem replicação, backup ou cópia para outra Region, eles permanecem lá.
- C: a SCP ajuda a impor a regra, mas o controle principal é a escolha da Region.
- A: detecta ameaças.
- D: registra ações.

</details>

## Questão 7

Uma empresa quer estimar o custo da infraestrutura planejada na AWS antes de implantá-la. Qual ferramenta deve usar?

- **A.** AWS Cost Explorer
- **B.** AWS Budgets
- **C.** AWS Pricing Calculator
- **D.** AWS Cost and Usage Report

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O Pricing Calculator estima o custo ANTES da implantação.
- A: analisa o que já foi gasto.
- B: avisa quando o gasto passa de um limite.
- D: traz os dados detalhados da cobrança.

</details>

## Questão 9

Qual serviço oferece uma interface única para gerenciar várias contas da AWS em uma organização?

- **A.** AWS IAM
- **B.** AWS Organizations
- **C.** AWS Control Tower
- **D.** AWS Systems Manager

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Organizations agrupa contas, unifica a cobrança e aplica políticas.
- A: controla permissões dentro de uma conta.
- C: monta um ambiente de várias contas e usa o Organizations por baixo.
- D: opera recursos, não contas.

</details>

## Questão 10

Segundo o AWS Well-Architected Framework, qual princípio de projeto é recomendado no pilar Security?

- **A.** Implementar uma base sólida de identidade
- **B.** Tornar-se global em minutos
- **C.** Parar de gastar com a operação de data centers
- **D.** Implementar ciclos de feedback

<details>
<summary>Ver resposta</summary>

**Resposta: A**

- Uma base sólida de identidade inclui privilégio mínimo, separação de funções e gestão centralizada.
- B: é princípio de Performance Efficiency.
- C: tem a ver com Cost Optimization.
- D: tem a ver com Operational Excellence.

</details>

## Questão 11

Uma empresa quer usar a AWS CLI para gerenciar recursos, sem colocar credenciais de longo prazo nos scripts. Qual é a MELHOR prática?

- **A.** Usar as credenciais da conta raiz
- **B.** Criar um usuário IAM e guardar as credenciais no script
- **C.** Usar IAM roles com credenciais de segurança temporárias
- **D.** Usar access keys sem as secret keys

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A role entrega credenciais temporárias pelo AWS STS, e elas expiram sozinhas.
- A: o usuário raiz não é para o dia a dia.
- B: credencial no script vaza junto com ele.
- D: não funciona; uma chave depende da outra.

</details>

## Questão 12

Quais são benefícios de usar Regions da AWS? (Escolha DUAS)

- **A.** Menor latência para usuários de certas áreas geográficas
- **B.** Replicação automática de dados entre todas as Regions
- **C.** Atendimento a exigências de soberania de dados
- **D.** Custo menor do que usar uma única Region
- **E.** Failover automático entre Regions

<details>
<summary>Ver resposta</summary>

**Resposta: A, C**

- A: implantar perto dos usuários reduz a latência.
- C: escolher a Region permite manter os dados onde a lei exige.
- B: a replicação precisa ser configurada.
- D: mais Regions costumam custar mais.
- E: o failover depende da sua arquitetura.

</details>

## Questão 13

Um arquiteto de soluções precisa projetar um sistema que siga a ideia de "projetar para falhas" (design for failure). Qual abordagem deve adotar?

- **A.** Usar só os maiores tipos de instância EC2 para evitar falhas
- **B.** Projetar a aplicação para lidar bem com a falha de componentes
- **C.** Implantar todos os recursos em uma única Availability Zone, por simplicidade
- **D.** Depender do AWS Support para tratar todas as falhas

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Projetar para falhas é assumir que algo vai falhar e se preparar: novas tentativas, verificação de saúde e recuperação automática.
- A: máquina maior também falha.
- C: uma única AZ aumenta o risco.
- D: o suporte não substitui a arquitetura.

</details>

## Questão 14

Qual afirmação sobre as edge locations da AWS está correta?

- **A.** São usadas só para entregar conteúdo com o CloudFront
- **B.** Há menos edge locations do que Regions
- **C.** Podem ser usadas para entrega de conteúdo e para computação na borda
- **D.** São a mesma coisa que Availability Zones

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Além do CloudFront, elas rodam código com Lambda@Edge e CloudFront Functions.
- A: Route 53, WAF e Shield também usam a borda.
- B: há centenas, muito mais do que Regions.
- D: a AZ hospeda a aplicação; a edge location atende o usuário de perto.

</details>

## Questão 15

Uma empresa quer receber alertas quando o custo mensal na AWS passar de um limite. Qual serviço deve usar?

- **A.** AWS Cost Explorer
- **B.** AWS Budgets
- **C.** AWS Pricing Calculator
- **D.** AWS Trusted Advisor

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Budgets avisa por e-mail ou SNS quando o gasto passa do limite.
- A: serve para analisar gastos.
- C: estima custos futuros.
- D: recomenda boas práticas.

</details>

## Questão 16

Segundo o modelo de responsabilidade compartilhada, quem aplica as correções no hypervisor das instâncias EC2?

- **A.** O cliente
- **B.** A AWS
- **C.** A AWS e o cliente
- **D.** Fornecedores terceiros

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O hypervisor é infraestrutura, então é da AWS.
- O sistema operacional da instância, acima dele, é do cliente.

</details>

## Questão 17

Uma empresa quer implantar aplicações mais perto de usuários móveis em 5G, com latência muito baixa. Qual serviço deve usar?

- **A.** AWS Local Zones
- **B.** AWS Wavelength
- **C.** AWS Outposts
- **D.** AWS Direct Connect

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Wavelength coloca a AWS dentro da rede das operadoras. A pista é "5G".
- A: fica perto de cidades, sem ligação com 5G.
- C: leva a AWS para o seu data center.
- D: é um link dedicado entre você e a AWS.

</details>

## Questão 18

Qual pilar do AWS Well-Architected Framework inclui o princípio "pare de adivinhar a capacidade necessária" (stop guessing capacity)?

- **A.** Cost Optimization
- **B.** Performance Efficiency
- **C.** Reliability
- **D.** Operational Excellence

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A documentação da AWS lista "Stop guessing capacity" entre os princípios de Reliability: falta de capacidade é uma causa comum de falha.
- A solução é medir a demanda e ajustar os recursos automaticamente, com Auto Scaling.
- O guia original marca B, mas o princípio não está na lista de Performance Efficiency.
- A frase parecida "Stop guessing your capacity needs" também aparece entre os princípios gerais do framework.

</details>

## Questão 19

Uma empresa tem várias equipes de desenvolvimento que precisam de contas AWS separadas, para isolamento, e quer uma cobrança consolidada. O que deve implementar?

- **A.** AWS Control Tower
- **B.** AWS Organizations com cobrança consolidada
- **C.** Vários usuários IAM em uma conta
- **D.** AWS Resource Groups

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Organizations dá uma conta isolada a cada equipe e uma fatura única.
- A: também usa o Organizations, mas traz mais do que foi pedido.
- C: usuários não isolam como contas separadas.
- D: organiza recursos, não a cobrança.

</details>

## Questão 20

Qual é a finalidade principal das Availability Zones em uma Region?

- **A.** Oferecer faixas de preço diferentes
- **B.** Permitir tolerância a falhas e alta disponibilidade
- **C.** Dar suporte a serviços diferentes da AWS
- **D.** Reduzir o custo de transferência de dados

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Cada AZ tem energia, refrigeração e rede próprias, então a falha de uma não derruba as outras.
- D: é o contrário; o tráfego entre AZs costuma ser cobrado.

</details>

## Questão 22

Uma equipe de segurança quer impedir que qualquer conta-membro da organização crie recursos fora de us-east-1 e eu-west-1. Como implementar?

- **A.** Criar políticas do IAM em cada conta restringindo as Regions
- **B.** Usar regras do AWS Config para detectar recursos fora do padrão
- **C.** Criar uma Service Control Policy (SCP) que negue ações em outras Regions
- **D.** Usar o AWS Firewall Manager para bloquear o acesso às Regions

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- A SCP é preventiva, central e não pode ser desfeita pelas contas-membro.
- A: o administrador de cada conta poderia mudar a política.
- B: o Config detecta, não impede.
- D: trata de regras de firewall.
- Na prática, a SCP precisa deixar de fora serviços globais, como o IAM.

</details>

## Questão 25

Uma empresa tem uma conta central de rede e quer compartilhar sub-redes da VPC com várias contas de aplicação, sem duplicar a infraestrutura. Qual serviço permite isso?

- **A.** VPC Peering
- **B.** AWS Transit Gateway
- **C.** AWS Resource Access Manager (RAM)
- **D.** AWS PrivateLink

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O RAM compartilha a sub-rede: a VPC continua da conta de rede e as outras contas criam recursos nela.
- Para sub-redes, as contas precisam estar na mesma organização.
- A e B: ligam redes diferentes, não compartilham a mesma sub-rede.
- D: dá acesso privado a um serviço.

</details>

## Questão 26

Uma empresa usa o AWS Organizations com cobrança consolidada e recebe desconto por volume no S3, embora nenhuma conta sozinha use o bastante para isso. Por quê?

- **A.** A AWS dá descontos automáticos a quem usa o Organizations
- **B.** A cobrança consolidada soma o uso de todas as contas para calcular o preço por volume
- **C.** A management account recebe todos os descontos
- **D.** As SCPs reduzem custos automaticamente

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A AWS trata a organização como um só cliente na cobrança e soma o uso.
- Exemplo: a primeira faixa do S3 Standard vai até 50 TB por mês. Duas contas com 30 TB somam 60 TB, e 10 TB caem na faixa mais barata.
- O exemplo do guia original, com 1.500 GB, não chegaria à segunda faixa.
- C: o benefício é da organização toda.
- D: SCP trata de permissões.

</details>

## Questão 27

Qual recurso do AWS Organizations permite criar políticas que impedem uma conta de sair da organização?

- **A.** Política do IAM
- **B.** Service Control Policy (SCP)
- **C.** Resource Control Policy
- **D.** Organizational Lock

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A SCP pode negar a ação `organizations:LeaveOrganization`, e a conta-membro não consegue desfazer.
- A: o administrador da conta poderia mudá-la.
- C: existe, mas limita o acesso a recursos, não o que os usuários da conta podem fazer.
- D: não existe.

</details>
