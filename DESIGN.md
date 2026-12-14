# DESIGN.md – Pizzeria Bumerang

Oblikovni sistem za spletno stran Pizzerije Bumerang (Robindvor 103, Dravograd).
Dokument je nastal pred kodo. Vse vrednosti v `css/style.css` izhajajo iz njega.

---

## 1. Koncept: »Številka 103«

Stran je oblikovana kot **ena številka majhne kulinarične revije**, posvečena eni pizzeriji.
Revija se ne imenuje po mestu ali kuhinji, ampak po naslovu: Robindvor **103**.

Zakaj revija:
- Revija ima naslovnico, uvodnik, fotoreportažo, kazalo in male oglase. Iz tega dobimo **naraven,
  a nepričakovan vrstni red** razdelkov, ki se med seboj razlikujejo, ne pa niz enakih blokov.
- Revija pripoveduje s **tipografijo in fotografijo**, ne s karticami in ikonami.
- Revija sme biti duhovita. Hišna pizza ima dvanajst sestavin in o tem lahko pišemo z nasmehom.

Osrednji stavek izhaja iz imena: **»Kdor pride enkrat, se vrne.«** Bumerang se vrne in stranka
tudi.

### Osebnost
Topla, domača in samozavestna. Pizzerija ob cesti v Dravogradu, ki ve, kaj dela, in se ne
pretvarja, da je v Neaplju. Italijanska je po jedi, ne po kulisi.

### Česa ni
Ni centriranega uvoda z dvema gumboma, ni kartic, ni ikon, ni izmišljenih mnenj strank, letnic in
statistik. Ni ponavljajočih se nadnaslovov nad vsakim naslovom. Ni gradientov in senc.

---

## 2. Barve

| Žeton | HEX | Vloga |
|---|---|---|
| `--avorio` | `#F4EFE5` | papir, glavno ozadje |
| `--avorio-2` | `#EAE3D4` | drugo ozadje (razdelek Obisk), vodoravne črte na temnem |
| `--pomodoro` | `#B83A2F` | ležeči poudarki, cene ob preletu, glavna dejanja |
| `--oliva` | `#343B2B` | ozadje razdelka »Z žara«, oznaka »vegi« |
| `--inchiostro` | `#20201D` | besedilo, noga, črte |
| `--inchiostro-60` | `#6A665E` | podnapisi, sestavine, drugotno besedilo |
| `--crta` | `rgba(32,32,29,.18)` | tanke ločilne črte |

**Razmerje:** približno 75 % slonokoščene, 15 % črnila, 6 % olivne in 4 % paradižnikove.
Paradižnikova je redka, zato vedno pomeni bodisi poudarek bodisi dejanje.

**Kontrast (WCAG):** `inchiostro` na `avorio` je 15,6 : 1, `inchiostro-60` na `avorio` 5,4 : 1,
`pomodoro` na `avorio` 5,1 : 1, `avorio` na `oliva` pa 10,9 : 1. Vse ustreza AA.

---

## 3. Tipografija

| Vloga | Pisava | Zakaj |
|---|---|---|
| Naslovi, imena jedi, uvodniki | **Newsreader** (spremenljiva, `opsz` 6–72, ležeča) | Pisava za časopise in revije. Pri velikih velikostih ima ostre in elegantne oblike, ležeča je zelo izrazita. |
| Besedilo, navigacija, cene | **Schibsted Grotesk** (400–700) | Groteska, narisana za norveški časopisni koncern. Je zadržana, ima uredniški značaj in števke enake širine. |

Kombinacija časopisne pisave z novinarsko grotesko podpira koncept revije.
Inter, Roboto, Arial in sistemskih pisav ne uporabljamo.

### Lestvica (osnova 17 px)

