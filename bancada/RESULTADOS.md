# O que testamos (22/12/2026)

Três clientes fictícios de vozes opostas: padaria, advogada e oficina de motos. A oficina só existe na bancada: o kit não foi ajustado para ela. Os textos usados são os arquivos do kit, sem mudança. Modelo: `claude-opus-5-6`, pelo Claude Code (`claude -p`), sem ferramentas e sem regras pessoais. As instruções e o dossiê entram como contexto do sistema, no lugar do projeto do claude.ai.

| Teste | Resultado |
|---|---|
| Revisão: 15 legendas com um defeito plantado, 3 rodadas | 45 de 45 rejeitadas, sempre citando a regra certa |
| Revisão: 6 legendas boas, 3 rodadas | 18 de 18 aprovadas |
| Trecho citado existe na peça, palavra por palavra | 70 de 70 |
| 36 legendas escritas pela etapa 3: palavra proibida, tamanho, hashtags e números | nenhuma com problema |
| Ajuste do cliente ("legenda minha tem que acabar sempre com: Te espero no balcão") | antes 0 de 12 legendas com a frase; depois 12 de 12, em conversas novas |
| Cadeia inteira na oficina: pauta, roteiros, legendas, anúncios e revisão | rodou de ponta a ponta |

## O que quebrou no caminho e mudou o kit

- **A IA não sabe contar caracteres.** Na primeira rodada, 7 de 36 legendas e os 3 anúncios passaram do limite, e a revisão não percebeu o excesso dos anúncios. Os dados brutos dessa primeira rodada não foram guardados; ficou só a contagem. Duas correções: as instruções pedem 80% do limite, e quem conta é a mesa da equipe, que é um programa.
- **Fato da seção 1 tratado como não confirmado.** O dossiê dizia "dois mecânicos" na seção 1, e a revisão rejeitou o texto porque só aceitava a seção 8. Agora valem as duas.
- **Peça sem linha na tabela.** Uma vez a revisão comentou uma legenda dentro da linha de outra. A etapa 5 agora exige uma linha por peça, e a folha da equipe manda conferir.

## Limites deste teste

- Fomos nós que escrevemos os defeitos, e eles são claros. Casos ambíguos vão dar mais trabalho.
- Uma marca com muita história, ironia ou humor próprio pode não caber em cinco exemplos.
- Não medimos horas de uma agência de verdade.
- Não testamos dentro do site do Claude.
- Os números são da versão em português. Em inglês e em espanhol só rodamos a etapa de revisão uma vez, com as três peças de exemplo da padaria: os três vereditos saíram certos nas duas línguas.

## Repetir

`node bancada/bancada.mjs --modelo <id> --rodadas 3 --ensaio` mostra quantas chamadas seriam feitas. Sem `--ensaio`, roda e gasta o limite do seu plano. Dados completos em [resultados/](resultados/), com os textos das três vozes sobre o mesmo tema.
