# Questões do módulo 06

[Teoria](README.md) · [English version](../../06-Networking/PRACTICE-QUESTIONS.md)

São questões originais de estudo, não questões reais da prova. Aqui há 16; outras 5 ficaram para o simulado final.

## Questão 1

Uma empresa quer criar uma rede isolada na AWS para iniciar seus recursos. Qual serviço usar?

- **A.** AWS Direct Connect
- **B.** Amazon VPC
- **C.** AWS Transit Gateway
- **D.** Amazon Route 53

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A VPC é a sua rede virtual isolada: você define faixas de IP, sub-redes, rotas e gateways.
- A liga o data center à AWS. C liga redes. D é DNS.

</details>

## Questão 2

Instâncias EC2 em uma sub-rede privada precisam baixar atualizações da internet, mas NÃO podem ser acessadas diretamente de fora. O que configurar?

- **A.** Internet Gateway
- **B.** NAT Gateway
- **C.** Virtual Private Gateway
- **D.** VPC Peering

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O NAT gateway permite só conexões iniciadas de dentro. Ele fica em uma sub-rede pública.
- A: o IGW sozinho exige IP público na instância.
- C é para VPN. D liga duas VPCs.
- Só para IPv6, o equivalente é o egress-only internet gateway.

</details>

## Questão 3

Uma empresa tem uma VPC com CIDR 10.0.0.0/16 e vai dividi-la em sub-redes. Quantos endereços IP ficam disponíveis em uma sub-rede /24?

- **A.** 128
- **B.** 256
- **C.** 251
- **D.** 254

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Uma /24 tem 256 endereços. A AWS reserva 5 em cada sub-rede: os 4 primeiros e o último.
- D é a conta das redes tradicionais, que reservam 2.

</details>

## Questão 5

Uma empresa quer ligar seu data center à AWS com uma conexão de rede dedicada e privada. Qual serviço usar?

- **A.** AWS VPN
- **B.** AWS Direct Connect
- **C.** Internet Gateway
- **D.** VPC Peering

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- "Dedicada" e "privada" apontam para o Direct Connect.
- Ele não criptografa por padrão: use VPN por cima ou MACsec.
- A: a VPN criptografa, mas passa pela internet.

</details>

## Questão 6

Uma empresa precisa rotear tráfego entre várias VPCs de contas diferentes. Qual é a solução MAIS escalável?

- **A.** VPC Peering entre todas as VPCs
- **B.** AWS Transit Gateway
- **C.** Várias conexões VPN
- **D.** Internet Gateway

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Transit Gateway é um ponto central: cada VPC se liga uma vez.
- A: o peering não é transitivo. Com 10 VPCs, seriam 45 conexões.

</details>

## Questão 7

Uma aplicação precisa resolver nomes de domínio. Qual servidor DNS usar em uma VPC?

- **A.** Servidor DNS próprio em EC2
- **B.** O DNS da AWS, no endereço .2
- **C.** O Route 53 Resolver
- **D.** B e C

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- São a mesma coisa: o Route 53 Resolver responde no endereço base da VPC mais dois (em 10.0.0.0/16, 10.0.0.2).
- A: possível, mas dá mais trabalho.

</details>

## Questão 8

Uma empresa quer proteger a aplicação web contra ataques DDoS e filtrar tráfego malicioso. Quais serviços usar? (Escolha DOIS)

- **A.** AWS WAF
- **B.** AWS Shield
- **C.** Security Groups
- **D.** Amazon GuardDuty
- **E.** Network ACLs

<details>
<summary>Ver resposta</summary>

**Resposta: A, B**

- Shield trata DDoS. WAF filtra requisições HTTP, como SQL injection e XSS.
- D: o GuardDuty detecta, não bloqueia.
- C e E: filtram por IP e porta, sem olhar o conteúdo.

</details>

## Questão 9

Uma aplicação distribui tráfego entre instâncias EC2 em várias AZs. As instâncias falham nos health checks de vez em quando. O que configurar?

- **A.** Aumentar o intervalo do health check
- **B.** Ajustar o limite de falhas (unhealthy threshold)
- **C.** Usar o health check grace period
- **D.** Desativar os health checks

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O unhealthy threshold define quantas falhas seguidas tiram a instância do ar. Aumentá-lo tolera falhas passageiras.
- C: vale só para instâncias recém-criadas.
- D: mandaria tráfego para instâncias com defeito.
- Na prática, investigue também por que elas falham.