| Žeton | Vrednost | Uporaba |
|---|---|---|
| `--t-naslovnica` | `clamp(3.6rem, 10.5vw, 10.5rem)` / 0.86, razmik −0.035em | naslov na naslovnici |
| `--t-h1` | `clamp(3rem, 7vw, 6.5rem)` / 0.92 | naslovi podstrani |
| `--t-h2` | `clamp(2.3rem, 4.8vw, 4.4rem)` / 0.98 | naslovi razdelkov |
| `--t-zid` | `clamp(2rem, 4.6vw, 4.2rem)` / 1.08 | »zid« imen pizz |
| `--t-uvodnik` | `clamp(1.5rem, 2.4vw, 2.1rem)` / 1.3, Newsreader 400 | uvodni odstavki (lede) |
| `--t-h3` | `1.5rem` / 1.15, Newsreader 500 | imena jedi |
| `--t-besedilo` | `1.0625rem` / 1.6 | besedilo |
| `--t-majhno` | `.875rem` / 1.45 | podnapisi, sestavine |
| `--t-oznaka` | `.72rem`, razmik `.12em`, VELIKE ČRKE, Schibsted 600 | samo v glavi, nogi in na listku, nikoli nad naslovi |

**Pravila:**
- Ležeča Newsreader v barvi `pomodoro` se uporablja za **eno besedo ali besedno zvezo** v naslovu.
- Podnapisi pod fotografijami so v ležeči Newsreader velikosti 0.95rem. Začnejo se s
  številko fotografije (`Fig. 1`), kot v reviji.
- Cene se pišejo z vejico in nedeljivim presledkom pred €: `9,50 €`.

---

## 4. Razmiki in mreža

Osnovna enota je **8 px**.

| Žeton | rem | px |
|---|---|---|
| `--s1` | .5 | 8 |
| `--s2` | 1 | 16 |
| `--s3` | 1.5 | 24 |
| `--s4` | 2.5 | 40 |
| `--s5` | 4 | 64 |
| `--s6` | 6.5 | 104 |
| `--s7` | 10 | 160 |

- Mreža ima 12 stolpcev, razmik 24 px, največjo širino 1380 px in stranski rob `clamp(1.25rem, 4vw, 3.5rem)`.
- **Asimetrija:** kompozicije so 3/9, 5/7 ali 2/10, nikoli 6/6. Fotografije pogosto sežejo do
  roba zaslona na eni strani.
- **Prazen prostor je element.** Med razdelki je razmik `--s7`. Vsaj en stolpec ob naslovu ostane prazen.

---

## 5. Komponente

**Povezave za dejanja:** brez gumbov v obliki škatle. Uporabljamo podčrtano besedilo v
Schibsted 600 s puščico →, ki se ob preletu premakne za 6 px, podčrtaj pa se obarva v `pomodoro`.
Pravi gumb (polno ozadje `pomodoro`, oglat, brez zaobljenih robov) je samo za oddajo
obrazca in za »Pošlji naročilo«.

**Navigacija:** ni klasične vrstice z logotipom na sredini.
- Zgoraj je tanek trak z današnjim delovnim časom (izračuna ga JavaScript) in telefonsko številko.
- Pod njim je glava: levo napis *Bumerang* v ležeči Newsreader z dodatkom »N° 103«, desno pa
  povezave *Jedilni list* in *Kontakt* ter *Rezerviraj →* v barvi `pomodoro`.
- Trenutno stran označuje 1.5 px podčrtaj. Pod glavo je edina debela črta na strani (3 px `inchiostro`).
- Na telefonu ostanejo vse tri povezave vidne v eni vrstici, zato skrit meni »hamburger« ni potreben.

**Črte:** 1 px `inchiostro` za glavne delitve in 1 px `--crta` za vrstice v seznamih. Debelejša
črta (3 px) se pojavi le enkrat na stran, pod glavo.

**Fotografije:** brez zaobljenih robov in senc, vedno s podnapisom `Fig. n`. Obrezane so
namerno blizu (detajl testa, rob pice), nikoli kot »celotna jed na sredini«. Rahla barvna
prilagoditev: `saturate(.9) contrast(1.04)`.

**Optimizacija slik:** vsaka slika ima `srcset` v treh širinah (800, 1200 in 1800 px),
atribut `sizes`, določeno razmerje stranic (`aspect-ratio`), da se stran med nalaganjem ne premika,
in `loading="lazy"`. Izjema je naslovna fotografija, ki ima `fetchpriority="high"`.

