# Olvass el – Maxed

Informatika és IT architektúra alapjai – beadandó weboldal

## Készítő

Név: Stadler Áron
Neptun-kód: BCX716

## Téma

A Maxed egy angol nyelvű, edzőtermi edzést segítő weboldal. A felhasználó gyakorlatokat kereshet (név szerint és szűrhet izomcsoport szerint), kiszámíthatja az egyismétléses maximum (1RM) becsült értékét, valamint személyes rekordot küldhet be az űrlapon.

## Használt API és végpontok

1. Wger – gyakorlatadatok (GET)
   Végpont: https://wger.de/api/v2/exerciseinfo/?limit=1000&language__code=en
   A gyakorlatok lekérése a js/exercies.js fájlban történik. Hálózati hiba esetén a mintaadatok (fallbackExercises) jelennek meg.

   Végpont: https://wger.de/api/v2/muscle/?limit=100
   Az izomcsoport szerinti szűréshez, a kapott izomcsoport-rekordokból a program legördülő listaelemeket készít.

   Adatleképezés: a gyakorlat neve a translations tömb angol (language = 2) eleméből származik; a kártyán a category.name, az equipment elemek nevei, és a muscles elemek nevei jelennek meg.

   A JavaScript adatkezelésének felépítése:
   - loadExercises() – lekéri a gyakorlatokat, eltárolja őket az exercises tömbben, hiba esetén a mintaadatok, majd meghívja az updateExercises() függvényt.
   - updateExercises() – a filter() elvégzi a név szerinti keresést és az izomcsoport szerinti szűrést, a slice() kezeli a megjelenített elemek számát, majd meghívja a render() függvényt.
   - render(list) – kiüríti a gyakorlatkártyák konténerét, létrehozza az adott listához tartozó kártyákat, és elhelyezi őket a DOM-ban.
   - loadMuscles() – lekéri az izomcsoportokat, és feltölti a szűrő listáját.

2. Személyes rekord űrlap – POST
   Végpont: https://jsonplaceholder.typicode.com/posts
   A felhasznló a következő adatokat küldheti be: név, e-mail-cím, gyakorlat, súly, ismétlésszám, dátum, leírás és a világrekord-jelölő.

## JAVASCRIPT-FÁJLOK

- js/exercies.js – a Wger API-ról betölti a gyakorlatokat és az izomcsoportokat, kezeli a keresést, a kliensoldali izomcsoport-szűrést, több adat megjelenítését, valamint létrehozza a gyakorlatkártyákat.
- js/calculator.js – megadott súly és ismétlésszám alapján megbecsüli az 1RM értéket, majd kiszámítja a táblázat százalékos súlyértékeit.
- js/log.js – a személyes rekord űrlap submit eseményét kezeli, JSON-adatot küld POST-tal a beállított végpontra, majd az eredményt vagy a hibát az oldalon jelzi.

## MI-NAPLÓ

- Claude Sonnet 5.5. Csatoltam a CSS-fájlomat és utasítottam hogy vizsgálja át, és töröljön minden felesleges, tesztelésekből bent maradt, ki commentelt kódrészletet. Átnéztem minden módosított részt beillesztés előtt.
- ChatGPT. Csatoltam a projektemet és a beadandó feladat leírását, és utasítottam hogy nézze át és jelezze az esetleges hiányosságokat vagy nem megfelelő megoldásokat. Apróbb hiányoságokat jelzett, ezeket kijavítottam.
- Kódolás közben kisebb hibakeresési feladatokra használtam a Visual Studio Code-ban elérhető GitHub Copilot Fusion-t.

## KÜLSŐ FORRÁSOK ÉS FELHASZNÁLT ESZKÖZÖK

- A tantárgyi beadandó követelményei, illetve mintafeladat
- Wger Exercise Info API: https://wger.de/api/v2/exerciseinfo/
- Wger Muscle API: https://wger.de/api/v2/muscle/?limit=100
- Google Fonts – Montserrat: https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap
- Font Awesome CSS: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css
