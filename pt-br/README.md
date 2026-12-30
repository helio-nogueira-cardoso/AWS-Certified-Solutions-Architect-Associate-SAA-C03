# AWS SAA-C03 em português

Guia de estudo para a **AWS Certified Solutions Architect - Associate**, em português do Brasil, com fontes em português e em inglês. É um fork de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03). As [páginas em inglês](../README.md) continuam como o autor escreveu.

Não é uma tradução literal: a teoria foi reescrita de forma mais curta e conferida na documentação da AWS em 30/12/2026. Cada módulo termina com a lista do que mudou em relação ao original.

## Para quem é

Para quem vai fazer a prova SAA-C03 e prefere estudar em português. Não é preciso ter certificação anterior. É tudo gratuito, exceto a prova e os cursos completos da Coursera, que são opcionais.

## Como usar

**Só pelo navegador:** leia o [plano de 10 semanas](PLANO.md), abra o módulo da semana, veja um [vídeo de cada tema](VIDEOS.md) e treine no [simulador em português](https://helio-nogueira-cardoso.github.io/AWS-Certified-Solutions-Architect-Associate-SAA-C03/). Ele funciona no celular e no computador, sem cadastro: tem diagnóstico, questões comentadas, revisão de erros, cartões e os dois simulados com cronômetro.

**Pelo terminal:** o comando `saa` faz o mesmo sem depender da internet e também abre a teoria e as suas anotações. Veja [como instalar](#estudar-pelo-terminal).

O plano supõe de 6 a 8 horas por semana. Com menos tempo, estique as semanas e mantenha a ordem dos módulos:

| Semana | Módulo | Questões | Em inglês |
|---|---|---|---|
| 1 | [01 Fundamentos](01-AWS-Fundamentals/README.md) | [21](01-AWS-Fundamentals/PRACTICE-QUESTIONS.md) | [01](../01-AWS-Fundamentals/README.md) |
| 1 | [02 IAM](02-IAM/README.md) | [15](02-IAM/PRACTICE-QUESTIONS.md) | [02](../02-IAM/README.md) |
| 2 | [06 Redes](06-Networking/README.md) | [16](06-Networking/PRACTICE-QUESTIONS.md) | [06](../06-Networking/README.md) |
| 3 | [03 Computação](03-Compute/README.md) | [22](03-Compute/PRACTICE-QUESTIONS.md) | [03](../03-Compute/README.md) |
| 4 | [04 Armazenamento](04-Storage/README.md) | [16](04-Storage/PRACTICE-QUESTIONS.md) | [04](../04-Storage/README.md) |
| 5 | [05 Bancos de dados](05-Database/README.md) | [17](05-Database/PRACTICE-QUESTIONS.md) | [05](../05-Database/README.md) |
| 6 | [08 Integração](08-Application-Integration/README.md) | [12](08-Application-Integration/PRACTICE-QUESTIONS.md) | [08](../08-Application-Integration/README.md) |
| 7 | [07 Segurança](07-Security/README.md) | [19](07-Security/PRACTICE-QUESTIONS.md) | [07](../07-Security/README.md) |
| 7 | [09 Monitoramento](09-Monitoring/README.md) | [16](09-Monitoring/PRACTICE-QUESTIONS.md) | [09](../09-Monitoring/README.md) |
| 8 | [12 Padrões de arquitetura](12-Architecture-Patterns/README.md) | [16](12-Architecture-Patterns/PRACTICE-QUESTIONS.md) | [12](../12-Architecture-Patterns/README.md) |
| 8 | [10 Migração](10-Migration/README.md) | [16](10-Migration/PRACTICE-QUESTIONS.md) | [10](../10-Migration/README.md) |
| 9 | [11 Analytics](11-Analytics/README.md) | [19](11-Analytics/PRACTICE-QUESTIONS.md) | [11](../11-Analytics/README.md) |
| 9 | [13 Custos](13-Cost-Optimization/README.md) | [16](13-Cost-Optimization/PRACTICE-QUESTIONS.md) | [13](../13-Cost-Optimization/README.md) |
| 10 | [14 Prática](14-Practice/README.md) | [12](14-Practice/PRACTICE-QUESTIONS.md) | [14](../14-Practice/README.md) |

São 298 questões do guia original. **65 ficam fora destas páginas**, guardadas para o primeiro simulado. O segundo simulado tem 65 questões novas, originais deste guia e distribuídas pelos pesos oficiais: 30% segurança, 26% resiliência, 24% desempenho e 20% custos.

## Estudar pelo terminal

Precisa de Python 3.8 ou mais novo, sem instalar pacotes. O [glow](https://github.com/charmbracelet/glow) é opcional e deixa a leitura formatada.

**Linux e macOS**

```bash
git clone https://github.com/helio-nogueira-cardoso/AWS-Certified-Solutions-Architect-Associate-SAA-C03.git
cd AWS-Certified-Solutions-Architect-Associate-SAA-C03
mkdir -p ~/.local/bin
ln -s "$PWD/pt-br/saa" ~/.local/bin/saa
saa
```

Se aparecer "command not found", a pasta `~/.local/bin` não está no seu PATH. Rode `./pt-br/saa` de dentro do repositório, ou acrescente a pasta ao PATH.

**Windows:** o caminho mais seguro é o WSL, com os passos acima. No PowerShell, use `python pt-br\saa` dentro da pasta do repositório. Os testes automáticos rodam o comando também no Windows, mas ninguém o usou lá no dia a dia; se algo falhar, use o WSL ou o simulador do navegador.

| Comando | O que faz |
|---|---|
| `saa` | Mostra onde você está |
| `saa diagnostico` | 20 questões para saber por onde começar |
| `saa videos` | Vídeos da semana |
| `saa ler` | Teoria em português; `--en` abre a original, `--diagramas` lista as figuras |
| `saa questoes` | Questões do módulo; `i` troca o idioma |
| `saa erros` | Erros que venceram |
| `saa revisar` | Cartões "se o enunciado diz, pense em" |
| `saa simulado` | 65 questões em 130 minutos; `saa simulado 2` abre o segundo |

O progresso (`progresso.json`) e as anotações ficam em `~/.local/share/saa-c03`, fora do repositório. O simulador do navegador usa o mesmo formato: em "Restaurar cópia", escolha esse arquivo; no sentido contrário, "Baixar cópia" gera um `progresso.json` para pôr nessa pasta. Nada é enviado para a internet. Para recomeçar do zero, apague essa pasta. Para guardar em outro lugar, defina a variável `SAA_DADOS`.

Para atualizar o guia, rode `git pull`. Seu progresso continua.

## Gabaritos corrigidos

Quatro respostas do original divergem da documentação da AWS e foram trocadas aqui, com a explicação em cada módulo:

| Questão | Original | Aqui |
|---|---|---|
| 01-18 | B | C |
| 03-17 | C | B |
| 11-20 | B | D |
| 14-11 | C | A |

## Achou um erro?

Abra um pull request com a correção e o link da documentação da AWS que a confirma. A AWS muda limites e serviços com frequência; a data da última conferência está no alto de cada módulo.

As páginas de questões são geradas: edite `questoes/NN.json` e rode `python3 pt-br/gerar_questoes.py`.

Antes de enviar, rode `python3 -m unittest discover -s pt-br/testes`. O GitHub repete esses testes em Linux, macOS e Windows, testa o simulador, desenha os diagramas e confere os links toda semana.

## O que não foi traduzido

As revisões rápidas (`exam-reviews`) e os guias resumidos (`docs`) continuam só em inglês. Os 217 diagramas originais também: no lugar deles, os módulos 01 a 13 têm 67 diagramas novos em português, escolhidos pelo que ajuda a decidir na prova.

## Licença

[MIT](../LICENSE), como o original. Material da comunidade, sem vínculo com a AWS.
