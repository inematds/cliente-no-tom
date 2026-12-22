# 🎙️ Cliente no Tom

[![Cliente no Tom: vários clientes, cada um com a sua voz](guia/assets/banner.jpg)](https://inematds.github.io/cliente-no-tom/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Um kit gratuito para agência pequena ou social media que atende vários clientes com a ajuda do Claude. Ele organiza a voz e as regras de cada cliente num dossiê que a IA lê antes de escrever, e traz os textos prontos para pedir pauta, roteiros, legendas, anúncios e revisão. O que o cliente corrige vira regra e vale para a próxima entrega. Uma página no navegador confere o que dá para contar e compara as horas por peça. Não precisa programar: basta uma conta no Claude.

## 📖 Guia de uso

Guia completo (landing + passo a passo): **https://inematds.github.io/cliente-no-tom/guia/**

Mesa da equipe, com cada texto e botão de copiar: **https://inematds.github.io/cliente-no-tom/kit/mesa/**

## Três visões

| Visão | Onde | Para quê |
|---|---|---|
| **Roadmap (trilha)** | [o guia](https://inematds.github.io/cliente-no-tom/guia/) | entender o processo e decidir se serve para você |
| **Playbook** | [PLAYBOOK.md](PLAYBOOK.md) | do primeiro dossiê ao segundo mês medido |
| **Kit** | a pasta [kit/](kit/) | dossiê-modelo, textos das etapas, folha da equipe e mesa |

## O processo, do início ao fim

Quem faz: 🧠 você, com o Claude ao lado · ⚙️ a mesa da equipe, no navegador.

| # | Passo | O que usar | Quem |
|---|---|---|---|
| 1 | Anotar as horas de um mês, do jeito atual | [`kit/horas.csv`](kit/horas.csv) | 🧠 |
| 2 | Montar o dossiê de um cliente | [`0-montar-o-dossie.txt`](kit/etapas/0-montar-o-dossie.txt) + [`dossie-modelo.md`](kit/dossie-modelo.md) | 🧠 |
| 3 | Conferir se o dossiê está completo | mesa, aba Dossiê | ⚙️ |
| 4 | Criar um projeto só desse cliente no Claude, com as instruções e o dossiê | [`instrucoes-do-projeto.txt`](kit/instrucoes-do-projeto.txt) | 🧠 |
| 5 | Pedir a pauta e aprovar com o cliente | [`1-pauta-do-mes.txt`](kit/etapas/1-pauta-do-mes.txt) | 🧠 |
| 6 | Escrever roteiros, legendas e anúncios | etapas [2](kit/etapas/2-roteiros.txt), [3](kit/etapas/3-legendas.txt) e [4](kit/etapas/4-trafego-pago.txt) | 🧠 |
| 7 | Revisar em conversa nova | [`5-revisao.txt`](kit/etapas/5-revisao.txt) | 🧠 |
| 8 | Conferir palavras, tamanhos e números | mesa, aba Peças | ⚙️ |
| 9 | Ler tudo e enviar ao cliente | você | 🧠 |
| 10 | Transformar a resposta dele em regra e trocar o dossiê no projeto | [`6-ajuste-do-cliente.txt`](kit/etapas/6-ajuste-do-cliente.txt) | 🧠 |
| 11 | Comparar as horas por peça | mesa, aba Horas | ⚙️ |

Uma página para a parede: [folha da equipe](kit/folha-da-equipe.md).

## O que medimos (22/12/2026)

Com três clientes fictícios: 45 de 45 legendas com defeito plantado rejeitadas pela regra certa, 18 de 18 boas aprovadas, e a frase pedida pelo cliente passou de 0 para 12 em 12 legendas depois que o ajuste entrou no dossiê. Os defeitos eram claros e fomos nós que os escrevemos. Horas não foram medidas. O que quebrou no caminho e os limites do teste: [bancada/RESULTADOS.md](bancada/RESULTADOS.md).

---

## Instalação técnica

Não há instalação. Para usar sem internet, baixe o repositório e abra `kit/mesa/index.html` com dois cliques:

```bash
git clone https://github.com/inematds/cliente-no-tom
```

A mesa é HTML e JavaScript puros, sem dependência e sem servidor. Nada do que é colado nela sai do navegador.

| Arquivo | O que faz |
|---|---|
| `kit/mesa/regras.js` | lê o dossiê pelo número das seções; confere peças e horas |
| `kit/mesa/kit.js` | cópia dos textos do kit para a página (gerado) |
| `gera-mesa.mjs` | refaz o `kit.js` quando um texto muda |
| `bancada/bancada.mjs` | roda os textos do kit contra os clientes fictícios |
| `exemplos/` | dossiês completos da padaria e da advogada, fictícias |

### Testes (Node 20 ou mais novo)

```bash
node --test tests/*.test.js
node gera-mesa.mjs --confere
```

O teste da tela pede o Playwright: `PLAYWRIGHT=<pasta do playwright> node tests/tela.mjs`.

### O que a mesa não confere

Tom de voz, promessa exagerada e regra de sentido ("não falar de saúde") ficam com a etapa 5 e com quem lê. O aviso de número compara o número com a unidade ou a moeda (R$ 31 não é 31 anos); "quatro da tarde" passa.

## Licença

[MIT](LICENSE). Os clientes dos exemplos são fictícios.
