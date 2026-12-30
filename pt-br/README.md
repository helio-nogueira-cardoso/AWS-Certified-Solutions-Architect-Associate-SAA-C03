# AWS SAA-C03 em português

Guia de estudo para a **AWS Certified Solutions Architect - Associate**, em português do Brasil, com fontes em português e em inglês. É um fork de [ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03](https://github.com/ChathurangaVKD/AWS-Certified-Solutions-Architect-Associate-SAA-C03). As [páginas em inglês](../README.md) continuam como o autor escreveu.

Não é uma tradução literal: a teoria foi reescrita de forma mais curta e conferida na documentação da AWS em 30/12/2026. Cada módulo termina com a lista do que mudou em relação ao original.

## Por onde começar

1. Leia o [plano de 10 semanas](PLANO.md).
2. Veja os [vídeos e cursos de cada semana](VIDEOS.md), em português e em inglês.
3. Siga os módulos nesta ordem:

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

São 298 questões do guia original. **65 ficam fora destas páginas**, guardadas para o primeiro simulado. O segundo simulado tem 65 questões novas, escritas para este fork e distribuídas pelos pesos oficiais: 30% segurança, 26% resiliência, 24% desempenho e 20% custos.

## Estudar pelo terminal

O comando `saa` mostra o próximo passo, abre a teoria, faz as questões, traz os erros de volta em 1, 7 e 21 dias e aplica o simulado. Ele precisa de Python 3 e, para a leitura formatada, do [glow](https://github.com/charmbracelet/glow).

```bash
git clone https://github.com/helio-nogueira-cardoso/AWS-Certified-Solutions-Architect-Associate-SAA-C03.git
cd AWS-Certified-Solutions-Architect-Associate-SAA-C03
mkdir -p ~/.local/bin
ln -s "$PWD/pt-br/saa" ~/.local/bin/saa
saa
```

| Comando | O que faz |
|---|---|
| `saa` | Mostra onde você está |
| `saa diagnostico` | 20 questões para saber por onde começar |
| `saa videos` | Vídeos da semana |
| `saa ler` | Teoria em português; `--en` abre a original |
| `saa questoes` | Questões do módulo; `i` troca o idioma |
| `saa erros` | Erros que venceram |
| `saa revisar` | Cartões "se o enunciado diz, pense em" |
| `saa simulado` | 65 questões em 130 minutos; `saa simulado 2` abre o segundo |

O progresso e as anotações ficam em `~/.local/share/saa-c03`, fora do repositório.

## Gabaritos corrigidos

Quatro respostas do original divergem da documentação da AWS e foram trocadas aqui, com a explicação em cada módulo:

| Questão | Original | Aqui |
|---|---|---|
| 01-18 | B | C |
| 03-17 | C | B |
| 11-20 | B | D |
| 14-11 | C | A |

## O que não foi traduzido

As revisões rápidas (`exam-reviews`), os guias resumidos (`docs`), os diagramas e o simulador do site continuam só em inglês.

## Licença

[MIT](../LICENSE), como o original. Material da comunidade, sem vínculo com a AWS.
