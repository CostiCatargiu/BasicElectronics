import type { OverviewRo } from "./types";

export const electromechanicalRo: Record<string, OverviewRo> = {
  switch: {
    definition:
      "Întrerupătorul este un aparat de comutație acționat de obicei manual, care închide sau deschide un circuit prin unirea sau separarea unor contacte metalice și rămâne apoi în poziția în care a fost lăsat. În poziția închis, rezistența de contact este de câteva zeci de miliohmi, iar în poziția deschis rezistența dintre contacte ajunge la gigaohmi, cu o separație de aer vizibilă între ele. Întrerupătorul este cel mai simplu mijloc de a porni sau opri un circuit, de a alege între mai multe circuite sau de a stabili o configurație citită de partea electronică.",
    how: [
      "Fiecare pol este un circuit separat, cu un contact comun, iar fiecare cale corespunde unui contact la care poate fi legat comunul. Întrerupătorul cu un pol și o cale (SPST) doar închide sau deschide circuitul, comutatorul cu un pol și două căi (SPDT) trece comunul de pe un contact pe altul, iar cel cu doi poli și două căi (DPDT) are doi poli acționați simultan. Întrerupătorul cu reținere rămâne în poziția în care a fost lăsat. La majoritatea comutatoarelor, comunul părăsește un contact înainte de a-l atinge pe celălalt (deschidere înainte de închidere), astfel încât cele două circuite nu sunt legate niciodată între ele. La variantele cu închidere înainte de deschidere, comunul atinge pentru scurt timp ambele contacte: semnalul nu se întrerupe, dar două surse legate la cele două contacte ajung pentru un moment în scurtcircuit.",
      "La deschiderea unor contacte parcurse de curent, curentul nu se întrerupe instantaneu. Metalul din ultimul punct de contact se topește și se vaporizează, iar între contacte se formează un arc electric cu temperatura de câteva mii de °C. În curent alternativ de 50 Hz, curentul trece prin zero de 100 de ori pe secundă, deci arcul se stinge în cel mult 10 ms. În curent continuu nu există treceri prin zero, iar peste circa 12 V și câteva sute de mA arcul se poate menține chiar în timp ce distanța dintre contacte crește. Din acest motiv, același întrerupător are curentul nominal de 10 A la 250 V c.a., dar adesea numai 2 până la 3 A la 30 V c.c.",
      "Materialul contactelor determină ce curent poate comuta întrerupătorul. Aliajele de argint, cum sunt AgNi și AgSnO2, suportă curenți de ordinul amperilor și arcul electric, dar se acoperă în timp cu o peliculă subțire de sulfură de argint. Pentru străpungerea acestei pelicule la fiecare închidere este necesar un curent de circa 10 mA, numit curent de umezire a contactelor (wetting current). Aurul nu se oxidează și nu se sulfurează, deci funcționează corect până la curenți de ordinul microamperilor, dar arcul electric îl îndepărtează repede. Un contact bun are o rezistență de 10 până la 50 mΩ, deci la 10 A disipă deja între 1 și 5 W.",
    ],
    types: [
      {
        name: "Cu manetă și basculant",
        text: "Contactele sunt acționate de o manetă sau de o clapetă basculantă care trece brusc dintr-o poziție în alta. Se montează pe panou, au curenți nominali de 2 până la 20 A și adesea doi poli, pentru întreruperea ambelor conductoare ale rețelei. Este întrerupătorul de alimentare obișnuit la aparatele de măsură și la electrocasnice.",
      },
      {
        name: "Glisant și DIP",
        text: "Au un cursor mic, montat pe placa de circuit imprimat, și comută curenți de la zeci la câteva sute de mA. Comutatorul DIP grupează între 1 și 12 astfel de comutatoare într-o capsulă de mărimea unui circuit integrat și se folosește pentru adrese și opțiuni stabilite o singură dată. Este proiectat pentru câteva mii de acționări, nu pentru folosire zilnică.",
      },
      {
        name: "Rotativ",
        text: "Un ax rotește în trepte un contact mobil peste 2 până la 12 poziții, pe unul sau mai multe etaje. Se folosește pentru alegerea domeniului de măsură și a modului de lucru la aparatele de măsură și la amplificatoare. Variantele cu scurtcircuitare și fără scurtcircuitare corespund comutării cu închidere înainte de deschidere și, respectiv, cu deschidere înainte de închidere.",
      },
      {
        name: "Microîntrerupător și limitator de cursă",
        text: "Un arc interior basculează contactele în câteva milisecunde după ce elementul de acționare depășește un anumit punct, indiferent de viteza cu care se deplasează acesta. Acționarea bruscă asigură un punct de comutare precis și repetabil și o deschidere netă a contactelor. Un microîntrerupător cu carcasa de 28 mm poate comuta 10 până la 16 A la 250 V c.a.",
      },
      {
        name: "Contact reed",
        text: "Este format din două lamele subțiri de fier-nichel, închise într-un tub de sticlă umplut cu gaz inert. Un magnet apropiat la circa 10 până la 20 mm atrage lamelele una spre cealaltă și închide contactul. Contactul nu este afectat de murdăria din exterior și rezistă până la 10⁸ acționări la sarcină mică, dar de obicei suportă numai 0,5 A și 10 W.",
      },
      {
        name: "Întrerupător de înclinare",
        text: "O bilă metalică se rostogolește și unește două contacte atunci când carcasa se înclină peste un anumit unghi. Variantele cu mercur sunt interzise de directiva RoHS. Se folosește pentru a detecta răsturnarea unui radiator sau deplasarea unui obiect, nu pentru comutarea puterii.",
      },
    ],
    uses: [
      {
        title: "Pornirea și oprirea alimentării",
        text: "Întrerupătorul de alimentare este parcurs de întregul curent consumat de aparat. La aparatele alimentate de la rețea, el trebuie să întrerupă ambele conductoare sau cel puțin faza, pentru ca nicio parte din interior să nu rămână la 230 V.",
        example: "Un radiator de 2 kW alimentat la 230 V consumă 8,7 A, deci are nevoie de un întrerupător basculant bipolar de 10 A sau 16 A.",
      },
      {
        title: "Alegerea modului de lucru sau a domeniului",
        text: "Un comutator cu două poziții sau un comutator rotativ trimite un semnal pe una dintre mai multe căi sau indică microcontrolerului modul de lucru. Prin contacte trec în acest caz curenți foarte mici, de la câțiva microamperi la câteva sute de microamperi, de aceea sunt necesare contacte aurite.",
        example: "Un comutator rotativ cu 4 poziții, cu câte o rezistență de pull-up de 10 kΩ pe fiecare linie, oferă microcontrolerului 4 moduri de lucru pe 4 pini, cu 0,33 mA pe linia închisă la 3,3 V.",
      },
      {
        title: "Stabilirea configurației",
        text: "Comutatoarele DIP stabilesc adresa pe magistrală, viteza de transmisie sau conectarea rezistenței de terminare, fără reprogramarea aparatului. Programul le citește o singură dată, la pornire.",
        example: "Cu 8 comutatoare DIP se obțin 2⁸ = 256 de combinații, suficiente pentru cele 247 de adrese valide ale unei rețele Modbus.",
      },
      {
        title: "Detectarea capătului de cursă",
        text: "Un microîntrerupător montat la capătul unei axe semnalizează controlerului că un cărucior, o ușă sau o vană a ajuns la limită. Datorită acționării bruște, punctul de comutare se repetă cu o precizie de o fracțiune de milimetru.",
        example: "O imprimantă 3D își stabilește originea pe fiecare axă deplasând capul încet, cu 5 mm/s, până la acționarea unui microîntrerupător.",
      },
      {
        title: "Interblocare de siguranță",
        text: "Un întrerupător montat pe o ușă sau pe un capac întrerupe alimentarea părților periculoase atunci când ușa sau capacul se deschide. Circuitul se realizează astfel încât un conductor întrerupt sau un contact deschis să ducă la oprire.",
        example: "Un cuptor cu microunde are două sau trei microîntrerupătoare la ușă. Unul dintre ele scurtcircuitează alimentarea și arde siguranța dacă celelalte au rămas sudate în poziția închis.",
      },
      {
        title: "Senzori de ușă, de fereastră și de poziție",
        text: "Un contact reed montat în toc și un magnet montat în ușă formează un senzor etanș, fără piese mobile în exterior. Același principiu se folosește la sistemele de alarmă și la vitezometrele de bicicletă.",
        example: "Vitezometrul de bicicletă numără o închidere a contactului reed la fiecare rotație: o roată cu circumferința de 2,1 m care face 4 rotații pe secundă corespunde unei viteze de 30 km/h.",
      },
    ],
    properties: [
      {
        title: "În curent continuu, curentul admis este mult mai mic",
        text: "Fără treceri prin zero, arcul electric durează mai mult în curent continuu și arde contactele. Un întrerupător marcat 16 A 250 V c.a. poate comuta în siguranță doar 2 până la 5 A la 24 V c.c., iar uneori producătorul nu dă nicio valoare pentru curent continuu.",
      },
      {
        title: "Și un curent prea mic creează probleme",
        text: "Un întrerupător de putere cu contacte argintate, folosit pe o intrare logică de 0,1 mA, poate părea deschis după câteva luni, deoarece acest curent nu străpunge pelicula de sulfură. Invers, un întrerupător cu contacte aurite folosit la 5 A își pierde stratul de aur la primele arcuri.",
      },
      {
        title: "Deschiderea unei sarcini inductive produce supratensiuni",
        text: "La deschiderea contactului, o bobină tinde să mențină curentul, iar tensiunea dintre contacte crește la sute sau mii de volți. Această tensiune întreține arcul electric și uzează contactele de mai multe ori mai repede decât o sarcină rezistivă.",
      },
      {
        title: "Becurile și motoarele pornesc cu un curent de șoc",
        text: "Filamentul de wolfram rece are circa o zecime din rezistența la cald, de aceea un bec de 100 W consumă în primele milisecunde circa 4 A în loc de 0,43 A. La acest curent de șoc contactele se pot suda.",
      },
      {
        title: "Contactele vibrează la închidere",
        text: "Orice contact metalic vibrează timp de 1 până la 10 ms la închidere. Un bec nu este afectat, dar un microcontroler care numără fronturile semnalului vede mai multe comutări în loc de una.",
      },
    ],
    watch: [
      "Numărul de poli și de poziții și, la comutatoare, dacă trecerea trebuie să se facă cu deschidere înainte de închidere",
      "Curentul și tensiunea nominale pentru felul curentului din circuit, alternativ sau continuu, cu rezervă pentru curentul de pornire",
      "Materialul contactelor: aurite pentru semnale sub circa 10 mA, din aliaj de argint pentru curenți mai mari, de la zeci de miliamperi în sus",
      "Durata de viață electrică la sarcina reală, comparată cu numărul de acționări pe zi înmulțit cu anii de folosire",
      "Izolația, omologările și gradul de etanșare pentru rețea, autovehicule sau exterior",
    ],
  },
  button: {
    definition:
      "Butonul este un comutator cu acționare fără reținere: un arc menține contactele în starea de repaus, apăsarea le schimbă starea, iar la eliberare ele revin în poziția inițială. Butonul transformă o acțiune scurtă a utilizatorului într-un eveniment electric, pe care circuitul trebuie să-l detecteze și să-l interpreteze. Majoritatea butoanelor actuale comută câteva sute de microamperi spre o intrare logică, nu curentul unei sarcini.",
    how: [
      "Butonul normal deschis (ND) închide circuitul cât timp este apăsat, iar cel normal închis (NÎ) îl deschide cât timp este apăsat. La butonul tactil obișnuit, de 6 × 6 mm, deasupra unui contact central se află un disc bombat din oțel. La o forță de apăsare de circa 1 până la 2,5 N, discul se deformează brusc, ceea ce produce clicul resimțit în deget, iar centrul lui atinge contactul după o cursă de circa 0,25 mm. La eliberare, discul revine la forma inițială și deschide circuitul.",
      "Contactele metalice care se lovesc ricoșează de câteva ori înainte de a se așeza. Timp de 1 până la 10 ms semnalul oscilează între 0 și 1, iar un microcontroler care citește pinul la fiecare microsecundă înregistrează 5 până la 20 de apăsări în loc de una. Această vibrație a contactelor (contact bounce) trebuie eliminată prin circuit sau prin program (debouncing). În varianta hardware, un filtru RC încetinește frontul, iar o intrare cu trigger Schmitt, care are două praguri de comutare, îl transformă din nou într-un singur front curat. În varianta software, programul acceptă o stare nouă numai după ce aceasta a rămas neschimbată 10 până la 20 ms.",
      "Un buton deschis nu impune niciun nivel logic, de aceea se folosește întotdeauna împreună cu o rezistență de pull-up sau de pull-down. Schema obișnuită are o rezistență de pull-up de 10 kΩ conectată la alimentare și butonul conectat la masă: butonul eliberat dă nivelul 1, iar butonul apăsat dă nivelul 0 și consumă 0,33 mA la 3,3 V. Când sunt multe butoane, ele se citesc sub forma unei matrice: 16 taste dispuse pe 4 rânduri și 4 coloane necesită 8 pini în loc de 16. Programul aduce pe rând câte un rând în 0 logic și citește starea coloanelor.",
    ],
    types: [
      {
        name: "Buton tactil",
        text: "Are un disc metalic bombat într-o carcasă de 6 × 6 mm sau 12 × 12 mm, contact ND și un curent nominal de circa 50 mA la 12 V c.c. Are un clic clar, rezistă la 100 000 până la 1 000 000 de apăsări și costă câțiva cenți. Este butonul folosit în mod obișnuit pe plăcile de circuit imprimat.",
      },
      {
        name: "Buton de panou",
        text: "Se montează într-o gaură de 12 până la 22 mm din panoul frontal și are contacte ND, NÎ sau ambele, adesea cu un inel luminos cu LED. Există variante fără reținere și cu reținere, la care o apăsare pornește, iar următoarea oprește. Curentul nominal este de 1 până la 10 A, iar variantele etanșe au gradul de protecție IP65 sau mai bun.",
      },
      {
        name: "Tastatură cu membrană și cu cupole de cauciuc",
        text: "Contactul se face la apăsare între trasee de argint imprimate pe o folie de plastic sau prin pastile de carbon aflate sub cupole de silicon. Aceste tastaturi sunt plate, etanșe și ieftine atunci când au multe taste. Rezistența de contact este de zeci până la câteva sute de ohmi, acceptabilă pentru o intrare logică, dar nu pentru o sarcină.",
      },
      {
        name: "Tastă capacitivă",
        text: "Nu are piese mobile: un pad de cupru se află sub un strat de sticlă sau de plastic de 1 până la 3 mm, iar degetul adaugă o capacitate de câțiva pF. Un circuit specializat măsoară această variație. Tasta capacitivă nu se uzează, dar picăturile de apă și mănușile produc erori de detecție, iar apăsarea nu are clic.",
      },
      {
        name: "Buton de oprire de urgență",
        text: "Are un cap în formă de ciupercă, roșu, pe fond galben, și contacte NÎ pe care mecanismul le deschide forțat. După apăsare rămâne blocat și se deblochează numai prin rotire sau prin tragere. Un conductor întrerupt sau un bloc de contacte desprins oprește de asemenea mașina.",
      },
      {
        name: "Tastă mecanică de tastatură",
        text: "Are o tijă cu arc și o lamelă de contact separată, o cursă de 2 până la 4 mm și o durată de viață de zeci de milioane de apăsări. Se folosește la tastaturile de calculator și la echipamentele de test utilizate toată ziua.",
      },
    ],
    uses: [
      {
        title: "Comenzi date de utilizator",
        text: "Butoanele pornesc, opresc și reglează funcțiile unui aparat. Programul deosebește apăsarea scurtă, apăsarea lungă și apăsarea dublă, astfel încât 2 sau 3 butoane sunt suficiente pentru un meniu complet.",
        example: "Apăsarea lungă înseamnă un buton ținut apăsat mai mult de 1 s. La o perioadă de eșantionare de 10 ms, aceasta corespunde la 100 de citiri stabile.",
      },
      {
        title: "Resetarea unui microcontroler",
        text: "Un buton conectat între pinul de reset și masă, împreună cu o rezistență de pull-up și un condensator, repornește programul. Condensatorul menține în plus pinul de reset în 0 logic un scurt timp după alimentare.",
        example: "Cu 10 kΩ și 100 nF se obține τ = 1 ms, suficient pentru ca majoritatea microcontrolerelor să recunoască un reset valid.",
      },
      {
        title: "Tastaturi",
        text: "O matrice permite citirea multor taste cu puțini pini. Dacă sunt apăsate simultan 3 taste aflate în colțurile unui dreptunghi, curentul trece în sens invers prin una dintre ele și pare apăsată și a patra tastă. Fenomenul se numește tastă fantomă (ghosting) și se elimină cu o diodă montată în serie cu fiecare tastă, care blochează drumul invers al curentului.",
        example: "O tastatură 4 × 4 are 16 taste citite pe 8 pini, scanate la fiecare 10 ms, iar cu 16 diode 1N4148 recunoaște orice combinație de taste.",
      },
      {
        title: "Mai multe butoane pe un singur fir",
        text: "Fiecare buton introduce o altă rezistență într-un divizor de tensiune, iar un singur pin al convertorului analog-numeric (ADC) determină care buton este apăsat. Comenzile de pe volanul autoturismelor folosesc adesea această soluție, pentru a reduce numărul de conductoare care trec prin contactul spiralat al volanului.",
        example: "Cu 5 butoane și un convertor de 10 biți se obțin 5 ferestre de tensiune, aflate la circa 200 de trepte una de alta.",
      },
      {
        title: "Ieșirea din modul de repaus",
        text: "Un buton conectat la un pin cu întrerupere scoate din repaus un aparat alimentat de la baterie. Cu o rezistență de pull-up, curentul circulă doar cât timp butonul este apăsat, deci consumul în repaus rămâne de ordinul microamperilor.",
        example: "O telecomandă alimentată de la două baterii AAA consumă în repaus circa 1 µA și funcționează ani de zile.",
      },
      {
        title: "Oprirea de urgență",
        text: "Un buton NÎ cu reținere, montat în serie cu circuitul de siguranță, întrerupe alimentarea mașinii. Se folosesc contacte NÎ deoarece orice defect, de exemplu un conductor rupt sau o bornă slăbită, deschide de asemenea circuitul.",
        example: "Un buton de oprire de urgență de 22 mm, cu două contacte NÎ, comandă un releu de siguranță cu două canale.",
      },
    ],
    properties: [
      {
        title: "O singură apăsare produce mai multe fronturi",
        text: "Vibrația contactelor durează 1 până la 10 ms și crește pe măsură ce contactul se uzează. Fără eliminarea vibrațiilor, un numărător poate avansa cu 3 până la 10 unități la o singură apăsare.",
      },
      {
        title: "Filtrul RC trebuie urmat de un trigger Schmitt",
        text: "Filtrul RC produce o rampă de tensiune lentă. O intrare obișnuită, aflată mult timp în apropierea pragului, poate comuta de mai multe ori pe durata rampei și consumă un curent suplimentar de la alimentare. Un circuit 74HC14 sau o intrare cu histerezis elimină ambele probleme.",
      },
      {
        title: "Butoanele sunt o cale de intrare pentru descărcările electrostatice",
        text: "Corpul omenesc se poate încărca la 8 până la 15 kV. Printr-un capac metalic sau printr-o fantă a carcasei, descărcarea ajunge la pinul de intrare. O rezistență în serie de 100 Ω până la 1 kΩ și o diodă TVS protejează pinul.",
      },
      {
        title: "Cei patru pini formează două perechi",
        text: "Butonul tactil de 6 × 6 mm are 4 terminale, dar doar 2 noduri electrice. Montat rotit cu 90°, butonul apare permanent închis în circuit.",
      },
      {
        title: "Durata de viață se măsoară în număr de apăsări",
        text: "Discul metalic obosește în timp, iar clicul devine tot mai slab. Un buton garantat pentru 100 000 de apăsări, folosit de 100 de ori pe zi, funcționează circa 3 ani.",
      },
    ],
    watch: [
      "Tipul contactului, ND sau NÎ, acționarea cu sau fără reținere și curentul nominal: butoanele tactile de 50 mA sunt numai pentru semnale",
      "Forța și cursa de acționare: circa 1 până la 1,6 N la tastaturi și cel puțin 2,5 N acolo unde trebuie evitate apăsările accidentale",
      "Eliminarea vibrațiilor contactelor, prevăzută din faza de proiectare, prin circuit sau prin program",
      "Numărul garantat de apăsări, comparat cu folosirea estimată pe durata de viață a produsului",
      "Etanșarea și protecția la descărcări electrostatice pentru panouri, exterior și autovehicule",
    ],
  },
  relay: {
    definition:
      "Releul electromagnetic este un aparat de comutație comandat electric: curentul prin bobina lui creează un câmp magnetic care atrage o armătură mobilă și acționează un set de contacte izolate galvanic de circuitul de comandă. O bobină care consumă 0,2 până la 0,5 W poate acționa contacte care comută 10 A la 230 V, iar izolația dintre cele două circuite rezistă la câțiva kilovolți. Releul permite astfel unui semnal logic de putere mică să comande o sarcină de putere mare.",
    how: [
      "Curentul prin bobină magnetizează un miez de fier, care atrage o piesă mobilă de fier, articulată, numită armătură. Armătura împinge o lamelă elastică de contact, care trece de pe un contact fix pe celălalt. La întreruperea curentului, un arc readuce armătura în poziția de repaus. Contactul de tip A este normal deschis, cel de tip B este normal închis, iar cel de tip C este un contact comutator, cu comun, contact ND și contact NÎ. Acționarea durează 5 până la 15 ms, revenirea 2 până la 10 ms, iar contactele vibrează circa 1 până la 5 ms.",
      "Bobina releului are o inductanță de zeci până la sute de milihenry. La blocarea tranzistorului de comandă, bobina tinde să mențină curentul, iar tensiunea la bornele ei crește la sute de volți, suficient pentru a distruge tranzistorul. O diodă de descărcare (flyback), montată în paralel cu bobina, oferă curentului un drum de închidere și limitează supratensiunea la circa 0,7 V peste tensiunea de alimentare. Curentul scade însă lent, deci armătura revine mai târziu, adesea de două ori mai târziu. Dacă se montează o diodă Zener în serie cu dioda de descărcare, tensiunea inversă de pe bobină poate crește până la o valoare cunoscută, de exemplu 24 V, iar curentul scade mult mai repede, deci releul revine aproape la fel de repede ca fără diodă. Tranzistorul trebuie să suporte atunci tensiunea de alimentare plus tensiunea Zener.",
      "Pentru a atrage armătura peste întrefier este necesară o forță magnetică mult mai mare decât pentru a o menține atrasă. Releul trebuie să acționeze la cel mult 70 până la 80 % din tensiunea nominală, dar, odată acționat, rămâne de obicei atras până când tensiunea scade la circa 30 până la 40 % din aceasta. Tensiunea de menținere este deci mult mai mică decât tensiunea de acționare. Unele circuite de comandă aplică tensiunea nominală timp de 50 până la 100 ms, apoi o reduc la circa jumătate, prin PWM (modulație în lățime a impulsurilor) sau printr-o rezistență în serie. Puterea bobinei variază cu pătratul tensiunii, deci la jumătate din tensiune puterea consumată și căldura degajată scad cu circa 75 %.",
    ],
    types: [
      {
        name: "Releu de uz general pentru circuit imprimat",
        text: "Este releul obișnuit, cu dimensiunile de circa 19 × 15 × 15 mm, cu bobine de 5 până la 24 V și contacte de 5 până la 16 A la 250 V c.a. Se folosește la electrocasnice, termostate și modulele pentru amatori.",
      },
      {
        name: "Releu auto",
        text: "Are bobina de 12 V sau 24 V și contacte de 20 până la 70 A la 14 V c.c., în carcasă cu fișe sau pentru montare pe placă. La releele ISO mini, bornele 85 și 86 sunt ale bobinei, 30 este comunul, 87 contactul ND și 87a contactul NÎ. Releele auto sunt construite pentru temperaturi de −40 °C până la 125 °C și pentru vibrații.",
      },
      {
        name: "Releu de semnal și releu reed",
        text: "Sunt relee mici, cu contacte aurite pentru curenți între 10 µA și 1 A și bobine de 50 până la 150 mW. Releul reed are un contact reed montat în interiorul bobinei: acționează în circa 0,5 ms și rezistă la 10⁸ până la 10⁹ acționări la sarcină mică.",
      },
      {
        name: "Releu bistabil",
        text: "Un magnet permanent menține armătura în oricare dintre cele două poziții. Un impuls de 10 până la 50 ms schimbă starea, după care bobina nu mai consumă energie. Se folosește în aparatele alimentate de la baterie și în contoarele de energie electrică. După o întrerupere a alimentării, releul rămâne în starea în care se afla.",
      },
      {
        name: "Releu static (SSR)",
        text: "Releul static (solid-state relay) conține un LED care, prin cuplaj optic, comandă elementul de comutație: un triac, o pereche de tiristoare montate în antiparalel sau o pereche de tranzistoare MOSFET. Nu are piese mobile și nu face zgomot, iar lipsa contactelor elimină vibrația și uzura acestora. Variantele de curent alternativ cu comutare la trecerea prin zero intră în conducție numai când tensiunea rețelei este aproape de 0 V, ceea ce reduce vârful de curent la conectare și perturbațiile. Variantele cu triac sau cu tiristoare au în conducție o cădere de tensiune de 1 până la 1,6 V, deci la 10 A disipă 10 până la 16 W și se montează pe radiator. În starea blocată au un curent de scurgere de câțiva mA.",
      },
      {
        name: "Contactor",
        text: "Este un releu de putere mare pentru motoare și rezistențe de încălzire, cu curenți de la 10 A la sute de amperi, de obicei trifazat. Are camere de stingere care alungesc și răcesc arcul electric. Se montează pe șină DIN, în tabloul electric.",
      },
    ],
    uses: [
      {
        title: "Comanda sarcinilor de rețea de la un microcontroler",
        text: "Un tranzistor comandă bobina, iar contactele comută sarcina alimentată la 230 V. Releul asigură izolarea galvanică, astfel încât partea de joasă tensiune poate fi atinsă fără pericol.",
        example: "O bobină de 5 V cu rezistența de 70 Ω consumă 71 mA printr-un tranzistor NPN mic și comută un boiler de 2 kW, care consumă 8,7 A.",
      },
      {
        title: "Claxonul, farurile și ventilatoarele autoturismului",
        text: "Comutatorul de pe bord sau unitatea de comandă conduce doar curentul bobinei. Conductoarele groase urmează drumul cel mai scurt, de la baterie prin contactele releului până la consumator.",
        example: "Un ventilator de radiator de 20 A este comutat de un releu de 30 A, a cărui bobină consumă 150 mA la 12 V.",
      },
      {
        title: "Izolare galvanică",
        text: "Contactele și bobina nu au niciun conductor comun, astfel încât buclele de masă și tensiunile periculoase rămân în circuitul lor. Un releu de calitate pentru circuit imprimat rezistă la 4 până la 5 kV între bobină și contacte.",
      },
      {
        title: "Ieșiri de alarmă și de stare",
        text: "Un contact liber de potențial, adică fără tensiune proprie, semnalizează unui alt sistem producerea unui eveniment. Sistemul care primește semnalul își furnizează propria tensiune, de orice valoare până la tensiunea nominală a contactului.",
        example: "O centrală de detecție a incendiilor închide un contact ND legat la o intrare de 24 V a sistemului de automatizare a clădirii.",
      },
      {
        title: "Oprire sigură la defect",
        text: "Dacă sarcina este legată pe contactul ND, la o cădere a tensiunii de comandă sau la un reset releul revine și sarcina se oprește. La proiectare se alege contactul ND sau NÎ astfel încât starea fără alimentare să fie starea sigură.",
      },
      {
        title: "Comutarea semnalelor în echipamentele de test și măsură",
        text: "Releele de semnal și releele reed dirijează semnalele între aparatele de măsură și dispozitivul testat. Rezistența în starea închisă, de circa 0,1 Ω, și cea în starea deschisă, de peste 10⁹ Ω, sunt mai bune decât la majoritatea comutatoarelor cu semiconductoare.",
        example: "Un tester de final de linie conectează 64 de puncte de test la un singur multimetru printr-o matrice de relee reed.",
      },
    ],
    properties: [
      {
        title: "Curentul de pornire poate suda contactele",
        text: "La pornire, un driver de LED sau o sursă în comutație își încarcă condensatorul de intrare cu vârfuri de curent de 50 până la 100 A, care durează câteva sute de microsecunde. Un releu de 10 A care se închide pe un astfel de vârf, în timp ce contactele vibrează, se poate suda și nu se mai deschide.",
      },
      {
        title: "Arcul electric trebuie atenuat",
        text: "Deschiderea unei sarcini inductive, de exemplu bobina unui contactor sau o electrovalvă, produce un arc electric și perturbații. În curent alternativ se montează pe contacte un circuit RC de stingere (snubber) de circa 100 Ω și 100 nF, iar în curent continuu se montează pe sarcină o diodă sau un varistor. Astfel arcul durează mai puțin, iar durata de viață a contactelor crește de câteva ori.",
      },
      {
        title: "Releele de putere cer un curent minim",
        text: "Contactele de putere din aliaj de argint ale unui releu de 10 A au nevoie, după foaia de catalog, de un curent minim de ordinul a 10 ... 100 mA la cel puțin 5 V pentru a rămâne curate. Un semnal de senzor de 1 mA comutat cu un releu de 10 A funcționează la început, dar după câteva luni contactul nu mai închide sigur.",
      },
      {
        title: "Rezistența bobinei crește cu temperatura",
        text: "Rezistența cuprului crește cu circa 0,4 % pe °C. La 85 °C, bobina are o rezistență cu circa 24 % mai mare decât la 25 °C, deci consumă un curent mai mic și, la o tensiune de alimentare scăzută, releul poate să nu acționeze.",
      },
      {
        title: "Durata de viață mecanică depășește mult durata electrică",
        text: "Un releu obișnuit este garantat pentru 10 milioane de acționări fără sarcină și pentru circa 100 000 la sarcina nominală. Comutarea la jumătate din curentul nominal dublează sau triplează adesea durata de viață electrică.",
      },
    ],
    watch: [
      "Tensiunea sarcinii, alternativă sau continuă, curentul în regim permanent și curentul de pornire, comparate cu valorile nominale pentru acel tip de sarcină",
      "Tensiunea și curentul bobinei și un circuit de comandă cu diodă de descărcare, sau cu diodă și Zener când contează timpul de revenire",
      "Tensiunea de acționare la tensiunea minimă de alimentare și la temperatura maximă a bobinei",
      "Materialul contactelor și curentul minim: aur pentru semnale, aliaj de argint pentru putere",
      "Izolația dintre bobină și contacte și distanțele de conturnare pe placă, atunci când în circuit există tensiune de rețea",
      "Alegerea între releu electromagnetic și releu static, după numărul de comutări, zgomot, căldura degajată și curentul de scurgere în starea blocată",
    ],
  },
  speaker: {
    definition:
      "Difuzorul este un traductor electroacustic care transformă semnalul electric de audiofrecvență în vibrații ale aerului, percepute ca sunet. La difuzorul electrodinamic, o bobină mobilă aflată în câmpul unui magnet permanent deplasează o membrană ușoară înainte și înapoi, în ritmul semnalului. Difuzorul este o sarcină de câțiva ohmi, alimentată de un amplificator, și transformă în sunet doar circa 1 % din puterea electrică primită.",
    how: [
      "Un magnet permanent creează un câmp magnetic radial intens într-un întrefier îngust, de formă inelară. Bobina mobilă, formată din câțiva metri de sârmă subțire de cupru sau de aluminiu înfășurată pe un suport ușor, se află în acest întrefier și este lipită de membrană. Asupra conductorului parcurs de curent acționează forța electromagnetică (forța Laplace), F = B × I × l, astfel încât bobina și membrana se deplasează înainte și înapoi în ritmul semnalului. Suspensia flexibilă de la marginea membranei și centrajul de lângă bobină mențin piesele mobile pe axă și le readuc în poziția de repaus.",
      "Impedanța difuzorului nu este constantă. Un difuzor de 8 Ω măsurat cu ohmmetrul indică circa 6 până la 7 Ω, adică rezistența în curent continuu R_e a bobinei. La frecvența de rezonanță mecanică f_s, unde membrana se mișcă cel mai ușor, impedanța crește de 3 până la 10 ori față de valoarea nominală. Peste f_s, impedanța scade până la un minim apropiat de valoarea nominală, apoi crește din nou la frecvențe înalte, din cauza inductanței bobinei. Impedanța nominală este valoarea rotunjită a acestei zone de minim.",
      "Nivelul sonor se exprimă prin sensibilitate, adică nivelul presiunii acustice în dB SPL măsurat la 1 m pentru o putere de intrare de 1 W, de obicei între 80 și 92 dB. Dublarea puterii crește nivelul cu numai 3 dB, iar dublarea tensiunii îl crește cu 6 dB, deoarece puterea crește de patru ori. În câmp liber, nivelul scade cu 6 dB la fiecare dublare a distanței. Fața din spate a membranei radiază o undă în opoziție de fază. La frecvențe joase, această undă ocolește difuzorul și anulează unda din față, de aceea un difuzor fără incintă aproape nu redă frecvențele joase. O incintă acustică închisă sau un panou separă cele două unde.",
    ],
    types: [
      {
        name: "De bandă largă",
        text: "Este un singur difuzor, cu diametrul de 30 până la 130 mm, care acoperă cea mai mare parte a benzii audio, de la câteva sute de Hz până la 10 kHz sau mai mult. Este simplu și nu necesită filtru separator. Se folosește în aparate de radio, interfoane, televizoare și aparatele cu mesaje vocale.",
      },
      {
        name: "Woofer și subwoofer",
        text: "Are o membrană mare și grea, cu diametrul de 130 până la 400 mm, o cursă mare și frecvența de rezonanță între 20 și 60 Hz. Deplasează un volum mare de aer pentru frecvențele joase, dar din cauza masei mari redă slab frecvențele de peste câțiva kHz.",
      },
      {
        name: "Tweeter",
        text: "Are o membrană mică în formă de dom, de 19 până la 28 mm, ușoară și rigidă, pentru frecvențe de la circa 2 kHz până la 20 kHz și peste. Nu trebuie să primească frecvențe joase, deoarece acestea cer o deplasare mare a membranei, scot bobina mică din întrefier și o pot arde.",
      },
      {
        name: "Microdifuzor",
        text: "Este un difuzor dreptunghiular, cu dimensiuni de circa 8 până la 20 mm, folosit în telefoane, laptopuri și căști intraauriculare. Are puterea nominală de 0,5 până la 1 W, frecvența de rezonanță în jur de 700 Hz până la 1 kHz și este comandat de un amplificator dedicat, cu protecție.",
      },
      {
        name: "Buzzer electromagnetic",
        text: "O bobină atrage un disc subțire de oțel cu o frecvență de circa 2 până la 4 kHz. Funcționează la 3 până la 12 V, consumă 20 până la 80 mA și produce un sunet puternic pe frecvența proprie. Buzzerul activ are oscilator propriu și sună la alimentarea în curent continuu, iar cel pasiv trebuie comandat cu un semnal dreptunghiular.",
      },
      {
        name: "Buzzer și traductor piezoelectric",
        text: "Un disc ceramic lipit pe o plăcuță metalică se îndoaie atunci când i se aplică o tensiune. Electric, este un condensator de 10 până la 50 nF, nu o bobină, și consumă mult sub 1 mA. Sunetul este puternic în apropierea frecvenței de rezonanță, de 2 până la 4 kHz. Variantele ultrasonice, de 40 kHz, pot atât să emită, cât și să recepționeze.",
      },
    ],
    uses: [
      {
        title: "Redarea muzicii și a vorbirii",
        text: "Un amplificator alimentează unul sau mai multe difuzoare montate într-o incintă acustică. În sistemele cu două sau trei căi, fiecare difuzor redă doar o parte a benzii, deci poate fi construit ușor sau mare, după rolul lui.",
        example: "O boxă de raft cu două căi: woofer de 130 mm și tweeter de 25 mm, cu frecvența de separare de circa 2,5 kHz.",
      },
      {
        title: "Împărțirea benzii cu un filtru separator",
        text: "Filtrul separator (crossover) pasiv este format din bobine și condensatoare: un condensator în serie oprește frecvențele joase spre tweeter, iar o bobină în serie oprește frecvențele înalte spre woofer. Valorile componentelor depind de impedanța difuzoarelor.",
        example: "Filtru trece-sus de ordinul întâi pentru un tweeter de 8 Ω, la 3 kHz: C = 1 / (2π × 3000 × 8) = 6,6 µF.",
      },
      {
        title: "Mesaje vocale și semnale sonore în aparate",
        text: "Un difuzor mic, alimentat de un amplificator în clasă D, redă mesaje vocale sau tonuri memorate de un microcontroler. Amplificatorul în clasă D comută la câteva sute de kHz și are un randament de circa 85 până la 90 %, deci se încălzește puțin și este potrivit pentru alimentarea de la baterie.",
        example: "Un amplificator integrat în clasă D de 3 W, alimentat la 5 V, comandă un difuzor de 4 Ω cu diametrul de 40 mm într-un senzor de parcare.",
      },
      {
        title: "Alarme și avertizări",
        text: "Un buzzer produce un sunet puternic cu o putere foarte mică, pe o singură frecvență, apropiată de domeniul în care urechea este cea mai sensibilă. O sirenă folosește un difuzor cu pâlnie și variază continuu frecvența, ca să se audă peste zgomotul ambiant.",
        example: "Un buzzer piezoelectric de 12 mm, comandat cu un semnal dreptunghiular de 3 V la 4 kHz, produce circa 70 dB la 10 cm și consumă sub 1 mA.",
      },
      {
        title: "Măsurarea distanței și a nivelului cu ultrasunete",
        text: "Un traductor piezoelectric de 40 kHz emite un tren scurt de impulsuri și recepționează apoi ecoul. Viteza sunetului în aer este de circa 343 m/s, deci din timpul de întârziere se calculează distanța.",
        example: "Un ecou primit după 5,8 ms corespunde unei distanțe de 343 × 0,0058 / 2 = 1,0 m.",
      },
      {
        title: "Semnal sonor de avertizare a pietonilor la autovehiculele electrice",
        text: "Un autovehicul electric este aproape silențios la viteză mică, de aceea un difuzor montat în spatele barei de protecție emite un sunet până la circa 20 km/h. Regulamentul ONU nr. 138, aplicat în Uniunea Europeană, cere circa 50 dB(A) la 10 km/h și 56 dB(A) la 20 km/h, măsurați cu microfoane aflate la 2 m.",
      },
    ],
    properties: [
      {
        title: "Aproape toată puterea se transformă în căldură",
        text: "Randamentul unui difuzor este de circa 0,3 până la 2 %. O sensibilitate de 92 dB la 1 W și 1 m corespunde unui randament de circa 1 %, iar una de 88 dB unui randament de circa 0,4 %. Din 10 W furnizați de amplificator, circa 9,9 W încălzesc bobina mobilă, iar această încălzire limitează puterea nominală.",
      },
      {
        title: "Un sunet de două ori mai tare cere o putere de zece ori mai mare",
        text: "Urechea percepe o creștere de 10 dB ca pe o dublare aproximativă a tăriei sonore, iar 10 dB în plus înseamnă o putere de 10 ori mai mare. Trecerea de la 1 W la 2 W aduce doar 3 dB, o diferență abia sesizabilă.",
      },
      {
        title: "Nu suportă curent continuu",
        text: "Curentul continuu deplasează membrana într-o parte și încălzește permanent bobina, fără să producă sunet. În curent continuu contează doar rezistența bobinei, de circa 6,5 Ω la un difuzor de 8 Ω, deci o tensiune continuă de 5 V produce circa 3,8 W transformați integral în căldură. Un amplificator defect, cu tensiune continuă la ieșire, poate arde difuzorul în câteva secunde.",
      },
      {
        title: "Funcționează și ca generator",
        text: "Deplasarea membranei cu mâna sau de către undele sonore induce o tensiune în bobină. Difuzorul poate funcționa astfel ca un microfon rudimentar, iar interfoanele vechi foloseau aceeași piesă în ambele roluri.",
      },
      {
        title: "Incinta contează la fel de mult ca difuzorul",
        text: "Aerul dintr-o incintă închisă se comportă ca un arc suplimentar și ridică frecvența de rezonanță. Același difuzor redă frecvențe joase adânci într-o incintă de 20 l și aproape deloc într-una de 1 l.",
      },
    ],
    watch: [
      "Impedanța nominală, comparată cu impedanța minimă de sarcină acceptată de amplificator",
      "Sensibilitatea și puterea nominală, luate împreună, pentru nivelul sonor necesar la distanța de ascultare",
      "Frecvența de rezonanță și dimensiunea difuzorului, comparate cu cea mai joasă frecvență care trebuie redată",
      "O incintă acustică sau o montare etanșă, niciodată un difuzor liber",
      "Pentru semnale sonore simple, un buzzer: activ pentru un singur ton alimentat în curent continuu, pasiv sau piezoelectric pentru melodii",
    ],
  },
  motor: {
    definition:
      "Motorul electric este o mașină electrică ce transformă energia electrică în energie mecanică de rotație, cu puterea mecanică P = M × ω, unde M este cuplul, iar ω viteza unghiulară. La motorul de curent continuu cu perii, turația este aproape proporțională cu tensiunea, iar cuplul cu curentul, de aceea acesta este motorul cel mai ușor de comandat. Aceeași mașină poate funcționa și ca generator. Din punct de vedere electric, motorul se modelează printr-o rezistență și o inductanță în serie cu o sursă de tensiune, tensiunea contraelectromotoare.",
    how: [
      "Magneții permanenți fixați pe carcasă, care formează statorul, creează un câmp magnetic prin rotor. Rotorul, numit și indus, are bobine înfășurate pe un miez de fier, iar asupra conductoarelor parcurse de curent aflate în câmp acționează forța electromagnetică (forța Laplace), F = B × I × l, care produce un cuplu în jurul axului. Pentru ca acest cuplu să-și păstreze sensul în timpul rotației, colectorul, un inel de lamele de cupru montat pe ax, inversează curentul în fiecare bobină la unghiul potrivit. Două perii de grafit apasă pe colector și aduc curentul în bobine. Cuplul este proporțional cu curentul: M = k_t × I, unde k_t este constanta de cuplu.",
      "În timpul rotației, bobinele indusului taie liniile câmpului magnetic, deci în ele se induce o tensiune contraelectromotoare proporțională cu viteza: E = k_e × ω. În unități SI, constantele k_e și k_t au aceeași valoare numerică. Pentru sursa de alimentare, motorul respectă relația U = R × I + E. La pornire E este zero, deci motorul consumă curentul de pornire U / R, numit și curent de blocare, adesea de 5 până la 10 ori mai mare decât curentul de funcționare. Pe măsură ce motorul accelerează, E crește, iar curentul scade până când cuplul motorului devine egal cu cuplul sarcinii. În gol, viteza se apropie de ω_0 = U / k_e, de aceea turația este determinată de tensiune.",
      "Din aceste relații rezultă că turația scade liniar cu cuplul, de la turația de mers în gol, la cuplu nul, până la zero, la cuplul de blocare. Puterea mecanică este maximă la jumătate din cuplul de blocare, dar în acest punct randamentul este de cel mult 50 %, deoarece pierderile în cupru, R × I², cresc cu pătratul curentului. Motoarele mici au randamentul maxim, de 50 până la 80 %, la circa 10 până la 20 % din cuplul de blocare. De exemplu, un motor de 12 V cu R = 2 Ω și k = 0,01 N·m/A are curentul de blocare de 6 A și cuplul de blocare de 0,06 N·m, iar în gol se rotește cu circa 1200 rad/s, adică 11 500 rot/min.",
    ],
    types: [
      {
        name: "De curent continuu cu perii",
        text: "Are magneții pe carcasă, colector și perii. Poate fi alimentat de la o baterie și comandat cu un singur tranzistor, iar prețul variază de la câțiva cenți la câțiva euro. Periile se uzează, după câteva sute de ore la motoarele ieftine de jucării și după câteva mii de ore la motoarele industriale de calitate, iar scânteile lor generează perturbații electrice.",
      },
      {
        name: "De curent continuu fără perii (BLDC)",
        text: "La motorul fără perii (brushless DC), magneții se află pe rotor, iar bobinele trifazate sunt fixate în stator. Comutația este făcută de un circuit electronic de comandă, care determină poziția rotorului cu senzori Hall sau din tensiunea contraelectromotoare. Nu are perii care să se uzeze, are un randament de 80 până la 90 % și o durată de viață de zeci de mii de ore. Se folosește la ventilatoare, drone, scule electrice și pompe.",
      },
      {
        name: "Motor pas cu pas",
        text: "Se rotește cu un unghi fix, de obicei 1,8°, adică 200 de pași pe rotație, de fiecare dată când circuitul de comandă schimbă curentul în cele două faze. Își menține poziția fără senzor, atât timp cât cuplul sarcinii rămâne sub cuplul motorului. Consumă curent și atunci când stă pe loc, de obicei curentul nominal sau o fracțiune din acesta, iar cuplul lui scade repede peste câteva sute de rot/min.",
      },
      {
        name: "Servomotor",
        text: "Este un motor prevăzut cu un senzor de poziție și cu un regulator care corectează eroarea de poziție. Un servomotor de modelism primește la fiecare 20 ms un impuls cu durata de 1 până la 2 ms și își rotește brațul la unghiul corespunzător, într-un domeniu de circa 180°. Servomotoarele industriale folosesc traductoare de poziție (encodere) cu mii de impulsuri pe rotație.",
      },
      {
        name: "Motoare fără miez și motoare de vibrații",
        text: "Rotorul fără miez este o înfășurare de cupru autoportantă, fără fier, cu inerție foarte mică, răspuns rapid și fără cuplu de agățare. Motorul de vibrații rotește o masă excentrică, iar actuatorul rezonant liniar (LRA) deplasează o masă înainte și înapoi la circa 150 până la 200 Hz. Ambele produc vibrația din telefoane și din manetele de jocuri.",
      },
      {
        name: "Motor asincron de curent alternativ",
        text: "Este prezentat pentru comparație. Statorul alimentat de la rețea creează un câmp magnetic învârtitor, care induce curenți într-un rotor în colivie, fără perii. Turația depinde de frecvența rețelei și este puțin sub 3000 rot/min sau 1500 rot/min la 50 Hz. Motorul asincron este robust și ieftin de la sute de wați în sus, este motorul obișnuit în industrie, iar turația lui se reglează cu convertizoare de frecvență.",
      },
    ],
    uses: [
      {
        title: "Ventilatoare și pompe",
        text: "Cuplul rezistent al acestor sarcini crește cu turația, deci motorul ajunge singur la o turație stabilă. Ventilatoarele de calculator și pompele de combustibil ale autoturismelor folosesc în prezent mai ales motoare BLDC, datorită duratei lor mari de viață.",
        example: "Un ventilator de calculator de 120 mm: 12 V, circa 0,15 A, 1200 rot/min, cu turația reglată printr-un semnal PWM de 25 kHz.",
      },
      {
        title: "Reglarea turației prin PWM",
        text: "Un tranzistor conectează și deconectează tensiunea de alimentare de mii de ori pe secundă, prin modulație în lățime a impulsurilor (PWM). Inductanța înfășurării netezește curentul, iar motorul răspunde la valoarea medie a tensiunii. Peste circa 20 kHz, comutarea nu mai produce zgomot audibil.",
        example: "O tensiune de 12 V cu factorul de umplere de 50 % acționează ca o tensiune de circa 6 V și dă circa jumătate din turația de mers în gol.",
      },
      {
        title: "Schimbarea sensului cu o punte H",
        text: "Puntea H are patru comutatoare care conectează motorul la alimentare într-un sens sau în celălalt. Închiderea simultană a celor două comutatoare de jos scurtcircuitează bornele motorului: tensiunea contraelectromotoare produce prin acest scurtcircuit un curent care frânează motorul. Închiderea simultană a celor două comutatoare de pe aceeași ramură, cel de sus și cel de jos, scurtcircuitează însă sursa, de aceea circuitele de comandă introduc un timp mort între comutări.",
      },
      {
        title: "Electronica de caroserie a autoturismelor",
        text: "Geamurile, scaunele, oglinzile, ștergătoarele și încuietorile sunt acționate de motoare cu perii cu reductor, alimentate la 12 V. Unitatea de comandă detectează o mână prinsă după creșterea curentului sau scăderea turației și inversează sensul de rotație.",
        example: "Un motor de macara de geam consumă circa 5 A în funcționare și poate ajunge la 20 până la 30 A la blocare, la capătul cursei.",
      },
      {
        title: "Poziționare precisă",
        text: "Motoarele pas cu pas deplasează capetele imprimantelor, axele imprimantelor 3D și obiectivele aparatelor foto prin numărarea pașilor, fără buclă de reacție. Circuitele de comandă cu micropășire împart fiecare pas în până la 256 de micropași, pentru o mișcare lină.",
        example: "Pas de 1,8°, 16 micropași și un șurub cu pasul de 8 mm: 3200 de micropași pe rotație, adică 2,5 µm pe micropas.",
      },
      {
        title: "Drone și roboți",
        text: "Dronele folosesc motoare BLDC, deoarece acestea au cea mai mare putere raportată la masă. Roboții mici folosesc motoare cu perii cu reductor și encoder, iar controlerul reglează turația în buclă închisă.",
        example: "O dronă de 250 mm are patru motoare BLDC de circa 30 g, fiecare consumând până la 20 A de la un acumulator LiPo cu 4 celule, de 14,8 V.",
      },
      {
        title: "Răspuns haptic",
        text: "Un motor de vibrații sau un actuator LRA semnalizează utilizatorului, fără sunet, apăsarea unei taste sau sosirea unui mesaj. Consumă 50 până la 100 mA timp de 20 ms până la câteva sute de milisecunde.",
      },
    ],
    properties: [
      {
        title: "Fiecare pornire este un scurtcircuit",
        text: "În repaus nu există tensiune contraelectromotoare, deci curentul este limitat numai de rezistența înfășurării. Un motor care consumă 0,5 A în funcționare poate consuma 4 A în primele zeci de milisecunde, suficient pentru a reseta un microcontroler alimentat de la aceeași sursă.",
      },
      {
        title: "Curentul motorului are nevoie de o cale de descărcare",
        text: "Înfășurarea motorului este o inductanță. La blocarea tranzistorului, curentul trebuie să se închidă pe un alt drum, altfel tensiunea crește suficient pentru a distruge tranzistorul. Acest drum este asigurat de o diodă de descărcare (flyback) sau de diodele interne ale tranzistoarelor dintr-o punte H.",
      },
      {
        title: "Motorul funcționează și ca generator",
        text: "Când motorul este antrenat de sarcină, de exemplu de un autovehicul care coboară o pantă sau de o roată grea care încetinește, el debitează curent înapoi în sursă. Acest regim se numește frânare recuperativă. Într-un circuit mic, cu sursa protejată de o diodă serie, energia recuperată poate ridica tensiunea de alimentare peste valoarea admisă.",
      },
      {
        title: "Periile produc perturbații radio",
        text: "La fiecare comutație, curentul unei bobine se întrerupe și apare o mică scânteie, care produce perturbații până la sute de MHz. Un condensator de 100 nF montat între bornele motorului și, la autovehicule, încă două condensatoare între borne și carcasă împiedică ajungerea acestor perturbații în receptorul radio.",
      },
      {
        title: "Reductorul micșorează turația și mărește cuplul",
        text: "Motoarele mici sunt rapide și au cuplu mic, cu turații de 5 000 până la 20 000 rot/min. Un reductor cu raportul 100:1 micșorează turația de 100 de ori și mărește cuplul de până la 100 de ori, din care se pierd 10 până la 40 % în angrenaje. Un reductor melcat cu raportul de peste circa 30:1 nu poate fi, de obicei, rotit dinspre ieșire, deci menține sarcina și fără alimentare.",
      },
      {
        title: "Limita este dată de încălzire, nu de tensiune",
        text: "Pierderile în cupru cresc cu I², deci un motor încărcat la dublul cuplului nominal se încălzește de patru ori mai repede. Un motor blocat transformă integral în căldură puterea primită și își poate arde înfășurarea în câteva secunde sau minute.",
      },
    ],
    watch: [
      "Tipul de motor potrivit aplicației: cu perii pentru reglarea simplă a turației, BLDC pentru durată mare de viață, pas cu pas pentru poziționare fără reacție, servomotor pentru un unghi impus",
      "Cuplul și turația cerute de sarcină, cu punctul de funcționare la circa 15 până la 25 % din cuplul de blocare",
      "Curentul de blocare, nu numai curentul de funcționare, la dimensionarea circuitului de comandă, a sursei și a siguranței",
      "Calea de descărcare a curentului inductiv, condensatoarele antiperturbații și o alimentare separată de partea logică",
      "Raportul de reducere, cuplul maxim admis de reductor și regimul de funcționare, continuu sau de scurtă durată",
    ],
  },
};
