# KLM analiza: Rezervacija mize prek kontaktnega obrazca

Avtor: Aleks Rožič

Scenarij: testni-scenariji/scenarij-2-aleks.md (ID testa 2)

Uporabljeni časi: K = 0,28 s, P = 1,1 s, B = 0,1 s (klik = 0,2 s), H = 0,4 s, M = 1,35 s, R = izmerjeno.

| # | Korak | Operatorji | Čas (s) |
|---|-------|------------|---------|
| 1 | Poiščem gumb "Rezerviraj →" | M | 1,35 |
| 2 | Kliknem nanj | P + B | 1,30 |
| 3 | Stran se naloži | R | 1,03 |
| 4 | Poiščem obrazec | M | 1,35 |
| 5 | Kliknem v polje "Ime in priimek" | P + B | 1,30 |
| 6 | Roko premaknem na tipkovnico | H | 0,40 |
| 7 | Vpišem "Aleks Rožič" (11 znakov + 2 × Shift) | 13 × K | 3,64 |
| 8 | Tab | K | 0,28 |
| 9 | Vpišem telefon (9 števk) | 9 × K | 2,52 |
| 10 | Tab | K | 0,28 |
| 11 | Vpišem datum (8 števk) | 8 × K | 2,24 |
| 12 | Tab | K | 0,28 |
| 13 | Vpišem uro (4 števke) | 4 × K | 1,12 |
| 14 | Tab | K | 0,28 |
| 15 | Pritisnem tipko 4 (število oseb) | K | 0,28 |
| 16 | Roko premaknem na miško | H | 0,40 |
| 17 | Preverim, ali je vse prav | M | 1,35 |
| 18 | Kliknem "Pošlji" | P + B | 1,30 |
| 19 | Pokaže se potrditev | R | 0,00 |

R pri koraku 3 sem izmeril v brskalniku (čas nalaganja strani kontakt.html). Pri koraku 19 je R enak 0, ker potrditev izpiše JavaScript takoj, brez pošiljanja na strežnik.

Skupni predvideni čas: 19,67 s + 1,03 s + 0 s = **20,70 s**

## Komentar

Največ časa vzame tipkanje. Vseh pritiskov tipk je 39, kar je 10,92 s, torej približno polovica celotnega časa. Najdlje traja vpis imena in telefona (6,16 s).

Predlog izboljšave: pod polje "Datum" bi dodali gumba "Danes" in "Jutri". Uporabnik bi namesto 8 pritiskov tipk (2,24 s) samo kliknil (1,3 s), pa še manj možnosti bi bilo, da se zmoti pri vpisu datuma.
