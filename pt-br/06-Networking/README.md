# Módulo 06: Redes e entrega de conteúdo

[English version](../../06-Networking/README.md) · Conferido na documentação da AWS em 30/12/2026 · [O que mudou em relação ao original](#correções-em-relação-ao-original) · [Diagramas](DIAGRAMAS.md)

Os termos técnicos ficam em inglês, porque é assim que aparecem no console, na documentação e nos vídeos. A tradução vem na primeira vez.

## Ao terminar, você deve saber responder

1. O que torna uma sub-rede pública?
2. Security group ou network ACL: o que muda na prática?
3. Gateway endpoint, interface endpoint ou NAT: qual usar?
4. Peering, Transit Gateway ou PrivateLink?
5. Qual política do Route 53 atende cada caso?
6. CloudFront ou Global Accelerator?

## Fontes para estudar

| Tema | Inglês | Português |
|---|---|---|
| VPC | [freeCodeCamp, 2h12](https://youtu.be/g2JOHLHh4rI) | [Jean Diogo, 33 min](https://youtu.be/mwY-AorBsXA) |
| NAT e endpoints | [AWS: gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html) | [Jean Diogo, 41 min](https://youtu.be/bMZ04KL_zAU) |
| Transit Gateway | [LearnCantrill, 14 min](https://youtu.be/a55Iud-66q0) | Seção 4 desta página |
| Route 53 | [AWS: políticas de roteamento](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html) | [Adriano Torres, 39 min](https://youtu.be/fLI1_x2QEP4) |
| CloudFront e Global Accelerator | [AWS: Global Accelerator](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html) | [Adriano Torres, 28 min](https://youtu.be/eON-Nd0ta1Q) |

Escolha um idioma por tema. Se um vídeo divergir da documentação, vale a documentação.

---

## 1. VPC

A VPC (Virtual Private Cloud) é a sua rede isolada na AWS. Ela é **regional**; cada **sub-rede** fica em **uma** AZ.

- O bloco de IPs (CIDR) vai de /16 (65.536 endereços) a /28 (16).
- A AWS reserva **5 IPs** por sub-rede: os 4 primeiros e o último. Uma /24 tem 251 livres.
- O padrão é de 5 VPCs por Region, e a cota pode aumentar.
- Planeje faixas que não se repitam: VPCs com CIDR sobreposto não fazem peering.

### 1.1 Pública ou privada

O que torna a sub-rede **pública** é a rota para o internet gateway:

```
Sub-rede pública             Sub-rede privada
10.0.0.0/16 -> local         10.0.0.0/16 -> local
0.0.0.0/0   -> igw-xxxx      0.0.0.0/0   -> nat-xxxx
```

A instância na sub-rede pública também precisa de um IP público.

### 1.2 Internet gateway e NAT

- **Internet gateway (IGW):** um por VPC, sem gargalo e sem custo próprio.
- **NAT gateway:** deixa a sub-rede privada **sair** para a internet, sem aceitar entrada. Vai de 5 a 100 Gbps e cobra por hora e por GB.
- **Egress-only internet gateway:** o mesmo papel, só para IPv6.
- **NAT instance:** uma instância EC2 que você mantém. Aparece como opção antiga ou de baixo custo.

O NAT gateway tradicional (*zonal*) fica em uma AZ, dentro de uma sub-rede pública. Para alta disponibilidade, crie **um por AZ**. Existe também o NAT gateway **regional**, que se expande sozinho entre as AZs.

> 🎯 **Na prova:** conta alta de NAT por causa de tráfego para S3 ou DynamoDB? Troque por um gateway endpoint, que não tem custo adicional.

Todo IPv4 público é cobrado, mesmo em uso.

## 2. Security group e network ACL

| | Security group | Network ACL |
|---|---|---|
| Onde atua | Interface de rede da instância | Sub-rede inteira |
| Regras | Só Allow | Allow **e** Deny |
| Estado | **Stateful**: a resposta sai sozinha | **Stateless**: libere ida e volta |
| Ordem | Avalia todas | Pelo número, da menor para a maior |
| Ao criar | Entrada bloqueada, saída liberada | A padrão libera tudo; a personalizada bloqueia tudo |

- Um security group pode citar **outro security group** como origem. É o jeito certo de dizer "o banco só aceita a aplicação".
- Na NACL, lembre das **portas efêmeras** (1024 a 65535) para as respostas.

> 🎯 **Na prova:** "bloquear um IP" pede Deny, então é NACL. Se houver ALB ou CloudFront na frente, é WAF.

Outros controles:

- **AWS Network Firewall:** inspeção de tráfego da VPC inteira, com filtro por domínio.
- **VPC Flow Logs:** registram quem falou com quem (IPs, portas, aceito ou recusado). Não guardam o conteúdo.

## 3. Acesso privado aos serviços da AWS

| | Gateway endpoint | Interface endpoint |
|---|---|---|
| Serviços | **Só S3 e DynamoDB** | Quase todos |
| Como funciona | Rota na tabela | Interface de rede com IP privado (PrivateLink) |
| Custo | Sem custo adicional | Por hora e por GB |
| Acesso da rede local | Não | Sim, por VPN ou Direct Connect |

## 4. Ligar redes

| Necessidade | Serviço |
|---|---|
| Duas VPCs | **VPC peering**: simples, **não transitivo** |
| Muitas VPCs e redes locais | **Transit Gateway**: ponto central |
| Expor **um serviço**, não a rede | **PrivateLink**: funciona com CIDRs sobrepostos |
| Usar a mesma sub-rede em várias contas | **AWS RAM** |

Peering não transitivo: se A fala com B e B fala com C, A **não** fala com C.

## 5. Ligar o data center à AWS

| | Site-to-Site VPN | Direct Connect |
|---|---|---|
| Caminho | Internet | Link privado |
| Criptografia | **Sim** (IPsec) | **Não** por padrão |
| Prazo | Horas ou menos | Semanas ou meses |
| Velocidade | 1,25 Gbps por túnel; 5 Gbps nos túneis de alta capacidade | 50 Mbps a 400 Gbps |
| Desempenho | Varia | Constante |

- **VPN:** virtual private gateway (lado AWS) + customer gateway (seu lado), sempre com dois túneis.
- **Direct Connect dedicado:** 1, 10, 100 ou 400 Gbps. **Hosted**, por parceiro: 50 Mbps a 25 Gbps.
- **Direct Connect gateway:** alcança VPCs em várias Regions.
- **Criptografar o Direct Connect:** VPN por cima ou MACsec.
- **AWS Client VPN:** para pessoas, cada uma no próprio computador.

> 🎯 **Na prova:** "precisa em poucos dias" elimina Direct Connect. "Reserva barata para o Direct Connect" é VPN.

## 6. Route 53

É o DNS da AWS. Também registra domínios e verifica a saúde dos destinos.

**Alias ou CNAME?** O alias aponta para recursos da AWS (ALB, CloudFront, S3), é gratuito e funciona no **domínio raiz**. O CNAME aponta para qualquer nome, mas não funciona no raiz.

| Política | Use quando |
|---|---|
| **Simple** | Um destino, sem health check |
| **Weighted** | Dividir por peso: testes A/B, troca gradual |
| **Latency** | Menor latência |
| **Failover** | Ativo e reserva |
| **Geolocation** | Conforme o país ou continente: idioma, direitos |
| **Geoproximity** | Conforme a distância, com ajuste (*bias*) |
| **IP-based** | Conforme a faixa de IP do cliente |
| **Multivalue answer** | Até 8 destinos saudáveis; não substitui o load balancer |

**Private hosted zone:** nomes que só existem dentro da VPC.

**Route 53 Resolver** é o DNS da VPC (endereço base mais 2). Para integrar com a rede local:

- **Inbound endpoint:** a rede local pergunta à AWS.
- **Outbound endpoint:** a AWS pergunta à rede local.

## 7. CloudFront

É a CDN: guarda cópias em edge locations perto do usuário.

- **Origens:** S3, ALB, EC2, API Gateway ou qualquer servidor HTTP.
- **Origin Access Control (OAC):** só o CloudFront lê o bucket, que fica privado.
- **VPC origins:** o CloudFront chega a um ALB ou EC2 em sub-rede **privada**.
- **Certificado:** o do domínio próprio precisa estar no ACM em **us-east-1**.
- **Origin group:** troca para uma segunda origem se a primeira falhar.
- **Conteúdo privado:** *signed URL* para um arquivo, *signed cookies* para vários. Use *trusted key groups*.
- **Geo restriction:** permite ou bloqueia países.

| | CloudFront Functions | Lambda@Edge |
|---|---|---|
| Linguagem | JavaScript | Node.js e Python |
| Momento | Só no lado do usuário (viewer) | Usuário e origem |
| Duração | Menos de 1 ms | Até 30 segundos |
| Uso | Cabeçalhos, redirecionamentos | Lógica maior, acesso à rede |

## 8. Global Accelerator

Dá **dois IPs estáticos anycast** e leva o tráfego pela rede da AWS até a melhor Region.

| | CloudFront | Global Accelerator |
|---|---|---|
| Faz cache | Sim | Não |
| Protocolo | HTTP e HTTPS | TCP e UDP |
| IP fixo | Não é o foco | Sim |
| Típico | Sites, vídeo, API | Jogos, VoIP, IP liberado em firewall |

---

## Resumo para a prova

| Se o enunciado diz | Pense em |
|---|---|
| Baixar atualizações da sub-rede privada | NAT gateway |
| S3 sem internet e sem custo | Gateway endpoint |
| Bloquear um IP | Network ACL (ou WAF, com proxy na frente) |
| Muitas VPCs | Transit Gateway |
| Expor um serviço a outras contas | PrivateLink |
| Link dedicado e constante | Direct Connect |
| Rápido e criptografado | Site-to-Site VPN |
| Domínio raiz para um ALB | Alias |
| IP fixo global, UDP | Global Accelerator |
| Conteúdo estático global | CloudFront |

## Prática

1. Crie uma VPC com duas sub-redes públicas e duas privadas em duas AZs. **O NAT gateway é cobrado por hora:** apague ao terminar.
2. Crie um gateway endpoint para o S3 e veja a rota que ele acrescenta.
3. Publique um bucket privado pelo CloudFront com OAC.

Depois faça as [questões do módulo](PRACTICE-QUESTIONS.md).

## Documentação oficial

- [NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html)
- [NAT gateway regional](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)
- [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)
- [Políticas de roteamento do Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html)
- [Funções na borda do CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html)

## Correções em relação ao original

| O original diz | Aqui | Fonte |
|---|---|---|
| NAT gateway escala até 45 Gbps | Até **100 Gbps**; existe a versão regional | [NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html) |
| Direct Connect dedicado até 100 Gbps; hosted até 10 Gbps | Até **400 Gbps** e **25 Gbps** | [Hosted connections](https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html) |
| Todos os VPC endpoints usam PrivateLink | Gateway endpoints **não** usam | [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html) |
| Client VPN usa PrivateLink | Retirado: é um serviço de VPN baseado em OpenVPN | [Client VPN](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html) |
| Lista sete políticas do Route 53 | Falta a **IP-based** | [Políticas](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html) |
| Signed URL com a conta raiz ou key pairs | Usar *trusted key groups* | [Assinantes](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-trusted-signers.html) |
| Lambda@Edge de 5 a 10 segundos | Até **30 segundos** | [Funções na borda](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html) |
| Site-to-Site VPN sem citar limite | 1,25 Gbps por túnel, ou 5 Gbps nos de alta capacidade | [Cotas da VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html) |

---

Adaptado de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03), licença MIT. Material da comunidade, sem vínculo com a AWS.
