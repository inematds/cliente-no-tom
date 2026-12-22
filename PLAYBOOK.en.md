# Playbook: From the first client file to the second month of tracking

**🇧🇷 [Português](PLAYBOOK.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## 1. What you’ll build

Cliente no Tom (Portuguese for “getting the client’s tone right”) follows this workflow.

```text
client material ─▶ client file ─▶ Claude project ─▶ monthly plan ─▶ scripts ─▶ captions ─▶ ads
                        ▲                                                                   │
                        │                                                                   ▼
                     new rule ◀─ adjustment ◀─ client feedback ◀─ read-through ◀─ team desk ◀─ review
```

## 2. Before you start

| What you need | What to check | Cost (22/12/2026) |
|---|---|---|
| Claude account | you can create a project | the free plan allows up to five projects |
| A shared team folder (Drive, Dropbox) | everyone can open the same file | whatever you already use |
| A spreadsheet to track hours | one row per step | whatever you already use |

## 3. What the folder looks like at the end

```text
Agência/
├── kit/                    the same templates for every client
├── padaria/
│   ├── client-file.md           the master copy; the project uses a copy of this file
│   ├── historico/          older client files, with the date in the filename
│   └── 2027-01/            monthly plan, pieces, and client feedback
├── advogada/
│   └── …
└── horas.csv
```

## 4. Steps

### Step 1: Track your hours before you start · 🧠 you

Choose two or three clients. For one month, have each person log the month, client, step, hours, and number of pieces produced. If two people work on the same step, combine their hours in one row. Use the same step names every time.

**Check:** Paste the data into the Hours tab of the [team desk](https://inematds.github.io/cliente-no-tom/kit/mesa/?l=en). If you enter only one month, it will ask for two. Make sure it recognizes every row.

### Step 2: Gather material for one client · 🧠 you

Collect conversations, the brief, three approved pieces, and two rejected pieces with the reasons they were rejected. Remove passwords, documents, and personal data. If you have no material, ask the client for a five-minute voice note about how they work with customers, what they would never say, and what bothers them about other people’s posts.

### Step 3: Build the client file · 🧠 you, with Claude

Start a new conversation. Attach [`kit/en/dossie-modelo.md`](kit/en/dossie-modelo.md), paste the text from [`kit/en/etapas/0-montar-o-dossie.txt`](kit/en/etapas/0-montar-o-dossie.txt), and add the client material at the end.

**Check:** Open the Client File tab in the team desk. It lists any remaining bracketed placeholders. Take those questions to the client. Then read section 4 aloud to someone who knows the client.

### Step 4: Create the client’s project · 🧠 you

In Claude, create a project named after the client. Paste [`kit/en/instrucoes-do-projeto.txt`](kit/en/instrucoes-do-projeto.txt) into the project instructions and add `client-file.md` to the project files.

**Check:** In a project conversation, ask “What are rules R1 and R2, and which words are banned?” The answer must match the file.

### Step 5: Run the monthly workflow · 🧠 you

Start a new conversation for each step from 1 to 4 in [`kit/en/etapas`](kit/en/etapas/). Save each result in the month’s folder. Get the client’s approval on the monthly plan before requesting scripts.

**Check:** Every piece starts with `### PIECE 1 · type · title`. The team desk uses that line to find each piece.

### Step 6: Review · 🧠 you + ⚙️ team desk

Start a new conversation with `5-revisao.txt` and all the pieces. Then paste those same pieces into the Pieces tab. The [team worksheet](kit/en/folha-da-equipe.md) is also available.

**Check:** Every piece appears in the table, with at least one row. Fix anything marked REJECT or REVISE, review only the pieces you changed, and read everything before sending it.

### Step 7: Save the adjustment · 🧠 you

Paste the client’s feedback into `6-ajuste-do-cliente.txt`. Copy the current client file to `historico/`, add the new lines to `client-file.md`, and replace the file in the project. Remove the old file before uploading the new one.

**Check:** Repeat the question from step 4 using the new rule. Then ask for a caption and check whether it follows the rule.

### Step 8: Compare · ⚙️ team desk

At the end of the second month, paste the spreadsheet into the Hours tab. It shows minutes per piece for both months and which step still takes the most hours. Improve that step next.

## 5. Test before you rely on it

Take a good piece from the client and deliberately add a banned word, a made-up price, and a promise the client would never make. Run step 5 and check the piece in the Pieces tab. If a defect slips through, rewrite the rule until you can check it reliably.

The results in [`bancada/RESULTADOS.md`](bancada/RESULTADOS.md) and the test client files in `bancada/` are in Portuguese.

| Vague | Verifiable |
|---|---|
| be more direct | the first sentence has no more than 12 words |
| don’t push the sale | PROHIBITED — more than one call to action per piece |
| be careful with promises | PROHIBITED — stating a timeframe or outcome absent from section 8 |

## 6. When something goes wrong

| Symptom | Common cause | Fix |
|---|---|---|
| generic copy | section 4 has adjectives but no actual quotes | copy three phrases the client used in a recording |
| the new rule has no effect | the rule is only in the conversation | replace the project’s client file |
| the AI follows an old rule | the project has two client files | delete the old one |
| too many [CONFIRM] tags | section 8 has too little detail | make one list of questions for the client |
| the review rejects everything | a rule is too broad | specify where the rule doesn’t apply |

## 7. When to automate

After one full month of doing the work by hand, automate only a step that produced the same result three times in a row. On paid plans, Claude automatically starts retrieving relevant excerpts as the project files approach the limit, so you can rely on its built-in search.