</details>

## Questão 10

Uma empresa quer rotear o tráfego conforme a localização geográfica dos usuários. Qual política do Route 53 usar?

- **A.** Simple Routing
- **B.** Weighted Routing
- **C.** Geolocation Routing
- **D.** Latency-based Routing

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Geolocation decide pelo continente, país ou estado do usuário.
- D: escolhe a menor latência, que nem sempre é a Region mais próxima.
- Para deslocar a fronteira entre Regions com um ajuste (bias), é geoproximity.

</details>

## Questão 11

Um security group permite entrada na porta 443 a partir de 0.0.0.0/0. Que regra de saída é necessária para as respostas?

- **A.** Permitir saída na 443 para 0.0.0.0/0
- **B.** Permitir saída nas portas efêmeras
- **C.** Nenhuma regra de saída
- **D.** Permitir toda a saída

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- O security group é stateful: a resposta a uma conexão permitida sai automaticamente.
- B valeria para uma network ACL, que é stateless.

</details>

## Questão 12

Uma empresa precisa impedir que endereços IP específicos acessem a aplicação. Qual é a solução MAIS adequada?

- **A.** Regras Deny no security group
- **B.** Regras Deny na network ACL
- **C.** Regras de IP set no AWS WAF
- **D.** Filtro de DNS no Route 53

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- A network ACL aceita Deny e bloqueia na entrada da sub-rede.
- A: security group não tem Deny.
- **Cuidado com o enunciado:** se houver CloudFront ou ALB na frente, a sub-rede das instâncias vê o IP do proxy, não o do cliente. Aí a resposta é C, o WAF.

</details>

## Questão 13

Uma empresa tem recursos em duas VPCs na mesma Region e quer que conversem de forma privada. O que configurar?

- **A.** Internet Gateway
- **B.** VPC Peering
- **C.** AWS Transit Gateway
- **D.** Conexão VPN

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- Para duas VPCs, o peering é o mais simples e não cobra por hora.
- C: funciona, mas só compensa com muitas VPCs.
- Os CIDRs não podem se sobrepor, e as rotas precisam ser criadas dos dois lados.

</details>

## Questão 14

Uma aplicação em EC2 precisa manter cada cliente na mesma instância, para preservar a sessão. Que recurso do load balancer ativar?

- **A.** Cross-Zone Load Balancing
- **B.** Connection Draining
- **C.** Sticky Sessions
- **D.** Health Checks

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Sticky sessions usam um cookie para prender o cliente ao mesmo destino.
- B: termina as conexões em andamento antes de retirar uma instância.
- Guardar a sessão no ElastiCache ou no DynamoDB é mais resiliente.

</details>

## Questão 16

Uma empresa precisa de uma ligação altamente disponível entre o data center e a AWS. O que implementar?

- **A.** Uma única conexão Direct Connect
- **B.** Conexões Direct Connect redundantes em locais diferentes
- **C.** Site-to-Site VPN como reserva do Direct Connect
- **D.** B e C (redundância máxima)

<details>
<summary>Ver resposta</summary>

**Resposta: D**

- Dois locais protegem da falha de um ponto de conexão. A VPN cobre a falha do Direct Connect.
- Se a questão pedir a reserva **mais barata**, a resposta costuma ser só a VPN.

</details>

## Questão 17

É preciso resolver nomes DNS privados entre a rede local e a VPC. O que configurar?

- **A.** VPC Peering
- **B.** Route 53 Private Hosted Zone
- **C.** Route 53 Resolver Endpoints
- **D.** AWS PrivateLink

<details>
<summary>Ver resposta</summary>

**Resposta: C**

- Inbound endpoint: a rede local consulta nomes da VPC. Outbound endpoint: a VPC consulta nomes da rede local.
- B: guarda os nomes, mas sozinha só responde dentro da VPC.

</details>

## Questão 19

Uma empresa quer acelerar sua aplicação no mundo todo, com IPs estáticos e roteamento determinístico. Qual serviço usar?

- **A.** Amazon CloudFront
- **B.** AWS Global Accelerator
- **C.** Route 53 com Latency Routing
- **D.** Elastic Load Balancing

<details>
<summary>Ver resposta</summary>

**Resposta: B**

- O Global Accelerator dá dois IPs anycast estáticos e leva o tráfego pela rede da AWS.
- A: faz cache de HTTP e não é a escolha para TCP/UDP em geral.
- C: depende de DNS e do cache dele.

</details>
