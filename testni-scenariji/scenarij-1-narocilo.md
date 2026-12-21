# Sestavljanje naročila na jedilnem listu

**Avtor:** Nejc Hribernik
**ID testa:** 1

## Namen
Preveriti, da klik na ceno jedi doda jed v naročilo in da se skupni znesek pravilno seštevka.

## Predpogoji
- Računalnik z internetno povezavo in spletnim brskalnikom
- Stran je dostopna na https://nejchribernik.github.io/Pizzerija-Bumerang/

## Koraki
1. V brskalniku odpri https://nejchribernik.github.io/Pizzerija-Bumerang/
2. V navigaciji na vrhu klikni "Jedilni list".
3. V razdelku "Pizze" pri jedi "Klasik" klikni ceno 8,00 € v stolpcu "MALA".
4. V polju "Tvoje naročilo" na desni preveri, da se je pojavil Klasik (mala) in da je pri "Skupaj" znesek 8,00 €.
5. Pri jedi "Margerita" klikni ceno 8,50 € v stolpcu "SREDNJA".
6. Preveri, da sta v naročilu obe jedi in da je "Skupaj" 16,50 €.
7. Klikni gumb "Pošlji naročilo".

## Pričakovani rezultat
Po koraku 4 je v naročilu Klasik (mala), skupaj 8,00 €. Po koraku 6 sta v naročilu obe jedi, skupaj 16,50 €. Gumb "Pošlji naročilo" je v koraku 7 aktiven. Po kliku se odpre stran Kontakt (kontakt.html#obrazec) z izbranim zavihkom "Naročilo". V polju "Naročilo in naslov za dostavo" sta vpisana "1 × Klasik, mala" in "1 × Margerita, srednja" ter "Skupaj: 16,50 €".
