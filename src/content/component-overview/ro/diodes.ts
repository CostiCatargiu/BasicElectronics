import type { OverviewRo } from "./types";

export const diodesRo: Record<string, OverviewRo> = {
  diode: {
    definition:
      "Dioda este o componentă electronică cu două terminale, anod și catod, care conduce curentul electric practic într-un singur sens: are o rezistență mică la polarizare directă și foarte mare la polarizare inversă. Dioda semiconductoare are la bază o joncțiune pn sau, la dioda Schottky, o joncțiune metal-semiconductor, iar curentul ei direct crește exponențial cu tensiunea aplicată. În circuit, dioda redresează curentul alternativ, dirijează curenții pe anumite căi, limitează tensiunile și protejează celelalte componente.",
    how: [
      "Cristalul de siliciu este dopat pe o parte cu bor, devenind de tip p, cu goluri libere, iar pe cealaltă cu fosfor, devenind de tip n, cu electroni liberi. La contactul dintre cele două regiuni, electronii și golurile se recombină și lasă un strat subțire lipsit de purtători de sarcină liberi, numit zonă de sarcină spațială sau regiune de golire, cu grosimea de la 0,1 µm la câțiva µm. Ionii ficși din acest strat creează o barieră de potențial de circa 0,7 V, care se opune difuziei purtătorilor majoritari. La polarizare directă, cu plusul pe anod, zona de sarcină spațială se îngustează și purtătorii o pot traversa. La polarizare inversă, zona se lărgește și prin diodă trece doar un curent invers foarte mic.",
      "Curentul direct respectă ecuația lui Shockley, I = I_S × (e^(V / nV_T) − 1), unde V_T ≈ 26 mV la 25 °C. La o joncțiune ideală (n = 1), o creștere a tensiunii cu 60 mV mărește curentul de 10 ori, deci dioda nu are un prag de conducție net. Diodele mici reale, cu factorul de idealitate n între 1 și 2, au nevoie de 60 până la 120 mV pentru fiecare decadă de curent: o 1N4148 conduce circa 1 mA la 0,6 V și 10 mA la circa 0,75 V. La curent constant, tensiunea directă V_F scade cu circa 2 mV/°C, iar curentul invers se dublează aproximativ la fiecare 10 °C. Peste tensiunea de străpungere, curentul invers crește brusc prin efect de avalanșă, iar o diodă obișnuită se distruge dacă puterea nu este limitată de circuit.",
      "În timpul conducției, o diodă pn acumulează sarcină sub formă de purtători minoritari în vecinătatea joncțiunii. La inversarea tensiunii, această sarcină trebuie mai întâi evacuată, de aceea dioda conduce în sens invers pe durata timpului de revenire inversă t_rr: circa 4 ns la 1N4148 și câteva microsecunde la 1N4007. În starea de blocare, zona de sarcină spațială se comportă ca un condensator de la câțiva pF la sute de pF, a cărui capacitate scade când tensiunea inversă crește. Dioda Schottky are o joncțiune metal-semiconductor, care conduce prin purtători majoritari și nu stochează purtători minoritari, deci practic nu are timp de revenire inversă și are o tensiune directă de numai 0,3 până la 0,5 V, în schimb curentul ei invers este de 100 până la 1000 de ori mai mare.",
    ],
    types: [
      {
        name: "Redresoare și punți redresoare",
        text: "Diode pn cu siliciu destinate rețelei de 50 Hz sau 60 Hz, de exemplu seria 1N4001 până la 1N4007 (1 A, de la 50 V la 1000 V). Au o tensiune directă de circa 1 V la curentul nominal și o revenire inversă lentă. Puntea redresoare conține patru astfel de diode într-o singură capsulă și realizează redresarea dublă alternanță.",
      },
      {
        name: "Cu revenire rapidă și ultrarapidă",
        text: "Sunt diode pn în care durata de viață a purtătorilor a fost redusă în fabricație. Timpul de revenire inversă este de 150 până la 500 ns la cele rapide și de 25 până la 75 ns la cele ultrarapide, cu prețul unei tensiuni directe mai mari, de până la circa 1,7 V. Se folosesc în sursele în comutație și în circuitele snubber la tensiuni de peste circa 100 V, unde o diodă Schottky cu siliciu nu mai suportă tensiunea inversă.",
      },
      {
        name: "De semnal",
        text: "Diode mici, în capsulă de sticlă sau SMD, de exemplu 1N4148: 100 V, curent direct de 150 ... 200 mA, în funcție de producător, circa 4 pF și 4 ns. Se folosesc în circuitele logice, în limitatoare și detectoare și ca diode de regim liber pentru releele mici.",
      },
      {
        name: "Schottky",
        text: "Joncțiunea este formată între un metal și siliciu de tip n. Tensiunea directă este de 0,3 până la 0,5 V și nu există sarcină de revenire, dar curentul invers, de la µA la mA, crește de circa 10 ori între 25 °C și 100 °C. Diodele Schottky cu siliciu ajung până la circa 200 V, iar cele cu carbură de siliciu ajung la 600 până la 1700 V și se folosesc în etajele de corecție a factorului de putere.",
      },
      {
        name: "TVS (supresor de tensiuni tranzitorii)",
        text: "Dioda TVS (transient voltage suppressor) este o diodă cu avalanșă cu joncțiune de arie mare, construită să absoarbă impulsuri scurte de supratensiune. Se caracterizează prin puterea de vârf, de exemplu 400 W sau 600 W pentru un impuls standard de 10/1000 µs. Se montează în paralel cu linia protejată și conduce numai când tensiunea depășește tensiunea ei de străpungere. Variantele bidirecționale protejează liniile pe care semnalul are ambele polarități.",
      },
      {
        name: "Varicap (varactor)",
        text: "Dioda varicap lucrează întotdeauna la polarizare inversă și este construită astfel încât capacitatea joncțiunii să varieze puternic cu tensiunea. O diodă varicap de acord își modifică capacitatea de 5 până la 15 ori între circa 1 V și 25 V. Se folosește la acordul oscilatoarelor comandate în tensiune (VCO) și al filtrelor din receptoarele radio și din buclele PLL.",
      },
    ],
    uses: [
      {
        title: "Redresarea curentului alternativ",
        text: "O singură diodă permite trecerea doar a unei alternanțe. O punte cu patru diode transmite ambele alternanțe cu aceeași polaritate. Un condensator de filtrare se încarcă apoi la valoarea de vârf, iar tensiunea de ieșire este tensiunea de vârf minus căderea de tensiune pe o diodă, la redresarea monoalternanță, sau pe două diode, la punte.",
        example: "Transformator de 9 V efectivi: tensiunea de vârf este 12,7 V. Pe punte se pierd 2 × 0,9 V, deci în gol condensatorul se încarcă la circa 10,9 V.",
      },
      {
        title: "Dioda de regim liber",
        text: "Când un tranzistor întrerupe curentul printr-o bobină, bobina tinde să mențină curentul, iar tensiunea la bornele ei crește până când un element din circuit intră în conducție, adesea la 100 V sau mai mult. O diodă montată în paralel cu bobina, polarizată invers în funcționare normală, oferă curentului o cale de închidere și limitează vârful de tensiune la circa 0,7 V peste tensiunea de alimentare. Într-un convertor coborâtor (buck), o diodă de același tip preia curentul bobinei pe durata în care comutatorul este blocat.",
        example: "Releu de 12 V cu bobina de 30 mA: fără diodă, pe tranzistor apar 100 V sau mai mult, iar cu o 1N4148 apar doar 12,7 V. Releul eliberează contactele cu câteva milisecunde mai târziu, deoarece curentul scade lent prin diodă.",
      },
      {
        title: "Protecția la inversarea polarității",
        text: "O diodă montată în serie cu alimentarea blochează curentul dacă bateria este conectată invers. Dezavantajul este puterea disipată, V_F × I, și tensiunea mai mică cu V_F care ajunge la circuit. O diodă montată în paralel pe intrare, după o siguranță fuzibilă, funcționează pe principiul opus: la polaritate greșită intră în conducție și arde siguranța.",
        example: "Sarcină de 1 A alimentată la 12 V: o 1N4007 pierde circa 0,9 V și 0,9 W, o diodă Schottky circa 0,45 V și 0,45 W, iar un tranzistor MOSFET cu canal p de 50 mΩ doar 0,05 W.",
      },
      {
        title: "Cuplarea a două surse (SAU cu diode)",
        text: "Două surse conectate la sarcină prin câte o diodă alimentează sarcina din sursa cu tensiunea mai mare, iar niciuna nu poate debita curent în cealaltă. Este cea mai simplă soluție de alimentare de rezervă din baterie și metoda obișnuită de cuplare a surselor redundante.",
        example: "Alimentare USB de 5 V și acumulator Li-ion de 3,7 V, cuplate prin două diode Schottky: cu USB conectat, sarcina primește circa 4,6 V, iar acumulatorul nu debitează curent. Fără USB, sarcina primește circa 3,3 V din acumulator.",
      },
      {
        title: "Limitarea semnalelor și protecția la descărcări electrostatice",
        text: "Două diode conectate de la o linie de semnal la alimentare și la masă mențin tensiunea liniei între circa −0,7 V și V_DD + 0,7 V. Fiecare intrare CMOS are în interior astfel de diode, care suportă însă doar câțiva mA. Un rezistor montat în serie cu intrarea limitează curentul prin ele.",
        example: "O tensiune accidentală de 24 V aplicată unei intrări de 3,3 V printr-un rezistor de 10 kΩ produce un curent de circa 2 mA prin diodele de limitare, în limita de câțiva mA admisă de multe microcontrolere. Fără rezistor, intrarea se distruge.",
      },
      {
        title: "Detecția semnalelor radio",
        text: "O diodă urmată de un grup RC reține vârfurile unui semnal de înaltă frecvență și reface înfășurătoarea acestuia. Pe acest principiu funcționează detectorul din receptoarele cu modulație de amplitudine (MA) și cel mai simplu detector de putere de radiofrecvență. Diodele Schottky și cele cu germaniu intră în conducție la tensiuni mai mici, deci pot detecta semnale mai slabe.",
        example: "Purtătoare MA de 1 MHz, cu semnal audio de până la 5 kHz: 10 kΩ și 2,2 nF dau τ = 22 µs, constantă de timp mare față de perioada purtătoarei, de 1 µs, și mică față de perioada semnalului audio, de 200 µs.",
      },
      {
        title: "Măsurarea temperaturii",
        text: "La curent constant, tensiunea directă scade cu circa 2 mV/°C, aproape liniar. Microcontrolerele, procesoarele și circuitele integrate de putere își măsoară astfel temperatura proprie a cipului. Diferența dintre tensiunile directe măsurate la doi curenți diferiți este proporțională cu temperatura absolută și nu depinde de curentul de saturație I_S.",
        example: "Pentru doi curenți în raport de 10: ΔV = (kT/q) × ln 10 = 59 mV la 25 °C, cu o variație de 0,2 mV/°C.",
      },
      {
        title: "Logică cu diode și matrice de taste",
        text: "Cu diode și un singur rezistor se realizează porți SAU și ȘI simple, fără componente active. Într-o tastatură organizată matriceal, o diodă montată în serie cu fiecare tastă împiedică apariția tastelor fantomă atunci când se apasă simultan trei sau mai multe taste.",
        example: "Două diode 1N4148 și un rezistor de pull-down de 10 kΩ: oricare dintre cele două semnale de intrare de 5 V produce la ieșire circa 4,3 V.",
      },
    ],
    properties: [
      {
        title: "Tensiunea directă nu este fix 0,7 V",
        text: "Tensiunea directă depinde de curent: o 1N4148 are circa 0,4 V la 10 µA și aproape 1 V la 100 mA. Valoarea de 0,7 V este valabilă doar pentru diodele mici, la curenți de ordinul miliamperilor.",
      },
      {
        title: "Temperatura scade tensiunea directă și mărește curentul invers",
        text: "La curent constant, tensiunea directă scade cu 2 mV/°C, deci o diodă caldă conduce mai mult. Curentul invers se dublează aproximativ la fiecare 10 °C: o diodă cu 25 nA la 25 °C poate ajunge la circa 25 µA la 125 °C.",
      },
      {
        title: "Diodele în paralel nu își împart curentul",
        text: "Dioda mai caldă are tensiunea directă mai mică, preia un curent mai mare și se încălzește și mai mult, astfel încât una dintre două diode redresoare legate în paralel poate prelua aproape tot curentul. Se leagă în paralel numai diode de pe același cip sau din aceeași capsulă, ori se montează în serie cu fiecare diodă un rezistor de valoare mică.",
      },
      {
        title: "Revenirea inversă produce perturbații",
        text: "La unele diode, curentul invers care apare la blocare se anulează brusc. Acest front abrupt produce oscilații cu inductanța traseelor și radiază perturbații în domeniul MHz. Diodele cu revenire lină (soft recovery) și diodele Schottky nu au acest dezavantaj.",
      },
      {
        title: "Diodele în capsulă de sticlă sunt sensibile la lumină",
        text: "Capsula de sticlă DO-35 este transparentă. Sub o lampă, curentul invers al unei diode 1N4148 crește de multe ori, ceea ce contează în circuitele de impedanță mare, cum sunt circuitele de eșantionare și memorare. Diodele SMD și cele cu capsula vopsită în negru nu au această problemă.",
      },
      {
        title: "O diodă defectă rămâne de obicei în scurtcircuit",
        text: "O joncțiune suprasolicitată se topește și devine un scurtcircuit, spre deosebire de un rezistor, care se întrerupe. O diodă scurtcircuitată dintr-o punte redresoare scurtcircuitează înfășurarea transformatorului la fiecare a doua alternanță și arde siguranța.",
      },
    ],
    watch: [
      "Tensiunea inversă maximă V_RRM: cel puțin dublul celei mai mari tensiuni inverse din circuit, inclusiv vârfurile",
      "Curentul mediu, curentul de șoc și puterea disipată V_F × I, la curentul și temperatura reale de lucru",
      "Timpul de revenire inversă: diodă standard la 50 Hz, diodă ultrarapidă sau Schottky în comutație peste circa 20 kHz",
      "Curentul invers al diodei Schottky la temperatura maximă, în circuitele alimentate din baterie și în cele de impedanță mare",
      "Capacitatea, la semnale rapide și de radiofrecvență: o 1N4148 adaugă circa 4 pF, o 1N4007 de la circa 15 pF la câteva zeci de pF",
      "Capsula și suprafața de cupru de pe placă, deoarece căldura este evacuată prin terminale și prin pad-uri",
    ],
  },
  zener: {
    definition:
      "Dioda Zener este o diodă semiconductoare construită să funcționeze în regim de străpungere inversă fără să se distrugă. Când tensiunea inversă atinge tensiunea Zener V_Z, dioda intră în conducție și menține la borne o tensiune aproape constantă într-un domeniu larg de curenți. La polarizare directă se comportă ca o diodă obișnuită, cu o tensiune directă de circa 0,7 V. În circuit, dioda Zener stabilizează tensiuni, furnizează tensiuni de referință și limitează supratensiunile.",
    how: [
      "Ambele regiuni ale joncțiunii sunt mult mai puternic dopate decât la o diodă redresoare, de aceea zona de sarcină spațială este foarte îngustă, iar câmpul electric din ea este foarte intens. În aceste condiții, curentul invers poate apărea prin două mecanisme. Sub circa 5 V, câmpul electric, de ordinul a 100 V/µm, smulge electronii din legături și îi face să traverseze bariera prin efect tunel: acesta este efectul Zener propriu-zis. Peste circa 6 V, zona de sarcină spațială este mai largă, iar purtătorii accelerați de câmp generează prin ciocnire noi perechi electron-gol, care generează la rândul lor alte perechi: aceasta este străpungerea în avalanșă. Între 5 V și 6 V acționează ambele mecanisme. Toate aceste diode se comercializează sub numele de diode Zener.",
      "Cele două mecanisme au coeficienți de temperatură de semne opuse. Efectul tunel se produce mai ușor când siliciul se încălzește, deci diodele de tensiune mică au un coeficient de temperatură negativ, de circa −2 mV/°C. Străpungerea în avalanșă necesită un câmp mai intens când vibrațiile rețelei cristaline cresc, deci diodele de tensiune mare au un coeficient pozitiv, de circa +8 mV/°C la 12 V. Coeficientul de temperatură trece prin zero în jurul valorilor de 5,1 până la 5,6 V. O joncțiune în avalanșă de 6,2 V, cu circa +2 mV/°C, legată în serie cu o diodă polarizată direct, cu −2 mV/°C, are o derivă termică practic nulă. Așa sunt construite referințele de tensiune compensate termic, de exemplu seria 1N821 până la 1N829.",
      "În circuit, curentul prin dioda Zener trebuie impus din exterior, de obicei printr-un rezistor serie. Dincolo de cotul caracteristicii, tensiunea diodei variază doar cu produsul dintre rezistența dinamică r_Z și variația curentului. Rezistența dinamică este de câțiva ohmi la o diodă de 1 W care lucrează la zeci de mA și de sute de ohmi în apropierea cotului. Diodele de 6 până la 8 V au cotul cel mai pronunțat și cea mai mică rezistență dinamică. Sub circa 4 V, cotul este atât de rotunjit încât dioda conduce un curent invers sesizabil încă de la jumătate din tensiunea nominală.",
    ],
    types: [
      {
        name: "Diode Zener de mică putere",
        text: "Au puteri de 0,25 până la 0,5 W, în capsulă de sticlă DO-35 sau SOT-23, și tensiuni de la 2,4 V la 75 V, cu valori din seria E24 și toleranțe de ±5 % sau ±2 %. Se folosesc în circuite de limitare, de polarizare și în stabilizatoare mici, la curenți de până la circa 20 mA.",
      },
      {
        name: "Diode Zener de putere",
        text: "Au puteri de 1 W, în capsulă DO-41 (seria 1N47xx), până la 5 W și mai mult, în capsule axiale mai mari sau cu prindere în șurub. Au rezistența dinamică mai mică și se folosesc în stabilizatoare parametrice și în limitatoare de supratensiune parcurse de curenți de la zeci la sute de mA.",
      },
      {
        name: "Referințe de tensiune compensate termic",
        text: "Sunt formate dintr-o joncțiune în avalanșă de circa 6,2 V și o diodă polarizată direct, legate în serie și alimentate la un curent constant, de exemplu 7,5 mA. Cele mai bune variante au o derivă termică de circa 5 ppm/°C. Diodele Zener îngropate din circuitele integrate, de exemplu LM399 și LTZ1000, ajung sub 1 ppm/°C și se folosesc în voltmetrele cu 6,5 până la 8,5 cifre și în calibratoare.",
      },
      {
        name: "Diode Zener bidirecționale",
        text: "Conțin două diode Zener legate în serie, în opoziție, într-o singură capsulă. Limitează tensiunea la V_Z + 0,7 V în ambele polarități și se folosesc pentru semnale alternative și pe liniile care pot avea tensiuni negative.",
      },
      {
        name: "Dioda TVS, varianta pentru impulsuri",
        text: "Este tot o diodă cu avalanșă, dar cu o joncțiune de zeci de ori mai mare, care suportă puteri de sute de wați timp de 1 ms. Dioda TVS nu este un stabilizator: tensiunea de limitare la curentul maxim de impuls este de circa 1,3 până la 1,6 ori mai mare decât tensiunea de străpungere.",
      },
      {
        name: "TL431 și referințele bandgap",
        text: "Sunt circuite integrate care se comportă ca o diodă Zener cu performanțe mai bune. O referință bandgap însumează tensiunea V_BE, care scade cu temperatura, și o tensiune proporțională cu temperatura absolută, obținând circa 1,2 V cu derivă termică mică. Referințele de tip paralel, de exemplu LM4040, furnizează, de exemplu, 2,5 V sau 4,096 V cu o precizie de 0,1 până la 1 % și funcționează începând de la curenți sub 100 µA. TL431 se poate regla între 2,5 V și 36 V cu ajutorul a două rezistoare.",
      },
    ],
    uses: [
      {
        title: "Stabilizatorul parametric",
        text: "Un rezistor conectat la tensiunea de intrare și o diodă Zener conectată la masă furnizează o tensiune fixă pentru o sarcină de câțiva mA. Pe rezistor cade diferența de tensiune, iar dioda Zener preia curentul pe care sarcina nu îl consumă. Stabilizatorul disipă putere și în gol, de aceea este potrivit doar pentru sarcini mici și constante.",
        example: "Diodă Zener de 9,1 V și rezistor de 1 kΩ, alimentate de la 24 V: curentul total este 14,9 mA. La o sarcină de 5 mA, prin dioda Zener trec circa 10 mA, iar dioda disipă 0,09 W.",
      },
      {
        title: "Referință pentru un stabilizator cu tranzistor",
        text: "O diodă Zener conectată în baza unui repetor pe emitor produce la ieșire tensiunea V_Z − 0,7 V, la un curent mult mai mare, deoarece rezistorul și dioda Zener trebuie să furnizeze numai curentul de bază. Acesta a fost stabilizatorul uzual înainte de apariția stabilizatoarelor integrate cu trei terminale.",
        example: "Diodă Zener de 5,6 V și tranzistor BD139 cu factorul de amplificare 50: la ieșire se obțin circa 4,9 V la 250 mA, cu un curent de bază de numai 5 mA.",
      },
      {
        title: "Protecția grilei tranzistoarelor MOSFET",
        text: "Majoritatea tranzistoarelor MOSFET suportă între grilă și sursă doar ±20 V. O diodă Zener de 12 până la 18 V, montată între grilă și sursă, limitează vârfurile de tensiune transmise prin capacitatea drenă-grilă și supratensiunile provenite de la circuitul de comandă.",
        example: "Grilă comandată de la o linie de 24 V printr-un divizor rezistiv: o diodă Zener de 15 V menține V_GS la cel mult 15 V, chiar dacă rezistorul inferior al divizorului se întrerupe și grila primește tensiunea liniei prin rezistorul superior.",
      },
      {
        title: "Eliberarea rapidă a releelor",
        text: "O diodă de regim liber simplă limitează tensiunea bobinei la 0,7 V, de aceea curentul scade lent și contactele se deschid cu întârziere. O diodă Zener legată în serie cu dioda de regim liber permite creșterea tensiunii pe bobină până la V_Z, iar energia acumulată se disipă de câteva ori mai repede. În acest caz, tranzistorul trebuie să suporte în stare blocată tensiunea V_alim + V_Z.",
        example: "Releu de 12 V cu o diodă Zener de 24 V în circuitul de regim liber: pe tranzistor apar circa 36,7 V, de aceea se alege un tranzistor de 60 V.",
      },
      {
        title: "Limitarea tensiunii la o intrare",
        text: "O diodă Zener montată după un rezistor serie împiedică tensiunea unei intrări să depășească V_Z. Curentul invers al diodei sub V_Z introduce însă o eroare, de aceea la intrările de 3,3 V ale convertoarelor analog-numerice se preferă adesea diodele de limitare conectate la alimentare.",
        example: "Linia de 24 V a unui senzor conectată la o intrare de 5 V: rezistor serie de 10 kΩ și diodă Zener de 4,7 V. La o tensiune accidentală de 30 V, prin dioda Zener trec 2,5 mA, iar dioda disipă 12 mW.",
      },
      {
        title: "Deplasarea de nivel și detecția unui prag",
        text: "O diodă Zener montată în serie introduce o cădere de tensiune constantă. Conectată în baza unui tranzistor, formează un detector de tensiune simplu, care comută numai când tensiunea de intrare depășește V_Z + 0,7 V.",
        example: "O diodă Zener de 10 V și un tranzistor npn aprind un LED când tensiunea unui acumulator de 12 V depășește circa 10,7 V. Pragul variază cu temperatura, după coeficientul de temperatură al diodei Zener și cel de −2 mV/°C al joncțiunii bază-emitor.",
      },
      {
        title: "Protecția crowbar la supratensiune",
        text: "O diodă Zener comandă poarta unui tiristor montat în paralel cu ieșirea sursei. Dacă stabilizatorul se defectează și tensiunea de ieșire depășește V_Z, tiristorul scurtcircuitează ieșirea și arde siguranța înainte ca sarcina să fie avariată.",
        example: "Linie de alimentare logică de 5 V: o diodă Zener de 6,2 V amorsează tiristorul la circa 6,8 V, sub tensiunea maximă absolută de 7 V a majorității circuitelor logice de 5 V.",
      },
      {
        title: "Sursă de zgomot",
        text: "Străpungerea în avalanșă se produce sub formă de impulsuri aleatoare, de aceea o diodă Zener de peste circa 7 V, la curent mic, generează un zgomot de bandă largă, cu amplitudini de la zeci de µV la câțiva mV. După amplificare, acest zgomot se folosește la testarea filtrelor și ca sursă fizică de numere aleatoare.",
      },
    ],
    properties: [
      {
        title: "Coeficientul de temperatură își schimbă semnul în jurul valorii de 5 ... 6 V",
        text: "Tensiunea unei diode Zener de 3,3 V scade cu circa 2 mV/°C, iar a uneia de 12 V crește cu circa 8 mV/°C. Pentru o derivă termică minimă fără compensare, se aleg diode de 5,1 până la 5,6 V.",
      },
      {
        title: "Se încălzește singură, iar tensiunea ei variază",
        text: "O diodă Zener în capsulă DO-35 are o rezistență termică față de mediu de circa 300 K/W. La 0,25 W, temperatura ei crește cu 75 °C, iar tensiunea unei diode de 12 V crește cu circa 0,6 V pe durata încălzirii. De aceea, diodele folosite ca referință se alimentează la un curent mic și constant.",
      },
      {
        title: "Produce zgomot",
        text: "Diodele Zener cu avalanșă produc un zgomot mult mai mare decât un rezistor egal cu rezistența lor dinamică, adesea între 10 µV și 1 mV în banda audio. Un condensator de 10 până la 100 µF montat în paralel cu dioda formează, împreună cu rezistorul serie, un filtru care reduce acest zgomot.",
      },
      {
        title: "Are capacitate mare",
        text: "Joncțiunea puternic dopată are o capacitate de la zeci la sute de pF, cea mai mare la diodele cu V_Z mică. Pe o linie de date rapidă, o diodă Zener folosită ca limitator rotunjește fronturile semnalului, de aceea liniile de date se protejează cu rețele de diode ESD cu capacitate mică, de circa 1 pF.",
      },
      {
        title: "O diodă Zener defectă rămâne de obicei în scurtcircuit",
        text: "La suprasolicitare, joncțiunea se topește și devine un scurtcircuit. Pentru componenta protejată, acest mod de defectare este sigur, dar linia de alimentare este scurtcircuitată, iar sursa este suprasolicitată.",
      },
    ],
    watch: [
      "Tensiunea V_Z și toleranța ei la curentul real de lucru, nu doar la curentul de test I_ZT",
      "Puterea disipată la tensiunea maximă de intrare, cu sarcina deconectată: cel mult jumătate din puterea totală P_tot",
      "Rezistența dinamică și curentul de cot: sub circa 4,7 V, stabilizarea este slabă",
      "Coeficientul de temperatură, minim în jurul valorilor de 5,1 ... 5,6 V, și încălzirea proprie",
      "Curentul invers sub V_Z și capacitatea, atunci când dioda limitează un semnal",
      "Un TL431 sau o referință bandgap, când circuitul cere o precizie mai bună de ±2 %",
    ],
  },
  led: {
    definition:
      "LED-ul (din engleză light-emitting diode, diodă electroluminescentă) este o diodă semiconductoare care emite lumină atunci când joncțiunea pn este polarizată direct, fenomen numit electroluminescență. Materialul semiconductor determină culoarea luminii și, odată cu ea, tensiunea directă: circa 1,8 ... 2,2 V la LED-urile roșii și circa 2,8 ... 3,3 V la cele albastre și albe. Intensitatea luminoasă depinde de curent, de aceea un LED se alimentează întotdeauna la un curent controlat, niciodată direct de la o sursă de tensiune.",
    how: [
      "La polarizare directă, electronii din regiunea n și golurile din regiunea p ajung într-un strat activ subțire, unde se recombină. Fiecare recombinare eliberează o energie egală cu lărgimea benzii interzise E_g. Într-un semiconductor cu bandă interzisă directă, de exemplu GaAs, AlInGaP sau InGaN, această energie este emisă sub formă de foton. Siliciul are bandă interzisă indirectă și transformă energia mai ales în căldură, de aceea siliciul nu se folosește la fabricarea LED-urilor. Energia fotonului determină lungimea de undă, λ ≈ 1240 / E_g, cu λ în nm și E_g în eV. Tensiunea directă este apropiată de această energie, V_F ≈ hc / (λe), adică circa 1,9 V la 650 nm și 2,7 V la 460 nm, la care se adaugă câteva zecimi de volt pierdute pe rezistența serie a cipului.",
      "LED-urile roșii, portocalii și galbene se fabrică din AlInGaP pe substrat de GaAs. LED-urile albastre, verzi pure și albe se fabrică din InGaN pe substrat de safir sau de carbură de siliciu. Un LED alb este un cip albastru, cu lungimea de undă de circa 450 nm, acoperit cu un strat de luminofor galben: o parte din lumina albastră trece prin strat, restul este convertită în lumină galbenă, iar amestecul este perceput ca alb. Un luminofor cu mai multă componentă roșie dă un alb cald, de 2700 până la 3000 K, iar unul cu mai puțină componentă roșie dă un alb rece, de 5000 până la 6500 K. Un LED colorat emite într-o bandă îngustă de lungimi de undă, de 20 până la 30 nm.",
      "Ca la orice diodă, curentul crește exponențial cu tensiunea, astfel încât o creștere a tensiunii cu 0,1 V poate dubla curentul. Curentul se stabilește cu un rezistor serie sau cu un circuit de comandă cu curent constant, iar fluxul luminos este aproximativ proporțional cu acest curent. Un LED alb de calitate are o eficacitate luminoasă de 150 până la 200 lm/W, față de circa 15 lm/W la un bec cu incandescență. Cu toate acestea, circa 60 până la 70 % din puterea absorbită se transformă în căldură în cip. La curenți și temperaturi mari, eficacitatea scade (fenomen numit droop), iar fluxul luminos se reduce lent, pe parcursul a zeci de mii de ore de funcționare.",
    ],
    types: [
      {
        name: "LED-uri indicatoare de 3 mm și 5 mm",
        text: "Au capsulă din epoxid cu rol de lentilă, terminale pentru montaj prin găuri, curent de test de 20 mA și unghi de emisie de 15° până la 60°. Terminalul mai lung este anodul, iar porțiunea teșită a gulerului capsulei marchează catodul. Se folosesc pe panourile frontale și în montajele experimentale pe breadboard.",
      },
      {
        name: "LED-uri SMD",
        text: "Se fabrică în capsule de la 0402 la 1206, iar pentru benzile LED în capsule 2835, 3528 sau 5050. Au unghiul de emisie de 120° până la 140° și lucrează la curenți de la câțiva mA până la circa 150 mA. Sunt indicatoarele de stare obișnuite de pe orice placă electronică.",
      },
      {
        name: "LED-uri de putere și COB",
        text: "Sunt cipuri de 1 până la 10 W, alimentate la 350 mA până la 3 A, montate pe un suport ceramic și lipite pe un cablaj cu miez metalic. Tehnologia COB (chip on board) plasează zeci de cipuri sub un singur strat de luminofor, cu puteri de la 10 W la peste 100 W, pentru lămpi și proiectoare.",
      },
      {
        name: "LED-uri RGB și adresabile",
        text: "Conțin trei cipuri, roșu, verde și albastru, în aceeași capsulă, iar culoarea rezultă din amestecarea lor prin modularea în lățime a impulsurilor (PWM). LED-urile adresabile, de exemplu WS2812B, au în plus un circuit de comandă integrat și primesc datele de culoare pe un singur fir, astfel încât sute de LED-uri pot fi conectate în lanț la un singur pin de microcontroler.",
      },
      {
        name: "LED-uri în infraroșu și ultraviolet",
        text: "LED-urile în infraroșu (IR) emit la 850 nm sau 940 nm (GaAs, AlGaAs) și se folosesc în telecomenzi, bariere optice și camere de supraveghere pe timp de noapte. Lumina lor este invizibilă, au tensiunea directă de 1,2 până la 1,6 V și suportă impulsuri de 1 A. LED-urile ultraviolete (UV) de 365 până la 405 nm se folosesc la întărirea rășinilor și la verificarea bancnotelor. Cele din ultravioletul îndepărtat, sub 280 nm, se folosesc la dezinfecție, dar sunt periculoase pentru piele și ochi.",
      },
      {
        name: "Dioda laser",
        text: "Este o joncțiune de tip LED plasată între două oglinzi, astfel încât, peste un anumit curent de prag, lumina este amplificată prin emisie stimulată. Produce un fascicul îngust și coerent, cu o lățime spectrală de ordinul a 1 nm sau mai mică. Are nevoie de un circuit de comandă care limitează strict curentul, deoarece o depășire cu câteva procente a curentului maxim distruge oglinzile. Se folosește în transmisiile prin fibră optică, în cititoarele de coduri de bare, în sistemele lidar și în indicatoarele laser.",
      },
    ],
    uses: [
      {
        title: "Indicarea stării",
        text: "Un LED conectat printr-un rezistor la un pin de microcontroler semnalizează prezența alimentării, activitatea sau defectele. LED-urile moderne sunt suficient de luminoase la câțiva mA, astfel încât încarcă neglijabil pinul și sursa de alimentare.",
        example: "LED SMD verde-gălbui (GaP, V_F ≈ 2,0 V) la 2 mA, alimentat de la 3,3 V: R = (3,3 − 2,0) / 0,002 = 650 Ω, se alege 680 Ω. Consumul este de 6,6 mW.",
      },
      {
        title: "Iluminatul general",
        text: "LED-urile albe au înlocuit becurile cu incandescență și tuburile fluorescente, deoarece produc de 5 până la 10 ori mai multă lumină pe watt decât un bec și au o durată de viață de 25 000 până la 50 000 de ore. O lampă conține multe LED-uri legate în serie, alimentate de un circuit de comandă cu curent constant.",
        example: "Un bec cu LED-uri de 9 W produce circa 800 lm, la fel ca un bec cu incandescență de 60 W.",
      },
      {
        title: "Reglarea luminii prin PWM",
        text: "Reducerea curentului modifică ușor și culoarea luminii. Dacă LED-ul este comutat rapid între zero și curentul nominal, culoarea rămâne aceeași, iar ochiul percepe valoarea medie a luminii. Peste circa 200 Hz pâlpâirea nu mai este vizibilă, iar peste circa 1 kHz nici camerele video nu mai înregistrează benzi.",
        example: "Un curent de 20 mA cu factor de umplere de 25 % produce aceeași lumină ca un curent continuu de circa 5 mA, dar cu culoarea corespunzătoare curentului de 20 mA.",
      },
      {
        title: "Afișaje",
        text: "Afișajele cu șapte segmente, afișajele matriceale și ecranele video de mari dimensiuni sunt matrice de LED-uri. Un afișaj multiplexat aprinde pe rând câte o cifră sau câte un rând, suficient de repede pentru ca toate să pară aprinse simultan, astfel încât patru cifre necesită 12 pini în loc de 32.",
        example: "Patru cifre multiplexate la 200 Hz: fiecare cifră este aprinsă 1,25 ms din 5 ms, deci pentru aceeași luminozitate are nevoie de un curent de vârf de circa 4 ori mai mare.",
      },
      {
        title: "Optocuploare",
        text: "Un LED în infraroșu și un fototranzistor sunt montate față în față în aceeași capsulă, separate printr-un strat de plastic transparent. Semnalul se transmite sub formă de lumină, de aceea între cele două părți poate exista o diferență de potențial de mii de volți. Optocuploarele se folosesc în sursele alimentate de la rețea și pe intrările echipamentelor industriale.",
        example: "PC817: tensiune de izolație de 5000 V efectivi; un curent de 5 mA prin LED produce un curent de colector între 2,5 mA și 30 mA, în funcție de clasa factorului de transfer.",
      },
      {
        title: "Telecomenzi în infraroșu și transmisii de date",
        text: "Un LED în infraroșu, comandat în impulsuri cu frecvența de 36 până la 40 kHz, transmite coduri către un modul receptor care ignoră lumina constantă. Deoarece impulsurile sunt scurte, LED-ul suportă un curent de câteva ori mai mare decât curentul continuu admis. LED-urile și diodele laser transmit date și prin fibre optice din plastic sau din sticlă.",
        example: "LED de 940 nm la un curent de vârf de 300 mA, cu factor de umplere de 1/3 în timpul fiecărei rafale: distanța de transmisie până la un receptor TSOP este de circa 10 m.",
      },
      {
        title: "Senzori optici",
        text: "LED-ul este sursa de lumină din barierele optice, detectoarele de fum, pulsoximetre și traductoarele optice de poziție (encodere). Pulsoximetrele folosesc lumină roșie, de circa 660 nm, și infraroșie, de circa 940 nm, deoarece sângele oxigenat și cel neoxigenat absorb diferit aceste lungimi de undă.",
      },
    ],
    properties: [
      {
        title: "Lumina depinde de curent, nu de tensiune",
        text: "În jurul punctului de funcționare, o creștere a tensiunii cu 0,1 V poate dubla curentul. Tensiunile directe a două LED-uri de același tip pot diferi cu 0,2 V, astfel încât, la aceeași tensiune fixă, unul poate rămâne aproape stins, iar celălalt se poate distruge. De aceea, la un LED se impune curentul, niciodată tensiunea.",
      },
      {
        title: "Temperatura reduce fluxul luminos și durata de viață",
        text: "Un LED roșu cu AlInGaP pierde circa 30 până la 40 % din fluxul luminos între 25 °C și 85 °C, iar unul alb circa 10 %. Durata de viață se exprimă prin parametrul L70, adică numărul de ore după care fluxul luminos scade la 70 % din valoarea inițială: adesea 50 000 de ore la o temperatură specificată, mult mai puțin dacă joncțiunea lucrează la o temperatură mai mare.",
      },
      {
        title: "Ochiul nu percepe lumina liniar",
        text: "Ochiul percepe luminozitatea aproximativ după o scară logaritmică. Creșterea curentului de la 10 mA la 20 mA dublează fluxul luminos, dar LED-ul pare doar puțin mai luminos. La reglarea prin PWM se aplică o corecție gamma, altfel treptele de la nivelurile mici par salturi mari.",
      },
      {
        title: "Culoarea și intensitatea diferă de la un exemplar la altul",
        text: "După fabricație, LED-urile sunt sortate pe clase de intensitate luminoasă, culoare și tensiune directă. LED-urile albe se clasifică după temperatura de culoare și după indicele de redare a culorilor (CRI): valoarea 80 este obișnuită, iar valori de 90 și peste se aleg pentru magazine, muzee și fotografie.",
      },
      {
        title: "LED-ul poate detecta și lumina",
        text: "Iluminat cu lumină de aceeași culoare sau cu lungime de undă mai mică, un LED produce un fotocurent mic și o tensiune în gol ceva mai mică decât tensiunea lui directă. Unele circuite folosesc același LED atât ca sursă de lumină, cât și ca senzor de lumină ambiantă.",
      },
    ],
    watch: [
      "Domeniul tensiunii directe în raport cu tensiunea de alimentare: la V_F maxim trebuie să rămână cel puțin 1 V pe rezistor",
      "Curentul potrivit aplicației: câțiva mA pentru indicatoare și cel mult 70 % din curentul maxim admis la temperatura de lucru",
      "Unghiul de emisie împreună cu intensitatea luminoasă în mcd, iar pentru iluminat fluxul luminos în lumeni",
      "Culoarea sau lungimea de undă, iar la LED-urile albe temperatura de culoare și indicele CRI",
      "Temperatura joncțiunii și răcirea, pentru orice LED care disipă peste circa 0,2 W",
      "Clasa de sortare, pentru LED-urile montate alăturat care trebuie să arate la fel",
    ],
  },
  photodiode: {
    definition:
      "Fotodioda este o diodă semiconductoare a cărei joncțiune este expusă luminii și care transformă radiația luminoasă absorbită în curent electric. Fotocurentul este proporțional cu puterea radiației incidente pe un domeniu de 6 până la 9 decade, de aceea fotodioda este componenta obișnuită pentru măsurarea luminii, nu doar pentru detecția ei. Fotodioda realizează conversia inversă celei dintr-un LED: LED-ul transformă curentul în lumină, iar fotodioda transformă lumina în curent.",
    how: [
      "Un foton cu energia mai mare decât lărgimea benzii interzise, de 1,12 eV la siliciu, poate genera o pereche electron-gol. Dacă perechea apare în zona de sarcină spațială sau în apropierea ei, câmpul electric intern deplasează electronul spre regiunea n și golul spre regiunea p, iar prin circuitul exterior circulă un curent în sensul invers al diodei. Fiecare foton absorbit generează cel mult un electron, de aceea fotocurentul este I_ph = S_λ × P, unde S_λ este sensibilitatea spectrală, în A/W, iar P este puterea luminii incidente. La siliciu, sensibilitatea are un maxim de circa 0,6 A/W în jurul lungimii de undă de 900 nm.",
      "Domeniul de lungimi de undă depinde de material. Peste circa 1100 nm, energia fotonului este mai mică decât lărgimea benzii interzise a siliciului, iar radiația trece prin cristal fără să fie absorbită. Lumina violetă și radiația ultravioletă, sub circa 400 nm, sunt absorbite foarte aproape de suprafață, iar mulți purtători se recombină înainte să ajungă la joncțiune. Radiația din infraroșul apropiat, de 900 nm, pătrunde în siliciu circa 30 µm, deci necesită un strat absorbant gros. Pentru lungimile de undă de 1300 nm și 1550 nm, folosite în transmisiile prin fibră optică, se utilizează fotodiode cu germaniu sau cu InGaAs în locul celor cu siliciu.",
      "Fotodioda poate lucra în două regimuri. În regim fotovoltaic, fără polarizare, curentul de întuneric este practic nul și zgomotul este minim, ceea ce o face potrivită pentru luxmetrele de precizie, însă capacitatea joncțiunii este maximă și răspunsul este lent. În regim fotoconductiv, cu o polarizare inversă de la câțiva volți la zeci de volți, zona de sarcină spațială se lărgește, capacitatea scade de 2 până la 5 ori și răspunsul devine mai rapid, cu prețul unui curent de întuneric mai mare. În ambele regimuri, un amplificator transimpedanță menține constantă tensiunea pe diodă și transformă fotocurentul în tensiune: V_ieș = I_ph × R_f.",
    ],
    types: [
      {
        name: "Fotodioda pn",
        text: "Are o joncțiune simplă, cu zona de sarcină spațială îngustă. Curentul de întuneric este mic și liniaritatea este bună, dar capacitatea este mai mare, iar răspunsul în infraroșu este mai lent. Se întâlnește în luxmetre și în senzorii integrați de culoare și de lumină ambiantă.",
      },
      {
        name: "Fotodioda PIN",
        text: "Între regiunile p și n se află un strat gros de semiconductor nedopat, numit strat intrinsec (de aici numele p-i-n), care formează o zonă de sarcină spațială largă. Fotodioda PIN absoarbe mai bine radiația infraroșie, are capacitate mai mică și timpi de răspuns de la câteva nanosecunde la circa 100 ns. Este componenta obișnuită din receptoarele în infraroșu și din transmisiile de date, de exemplu BPW34.",
      },
      {
        name: "Fotodioda cu avalanșă (APD)",
        text: "Fotodioda cu avalanșă (APD, avalanche photodiode) este polarizată invers aproape de tensiunea de străpungere, de 100 până la 400 V la siliciu, astfel încât fiecare electron generat de lumină declanșează o avalanșă, cu o amplificare internă de 10 până la 100 sau mai mult. Detectează lumină mai slabă decât o fotodiodă PIN, dar amplificarea variază puternic cu temperatura, de aceea tensiunea de polarizare trebuie corectată în funcție de temperatură. Se folosește în sistemele lidar, în telemetrele laser și în transmisiile prin fibră optică pe distanțe mari.",
      },
      {
        name: "Fototranzistorul",
        text: "Este un tranzistor a cărui joncțiune bază-colector funcționează ca fotodiodă. Factorul de amplificare al tranzistorului, de 100 până la 1000, multiplică fotocurentul, astfel încât fototranzistorul, conectat cu un simplu rezistor de pull-up, poate comanda direct o intrare logică. Este însă mai lent, cu timpi de răspuns de circa 10 µs, și mai puțin liniar. Se folosește în senzorii cu fantă, în traductoarele optice de poziție (encodere) și în optocuploare.",
      },
      {
        name: "Modulul receptor în infraroșu",
        text: "Conține o fotodiodă PIN, un amplificator cu control automat al amplificării, un filtru trece-bandă acordat pe o singură frecvență din domeniul 36 ... 56 kHz, de obicei 38 kHz, și un demodulator, toate sub un filtru negru care oprește lumina vizibilă. La ieșire furnizează impulsuri logice curate și este foarte puțin influențat de lumina soarelui sau a lămpilor. Este receptorul obișnuit al telecomenzilor.",
      },
      {
        name: "Fotodiode sensibile la poziție, matrice de fotodiode și celule solare",
        text: "O fotodiodă cu patru cadrane sau cu efect lateral determină poziția unui spot luminos din raportul curenților săi, cu o rezoluție de ordinul micrometrilor. Senzorii liniari și senzorii de imagine din camere conțin pe un singur cip de la mii la milioane de fotodiode. Celula solară este o fotodiodă de suprafață foarte mare, folosită fără polarizare, în regim fotovoltaic, pentru a furniza energie: o celulă de siliciu produce circa 0,6 V în gol și circa 0,5 V în punctul de putere maximă.",
      },
    ],
    uses: [
      {
        title: "Receptoarele de telecomandă",
        text: "Fotodioda din modulul receptor captează rafalele de 38 kHz emise de un LED în infraroșu aflat în cealaltă parte a încăperii. Filtrul trece-bandă rejectează lumina constantă și pâlpâirea de 100 Hz a lămpilor, care pot fi de mii de ori mai intense decât semnalul util.",
      },
      {
        title: "Transmisiile prin fibră optică",
        text: "La capătul fibrei, o fotodiodă PIN sau APD de dimensiuni mici și rapidă transformă impulsurile de lumină înapoi în date. Aria mică menține capacitatea sub 1 pF, ceea ce permite viteze de transmisie de ordinul Gbit/s.",
        example: "Fotodiodă PIN cu InGaAs la 1550 nm, cu sensibilitatea de circa 0,9 A/W: o putere optică recepționată de 10 µW produce un fotocurent de 9 µA.",
      },
      {
        title: "Detectoarele de fum",
        text: "Un LED în infraroșu și o fotodiodă sunt orientate sub un unghi într-o cameră întunecată, astfel încât, în mod normal, lumina nu ajunge la fotodiodă. Particulele de fum împrăștie o parte din lumină spre fotodiodă, iar fotocurentul crește de la o valoare aproape nulă.",
      },
      {
        title: "Pulsoximetrele și măsurarea pulsului",
        text: "O fotodiodă măsoară lumina roșie și infraroșie care trece printr-un deget. La fiecare bătaie a inimii, volumul de sânge din țesut variază, iar lumina transmisă variază cu circa 1 până la 2 %. Raportul dintre variațiile celor două lungimi de undă indică saturația de oxigen a sângelui.",
        example: "Un fotocurent continuu de 1 µA conține o componentă variabilă, datorată pulsului, de numai 10 până la 20 nA, de aceea componenta continuă se elimină înaintea etajului principal de amplificare.",
      },
      {
        title: "Sistemele lidar și telemetrele",
        text: "Un laser emite un impuls scurt, iar o fotodiodă cu avalanșă recepționează ecoul slab reflectat de obiect. Distanța rezultă din timpul de propagare: lumina parcurge circa 30 cm într-o nanosecundă, iar drumul ei este dus-întors, deci fiecărei nanosecunde îi corespund 15 cm de distanță.",
        example: "Ecoul sosește după 667 ns: obiectul se află la 100 m.",
      },
      {
        title: "Luxmetrele și senzorii de lumină ambiantă",
        text: "O fotodiodă prevăzută cu un filtru care reproduce sensibilitatea spectrală a ochiului măsoară iluminarea în lucși. Telefoanele și monitoarele folosesc același principiu pentru reglarea luminozității ecranului. Deoarece fotocurentul este liniar pe multe decade, o singură fotodiodă acoperă domeniul de la lumina lunii la lumina directă a soarelui.",
        example: "Lumina lunii produce o iluminare de circa 0,1 lx, iar lumina directă a soarelui circa 100 000 lx: raportul de 10⁶ necesită o amplificare comutabilă sau logaritmică.",
      },
      {
        title: "Traductoarele optice, cititoarele de coduri de bare și barierele optice",
        text: "O fotodiodă sau un fototranzistor detectează un fascicul de lumină întrerupt de un disc cu fante, de o bară tipărită sau de un obiect. Prin numărarea impulsurilor se determină poziția, viteza sau un cod.",
        example: "Un disc cu 500 de fante montat pe un motor care se rotește cu 3000 rot/min produce 25 000 de impulsuri pe secundă, deci timpul de răspuns al senzorului trebuie să fie mult sub 40 µs.",
      },
    ],
    properties: [
      {
        title: "Este liniară pe un domeniu foarte larg",
        text: "Măsurat cu un amplificator transimpedanță, fotocurentul rămâne proporțional cu puterea luminoasă de la pA până la mA. Dacă fotodioda debitează doar pe un rezistor de sarcină, răspunsul nu mai este liniar când tensiunea pe rezistor ajunge la circa 0,3 V, deoarece dioda începe să conducă în sens direct.",
      },
      {
        title: "Curentul de întuneric se dublează aproximativ la fiecare 10 °C",
        text: "O fotodiodă cu un curent de întuneric de 1 nA la 25 °C are circa 64 nA la 85 °C. Acest curent stabilește cea mai slabă lumină care mai poate fi măsurată într-un aparat care lucrează la temperatură ridicată. În regim fotovoltaic, fără polarizare, cea mai mare parte a curentului de întuneric dispare.",
      },
      {
        title: "Capacitatea limitează viteza de răspuns",
        text: "Capacitatea crește proporțional cu aria, fiind de circa 10 pF/mm² fără polarizare, la fotodiodele uzuale. O arie mare colectează mai multă lumină, dar răspunsul este mai lent. Într-un circuit real, viteza de răspuns este determinată de această capacitate împreună cu amplificatorul, nu numai de fotodiodă.",
      },
      {
        title: "Lumina soarelui este cea mai mare sursă de perturbații",
        text: "Lumina directă a soarelui aduce pe o fotodiodă neprotejată circa 1 mW/mm², mult mai mult decât un semnal infraroșu obișnuit. Semnalul util se separă de lumina ambiantă cu filtre care opresc lumina vizibilă, cu o sursă de lumină modulată și cu cuplaj în curent alternativ.",
      },
      {
        title: "Orice joncțiune expusă la lumină se comportă ca o fotodiodă",
        text: "Diodele în capsulă de sticlă, LED-urile și chiar circuitele integrate în capsule transparente reacționează la lumină. Un circuit integrat în capsulă la nivel de plachetă (wafer-level), fără strat de protecție negru, se poate reseta când este iluminat de blițul unei camere foto.",
      },
    ],
    watch: [
      "Domeniul spectral și filtrul, potrivite cu sursa de lumină: filtru care oprește lumina vizibilă pentru infraroșu, filtru cu sensibilitatea ochiului pentru măsurarea în lucși",
      "Sensibilitatea spectrală la lungimea de undă folosită, pentru a estima domeniul fotocurentului",
      "Compromisul dintre arie și capacitate: arie mare pentru lumină slabă, arie mică pentru viteză",
      "Curentul de întuneric la temperatura maximă, comparat cu cel mai slab semnal de măsurat",
      "Regimul de polarizare și un amplificator cu curent de intrare de ordinul pA",
      "Un fototranzistor sau un modul receptor, atunci când este suficientă detecția prezenței sau absenței luminii",
    ],
  },
};
