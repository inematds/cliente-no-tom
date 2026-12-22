# 🎙️ Cliente no Tom (Getting Each Client’s Voice Right)

[![Cliente no Tom: several clients, each with their own voice](guia/assets/banner-en.jpg)](https://inematds.github.io/cliente-no-tom/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

A free kit for small agencies and social media managers who use Claude to work with multiple clients. It captures each client’s voice and rules in a client file that the AI reads before writing. It also includes ready-to-use prompts for monthly plans, scripts, captions, ads, and reviews. Client corrections become rules for the next delivery. A browser page checks what can be counted and compares hours per piece. All you need is a Claude account. No coding required.

## 📖 User guide

Full guide (landing page and walkthrough) at **https://inematds.github.io/cliente-no-tom/guia/en/**

Team desk, with a copy button for each prompt, at **https://inematds.github.io/cliente-no-tom/kit/mesa/?l=en**

## Three views

| View | Where | Purpose |
|---|---|---|
| **Roadmap (learning path)** | [the guide](https://inematds.github.io/cliente-no-tom/guia/en/) | understand the process and decide if it fits your work |
| **Playbook** | [PLAYBOOK.md](PLAYBOOK.en.md) | go from your first client file to your second month of tracking |
| **Kit** | the [kit/](kit/) folder | client file template, prompts for each step, team reference sheet, and team desk |

## The process, from start to finish

Who does the work? 🧠 You, with Claude by your side · ⚙️ The team desk, in your browser.

| # | Step | What to use | Who |
|---|---|---|---|
| 1 | Log one month of hours using your current workflow | [`kit/en/horas.csv`](kit/en/horas.csv) | 🧠 |
| 2 | Put together a client file | [`0-montar-o-dossie.txt`](kit/en/etapas/0-montar-o-dossie.txt) + [`dossie-modelo.md`](kit/en/dossie-modelo.md) | 🧠 |
| 3 | Check that the client file is complete | team desk, Client File tab | ⚙️ |
| 4 | Create a dedicated Claude project for the client with the instructions and client file | [`instrucoes-do-projeto.txt`](kit/en/instrucoes-do-projeto.txt) | 🧠 |
| 5 | Request the monthly plan and get the client’s approval | [`1-pauta-do-mes.txt`](kit/en/etapas/1-pauta-do-mes.txt) | 🧠 |
| 6 | Write scripts, captions, and ads | steps [2](kit/en/etapas/2-roteiros.txt), [3](kit/en/etapas/3-legendas.txt), and [4](kit/en/etapas/4-trafego-pago.txt) | 🧠 |
| 7 | Review the work in a new chat | [`5-revisao.txt`](kit/en/etapas/5-revisao.txt) | 🧠 |
| 8 | Check words, lengths, and numbers | team desk, Pieces tab | ⚙️ |
| 9 | Read everything and send it to the client | you | 🧠 |
| 10 | Turn the client’s feedback into a rule and replace the client file in the project | [`6-ajuste-do-cliente.txt`](kit/en/etapas/6-ajuste-do-cliente.txt) | 🧠 |
| 11 | Compare hours per piece | team desk, Hours tab | ⚙️ |

Print the [team reference sheet](kit/en/folha-da-equipe.md) and put it on the wall.

## What we measured (22/12/2026)

With three fictional clients, the correct rule flagged and rejected 45 out of 45 captions with deliberately inserted errors, and 18 out of 18 good captions were approved. After we added the client’s request to the client file, the requested phrase went from 0 occurrences to appearing in 12 out of 12 captions. We wrote the errors ourselves and made them obvious. We did not track hours. See [bancada/RESULTADOS.md](bancada/RESULTADOS.md) for what broke along the way and the limits of the test. The test results and the fictional client profiles used in the tests are in Portuguese.

---

## Technical setup

No installation is required. For offline use, download the repository and double-click `kit/mesa/index.html`.

```bash
git clone https://github.com/inematds/cliente-no-tom
```

The team desk uses plain HTML and JavaScript, with no dependencies or server. Everything you paste into it stays in your browser.

| File | What it does |
|---|---|
| `kit/mesa/regras.js` | reads the client file by section number and checks pieces and hours |
| `kit/mesa/kit.js` | contains a generated copy of the kit prompts for the page |
| `gera-mesa.mjs` | regenerates `kit.js` when a prompt changes |
| `bancada/bancada.mjs` | runs the kit prompts against the fictional clients |
| `exemplos/` | contains complete client files for a fictional bakery and a fictional lawyer |

### Tests (Node 20 or newer)

```bash
node --test tests/*.test.js
node gera-mesa.mjs --confere
```

The UI test requires Playwright. Run `PLAYWRIGHT=<path to Playwright> node tests/tela.mjs`.

### What the team desk doesn’t check

Step 5 and the person reviewing the work handle tone of voice, exaggerated claims, and rules about meaning, such as “don’t talk about health.” The number check compares each number along with its unit or currency, so it treats R$ 31 and 31 years as different values. “Four in the afternoon” passes the check.

## License

[MIT](LICENSE). The clients in the examples are fictional.