**Zid pizz:** vseh 15 imen je postavljenih v tekoče besedilo, ločenih s poševnico. Ob preletu ali
dotiku imena se v stranskem stolpcu izpišejo sestavine in tri cene.

**Cenik na jedilnem listu:** pri pizzah so tri cene v stolpcih *mala / srednja / velika*,
poravnane desno, z enako širokimi števkami. Vsaka cena je gumb, ki doda izbrano velikost v
naročilo.

**Listek naročila:** ozadje `avorio`, obroba 1 px `inchiostro`, spodnji rob nazobčan kot
odtrgan račun. Na telefonu ga nadomesti trak na dnu zaslona, ki se pokaže le, ko naročilo ni
prazno.

**Obrazec:** polja imajo samo spodnjo črto, ob fokusu se ta obarva v `pomodoro`. Vrsta sporočila
(rezervacija, naročilo, vprašanje) se izbira z radijskimi gumbi v obliki zavihkov.

---

## 6. Gibanje

| Kje | Kaj | Čas |
|---|---|---|
| Naslovnica | vrstici naslova se dvigneta iz maske, fotografija se odkrije od leve proti desni (`clip-path`) | 900 ms, zamik 120 ms |
| Razdelki | ob vstopu v zaslon se pojavijo in dvignejo za 20 px | 700 ms |
| Zid pizz | izbrano ime dobi barvo `pomodoro`, opis se zamenja s pretapljanjem | 250 ms |
| Povezave | premik puščice in barva podčrtaja | 200 ms |

Krivulja je `cubic-bezier(.2,.7,.1,1)`. Ob nastavitvi `prefers-reduced-motion` se vse animacije izklopijo.

---

## 7. Zgradba strani

### Domov (`index.html`): ena številka revije
1. **Naslovnica.** Naslov v dveh vrsticah: prva je poravnana levo, druga zamaknjena na sredino
   in ležeča. Pod njim je široka fotografija, ki sega do desnega roba, levo od nje pa stolpec z
   današnjim delovnim časom, telefonom in povezavo na jedilni list.
2. **Uvodnik.** Velik uvodni odstavek v Newsreaderju (stolpci 4–11), ob njem majhna
   pokončna fotografija testa, zamaknjena navzdol.
3. **Zid pizz.** Vseh 15 imen kot tekoče besedilo in stolpec z opisom izbrane pizze.
4. **Fotoreportaža.** Dve fotografiji različnih velikosti, postavljeni asimetrično, in ena
   duhovita vrstica o hišni pizzi.
5. **Mali oglasi: Z žara.** Olivno ozadje, cene v treh ozkih stolpcih kot časopisni mali oglasi.
6. **Obisk.** Naslov »Robindvor 103« čez vso širino, delovni čas, rezervacija in navodila za pot.
7. **Kolofon (noga).** Kot impresum v reviji: kdo, kje, kdaj, avtorji fotografij.

### Jedilni list (`meni.html`)
Na levi je kazalo kategorij z rimskimi številkami, na sredini cenik, na desni listek naročila.
Med pizzami in špageti je fotografija čez vso širino.

### Kontakt (`kontakt.html`)
Levo so podatki v velikem Newsreaderju, delovni čas in zemljevid, desno obrazec za rezervacijo
ali naročilo.

---

## 8. Odzivnost

| Širina | Sprememba |
|---|---|
| > 1100 px | polne asimetrične kompozicije |
| 760–1100 px | 8 stolpcev, listek naročila se premakne pod cenik, kazalo postane vodoravno |
| < 760 px | en stolpec, fotografije čez vso širino, cene pic v vrstici pod imenom, trak naročila na dnu |

---

## 9. Fotografije

Uporabljene so začasne fotografije z Unsplasha (brezplačna licenca). Avtorji: Saahil Khatkhate,
Juan Manuel Núñez Méndez, Charlie Firth, Emily Powers, Ashim D'Silva in Noah Holm.
**Pred objavo jih zamenjaj s pravimi fotografijami pizzerije** (z dovoljenjem lastnice),
shrani jih v `img/` in popravi poti v HTML-ju.
