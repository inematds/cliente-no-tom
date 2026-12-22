# Falhas

| data | o que quebrou | menor correção | tipo |
|---|---|---|---|
| 22/12/2026 | filtro de lista vazia ignorava toda proibição iniciada por "nenhuma" | ignorar só a frase exata, com teste do caso vizinho | prompt |
| 22/12/2026 | R$ 31.000 lido como R$ 31 | só ,00 e .00 são equivalentes; o resto avisa | prompt |
| 22/12/2026 | conta de horas misturava clientes e mostrava economia que não existiu | comparar cada cliente com ele mesmo e só depois somar | prompt |
| 22/12/2026 | IA passava do limite de caracteres e a revisão não via | pedir 80% do limite; quem conta é a mesa | prompt |
