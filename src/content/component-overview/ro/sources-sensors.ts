import type { OverviewRo } from "./types";

export const sourcesSensorsRo: Record<string, OverviewRo> = {
  battery: {
    definition:
      "Bateria electrică este o sursă electrochimică de energie, formată din unul sau mai multe elemente galvanice legate între ele, care transformă energia chimică stocată în energie electrică printr-o reacție de oxidoreducere. Tensiunea unui element depinde de perechea de materiale din care este construit: 1,5 V la elementul alcalin, 1,2 V la elementul NiMH (nichel-hidrură metalică) și 3,6 până la 3,7 V la elementul Li-ion (litiu-ion). Spre deosebire de o sursă alimentată de la rețea, bateria este autonomă, dar energia ei este limitată, iar tensiunea la borne scade pe măsură ce se descarcă.",
    how: [
      "Un element galvanic are un electrod negativ (anodul, în timpul descărcării), un electrod pozitiv (catodul), un electrolit prin care circulă ionii și un separator poros care împiedică atingerea electrozilor. Materialul anodului cedează electroni, care ajung la catod prin circuitul exterior, iar circuitul se închide în interiorul elementului prin deplasarea ionilor în electrolit. Tensiunea elementului este diferența dintre potențialele electrochimice ale celor două materiale: perechea zinc și dioxid de mangan dă 1,5 V, perechea grafit și oxid metalic de litiu circa 3,7 V. Capacitatea, exprimată în Ah sau mAh, depinde de cantitatea de material activ, de aceea un element mai mare, cu aceeași chimie, are o capacitate mai mare, dar aceeași tensiune.",
      "Tensiunea nu rămâne constantă în timpul descărcării. La elementul alcalin, ea scade aproape liniar de la 1,55 V la 0,9 V. La elementul Li-ion, scade repede de la 4,2 V până la un palier lung, situat între 3,6 V și 3,7 V, apoi coboară brusc sub circa 3,4 V. Elementul LiFePO4 (litiu-fier-fosfat) rămâne în jurul valorii de 3,2 V pe aproape toată durata descărcării. Fiecare element are și o rezistență internă, astfel încât în sarcină tensiunea la borne scade cu I × R_i și revine după întreruperea curentului. La curenți mari și la temperaturi scăzute, ionii se deplasează mai greu și capacitatea utilizabilă scade: un acumulator cu plumb de 12 V și 7 Ah furnizează circa 60 % din capacitatea nominală dacă este descărcat într-o oră, iar un element Li-ion la −20 °C furnizează aproximativ 60 % din capacitatea pe care o are la temperatura camerei.",
      "La elementele secundare, numite acumulatoare, încărcătorul forțează curentul în sens invers și reacția chimică se desfășoară în sens opus. Elementele Li-ion și LiFePO4 se încarcă la curent constant și apoi la tensiune constantă (metoda CC/CV): mai întâi cu un curent constant, de obicei 0,5C, până când tensiunea elementului ajunge la 4,20 V, respectiv 3,65 V, apoi la tensiune constantă, timp în care curentul scade până la circa 0,05C. Un element Li-ion se degradează peste circa 4,3 V sau sub circa 2,5 V, de aceea orice pachet de acumulatoare are un circuit de protecție sau un sistem de management al bateriei (BMS) care supraveghează fiecare element. Elementele legate în serie trebuie să aibă aceeași stare de încărcare, însă încărcătorul controlează doar tensiunea totală. De aceea, BMS-ul descarcă ușor elementele cele mai încărcate. Operația se numește echilibrarea elementelor.",
    ],
    types: [
      {
        name: "Alcaline (pile)",
        text: "Pilele alcaline folosesc zinc și dioxid de mangan, au tensiunea de 1,5 V și o energie specifică de circa 100 până la 150 Wh/kg. Sunt ieftine și se pot păstra 5 până la 10 ani, dar au performanțe slabe la curenți mari și sub −10 °C. Se folosesc în telecomenzi, ceasuri și jucării.",
      },
      {
        name: "Acumulatoare NiMH",
        text: "Au tensiunea nominală de 1,2 V, aceleași dimensiuni ca pilele alcaline și o energie specifică de 60 până la 120 Wh/kg. Rezistența lor internă este mai mică decât a pilelor alcaline, de aceea fac față mai bine consumului din aparatele foto și din motoare. Variantele cu autodescărcare redusă își păstrează sarcina câțiva ani.",
      },
      {
        name: "Acumulatoare Li-ion și LiPo",
        text: "Au tensiunea nominală de 3,6 până la 3,7 V, ajung la 4,2 V când sunt complet încărcate și au o energie specifică de 150 până la 270 Wh/kg, cea mai mare dintre acumulatoare. Se fabrică sub formă de elemente cilindrice, de exemplu 18650 și 21700, sau de elemente plate în folie, numite LiPo (litiu-polimer). Alimentează telefoane, laptopuri, scule electrice și vehicule electrice. Necesită un circuit de protecție și o încărcare controlată.",
      },
      {
        name: "Acumulatoare LiFePO4",
        text: "Elementul litiu-fier-fosfat are tensiunea nominală de 3,2 V și o energie specifică de 90 până la 160 Wh/kg. Stochează mai puțină energie decât elementul Li-ion, dar rezistă la 2000 de cicluri sau mai mult, iar riscul de ambalare termică este mult mai mic. Patru elemente în serie dau 12,8 V și pot înlocui direct un acumulator cu plumb de 12 V.",
      },
      {
        name: "Pile cu litiu: pastile și Li-SOCl2",
        text: "Pilele pastilă, de exemplu CR2032, au 3 V și circa 220 până la 240 mAh, dar rezistența lor internă este mare, de ordinul zecilor de ohmi, așa că în regim continuu furnizează doar câțiva mA. Pilele litiu-clorură de tionil (Li-SOCl2) au 3,6 V, circa 500 Wh/kg, o autodescărcare sub 1 % pe an și funcționează de la −55 °C. Ambele tipuri sunt destinate consumatorilor de ordinul µA care trebuie să funcționeze ani de zile.",
      },
      {
        name: "Acumulatoare cu plumb",
        text: "Au 2 V pe element, deci 12 V din șase elemente (12,6 până la 12,8 V în stare complet încărcată), și doar 30 până la 40 Wh/kg. Sunt grele, dar ieftine, ușor de încărcat și pot furniza sute de amperi. Variantele etanșe AGM nu necesită întreținere. Se folosesc la pornirea autovehiculelor, în UPS-uri și în centralele de alarmă.",
      },
    ],
    uses: [
      {
        title: "Alimentarea aparatelor portabile",
        text: "Majoritatea telefoanelor și a aparatelor portabile sunt alimentate de un singur element Li-ion. Un convertor c.c.-c.c. produce tensiunile de 1,8 V, 3,3 V și celelalte tensiuni necesare, astfel încât circuitele funcționează normal în timp ce tensiunea elementului scade de la 4,2 V la circa 3,4 V.",
        example: "Un element de telefon de 5000 mAh la 3,85 V stochează 19 Wh. La un consum mediu de 1 W asigură o autonomie de circa 19 h.",
      },
      {
        title: "Menținerea ceasului de timp real",
        text: "Când alimentarea principală este întreruptă, o pilă pastilă alimentează circuitul de ceas și câțiva octeți de memorie. Consumul este de ordinul µA, așa că pila durează ani de zile. La consumuri sub circa 1 µA, durata de funcționare este limitată de durata de păstrare a pilei, de circa 10 ani, nu de capacitatea ei.",
        example: "O pilă CR2032 de 225 mAh la 3 µA: 75 000 h, adică circa 8,5 ani.",
      },
      {
        title: "Pornirea motorului termic",
        text: "Demarorul consumă sute de amperi timp de câteva secunde. Acumulatorul cu plumb de 12 V poate furniza acest curent pentru că rezistența lui internă este de doar câțiva mΩ. În timpul pornirii, tensiunea lui scade la circa 10 până la 11 V, iar electronica autovehiculului trebuie să funcționeze și la această tensiune.",
        example: "Un curent de pornire de 300 A printr-o rezistență internă de 5 mΩ produce o cădere de tensiune de 1,5 V, iar tensiunea la borne scade de la 12,6 V la circa 11 V.",
      },
      {
        title: "Alimentarea de rezervă la căderea rețelei",
        text: "Un UPS menține în funcțiune calculatoarele și centralele de alarmă câteva minute, suficient pentru salvarea datelor sau pentru pornirea unui generator. UPS-ul folosește acumulatoare cu plumb etanșe sau LiFePO4, menținute permanent încărcate, iar un invertor produce din tensiunea lor 230 V alternativ.",
        example: "Un acumulator de 12 V și 7 Ah stochează 84 Wh. O sarcină de 300 W alimentată printr-un invertor cu randamentul de 85 % consumă din acumulator circa 29 A, curent la care acumulatorul cu plumb furnizează mai puțin de jumătate din energia nominală, deci autonomia este de circa 5 până la 7 min.",
      },
      {
        title: "Alimentarea unui senzor timp de zece ani",
        text: "Contoarele de apă și de gaze stau aproape tot timpul în starea de repaus și se activează doar pentru a măsura și a transmite datele. O pilă cu litiu cu autodescărcare foarte mică le alimentează pe toată durata de viață, fără înlocuire.",
        example: "O pilă Li-SOCl2 de mărime C, de circa 8 Ah, permite pe durata a 12 ani (105 000 h) un consum mediu de circa 75 µA.",
      },
      {
        title: "Propulsia vehiculelor electrice",
        text: "Mii de elemente Li-ion sau LiFePO4, legate în serie și în paralel, formează o baterie de 400 V sau 800 V. BMS-ul măsoară fiecare grup de elemente, le echilibrează și comandă răcirea, deoarece bateria trebuie menținută între circa 15 °C și 40 °C pentru a avea o durată de viață lungă.",
        example: "96 de grupuri de elemente în serie, a câte 3,7 V, dau 355 V. O baterie de 60 kWh, la un consum de 150 Wh/km, asigură o autonomie de circa 400 km.",
      },
    ],
    properties: [
      {
        title: "Capacitatea în mAh nu este energie",
        text: "Energia stocată este produsul dintre capacitate și tensiune. Un acumulator NiMH de tip AA, de 2500 mAh la 1,2 V, stochează 3 Wh, iar un element Li-ion 18650 de 3000 mAh la 3,6 V stochează 10,8 Wh, de peste trei ori mai mult.",
      },
      {
        title: "O baterie descărcată poate părea încărcată",
        text: "Fără sarcină, un element alcalin aproape descărcat poate indica încă 1,3 V pe multimetru, deoarece multimetrul absoarbe un curent neglijabil și pe rezistența internă nu apare nicio cădere de tensiune. La un curent de 500 mA, tensiunea lui scade sub 1 V. De aceea, starea unei baterii se verifică în sarcină.",
      },
      {
        title: "Tensiunea nu indică starea de încărcare la toate tipurile de elemente",
        text: "Tensiunea unui element LiFePO4 variază cu doar circa 0,1 V între 20 % și 80 % din starea de încărcare. Indicatorul de încărcare trebuie deci să contorizeze sarcina electrică intrată și ieșită, în coulombi, în loc să măsoare tensiunea.",
      },
      {
        title: "Elementele cu litiu pot intra în ambalare termică",
        text: "Peste circa 150 °C, atinse în urma unui scurtcircuit, a unei supraîncărcări sau a unei deformări mecanice, separatorul se topește și electrozii reacționează direct între ei. Elementul se încălzește singur peste 600 °C, eliberează gaze inflamabile și poate aprinde elementele vecine. Reacția nu are nevoie de oxigen din aer, așa că nu poate fi oprită prin acoperirea elementului.",
      },
      {
        title: "Supercondensatorul nu este o baterie",
        text: "Supercondensatorul stochează doar 5 până la 10 Wh/kg, de circa 30 de ori mai puțin decât un element Li-ion, iar tensiunea lui scade liniar până la zero în timpul descărcării. În schimb, furnizează pe kilogram o putere de circa 10 ori mai mare, se încarcă în câteva secunde și rezistă la 500 000 de cicluri. Este potrivit pentru impulsuri de curent și întreruperi scurte, nu pentru o alimentare de ore întregi.",
      },
    ],
    watch: [
      "Tipul elementului și domeniul de tensiune: circuitul trebuie să funcționeze de la tensiunea de încărcare completă până la tensiunea de final de descărcare",
      "Capacitatea la curentul de lucru și la temperatura minimă de funcționare, nu valoarea de pe etichetă",
      "Curentul de vârf, raportat la rezistența internă",
      "Autodescărcarea și durata de păstrare, pentru aparatele care trebuie să funcționeze ani de zile",
      "La elementele cu litiu: un încărcător CC/CV potrivit, încărcarea numai între 0 °C și 45 °C, un circuit de protecție sau un BMS",
      "Dimensiunile, terminalele și suportul, precum și regulile de transport pentru elementele cu litiu",
    ],
  },
  ac: {
    definition:
      "Tensiunea alternativă este o tensiune periodică a cărei polaritate se inversează la fiecare semiperioadă și a cărei valoare medie pe o perioadă este nulă. Cel mai des, ea variază sinusoidal în timp și este caracterizată prin amplitudine, frecvență și fază. Sursa de curent alternativ produce o astfel de tensiune: rețeaua electrică, transformatorul alimentat de la rețea sau generatorul de semnal din laborator. Sub această formă se distribuie energia electrică și tot sub această formă se prezintă semnalele de test cu care se măsoară filtrele, amplificatoarele și alte circuite.",
    how: [
      "Tensiunea sinusoidală are expresia v(t) = V_p × sin(2πft + φ), în care V_p este valoarea de vârf, f este frecvența, în Hz, iar φ este faza, care arată decalajul undei față de o altă undă de referință. Valoarea efectivă este valoarea tensiunii continue care ar degaja în același rezistor, în același timp, aceeași căldură. Pentru o sinusoidă, ea este V_p / √2. Prin urmare, tensiunea rețelei, de 230 V valoare efectivă, are valoarea de vârf de 325 V și variază între −325 V și +325 V, adică 650 V de la vârf la vârf, de 50 de ori pe secundă. Aparatele de măsură și plăcuțele indicatoare dau valoarea efectivă, însă izolația și condensatoarele trebuie să suporte valoarea de vârf.",
      "Rețeaua folosește curentul alternativ pentru că transformatorul îi poate modifica tensiunea cu un randament de circa 98 %, fără piese în mișcare. Pierderile pe linie sunt egale cu I²R, așa că transportul aceleiași puteri la 400 kV în loc de 400 V micșorează curentul de 1000 de ori, iar pierderile de un milion de ori. În centrale, tensiunea este produsă de generatoare sincrone care se rotesc cu turație constantă, ceea ce fixează frecvența la 50 Hz în Europa și la 60 Hz în America de Nord. Rețeaua de distribuție de joasă tensiune este trifazată: are trei tensiuni sinusoidale defazate cu 120°, cu 230 V între fiecare conductor de fază și conductorul de nul și 400 V între două faze.",
      "În laborator, sursa de curent alternativ este generatorul de funcții. Un circuit de sinteză digitală directă (DDS) calculează numeric forma de undă, iar un convertor numeric-analogic (DAC) urmat de un amplificator o generează: sinusoidă, dreptunghi, triunghi sau forme arbitrare, de la µHz până la zeci de MHz. Ieșirea are în serie un rezistor de 50 Ω, adică o impedanță de ieșire de 50 Ω, egală cu impedanța caracteristică a cablului coaxial. Când ieșirea este setată pentru o sarcină de 50 Ω, valoarea afișată este tensiunea pe această sarcină, iar pe o sarcină de impedanță mare tensiunea reală este dublul celei afișate. Nicio sursă reală nu produce o sinusoidă perfectă: tensiunea rețelei are distorsiuni armonice de 2 % până la 5 %, cauzate de consumatorii cu redresor, iar un generator bun are circa 0,1 %.",
    ],
    types: [
      {
        name: "Rețeaua electrică",
        text: "În România și în Uniunea Europeană, rețeaua monofazată are 230 V valoare efectivă și 50 Hz ±1 %, iar rețeaua trifazată are 400 V între faze. Impedanța de ieșire este foarte mică, astfel încât la un scurtcircuit curentul atinge sute sau mii de amperi până la declanșarea siguranței. Rețeaua nu se conectează niciodată direct la o placă de test.",
      },
      {
        name: "Transformatorul de rețea",
        text: "Coboară tensiunea de 230 V la 6 până la 24 V valoare efectivă și separă galvanic ieșirea de rețea. Este primul etaj al unei surse de alimentare liniare și un mijloc sigur de a obține o tensiune alternativă mică pentru experimente.",
      },
      {
        name: "Transformatorul de separație",
        text: "Are raportul de transformare 1:1, deci 230 V la intrare și 230 V la ieșire, iar ieșirea nu are nicio legătură cu pământul. Atingerea unui singur conductor al ieșirii nu mai închide un circuit prin corp spre pământ. Se folosește la depanarea aparatelor alimentate de la rețea și la măsurătorile cu un osciloscop legat la pământ.",
      },
      {
        name: "Generatorul de funcții",
        text: "Produce semnale sinusoidale, dreptunghiulare, triunghiulare, impulsuri și forme arbitrare, are impedanța de ieșire de 50 Ω și furnizează până la 10 V vârf la vârf pe o sarcină de 50 Ω. Este sursa de test pentru filtre, amplificatoare și senzori.",
      },
      {
        name: "Invertorul",
        text: "Produce 230 V alternativ dintr-un acumulator sau dintr-un panou solar, prin comutarea unor tranzistoare. Invertoarele cu sinusoidă pură obțin o undă curată prin modulație în lățime a impulsurilor (PWM) și filtrare. Invertoarele ieftine, cu sinusoidă modificată, produc o undă dreptunghiulară în trepte. Aceasta este acceptabilă pentru becuri și rezistențe de încălzire, dar motoarele și unele surse de alimentare alimentate astfel pot bâzâi sau se pot încălzi.",
      },
    ],
    uses: [
      {
        title: "Transportul și distribuția energiei",
        text: "Transformatoarele ridică tensiunea pentru liniile lungi și o coboară în apropierea consumatorilor. La fiecare transformare, curentul variază invers proporțional cu tensiunea, așa că prin conductoare relativ subțiri se pot transporta puteri mari pe sute de kilometri.",
        example: "O putere de 10 kW la 230 V înseamnă un curent de 43 A. La 20 kV, aceeași putere înseamnă 0,5 A, iar pierderile I²R pe același conductor sunt de circa 7500 de ori mai mici.",
      },
      {
        title: "Acționarea motoarelor",
        text: "Sistemul trifazat produce singur un câmp magnetic învârtitor, așa că motorul asincron nu are nevoie de perii și nici de electronică. Turația lui depinde de frecvența rețelei, iar un convertizor de frecvență modifică turația prin modificarea frecvenței.",
        example: "La un motor cu 4 poli alimentat la 50 Hz, câmpul se rotește cu 1500 rot/min, iar rotorul, în sarcină, cu circa 1450 rot/min.",
      },
      {
        title: "Măsurarea unui filtru sau a unui amplificator",
        text: "La intrarea circuitului se aplică o sinusoidă de o anumită frecvență, iar osciloscopul compară amplitudinea și faza semnalului de ieșire cu cele ale semnalului de intrare. Măsurătoarea repetată la mai multe frecvențe dă caracteristica Bode. Un semnal dreptunghiular arată într-o singură imagine răspunsul la treaptă și oscilațiile amortizate.",
        example: "La un filtru RC trece-jos cu frecvența de tăiere de 1,6 kHz, la 16 kHz semnalul de ieșire este de circa 10 ori mai mic și este defazat în urmă cu circa 84°.",
      },
      {
        title: "Semnalul audio",
        text: "Sunetul este o variație în timp a presiunii aerului, de aceea microfonul produce o tensiune alternativă, iar difuzorul trebuie alimentat cu o tensiune alternativă. Domeniul audio se întinde de la 20 Hz la 20 kHz, iar nivelurile semnalelor se exprimă în valoare efectivă.",
        example: "Nivelul de linie este de circa 1,2 V efectiv (+4 dBu). O putere de 50 W pe 8 Ω corespunde unei tensiuni de 20 V efectiv, adică 28 V la vârf.",
      },
      {
        title: "Încălzirea și încărcarea fără contact",
        text: "O bobină parcursă de un curent alternativ de frecvență mare produce un câmp magnetic variabil. Într-un vas metalic, acest câmp induce curenți turbionari care îl încălzesc. Într-o a doua bobină, de exemplu cea a unui telefon așezat pe un încărcător fără fir, câmpul induce o tensiune care, după redresare, încarcă acumulatorul.",
        example: "Plitele cu inducție lucrează la 20 până la 100 kHz, iar încărcarea fără fir după standardul Qi la circa 100 până la 200 kHz.",
      },
    ],
    properties: [
      {
        title: "Atingerea unui singur conductor este periculoasă",
        text: "Conductorul de nul este legat la pământ în postul de transformare. Conductorul de fază are deci 230 V față de pământ, iar o persoană care îl atinge este străbătută de un curent care se închide prin corp spre pământ. Câteva zeci de mA prin torace pot provoca fibrilația ventriculară, de aceea întrerupătoarele diferențiale declanșează la 30 mA.",
      },
      {
        title: "Relația cu √2 este valabilă doar pentru sinusoidă",
        text: "Raportul V_p / √2 este o proprietate a sinusoidei. Pentru un semnal dreptunghiular, valoarea efectivă este egală cu valoarea de vârf, iar pentru un semnal triunghiular este V_p / √3. Un multimetru obișnuit, calibrat pentru sinusoidă, poate greși cu 30 % sau mai mult la măsurarea curentului absorbit de un consumator cu redresor. În astfel de cazuri se folosește un aparat care măsoară valoarea efectivă adevărată (true RMS).",
      },
      {
        title: "Comportarea componentelor depinde de frecvență",
        text: "Impedanța unui condensator este 1 / (2πfC), iar a unei bobine este 2πfL. Un condensator de 100 nF are 32 kΩ la 50 Hz și 1,6 Ω la 1 MHz, de aceea același circuit se comportă diferit la fiecare frecvență.",
      },
      {
        title: "Orice undă periodică nesinusoidală este o sumă de sinusoide",
        text: "Un semnal dreptunghiular conține fundamentala și armonicile impare, cu amplitudini de 1/3, 1/5, 1/7 din cea a fundamentalei. Un filtru acționează separat asupra fiecărei armonici, motiv pentru care un semnal dreptunghiular trecut printr-un filtru RC trece-jos are la ieșire fronturile rotunjite.",
      },
      {
        title: "Frecvența rețelei arată echilibrul dintre producție și consum",
        text: "Când consumul depășește producția, generatoarele încetinesc și frecvența scade. Sistemul energetic european menține frecvența în limitele de ±0,2 Hz, iar deconectarea automată a consumatorilor începe la circa 49 Hz.",
      },
    ],
    watch: [
      "Valoarea efectivă și valoarea de vârf: izolația, diodele și condensatoarele se dimensionează după valoarea de vârf, la care se adaugă toleranța de 10 % a rețelei",
      "Separarea față de rețea: montajele se alimentează numai printr-un transformator de separație de siguranță sau printr-un adaptor certificat",
      "Impedanța de ieșire a generatorului și setarea lui pentru o sarcină de 50 Ω sau de impedanță mare (High-Z)",
      "Domeniul de frecvență și forma de undă: frecvența maximă pentru sinusoidă și frecvența maximă, mai mică, pentru semnalul dreptunghiular",
      "Distorsiunile și puritatea formei de undă pentru sarcini audio și motoare, iar la invertoare sinusoida pură",
      "Legătura la pământ a generatorului și a osciloscopului, verificată înainte de conectarea clemei de masă",
    ],
  },
  solar: {
    definition:
      "Celula solară, numită și celulă fotovoltaică, este un dispozitiv semiconductor format dintr-o joncțiune pn de suprafață mare, care transformă direct energia luminii în energie electrică de curent continuu. O celulă de siliciu are o tensiune de mers în gol de circa 0,6 V și furnizează un curent proporțional cu iluminarea. Pentru a obține tensiuni utilizabile, celulele se leagă în serie și se încapsulează în panouri. Spre deosebire de o baterie, panoul nu stochează energie: puterea lui urmează clipă de clipă variațiile luminii.",
    how: [
      "Un foton a cărui energie depășește lățimea benzii interzise a siliciului, de 1,12 eV, generează o pereche electron-gol. Câmpul electric al joncțiunii deplasează electronul spre regiunea N și golul spre regiunea P, iar celula debitează un curent printr-o sarcină exterioară. Acesta este efectul fotovoltaic. La amiază, într-o zi senină, iradianța solară este de circa 1000 W/m², iar o celulă de siliciu de 156 mm furnizează atunci circa 9 până la 10 A. La o iradianță de două ori mai mică, curentul se înjumătățește, de aceea curentul de scurtcircuit I_sc este o măsură directă a iradianței.",
      "Schema electrică echivalentă a celulei este o sursă de curent în paralel cu o diodă. La tensiuni mici, aproape tot fotocurentul trece prin sarcină, iar celula se comportă ca o sursă de curent. Pe măsură ce tensiunea crește, dioda începe să conducă și preia o parte tot mai mare din curent, până când, la tensiunea de mers în gol V_oc, de circa 0,6 până la 0,7 V, îl preia în întregime. Puterea, egală cu V × I, este nulă la ambele capete ale caracteristicii și are un singur maxim, numit punct de putere maximă, situat la circa 80 % din V_oc și la 90 până la 95 % din I_sc. Raportul P_max / (V_oc × I_sc) se numește factor de umplere și are valori între 0,75 și 0,83 la o celulă de siliciu de bună calitate.",
      "Punctul de putere maximă se deplasează cu iluminarea și cu temperatura. Încălzirea scade tensiunea cu circa 2 mV/°C pentru fiecare celulă, iar un panou expus la soare are o temperatură cu 20 până la 35 °C mai mare decât a aerului. Regulatorul de încărcare stabilește punctul de pe caracteristică în care lucrează panoul. Un regulator PWM conectează pur și simplu panoul la acumulator, astfel încât panoul lucrează la tensiunea acumulatorului. Un regulator MPPT (cu urmărirea punctului de putere maximă) este un convertor c.c.-c.c. care caută permanent tensiunea optimă și transformă surplusul de tensiune în curent suplimentar.",
    ],
    types: [
      {
        name: "Siliciu monocristalin",
        text: "Celulele sunt tăiate dintr-un singur cristal, au o culoare închisă uniformă și colțurile teșite. Randamentul modulelor este de 20 până la 23 %. Este tipul standard pentru acoperișuri și pentru panourile mici la care suprafața contează.",
      },
      {
        name: "Siliciu policristalin",
        text: "Celulele sunt turnate din numeroase cristale, au culoare albastră și o structură granulară vizibilă. Randamentul este de 15 până la 18 %, iar fabricarea este mai ieftină. În prezent, au fost înlocuite în mare parte de celulele monocristaline.",
      },
      {
        name: "Peliculă subțire (CdTe, CIGS)",
        text: "Un strat semiconductor gros de câțiva µm este depus pe sticlă sau pe folie. Randamentul este de 12 până la 19 %, pierderea de putere la încălzire este mai mică, iar panoul poate fi flexibil. Se folosesc în parcurile solare mari și pe suprafețe curbe.",
      },
      {
        name: "Siliciu amorf",
        text: "Celulele au forma unor benzi de culoare maronie și un randament de doar 6 până la 9 % în lumina soarelui, dar funcționează bine la lumina artificială din interior, de la tuburi fluorescente și LED-uri. Alimentează calculatoare de buzunar, ceasuri și senzori de interior care consumă doar câțiva µW.",
      },
      {
        name: "Cu joncțiuni multiple (III-V)",
        text: "Sunt formate din joncțiuni suprapuse din arseniură de galiu și materiale înrudite, fiecare joncțiune fiind adaptată unei părți a spectrului. Randamentul depășește 30 %, dar costul este foarte mare. Se folosesc la sateliți și la sondele spațiale.",
      },
    ],
    uses: [
      {
        title: "Alimentarea autonomă",
        text: "Un panou, un regulator de încărcare și un acumulator alimentează o cabană, o stație meteorologică sau o cameră de supraveghere în locuri fără rețea electrică. Acumulatorul asigură alimentarea pe timpul nopții și în zilele înnorate, iar panoul îl reîncarcă.",
        example: "Un panou de 100 W, în luna iulie, în România, beneficiază de circa 5,5 ore echivalente de soare plin și produce aproximativ 400 Wh pe zi, după scăderea pierderilor.",
      },
      {
        title: "Lămpi de grădină și iluminat stradal",
        text: "Un panou mic încarcă ziua un acumulator. Același panou este folosit și ca senzor de întuneric: când tensiunea lui scade aproape de zero, circuitul aprinde LED-ul.",
        example: "Un panou de 2 V și 0,1 W și un acumulator NiMH de 600 mAh: circuitul de comandă al LED-ului consumă din acumulator circa 20 mA timp de 6 până la 8 h, adică circa 140 mAh pe noapte.",
      },
      {
        title: "Calculatoare de buzunar și ceasuri",
        text: "Un calculator cu afișaj LCD consumă doar câțiva µW, așa că o bandă de celule din siliciu amorf, iluminată de lumina din încăpere, îl poate alimenta fără baterie.",
        example: "4 celule în serie dau circa 2 V și câțiva µA la o iluminare de 200 lx.",
      },
      {
        title: "Alimentarea nodurilor IoT din energia mediului",
        text: "Un senzor fără fir care în repaus consumă câțiva µA poate fi alimentat de o celulă mică, în interior sau în exterior. Un circuit integrat specializat, cu regulator MPPT inclus, stochează energia într-un supercondensator sau într-un element Li-ion mic.",
        example: "Un panou din siliciu amorf de 5 cm × 5 cm, la 500 lx în interior, furnizează aproximativ 100 până la 250 µW, de câteva ori mai mult decât cei 30 µW consumați de un nod cu un curent mediu de 10 µA la 3 V.",
      },
      {
        title: "Sateliți",
        text: "Pe orbită nu există posibilitatea realimentării cu combustibil, iar iradianța solară este de circa 1360 W/m², fără nori. Aproape toți sateliții sunt alimentați de celule cu joncțiuni multiple montate pe panouri desfășurabile, iar acumulatoarele preiau alimentarea pe durata trecerii prin umbra Pământului.",
      },
      {
        title: "Sisteme conectate la rețea",
        text: "Șiruri de panouri, cu tensiuni continue de 300 până la 800 V, alimentează un invertor care urmărește punctul de putere maximă și injectează în rețea un curent alternativ sincronizat cu tensiunea rețelei. Dacă rețeaua dispare, invertorul trebuie să se deconecteze într-o fracțiune de secundă, pentru protecția electricienilor care lucrează pe linie.",
        example: "Un sistem de 5 kW montat pe un acoperiș în România produce aproximativ 6000 kWh pe an.",
      },
    ],
    properties: [
      {
        title: "Scurtcircuitul nu deteriorează celula",
        text: "Celula se comportă ca o sursă de curent, de aceea în scurtcircuit debitează doar curentul I_sc, cu circa 10 % mai mare decât curentul de lucru. Puterea debitată este atunci nulă, iar celula nu este solicitată. Nici funcționarea în gol nu este periculoasă, dar în acest regim tensiunea are valoarea maximă.",
      },
      {
        title: "O singură celulă umbrită limitează întregul șir",
        text: "Celulele legate în serie sunt parcurse de același curent, așa că o frunză căzută pe o celulă limitează curentul tuturor celulelor. Celula umbrită poate ajunge chiar polarizată invers și se încălzește local, formând un punct fierbinte. Diodele de ocolire (bypass), montate în paralel pe grupuri de circa 20 de celule, permit curentului să ocolească grupul umbrit.",
      },
      {
        title: "La frig, tensiunea crește",
        text: "La −20 °C, tensiunea de mers în gol a unei celule este cu circa 0,09 V mai mare decât la 25 °C. Un panou cu 60 de celule dă atunci cu circa 5 V mai mult, ceea ce poate depăși tensiunea maximă de intrare a unui regulator ales după datele de pe etichetă.",
      },
      {
        title: "La lumină slabă, tensiunea se menține",
        text: "Tensiunea V_oc variază cu logaritmul iluminării. La 10 % din iradianța soarelui plin, curentul scade de 10 ori, dar V_oc scade cu doar circa 60 mV pe celulă. Într-o zi înnorată, panoul are aproape tensiunea nominală, deși furnizează o putere mică.",
      },
      {
        title: "Panourile îmbătrânesc lent",
        text: "Panourile din siliciu pierd circa 0,5 % din putere pe an. Producătorii garantează de obicei 80 până la 85 % din puterea inițială după 25 de ani.",
      },
    ],
    watch: [
      "Puterea în condiții standard de test (STC) și puterea reală la temperatura și iluminarea de la locul de montaj",
      "Tensiunea în punctul de putere maximă V_mp și numărul de celule, potrivite tensiunii acumulatorului: 36 de celule pentru 12 V cu un regulator PWM",
      "Tensiunea V_oc la cea mai scăzută temperatură, comparată cu tensiunea maximă de intrare a regulatorului",
      "Tipul regulatorului, PWM sau MPPT, și blocarea curentului invers pe timpul nopții",
      "Umbrirea la locul de montaj și diodele de ocolire ale panoului",
      "Tipul celulei în funcție de lumină: siliciu cristalin pentru lumina soarelui, siliciu amorf pentru lumina din interior",
    ],
  },
  thermistor: {
    definition:
      "Termistorul este un rezistor, realizat de obicei dintr-o ceramică semiconductoare pe bază de oxizi metalici, a cărui rezistență variază puternic și previzibil cu temperatura, mult mai mult decât a rezistoarelor obișnuite. Termistorul NTC, cu coeficient de temperatură negativ, își micșorează rezistența cu 3 până la 5 %, tipic circa 4 %, pentru fiecare grad de încălzire, de circa zece ori mai mult decât o termorezistență din platină. Termistorul PTC, cu coeficient de temperatură pozitiv, se comportă invers: peste o anumită temperatură, rezistența lui crește cu câteva ordine de mărime, de aceea se folosește mai ales ca element de comutare sau ca siguranță resetabilă, nu ca senzor de măsură.",
    how: [
      "Termistorul NTC este o ceramică sinterizată din oxizi metalici, de obicei de mangan, nichel și cobalt. Materialul este semiconductor: la încălzire crește numărul purtătorilor de sarcină liberi, iar rezistența scade exponențial cu temperatura. În jurul temperaturii camerei, coeficientul de temperatură este de −3 până la −5 %/°C, iar un termistor de 10 kΩ are circa 33 kΩ la 0 °C și circa 0,7 kΩ la 100 °C. Ecuația cu constanta B, R = R25 × exp(B × (1/T − 1/298,15 K)), cu T în kelvini, descrie caracteristica cu o eroare de circa 1 °C pe un interval de 50 °C. Pentru o precizie mai bună pe un domeniu larg se folosește ecuația Steinhart-Hart, 1/T = A + B × ln R + C × (ln R)³, cu o eroare de circa 0,1 °C.",
      "Termistorul PTC ceramic este realizat din titanat de bariu dopat. Sub punctul Curie, a cărui valoare se stabilește prin dopare de la circa 60 °C până la peste 200 °C, rezistența lui este mică și aproape constantă. Peste punctul Curie, granițele dintre granule devin izolatoare, iar rezistența crește de 1000 până la 10 000 de ori într-un interval de 20 până la 30 °C. Siguranța PTC polimerică funcționează pe alt principiu: particulele de carbon dintr-un polimer formează lanțuri conductoare, iar când un supracurent încălzește polimerul, acesta se dilată și întrerupe lanțurile. După răcire, ambele tipuri revin la rezistența mică.",
      "Pentru a măsura rezistența unui NTC, circuitul trebuie să-l parcurgă cu un curent, iar acest curent îl încălzește. Încălzirea depinde de constanta de disipare δ, exprimată în mW/°C: un termistor perlă cu δ = 1,5 mW/°C, care disipă 1,5 mW, indică o temperatură cu 1 °C mai mare decât cea reală. Caracteristica NTC-ului este abruptă la temperaturi mici și aplatizată la temperaturi mari. Un rezistor fix montat în serie, egal cu rezistența NTC-ului la mijlocul domeniului de măsură, face ca tensiunea de ieșire a divizorului să varieze aproape liniar pe un interval de circa 50 °C, cu prețul unei sensibilități ceva mai mici.",
    ],
    types: [
      {
        name: "NTC perlă în rășină și NTC SMD",
        text: "Este tipul obișnuit pentru măsurare, cu domeniul de −40 °C până la 125 °C sau 150 °C și, de obicei, 10 kΩ la 25 °C. Este mic, ieftin și are o constantă de timp termică de 1 până la 10 s în aer. Se folosește pentru temperatura plăcilor, a aerului și a acumulatoarelor.",
      },
      {
        name: "NTC în capsulă de sticlă și sonde",
        text: "Termistorul este etanșat în sticlă, pentru temperaturi de până la circa 250 °C sau 300 °C, ori montat într-un tub din oțel inoxidabil, cu cablu. Se folosește în cuptoare, în capul de extrudare al imprimantelor 3D și pentru temperatura apei și a conductelor.",
      },
      {
        name: "NTC de putere (limitator al curentului de pornire)",
        text: "Este un disc de dimensiuni mari, cu o rezistență de câțiva ohmi la rece, care se autoîncălzește până la o fracțiune de ohm cât timp este parcurs de curentul de sarcină. Limitează șocul de curent la conectarea surselor de alimentare și a motoarelor.",
      },
      {
        name: "PTC ceramic",
        text: "Este realizat din titanat de bariu și are un salt brusc al rezistenței la punctul Curie. Se folosește ca senzor de supratemperatură în înfășurările motoarelor, în încălzitoarele autoreglabile și, la vechile televizoare cu tub catodic, în circuitul de demagnetizare.",
      },
      {
        name: "PTC polimeric (siguranță resetabilă)",
        text: "Se caracterizează printr-un curent de menținere și un curent de declanșare, de circa două ori mai mare. Declanșează în câteva milisecunde până la câteva secunde și revine la starea inițială după înlăturarea defectului. Protejează porturile USB, pachetele de acumulatoare și difuzoarele.",
      },
    ],
    uses: [
      {
        title: "Măsurarea temperaturii",
        text: "Un NTC legat într-un divizor de tensiune cu un rezistor fix dă o tensiune care poate fi citită direct de un convertor analog-numeric (ADC), fără amplificator, deoarece variația rezistenței este de circa 4 % pe grad. Programul convertește valoarea citită în °C cu ecuația cu constanta B sau cu un tabel.",
        example: "Un NTC de 10 kΩ și un rezistor de 10 kΩ alimentate la 3,3 V dau circa 1,65 V la 25 °C, cu o variație de circa 35 mV pe grad.",
      },
      {
        title: "Protecția unui pachet de acumulatoare",
        text: "Elementele cu litiu pot fi încărcate numai între circa 0 °C și 45 °C. Un NTC lipit pe elemente este conectat la pinul TS al circuitului de încărcare, care întrerupe încărcarea în afara acestui interval.",
        example: "Pachetele de acumulatoare ale laptopurilor și telefoanelor au, pe lângă bornele plus și minus, un al treilea conductor pentru un NTC de 10 kΩ.",
      },
      {
        title: "Limitarea curentului de pornire",
        text: "La conectare, condensatoarele de filtrare descărcate ale unei surse de alimentare se comportă ca un scurtcircuit. Un NTC de putere montat în serie limitează, cât timp este rece, șocul de curent. Apoi curentul de sarcină îl încălzește, rezistența lui scade, iar în funcționare normală pierderile pe el sunt mici.",
        example: "Cu 5 Ω la rece și o tensiune de vârf de 325 V, șocul de curent rămâne sub 65 A, în loc de sute de amperi. La cald, la 1 A, rezistența este de circa 0,3 Ω, iar puterea disipată de 0,3 W.",
      },
      {
        title: "Protecția înfășurărilor unui motor",
        text: "În înfășurările motoarelor industriale se montează trei senzori PTC legați în serie. Rezistența lor rămâne mică până când înfășurarea atinge temperatura nominală, apoi crește brusc, iar un releu deconectează motorul.",
        example: "La rece, rezistența șirului este sub circa 750 Ω, iar declanșarea are loc peste circa 3,6 kΩ, un prag obișnuit la releele de protecție a motoarelor.",
      },
      {
        title: "Încălzitoare autoreglabile",
        text: "Un PTC ceramic alimentat la tensiune constantă se încălzește până aproape de punctul Curie. Atunci rezistența lui crește și puterea scade, astfel încât își menține singur temperatura, fără termostat, și nu se poate supraîncălzi.",
        example: "Aeroterme, încălzirea scaunelor auto, dezaburirea oglinzilor retrovizoare și pistoalele de lipit cu baton de silicon.",
      },
      {
        title: "Compensarea derivei termice",
        text: "Un NTC introdus într-o rețea de rezistoare compensează o derivă termică pozitivă din altă parte a circuitului. Astfel se corectează polarizarea amplificatoarelor cu tranzistoare, frecvența oscilatoarelor cu cuarț compensate termic (TCXO) și tensiunea de contrast a afișajelor LCD, care la frig au nevoie de o tensiune mai mare.",
      },
    ],
    properties: [
      {
        title: "Termistorul își măsoară propria temperatură",
        text: "Termistorul indică temperatura lui, nu pe cea a obiectului măsurat. O sondă montată într-un tub de oțel are nevoie de 10 până la 60 s pentru a urmări o variație de temperatură, iar un termistor SMD lipit pe placă măsoară temperatura cuprului, adesea cu 5 până la 20 °C mai mare decât a aerului.",
      },
      {
        title: "Autoîncălzirea este principala sursă de eroare",
        text: "Supratemperatura este ΔT = P / δ. Cu δ = 1 mW/°C, o putere de 1 mW disipată în termistor produce o eroare de 1 °C, mai mare decât toleranța unui termistor de 1 %. De aceea, curentul se menține mic sau divizorul se alimentează doar pe durata măsurării.",
      },
      {
        title: "NTC-ul de pornire nu protejează când este cald",
        text: "După deconectare, NTC-ul are nevoie de circa un minut pentru a se răci. Dacă aparatul este oprit și repornit după câteva secunde, rezistența NTC-ului este încă o fracțiune de ohm, iar șocul de curent este foarte puțin limitat. La sursele de putere mare, NTC-ul este scurtcircuitat de un releu după pornire.",
      },
      {
        title: "Comparația cu alți senzori de temperatură",
        text: "Termorezistența Pt100 are un coeficient de temperatură de doar +0,385 %/°C (0,385 Ω/°C), dar este aproape liniară, funcționează între −200 °C și 600 °C și este interschimbabilă: în clasa B, toleranța este de ±0,3 °C la 0 °C. Termocuplul măsoară peste 1000 °C, dar dă doar circa 41 µV/°C. Senzorul integrat din siliciu dă un semnal calibrat de 10 mV/°C sau o valoare numerică, însă numai între circa −55 °C și 150 °C. În același domeniu, NTC-ul dă cel mai mare semnal la cel mai mic preț.",
      },
      {
        title: "Caracteristicile diferă de la un producător la altul",
        text: "Două NTC-uri de 10 kΩ de la producători diferiți pot avea constanta B de 3380 K, respectiv 3950 K. Ele au aceeași rezistență la 25 °C, dar la 80 °C indicațiile lor diferă cu circa 9 °C. Tabelul rezistență-temperatură este valabil numai pentru codul exact al piesei.",
      },
    ],
    watch: [
      "Tipul potrivit: NTC pentru măsurare, PTC ceramic pentru comutare și încălzire, PTC polimeric pentru protecția la supracurent",
      "Valorile R25 și B, cu toleranțele lor, luate din foaia de catalog a piesei exacte",
      "Domeniul de temperatură al capsulei: rășina până la circa 125 °C, sticla peste această valoare",
      "Constanta de disipare și puterea pe care circuitul o disipă în termistor",
      "Contactul termic cu obiectul măsurat și constanta de timp termică",
      "La NTC-urile de pornire: rezistența la rece, curentul permanent maxim și energia admisă",
    ],
  },
  ldr: {
    definition:
      "Fotorezistorul este un rezistor a cărui rezistență scade când crește iluminarea, de la circa 1 MΩ la întuneric până la câțiva kΩ la lumina obișnuită dintr-o încăpere. Funcționează pe baza efectului fotoconductiv. Nu are polaritate și nici joncțiune: întregul strat de material devine mai bun conducător când este iluminat. Este simplu și are o sensibilitate spectrală apropiată de cea a ochiului, dar este lent, imprecis și conține cadmiu.",
    how: [
      "Stratul sensibil este din sulfură de cadmiu (CdS) sau din seleniură de cadmiu (CdSe), un semiconductor care la întuneric are foarte puțini purtători de sarcină liberi. Un foton absorbit în strat aduce un electron în banda de conducție, iar materialul conduce mai bine cât timp electronul rămâne liber. Cu cât iluminarea este mai mare, cu atât sunt mai mulți purtători și rezistența este mai mică. Stratul este depus sub forma unei piste în zigzag între doi electrozi în formă de pieptene. Acest drum lung și îngust permite obținerea unei rezistențe convenabile pe un disc cu diametrul de 5 mm.",
      "Rezistența variază după o lege de putere, R ∝ E^(−γ), unde E este iluminarea în lucși, iar γ are valori între 0,5 și 0,9. Într-un grafic cu ambele axe logaritmice, caracteristica este o dreaptă. Pentru γ = 0,7, o iluminare de zece ori mai mare micșorează rezistența de 5 ori, astfel încât aceeași piesă acoperă domeniul de la lumina lunii până la soarele plin, circa șase decade de iluminare, cu o variație a rezistenței de circa patru decade.",
      "Purtătorii de sarcină au o durată de viață lungă până la recombinare, ceea ce explică atât sensibilitatea mare, cât și încetineala fotorezistorului. La aprinderea luminii, rezistența scade în circa 10 până la 30 ms. La stingerea luminii, rezistența crește la început în câteva zeci de ms, dar ajunge la valoarea de întuneric abia după câteva secunde. Materialul prezintă și un efect de memorie: un fotorezistor ținut anterior la întuneric are, la aceeași iluminare, o rezistență mai mare decât unul ținut în lumină puternică, iar diferența persistă de la câteva minute la câteva ore.",
    ],
    types: [
      {
        name: "Fotorezistorul CdS",
        text: "Este discul obișnuit, cu diametrul de 5 până la 12 mm și o pistă portocalie în zigzag. Sensibilitatea maximă este în jurul lungimii de undă de 540 nm, apropiată de maximul de sensibilitate al ochiului, de 555 nm. Se folosește în comutatoare crepusculare, lămpi de veghe și kituri didactice.",
      },
      {
        name: "Fotorezistorul CdSe",
        text: "Are sensibilitatea maximă în jurul lungimii de undă de 700 nm, în roșu și în infraroșul apropiat, și este ceva mai rapid decât fotorezistorul CdS. Se folosește împreună cu becuri cu incandescență și cu LED-uri roșii, de exemplu în optocuploare.",
      },
      {
        name: "Vactrolul (LED sau bec și fotorezistor)",
        text: "Este un optocuplor format dintr-un LED sau un bec și un fotorezistor, închise împreună într-o capsulă opacă. Curentul prin LED stabilește rezistența fotorezistorului, între circa 100 Ω și peste 1 MΩ, cu separare galvanică față de circuitul de comandă și cu distorsiuni foarte mici. Se folosește în compresoare audio, în efecte de chitară și în reglajele de volum comandate de la distanță.",
      },
      {
        name: "Fotoconductoare pentru infraroșu (PbS, PbSe)",
        text: "Sulfura de plumb și seleniura de plumb funcționează pe același principiu, în infraroșu, între 1 și 5 µm. Se folosesc în detectoare de flacără, analizoare de gaze și spectrometre.",
      },
    ],
    uses: [
      {
        title: "Comutatoare crepusculare",
        text: "Un fotorezistor montat într-un divizor de tensiune, urmat de un comparator sau de un tranzistor, aprinde o lampă la căderea serii și o stinge în zori. Aici încetineala lui este un avantaj, deoarece nu reacționează la pâlpâirea de 100 Hz a lămpilor și nici la luminile de scurtă durată.",
        example: "Iluminatul stradal comută la circa 10 până la 50 lx, iluminare la care un fotorezistor obișnuit de 5 mm are circa 5 până la 20 kΩ.",
      },
      {
        title: "Lămpi de veghe",
        text: "O lampă de veghe montată direct în priză folosește un fotorezistor pentru a stinge LED-ul pe timpul zilei. Precizia nu contează: lampa trebuie doar să deosebească o încăpere întunecată de una luminată.",
      },
      {
        title: "Exponometrele aparatelor foto vechi",
        text: "Începând cu anii 1960, fotorezistoarele CdS au înlocuit celulele cu seleniu în exponometre, deoarece un fotorezistor CdS mic, alimentat de o baterie, funcționează la o iluminare mult mai slabă. Sensibilitatea lui spectrală, apropiată de cea a ochiului și a filmului fotografic, asigura o expunere corectă.",
      },
      {
        title: "Compresoare audio cu vactrol",
        text: "Fotorezistorul este folosit ca rezistență variabilă pe calea semnalului audio, iar LED-ul este comandat în funcție de nivelul semnalului. Timpul de atac lent și timpul de revenire și mai lung ale fotorezistorului produc o variație lină a amplificării, dependentă de conținutul programului, apreciată și astăzi în studiourile de înregistrare.",
        example: "Compresoarele optice clasice folosesc un panou electroluminescent și un fotorezistor, cu timpi de revenire de la circa 60 ms până la câteva secunde.",
      },
      {
        title: "Jucării, kituri și laboratoare didactice",
        text: "Roboții care urmăresc o linie, jucăriile care se orientează spre lumină și primele proiecte cu Arduino folosesc fotorezistoare, deoarece pentru citirea lor sunt suficiente un divizor de tensiune și un convertor analog-numeric.",
        example: "Un fotorezistor GL5528 conectat la +5 V și un rezistor de 10 kΩ conectat la masă dau circa 0,05 V la întuneric (circa 1 MΩ) și circa 4,2 ... 4,5 V sub o lampă de birou de 300 ... 500 lx (1 ... 2 kΩ).",
      },
    ],
    properties: [
      {
        title: "Este prea lent pentru transmiterea semnalelor",
        text: "Timpul de răspuns de zeci de ms și revenirea în câteva secunde îl fac nepotrivit pentru telecomenzi în infraroșu, pentru transmisii de date și pentru măsurarea pâlpâirii luminii. O fotodiodă răspunde în nanosecunde până la microsecunde, iar un fototranzistor în microsecunde.",
      },
      {
        title: "Exemplarele de același tip diferă mult între ele",
        text: "Rezistența la 10 lx poate varia de până la 2 ori de la un exemplar la altul în cadrul aceluiași tip, iar exponentul γ variază și el. Fotorezistorul este potrivit pentru detectarea unui prag reglat cu un semireglabil sau prin calibrare, nu pentru măsurarea iluminării în lucși.",
      },
      {
        title: "Funcționează atât în curent alternativ, cât și în curent continuu",
        text: "Fiindcă nu are joncțiune, fotorezistorul nu are polaritate și nici tensiune de decalaj. Poate fi montat direct pe calea unui semnal audio sau poate comanda un semnal alternativ mic, ceea ce un fototranzistor nu poate face.",
      },
      {
        title: "Conține cadmiu",
        text: "Cadmiul este toxic, iar directiva RoHS îi limitează conținutul la 0,01 % din masă. Produsele noi destinate pieței Uniunii Europene folosesc în locul fotorezistorului un fototranzistor, o fotodiodă sau un senzor integrat de lumină ambiantă, care indică direct iluminarea în lucși.",
      },
      {
        title: "Rezistența depinde de temperatură și de iluminarea anterioară",
        text: "Din cauza efectului de memorie, iluminarea anterioară poate modifica rezistența cu zeci de procente timp de câteva ore, iar rezistența variază și cu temperatura. Un prag reglat într-o după-amiază de vară poate comuta la o altă iluminare într-o noapte de iarnă.",
      },
    ],
    watch: [
      "Conformitatea RoHS: fotorezistorul este acceptat la proiectele de amatori și la reparații, dar nu într-un produs nou vândut în Uniunea Europeană",
      "Rezistența la iluminarea de prag, calculată din rezistența la 10 lx (R10) și din exponentul γ",
      "Rezistența la întuneric, care stabilește amplitudinea variației tensiunii divizorului",
      "Timpul de răspuns și timpul de revenire, comparate cu viteza de variație a iluminării",
      "Maximul sensibilității spectrale, potrivit sursei de lumină: CdS pentru lumina zilei, CdSe pentru lumina roșie și pentru becuri",
      "Tensiunea și puterea maximă admise, cu un rezistor în serie pentru cazul iluminării puternice",
    ],
  },
};
