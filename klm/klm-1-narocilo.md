# KLM ocena: Sestavljanje naročila na jedilnem listu

Avtor: Nejc Hribernik (scenarij 1)

| Korak | Operatorji | Čas |
|---|---|---|
| 1. Klik na "Jedilni list" | M + P + B | 1,35 + 1,1 + 0,2 = 2,65 s |
| 2. Klik na ceno Klasik (mala) | M + P + B | 2,65 s |
| 3. Pregled naročila in seštevka | M | 1,35 s |
| 4. Klik na ceno Margerita (srednja) | M + P + B | 2,65 s |
| 5. Pregled seštevka | M | 1,35 s |
| 6. Klik na "Pošlji naročilo" | M + P + B | 2,65 s |

**Skupni predvideni čas:** 13,3 s (brez odziva sistema R, ki je pri tej strani zanemarljiv)

## Komentar
Največ časa vzamejo ponavljajoči se klik in iskanje jedi v seznamu (koraki 2, 4 in 6, vsak po 2,65 s). Predlog izboljšave: dodati gumb "Ponovi zadnje naročilo" ali iskalnik po jedeh.
