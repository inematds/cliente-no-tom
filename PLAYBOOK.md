# Playbook: do primeiro dossiê ao segundo mês medido

**🇧🇷 [Português](PLAYBOOK.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## 1. O que você vai montar

```text
material do cliente ─▶ dossiê ─▶ projeto no Claude ─▶ pauta ─▶ roteiros ─▶ legendas ─▶ anúncios
                         ▲                                                               │
                         │                                                               ▼
                    regra nova ◀─ ajuste ◀─ resposta do cliente ◀─ leitura ◀─ mesa ◀─ revisão
```

## 2. Antes de começar

| Precisa | Conferir | Custo (22/12/2026) |
|---|---|---|
| Conta no Claude | você consegue criar um projeto | a gratuita aceita até cinco projetos |
| Pasta que a equipe divide (Drive, Dropbox) | todos abrem o mesmo arquivo | a que você já usa |
| Planilha para as horas | uma linha por etapa | a que você já usa |

## 3. A pasta no final

```text
Agência/
├── kit/                    os textos, iguais para todos os clientes
├── padaria/
│   ├── dossie.md           o oficial; o do projeto é uma cópia dele
│   ├── historico/          dossiês antigos, com a data no nome
│   └── 2027-01/            pauta, peças e resposta do cliente
├── advogada/
│   └── …
└── horas.csv
```

## 4. Passos

### Passo 1: anotar as horas antes · 🧠 você

Escolha dois ou três clientes. Durante um mês, cada pessoa anota mês, cliente, etapa, horas e quantas peças saíram. Duas pessoas na mesma etapa viram uma linha, com as horas somadas. Use sempre os mesmos nomes de etapa.

**Conferir:** cole na [mesa](https://inematds.github.io/cliente-no-tom/kit/mesa/), aba Horas. Com um mês só, ela responde que precisa de dois. Nenhuma linha pode aparecer como não entendida.

### Passo 2: juntar o material de um cliente · 🧠 você

Conversas, briefing, três textos aprovados e dois recusados com o motivo. Tire senhas, documentos e dados pessoais. Sem material? Peça um áudio de cinco minutos: como ele atende, o que nunca diria, o que o irrita em post dos outros.

### Passo 3: montar o dossiê · 🧠 você, com o Claude

Conversa nova, com `kit/dossie-modelo.md` anexado, o texto de `kit/etapas/0-montar-o-dossie.txt` e o material no fim.

**Conferir:** aba Dossiê da mesa. Ela lista os colchetes que sobraram; leve essas perguntas ao cliente. Depois leia a seção 4 em voz alta para alguém que conhece o cliente.

### Passo 4: criar o projeto do cliente · 🧠 você

No Claude, crie um projeto com o nome do cliente. Cole `kit/instrucoes-do-projeto.txt` nas instruções do projeto e adicione o `dossie.md` aos arquivos.

**Conferir:** numa conversa do projeto, pergunte: "Quais são as regras R1 e R2 e as palavras proibidas?". A resposta tem de bater com o arquivo.

### Passo 5: rodar o mês · 🧠 você

Uma conversa nova por etapa, de 1 a 4. Salve cada resultado na pasta do mês. O cliente aprova a pauta antes de você pedir os roteiros.

**Conferir:** toda peça começa com `### PEÇA 1 · tipo · título`. Sem essa linha, a mesa não a encontra.

### Passo 6: revisar · 🧠 você + ⚙️ mesa

Conversa nova com `5-revisao.txt` e todas as peças. Depois, as mesmas peças na aba Peças.

**Conferir:** toda peça aparece na tabela, com pelo menos uma linha. Conserte o que caiu em REJEITAR e REVISAR, revise de novo só o que mudou e leia tudo antes de enviar.

### Passo 7: guardar o ajuste · 🧠 você

Cole a resposta do cliente em `6-ajuste-do-cliente.txt`. Copie o dossiê atual para `historico/`, ponha as linhas novas no `dossie.md` e troque o arquivo do projeto: tire o antigo antes de pôr o novo.

**Conferir:** repita a pergunta do passo 4 com a regra nova. Depois peça uma legenda e veja se ela a cumpre.

### Passo 8: comparar · ⚙️ mesa

No fim do segundo mês, cole a planilha na aba Horas. Ela mostra os minutos por peça antes e agora, e a etapa que ainda leva mais horas. Essa é a próxima a melhorar.

## 5. Teste antes de confiar

Pegue uma peça boa do cliente e estrague de propósito: ponha uma palavra proibida, um preço inventado e uma promessa que ele não faria. Rode a etapa 5 e a aba Peças. Se algum defeito passar, a regra está vaga: reescreva até dar para conferir.

| Vago | Dá para conferir |
|---|---|
| seja mais direto | a primeira frase tem até 12 palavras |
| não force a venda | NÃO PODE: mais de um convite por peça |
| cuidado com promessas | NÃO PODE: dizer prazo ou resultado que não esteja na seção 8 |

## 6. Quando algo dá errado

| Sintoma | Causa comum | Saída |
|---|---|---|
| texto genérico | seção 4 com adjetivos, sem frase real | três frases dele, copiadas de áudio |
| a regra nova não pega | ficou na conversa, não no arquivo | trocar o dossiê do projeto |
| a IA segue uma regra antiga | dois dossiês no projeto | apagar o velho |
| muitos [CONFIRMAR] | seção 8 pobre | uma lista única de perguntas ao cliente |
| revisão rejeita tudo | regra ampla demais | dizer onde a regra não vale |

## 7. Quando automatizar

Depois de um mês inteiro à mão, e só a etapa que saiu igual três vezes seguidas. Nos planos pagos, o próprio Claude passa a buscar trechos quando os arquivos do projeto chegam perto do limite; não monte um sistema de busca só para isso.
