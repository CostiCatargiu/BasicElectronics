import type { OverviewRo } from "./types";

export const transistorsRo: Record<string, OverviewRo> = {
  npn: {
    definition:
      "Tranzistorul bipolar NPN este un dispozitiv semiconductor activ, cu două joncțiuni pn în succesiune npn și trei terminale: emitor, bază și colector. Un curent mic introdus în bază comandă un curent de colector de circa 100 de ori mai mare, de aceea tranzistorul poate amplifica și poate funcționa ca întrerupător comandat. Spre deosebire de MOSFET, tranzistorul bipolar are nevoie de un curent de bază permanent ca să rămână în conducție, în schimb are, la același curent, cea mai mare transconductanță dintre tranzistoarele uzuale.",
    how: [
      "Pastila de siliciu are trei regiuni: emitorul N, puternic dopat, baza P, foarte subțire, de circa 1 µm sau mai puțin, și colectorul N. Când joncțiunea bază-emitor este polarizată direct cu circa 0,65 V, emitorul injectează electroni în bază. Deoarece baza este foarte subțire, circa 99 % dintre electroni o traversează fără să se recombine și sunt preluați de câmpul joncțiunii bază-colector, polarizată invers. Curentul de bază, de circa 1 % din curentul de emitor, acoperă recombinarea din bază și golurile injectate din bază în emitor. De aici rezultă relația I_C ≈ β × I_B, cu factorul de amplificare în curent β în jur de 100.",
      "În realitate, curentul de colector este comandat de tensiunea bază-emitor, după o lege exponențială: I_C = I_S × e^(V_BE / V_T), unde V_T ≈ 26 mV la temperatura camerei. O creștere a lui V_BE cu 18 mV dublează curentul de colector, iar una de 60 mV îl mărește de 10 ori. Transconductanța este g_m = I_C / V_T, adică circa 38 mS (38 mA/V) la 1 mA. Factorul β este doar un raport care rezultă din fizica dispozitivului și variază de 3 până la 7 ori între exemplare de același tip.",
      "Tranzistorul are trei regiuni de funcționare. În regiunea de blocare, V_BE este sub circa 0,5 V, iar prin tranzistor circulă doar curenți de ordinul nanoamperilor. În regiunea activă normală, joncțiunea bază-emitor este polarizată direct, joncțiunea bază-colector este polarizată invers (colectorul are un potențial mai mare decât baza), iar I_C urmărește curentul de bază; în această regiune lucrează amplificatoarele. În regiunea de saturație, curentul de bază depășește valoarea I_C / β cerută de sarcină, tensiunea colector-emitor scade la 0,1 V până la 0,3 V, iar tranzistorul echivalează cu un întrerupător închis.",
    ],
    types: [
      {
        name: "De semnal mic",
        text: "Se fabrică în capsule TO-92 sau SOT-23, pentru 100 mA până la 600 mA și 40 V până la 60 V, cu frecvența de tranziție f_T în jur de 300 MHz. Exemple tipice sunt BC547, 2N3904 și 2N2222A. Se folosesc pentru comutarea sarcinilor mici și în etajele de amplificare.",
      },
      {
        name: "De putere",
        text: "Se fabrică în capsule TO-126, TO-220, TO-247 sau TO-3, pentru curenți de la 1 A până la 15 A și peste. La curenți de câțiva amperi, β scade la 20 până la 70, iar baza mai groasă și pastila mare limitează f_T la câțiva MHz. Se folosesc în etajele finale audio liniare și ca element de reglaj serie în stabilizatoare.",
      },
      {
        name: "Darlington",
        text: "Sunt două tranzistoare în aceeași capsulă, cu emitorul primului legat la baza celui de-al doilea. Factorul β ajunge la 1000 sau mai mult, dar V_BE este de circa 1,2 V până la 1,4 V, iar tensiunea colector-emitor în conducție nu scade sub circa 0,7 V.",
      },
      {
        name: "De radiofrecvență",
        text: "Au baza foarte subțire și pastila mică, de aceea ating o frecvență de tranziție de 5 GHz și peste, la curenți de 10 mA până la 50 mA. Se folosesc în amplificatoarele de antenă și în oscilatoare și se fabrică în capsule SOT-23 sau mai mici.",
      },
      {
        name: "Cu rezistoare integrate (digitale)",
        text: "Rezistorul de bază și un rezistor între bază și emitor sunt integrate în capsulă, de exemplu ambele de 10 kΩ. Baza se comandă direct de la un pin logic, astfel încât fiecare comutator are cu două componente mai puțin.",
      },
      {
        name: "Rețele de tranzistoare",
        text: "Mai multe tranzistoare sunt realizate pe aceeași pastilă. Circuitul ULN2003 conține șapte tranzistoare Darlington de 50 V și 500 mA, cu rezistoare de bază și diode de descărcare, pentru comanda releelor, a motoarelor pas cu pas și a grupurilor de becuri.",
      },
    ],
    uses: [
      {
        title: "Comutarea unei sarcini de la un pin logic",
        text: "Un pin de intrare-ieșire al unui microcontroler poate furniza doar 10 mA până la 20 mA. Un tranzistor NPN montat între sarcină și masă îi permite să comute un curent de cel puțin zece ori mai mare, chiar pentru o sarcină alimentată la o tensiune mai mare decât cea a circuitelor logice. Baza primește mai mult curent decât strictul necesar, astfel încât tranzistorul intră în saturație și disipă puțină putere.",
        example: "Buzzer de 5 V și 30 mA comandat de la un pin de 3,3 V: I_B = 3 mA, R_B = (3,3 − 0,8) / 3 mA ≈ 830 Ω, se alege 820 Ω.",
      },
      {
        title: "Amplificator în montaj emitor comun",
        text: "Semnalul se aplică pe bază, iar ieșirea se culege din colector. Montajul amplifică în tensiune și inversează faza semnalului. Un rezistor în emitor, care introduce o reacție negativă locală (degenerare de emitor), fixează amplificarea la circa R_C / R_E, practic independent de β.",
        example: "12 V, I_C = 1 mA, R_C = 4,7 kΩ, R_E = 470 Ω: amplificarea ≈ −4700 / (470 + 26) ≈ −9,5.",
      },
      {
        title: "Repetor pe emitor (etaj tampon)",
        text: "Tensiunea din emitor urmărește tensiunea bazei, cu circa 0,65 V mai jos, iar amplificarea în tensiune este puțin sub 1. Rezistența de intrare este aproximativ rezistența de sarcină înmulțită cu β, de aceea o sursă de semnal cu rezistență internă mare poate comanda o sarcină de rezistență mică.",
        example: "Cu β = 100 și o sarcină de 1 kΩ în emitor, rezistența de intrare la bază este de circa 100 kΩ.",
      },
      {
        title: "Sursă de curent constant",
        text: "Baza se menține la o tensiune fixă, iar în emitor se montează un rezistor. Tensiunea pe rezistorul de emitor, deci și curentul, rămâne constantă indiferent de tensiunea colectorului, atâta timp cât tranzistorul rămâne în regiunea activă.",
        example: "Baza la 2,5 V, dată de o referință, și R_E = 180 Ω: I = (2,5 − 0,65) / 180 ≈ 10 mA, pentru un șir de LED-uri.",
      },
      {
        title: "Oglindă de curent și etaj diferențial",
        text: "Două tranzistoare identice, cu aceeași tensiune V_BE, conduc același curent, astfel încât un curent îl reproduce pe altul; acesta este principiul oglinzii de curent. Două tranzistoare cu emitoarele legate la o sursă de curent comună își împart acest curent în funcție de diferența tensiunilor de bază; acesta este etajul diferențial. Cele două structuri stau la baza oricărui amplificator operațional și a oricărui comparator.",
        example: "Într-un etaj diferențial cu un curent comun de 1 mA, o diferență de doar 100 mV între baze trimite circa 98 % din curent printr-un singur tranzistor.",
      },
      {
        title: "Măsurarea temperaturii",
        text: "La curent constant, tensiunea V_BE scade cu circa 2 mV/°C. Multe circuite integrate senzor de temperatură, precum și senzorii interni ai microcontrolerelor, măsoară diferența dintre valorile V_BE la doi curenți diferiți, diferență care este proporțională cu temperatura absolută.",
        example: "La curenți în raport de 10:1, ΔV_BE = V_T × ln 10 ≈ 59 mV la 25 °C, cu o variație de 0,2 mV/°C.",
      },
      {
        title: "Oscilatoare",
        text: "Două tranzistoare care se comandă reciproc prin condensatoare formează un multivibrator astabil, circuitul clasic care face un LED să clipească. Un singur tranzistor cu un circuit LC sau cu un cristal de cuarț formează un oscilator Colpitts, pentru frecvențe de la câțiva kHz până la sute de MHz.",
        example: "Astabil cu 47 kΩ și 10 µF pe fiecare ramură: T ≈ 1,39 × RC = 0,65 s, adică circa 1,5 Hz.",
      },
    ],
    properties: [
      {
        title: "Conduce mai mult când se încălzește",
        text: "La V_BE constant, curentul de colector se dublează aproximativ la fiecare 10 °C. Un tranzistor încălzit conduce mai mult, se încălzește și mai tare, iar procesul se poate autoîntreține până la distrugere; fenomenul se numește ambalare termică. Un rezistor de emitor pe care cad 0,1 V până la 1 V previne fenomenul, deoarece creșterea curentului mărește căderea pe rezistor și micșorează V_BE.",
      },
      {
        title: "Colectorul nu este o sursă de curent ideală",
        text: "Când V_CE crește, regiunea efectivă a bazei se îngustează și I_C crește ușor. Acest efect Early se caracterizează prin tensiunea Early V_A, de 50 V până la 100 V la tranzistoarele de semnal mic. Rezistența de ieșire este V_A / I_C, adică 100 kΩ la 1 mA pentru V_A = 100 V, iar amplificarea maximă a unui singur etaj este g_m × r_o = V_A / V_T, de circa 2000 până la 4000.",
      },
      {
        title: "Saturația întârzie blocarea",
        text: "În saturație, baza acumulează o sarcină în exces, care trebuie evacuată înainte ca curentul de colector să înceapă să scadă. Acest timp de stocare ajunge la circa 200 ns la 2N3904 și la câteva microsecunde la tranzistoarele de putere. Comutatoarele cu diodă Schottky între bază și colector, care împiedică saturația, și cele cu MOSFET nu au această întârziere.",
      },
      {
        title: "Joncțiunea bază-emitor se străpunge la 5 V până la 6 V în polarizare inversă",
        text: "Dacă baza ajunge cu mai mult de circa 6 V sub emitor, joncțiunea bază-emitor intră în străpungere, ca o diodă Zener. Chiar și străpungerile de scurtă durată micșorează definitiv factorul β, de aceea în circuitele în care baza poate primi tensiuni negative mari se adaugă o diodă de protecție.",
      },
      {
        title: "Limita nu este dată doar de putere",
        text: "La tensiuni V_CE mari, curentul se concentrează în puncte fierbinți ale pastilei, fenomen numit a doua străpungere. De aceea, aria de funcționare sigură (SOA) a unui tranzistor de putere poate permite la 50 V doar o treime din curentul care ar rezulta din raportul P_tot / V_CE.",
      },
    ],
    watch: [
      "Tensiunea V_CEO, cu rezervă față de tensiunea maximă de alimentare, inclusiv față de vârfurile produse de bobine",
      "Valoarea minimă a lui β la curentul de colector din circuit, nu valoarea tipică dată la curentul optim",
      "Puterea disipată și temperatura joncțiunii în capsula aleasă, calculate cu rezistența termică R_thJA",
      "Frecvența de tranziție f_T la amplificatoare și timpul de stocare la comutația rapidă",
      "Stabilitatea punctului de funcționare: rezistor de emitor acolo unde tranzistorul lucrează în regiunea activă",
      "Pentru sarcini de peste circa 0,5 A comandate de la un pin logic, alternativa unui MOSFET cu comandă la nivel logic",
    ],
  },
  pnp: {
    definition:
      "Tranzistorul bipolar PNP este un dispozitiv semiconductor cu două joncțiuni pn în succesiune pnp. Are aceeași structură cu trei regiuni ca tranzistorul NPN, dar cu tipurile de dopare inversate: emitor P, bază N și colector P. Curentul circulă de la emitor la colector atunci când din bază iese un curent mic, baza aflându-se cu circa 0,65 V sub emitor. Tranzistorul PNP comută sau reglează curentul pe linia pozitivă a alimentării, de aceea se folosește acolo unde sarcina trebuie să rămână conectată la masă.",
    how: [
      "La tranzistorul PNP, emitorul injectează în bază goluri, nu electroni. În rest, funcționarea este aceeași ca la NPN, cu toate tensiunile și curenții de sens opus: I_C = I_S × e^(V_EB / V_T), cu aceeași valoare V_T ≈ 26 mV și aceeași creștere de 60 mV a tensiunii pentru o creștere de 10 ori a curentului. Deoarece sensurile sunt opuse, foile de catalog dau V_CEO, I_C și V_CE(sat) cu semnul minus.",
      "În siliciu, mobilitatea golurilor este de 2 până la 3 ori mai mică decât cea a electronilor. La aceeași arie a pastilei, un PNP are un β ceva mai mic, o frecvență de tranziție mai mică și o tensiune de saturație puțin mai mare decât tranzistorul NPN echivalent. În perechile complementare, producătorii măresc pastila tranzistorului PNP, astfel încât parametrii celor două să difere cu cel mult 20 până la 30 %.",
      "Comanda se poate reține sub forma unei reguli simple: tranzistorul PNP este blocat când baza are potențialul emitorului și conduce când baza este coborâtă cu circa 0,7 V sau mai mult sub emitor. Montat ca întrerupător pe linia pozitivă, tranzistorul are emitorul la tensiunea de alimentare, deci baza trebuie coborâtă pentru deschidere și adusă la aceeași tensiune pentru blocare. Un pin logic poate face acest lucru numai dacă nivelul lui logic 1 ajunge la tensiunea emitorului.",
    ],
    types: [
      {
        name: "De semnal mic",
        text: "Se fabrică în capsule TO-92 sau SOT-23, pentru −100 mA până la −600 mA și −40 V până la −60 V. Exemple tipice sunt BC557, 2N3906 și 2N2907A, fiecare fiind complementarul unui NPN uzual. Se folosesc ca întrerupătoare pe linia pozitivă pentru curenți de până la câteva sute de mA și în etajele analogice.",
      },
      {
        name: "De putere și perechi complementare",
        text: "BD140, TIP42, MJ2955 și altele se livrează ca perechi complementare ale unor tranzistoare NPN de putere. Se folosesc în etajele finale audio în contratimp și în comanda motoarelor, unde fiecare alternanță a semnalului este preluată de câte un tranzistor.",
      },
      {
        name: "Darlington PNP",
        text: "Sunt două etaje PNP în aceeași capsulă, de exemplu TIP125, cu β de 1000 sau mai mult. În conducție, baza se află cu 1,2 V până la 1,4 V sub emitor, iar tensiunea colector-emitor nu scade sub circa 0,7 V.",
      },
      {
        name: "Cu tensiune de saturație mică",
        text: "Pastila este proiectată pentru o cădere de tensiune de 50 mV până la 150 mV la 1 A, în capsule SOT-23 sau SOT-89. Se folosesc acolo unde tranzistorul trebuie să consume cât mai puțin din tensiunea disponibilă, de exemplu la comutarea bateriilor și în circuitele de încărcare.",
      },
      {
        name: "Perechi pe aceeași pastilă și variante cu rezistoare integrate",
        text: "Două tranzistoare PNP realizate pe aceeași pastilă au tensiunile V_BE egale în limita câtorva milivolți, ceea ce permite oglinzi de curent precise. Variantele cu rezistoare integrate au rezistoarele de bază incluse în capsulă, ca și variantele NPN.",
      },
    ],
    uses: [
      {
        title: "Întrerupător pe linia pozitivă",
        text: "Tranzistorul PNP se montează între alimentare și sarcină, astfel încât sarcina rămâne legată direct la masă. Acest lucru este important la senzorii și modulele care au masa și liniile de date comune cu microcontrolerul. Un întrerupător montat pe conexiunea de masă le-ar ridica potențialul masei și ar altera semnalele.",
        example: "Modul GPS de 3,3 V și 30 mA, alimentat de la aceeași linie de 3,3 V ca microcontrolerul: nivelul logic 0 pe pin îl pornește, cu I_B ≈ 3 mA prin 820 Ω.",
      },
      {
        title: "Etaj final în contratimp",
        text: "Pe alternanța pozitivă, un tranzistor NPN debitează curent în sarcină, iar pe cea negativă un tranzistor PNP absoarbe curent din sarcină. Fiecare lucrează ca repetor pe emitor. Două diode sau un multiplicator de V_BE montate între baze mențin ambele tranzistoare ușor deschise, ceea ce elimină distorsiunile de trecere prin zero; aceasta este funcționarea în clasă AB.",
        example: "O pereche BD139 și BD140, cu rezistoare de emitor de 0,47 Ω și un curent de repaus de 20 mA, alimentată la ±12 V, furnizează câțiva wați unui difuzor de 8 Ω (teoretic cel mult circa 9 W).",
      },
      {
        title: "Oglindă de curent legată la alimentarea pozitivă",
        text: "Oglinzile de curent care furnizează curent unei sarcini din alimentarea pozitivă se realizează cu tranzistoare PNP. Amplificatoarele operaționale le folosesc ca sarcină activă a etajului diferențial de intrare, ceea ce dă acestui etaj o amplificare de câteva mii.",
        example: "Două tranzistoare BC557 și un rezistor de 4,7 kΩ conectat spre masă, la o alimentare de 5 V, stabilesc în fiecare ramură un curent de circa (5 − 0,65) / 4700 ≈ 0,93 mA.",
      },
      {
        title: "Element de reglaj serie într-un stabilizator",
        text: "Într-un stabilizator cu cădere mică de tensiune (LDO), elementul de reglaj serie este un tranzistor PNP sau un MOSFET cu canal P, care poate intra în saturație și continuă să conducă chiar când intrarea este doar puțin peste ieșire. Un repetor pe emitor cu NPN ar necesita o tensiune de bază cu 0,7 V peste ieșire, plus rezerva de tensiune a etajului de comandă.",
        example: "LM2940 are element de reglaj serie PNP și o cădere de circa 0,5 V la 1 A, față de 2 V la 7805, care are element de reglaj serie NPN.",
      },
      {
        title: "Translatarea nivelului",
        text: "Un tranzistor PNP cu emitorul la o tensiune de alimentare mai mare transformă un semnal raportat la acea tensiune într-un semnal raportat la masă. Astfel se citește tensiunea de pe un șunt montat pe linia pozitivă și se comandă grilele tranzistoarelor MOSFET cu canal P.",
      },
      {
        title: "Protecție la inversarea polarității și comutarea sursei de alimentare",
        text: "Un tranzistor PNP saturat, cu tensiune de saturație mică, poate selecta între alimentarea USB și baterie sau poate conecta bateria la sarcină cu o pierdere de 0,1 V. Peste câteva sute de mA, acest rol a fost preluat aproape în întregime de tranzistoarele MOSFET cu canal P.",
      },
    ],
    properties: [
      {
        title: "Un pin de 3,3 V nu poate bloca un PNP alimentat la 5 V",
        text: "Cu emitorul la 5 V, un pin aflat în starea logică 1 ține baza cu 1,7 V sub emitor, deci tranzistorul rămâne deschis. Mai mult, de la linia de 5 V circulă curent prin joncțiunea bază-emitor și prin dioda de protecție a pinului spre alimentarea de 3,3 V. Soluția este un tranzistor NPN sau un MOSFET cu canal N suplimentar, care coboară potențialul bazei.",
      },
      {
        title: "Logica de comandă este inversată",
        text: "Nivelul logic 0 pe pin înseamnă sarcină alimentată. La reset, pinul rămâne în gol sau este adus la 0, ceea ce poate porni sarcina pentru scurt timp. Un rezistor de 10 kΩ până la 100 kΩ între bază și emitor menține tranzistorul blocat până când programul preia controlul pinului.",
      },
      {
        title: "Emitorul și colectorul nu sunt interschimbabile",
        text: "Montat invers, tranzistorul funcționează în continuare, dar β scade la circa 5 până la 10. Un tranzistor lipit invers pe placă pare adesea să funcționeze la curent mic, apoi se încălzește la sarcina nominală.",
      },
      {
        title: "Complementar nu înseamnă identic",
        text: "Chiar și în perechile complementare, β și f_T diferă cu zeci de procente. De aceea, într-un etaj în contratimp, alternanțele pozitivă și negativă sunt amplificate ușor diferit, ceea ce produce distorsiuni armonice de ordin par, pe care reacția negativă le reduce în mare parte.",
      },
      {
        title: "Căderea pe tranzistor se scade din tensiunea sarcinii",
        text: "La comutarea pe linia pozitivă, fiecare 0,1 V din V_CE(sat) lipsește din tensiunea aplicată sarcinii. Un circuit de 3,3 V alimentat printr-un PNP cu o cădere de 0,3 V primește doar 3,0 V, adesea aproape de tensiunea lui minimă. Un MOSFET cu canal P de 50 mΩ are, la 100 mA, o cădere de numai 5 mV.",
      },
    ],
    watch: [
      "Valorile absolute ale lui V_CEO și I_C, citite fără semnul minus, cu aceleași rezerve ca la NPN",
      "Dacă nivelul logic 1 al circuitului de comandă ajunge la tensiunea emitorului sau este necesar un tranzistor suplimentar care să coboare baza",
      "Tensiunea V_CE(sat) la curentul din circuit, comparată cu tensiunea necesară sarcinii",
      "Un rezistor între bază și emitor, pentru ca sarcina să rămână nealimentată la reset",
      "La etajele în contratimp, perechea complementară recomandată de producător",
    ],
  },
  nmos: {
    definition:
      "Tranzistorul MOSFET cu canal N (tranzistor cu efect de câmp metal-oxid-semiconductor) este un dispozitiv semiconductor activ la care curentul dintre drenă și sursă este comandat de tensiunea aplicată pe grilă, nu de un curent. Grila este izolată de canal printr-un strat subțire de oxid, de aceea în regim static absoarbe doar curenți de scurgere, de ordinul picoamperilor până la nanoamperi; la comutare, capacitatea grilei trebuie însă încărcată și descărcată. În conducție completă, tranzistorul echivalează cu o rezistență mică, de la câțiva ohmi la piesele de semnal mic până la circa 1 mΩ la cele de putere, motiv pentru care este comutatorul de bază al electronicii de putere și elementul din care se construiește toată logica CMOS.",
    how: [
      "Grila, oxidul de grilă și substratul de tip P de sub acesta formează un condensator. O tensiune pozitivă pe grilă respinge golurile din substrat și atrage electroni la suprafață. Peste tensiunea de prag V_th, de obicei între 1 V și 4 V, electronii formează la suprafață un strat subțire de tip N, numit canal indus, care leagă regiunile N ale sursei și drenei. Cu cât V_GS depășește mai mult tensiunea de prag, cu atât canalul conține mai mulți electroni și rezistența lui este mai mică. Tensiunea de prag este deci tensiunea la care tranzistorul abia începe să conducă, nu tensiunea de comandă necesară pentru conducția completă.",
      "La tensiuni V_DS mici, canalul echivalează cu o rezistență comandată de grilă; aceasta este regiunea liniară, sau ohmică, în care lucrează comutatoarele. Când V_DS depășește V_GS − V_th, canalul se strangulează în dreptul drenei și curentul aproape nu mai crește cu V_DS; aceasta este regiunea de saturație, în care lucrează amplificatoarele. Denumirea diferă de cea de la tranzistorul bipolar, unde saturația înseamnă comutator închis. În saturație, curentul urmează o lege pătratică, I_D = (k/2) × (V_GS − V_th)², iar transconductanța este g_m = 2 × I_D / (V_GS − V_th). La același curent, transconductanța unui MOSFET este de câteva ori mai mică decât a unui tranzistor bipolar.",
      "Tranzistorul MOSFET de putere are o structură verticală: mii sau milioane de celule elementare conectate în paralel, cu sursa și grila pe fața pastilei și drena pe spatele ei. La tipurile trench, grilele sunt îngropate în șanțuri săpate în siliciu, astfel încât pe fiecare mm² încap mai multe celule. Această structură conține și o joncțiune pn între sursă și drenă, numită diodă internă (diodă de substrat), care conduce atunci când drena ajunge sub potențialul sursei. De aceea, un singur MOSFET poate bloca tensiunea doar într-un singur sens.",
    ],
    types: [
      {
        name: "De semnal mic",
        text: "2N7000 și BSS138 se fabrică în capsule TO-92 sau SOT-23, pentru 50 V până la 60 V și circa 200 mA, cu o rezistență în conducție de câțiva ohmi. Se folosesc în circuitele de translatare a nivelurilor logice, ca inversoare logice și pentru comanda LED-urilor.",
      },
      {
        name: "De putere, comandabile cu niveluri logice",
        text: "Rezistența în conducție R_DS(on) este garantată la V_GS = 2,5 V sau 4,5 V, astfel încât un pin de microcontroler cu tensiunea corespunzătoare poate deschide complet tranzistorul. Gama se întinde de la tranzistoare în capsulă SOT-23 cu zeci de mΩ până la capsule de putere cu sub 1 mΩ.",
      },
      {
        name: "De putere, cu grilă standard",
        text: "Parametrii sunt garantați la V_GS = 10 V, iar tensiunea de prag poate ajunge la 4 V; un exemplu este IRF540N, cu R_DS(on) maxim de 44 mΩ la 10 V, care nu este un tranzistor cu comandă la nivel logic. Grila se comandă printr-un circuit de comandă specializat (driver de grilă) alimentat la 10 V până la 15 V, în convertoare și în comanda motoarelor.",
      },
      {
        name: "Cu canal P",
        text: "Este varianta complementară, care intră în conducție atunci când grila este adusă sub potențialul sursei. Golurile au mobilitate mai mică, de aceea la aceeași arie a pastilei R_DS(on) este de 2 până la 3 ori mai mare. Se folosește ca întrerupător pe partea pozitivă și pentru protecția la inversarea polarității.",
      },
      {
        name: "Cu canal inițial",
        text: "Canalul există deja la V_GS = 0, iar tranzistorul se blochează la aplicarea unei tensiuni negative pe grilă. Este un tip rar, folosit ca sursă de curent la pornirea surselor de alimentare conectate la rețea.",
      },
      {
        name: "Din carbură de siliciu (SiC) și nitrură de galiu (GaN)",
        text: "Tranzistoarele MOSFET din carbură de siliciu blochează tensiuni de 650 V până la 1700 V, cu pierderi mici, și se folosesc în invertoarele și încărcătoarele vehiculelor electrice. Tranzistoarele GaN comută la frecvențe de ordinul MHz, cu o sarcină a grilei foarte mică, și se folosesc în încărcătoarele USB-C compacte. Ambele tipuri cer un circuit de comandă a grilei proiectat cu grijă.",
      },
    ],
    uses: [
      {
        title: "Întrerupător pe partea de masă",
        text: "Sursa se conectează la masă, drena la sarcină, iar grila la un pin logic. Deoarece grila nu absoarbe curent în regim static, un singur pin poate comuta curenți de ordinul amperilor. Puterea pierdută pe tranzistor în conducție este I² × R_DS(on).",
        example: "Electromagnet de 2 A, R_DS(on) = 30 mΩ: P = 2² × 0,03 = 0,12 W, adică o încălzire de circa 12 °C pentru o capsulă SOT-23 cu circa 100 °C/W, lipită pe o suprafață de cupru.",
      },
      {
        title: "Comanda motoarelor și a LED-urilor prin PWM",
        text: "Comutat la frecvențe de ordinul kHz, tranzistorul MOSFET stabilește puterea medie transmisă sarcinii prin factorul de umplere; aceasta este modulația în lățime a impulsurilor (PWM). Tranzistorul este aproape tot timpul fie complet deschis, fie complet blocat, de aceea disipă puțină putere în ambele stări.",
        example: "Ventilator de 12 V comandat la 25 kHz cu factor de umplere de 40 %: tensiunea medie este 4,8 V, iar frecvența de comutație este peste domeniul audibil.",
      },
      {
        title: "Convertoare în comutație",
        text: "Convertoarele coborâtoare (buck), ridicătoare (boost) și cu transformator (flyback) comută tensiunea de intrare cu un MOSFET, la frecvențe de la 100 kHz până la câțiva MHz. Convertoarele sincrone înlocuiesc dioda cu un al doilea MOSFET, pe care cad zeci de milivolți în loc de 0,4 V.",
        example: "La 3 A, o diodă Schottky cu o cădere de 0,4 V disipă 1,2 W, iar un MOSFET de 10 mΩ disipă 0,09 W.",
      },
      {
        title: "Punte H",
        text: "Patru tranzistoare MOSFET dispuse în jurul unui motor de curent continuu permit trecerea curentului în ambele sensuri, astfel încât motorul se poate roti înainte, înapoi sau poate fi frânat. În timpul mort, când tranzistoarele sunt blocate, curentul motorului se închide prin diodele interne.",
        example: "Un timp mort de 200 ns până la 1 µs împiedică cele două tranzistoare ale aceluiași braț să conducă simultan și să scurtcircuiteze alimentarea.",
      },
      {
        title: "Logică CMOS și comutatoare analogice",
        text: "Un MOSFET cu canal N și unul cu canal P conectați în serie formează un inversor care consumă curent doar în timpul comutării. Procesoarele și memoriile sunt alcătuite din miliarde de astfel de perechi. Aceeași pereche, conectată în paralel, formează un comutator analogic care transmite semnale în ambele sensuri.",
      },
      {
        title: "Diodă ideală și protecție la inversarea polarității",
        text: "Un MOSFET montat astfel încât dioda internă să fie orientată în sensul de conducție normal conduce prin canal când polaritatea alimentării este corectă și blochează când bateria este conectată invers. Căderea de tensiune este de câțiva milivolți până la zeci de milivolți, față de 0,7 V pe o diodă montată în serie.",
        example: "La 5 A dintr-o baterie de 12 V, o diodă serie disipă 3,5 W, iar un MOSFET de 5 mΩ disipă 0,125 W.",
      },
      {
        title: "Comutator de sarcină",
        text: "Un MOSFET cu canal P, sau unul cu canal N comandat printr-o pompă de sarcină, întrerupe alimentarea unui bloc întreg, de exemplu a unui senzor sau a unui modul radio, cât timp aparatul se află în starea de repaus. Comutatoarele de sarcină integrate includ în plus pornire lentă și limitare de curent.",
      },
    ],
    properties: [
      {
        title: "Grila este un condensator, nu un circuit deschis",
        text: "Pentru a comuta tranzistorul trebuie transferată sarcina grilei Q_g, de la 1 nC până la peste 100 nC. În timpul comutării, tensiunea V_GS rămâne aproape constantă pe platoul Miller, cât timp tensiunea drenei se modifică și curentul de grilă încarcă capacitatea grilă-drenă. Un pin care furnizează 20 mA are nevoie de circa 2,5 µs ca să transfere 50 nC, de aceea convertoarele rapide folosesc circuite de comandă a grilei de 1 A până la 4 A.",
      },
      {
        title: "R_DS(on) crește cu temperatura",
        text: "Între 25 °C și 125 °C, rezistența în conducție crește de circa 1,5 până la 2 ori; coeficientul ei de temperatură este pozitiv. Un tranzistor mai cald preia mai puțin curent, astfel încât tranzistoarele MOSFET complet deschise și conectate în paralel își împart curentul de la sine, spre deosebire de tranzistoarele bipolare. În regim liniar, la V_GS apropiat de prag, coeficientul de temperatură al curentului este pozitiv, iar pe pastilă pot apărea puncte fierbinți.",
      },
      {
        title: "Oxidul de grilă se străpunge ușor",
        text: "Oxidul de grilă are o grosime de câteva zeci de nanometri, iar tensiunea V_GS maximă admisă este de ±8 V până la ±20 V. O descărcare electrostatică de la deget, de 1 kV sau mai mult, poate distruge o grilă neprotejată. Tranzistoarele se manipulează cu măsuri de protecție împotriva descărcărilor electrostatice, iar tensiunea V_GS maximă nu trebuie depășită nici de vârfuri scurte.",
      },
      {
        title: "O grilă lăsată în gol își păstrează starea",
        text: "Dacă nu are o cale de descărcare, grila își păstrează sarcina secunde sau minute întregi ori captează perturbații și lasă tranzistorul pe jumătate deschis. Un MOSFET de putere aflat în această stare se poate supraîncălzi în câteva secunde. Un rezistor de 10 kΩ până la 100 kΩ între grilă și sursă asigură o stare de blocare bine definită.",
      },
      {
        title: "Tranzistoarele de tensiune mare au rezistența în conducție mai mare",
        text: "La siliciu, rezistența în conducție pentru o arie dată a pastilei crește aproximativ cu tensiunea V_DS maximă la puterea 2,5. Un tranzistor de 600 V are o rezistență de sute până la mii de ori mai mare decât unul de 30 V de aceeași mărime (după această lege, 20^2,5 ≈ 1800), iar acesta este motivul pentru care s-au dezvoltat tranzistoarele SiC și GaN.",
      },
    ],
    watch: [
      "Rezistența R_DS(on) garantată la tensiunea de grilă disponibilă efectiv în circuit, nu doar la 10 V",
      "Tensiunea V_DS maximă, de 1,5 până la 2 ori mai mare decât tensiunea de alimentare, inclusiv vârfurile ei",
      "Căldura produsă de I² × R_DS(on), cu R_DS(on) luat la 125 °C, și suprafața de cupru de sub capsulă",
      "Sarcina grilei, comparată cu curentul de comandă disponibil și cu frecvența PWM",
      "Tensiunea V_GS maximă și un rezistor între grilă și sursă pentru o stare de blocare definită",
      "Sensul diodei interne și o diodă de descărcare externă la sarcinile inductive",
    ],
  },
  opamp: {
    definition:
      "Amplificatorul operațional este un circuit integrat analogic, un amplificator de curent continuu cu intrare diferențială, care amplifică diferența de tensiune dintre intrarea neinversoare și intrarea inversoare, cu o amplificare în buclă deschisă de 100 000 sau mai mult. Această amplificare este prea mare și prea imprecisă ca să fie folosită ca atare. Cu o reacție negativă realizată din câteva rezistoare, amplificatorul operațional devine amplificator, filtru sau repetor, cu o comportare stabilită de aceste rezistoare și nu de parametrii circuitului integrat.",
    how: [
      "Schema internă are de obicei trei etaje. Un etaj diferențial cu tranzistoare bipolare, JFET sau MOS sesizează diferența de tensiune dintre intrările + și −. Un etaj cu amplificare mare transformă această diferență într-o variație mare de tensiune, iar un etaj final în contratimp furnizează curentul de sarcină. Amplificarea totală în buclă deschisă este de 10⁵ până la 10⁶, deci pentru 1 V la ieșire este suficientă o diferență de 1 µV până la 10 µV între intrări.",
      "Prin reacția negativă, o parte din tensiunea de ieșire este adusă înapoi la intrarea inversoare. Ieșirea se modifică atunci până când cele două intrări ajung la aceeași tensiune, cu o diferență de doar câțiva microvolți. De aici rezultă cele două reguli de calcul ale amplificatorului ideal: intrările nu absorb curent, iar în prezența reacției negative tensiunea dintre ele este practic zero. Cu aceste două reguli se poate analiza aproape orice montaj cu amplificator operațional; de exemplu, amplificarea montajului neinversor este G = 1 + R_f / R_g.",
      "Amplificarea scade cu frecvența. Producătorii integrează un condensator de compensare, astfel încât amplificarea să scadă cu 20 dB pe decadă, iar bucla să rămână stabilă chiar și la amplificarea 1. Produsul amplificare-bandă (GBW) este constant: un amplificator de 1 MHz asigură amplificarea 10 până la circa 100 kHz. În plus, tensiunea de ieșire nu poate varia mai repede decât permite viteza de variație a tensiunii de ieșire (slew rate), de la 0,3 V/µs până la mii de V/µs, ceea ce limitează semnalele de amplitudine mare și frecvență ridicată.",
    ],
    types: [
      {
        name: "De uz general",
        text: "LM358, LM324 și TL072 sunt ieftine, au un produs amplificare-bandă de 1 MHz până la 3 MHz și o tensiune de decalaj de câțiva milivolți. Sunt potrivite pentru amplificări sub circa 20 și semnale sub circa 10 kHz.",
      },
      {
        name: "CMOS rail-to-rail",
        text: "Funcționează la tensiuni de alimentare de 1,8 V până la 5,5 V, cu intrări și ieșire care se apropie la câteva zeci de milivolți de ambele borne de alimentare, și au curenți de polarizare de ordinul picoamperilor. Sunt alegerea obișnuită alături de un microcontroler alimentat la 3,3 V.",
      },
      {
        name: "De precizie și cu derivă zero",
        text: "Amplificatoarele bipolare ajustate în fabricație ajung la o tensiune de decalaj de 25 µV. Cele cu derivă zero, numite și chopper, își corectează continuu decalajul până sub 10 µV, cu o derivă de 0,05 µV/°C. Se folosesc pentru șunturi, mărci tensometrice și termocupluri.",
      },
      {
        name: "Cu zgomot redus, pentru audio",
        text: "NE5532 și alte amplificatoare bipolare asemănătoare au un zgomot de 1 nV/√Hz până la 5 nV/√Hz și pot comanda sarcini de 600 Ω. Se folosesc în preamplificatoarele de microfon, în mixere și în etajele de ieșire ale convertoarelor numeric-analogice.",
      },
      {
        name: "Rapide",
        text: "Au un produs amplificare-bandă de la 100 MHz până la câțiva GHz și viteze de variație a tensiunii de ieșire de sute de V/µs. Se folosesc în circuitele video, pentru comanda convertoarelor analog-numerice și în receptoarele cu fotodiodă. Cer un cablaj realizat cu grijă și adesea o amplificare minimă impusă.",
      },
      {
        name: "Amplificator de instrumentație",
        text: "Conține de obicei trei amplificatoare operaționale și rezistoare ajustate cu laserul pe aceeași pastilă, iar amplificarea se stabilește cu un singur rezistor extern. Ambele intrări au impedanță mare, iar rejecția modului comun este de 90 dB până la 120 dB. Se folosește la punți și senzori care dau semnale diferențiale mici suprapuse peste o tensiune de mod comun mare.",
      },
    ],
    uses: [
      {
        title: "Repetor de tensiune",
        text: "Ieșirea se leagă la intrarea inversoare, iar semnalul se aplică pe intrarea neinversoare, ceea ce dă o amplificare practic egală cu 1. Intrarea încarcă sursa de semnal cu doar câțiva picoamperi, iar ieșirea poate furniza miliamperi. Repetorul separă un divizor sau un senzor de sarcina lui.",
        example: "Un potențiometru de 100 kΩ conectat la un convertor analog-numeric cu un condensator de eșantionare de 5 pF: cu repetor, tensiunea citită se stabilizează în câteva microsecunde și nu mai scade la fiecare eșantionare.",
      },
      {
        title: "Amplificator neinversor și amplificator inversor",
        text: "Amplificarea este stabilită de două rezistoare: 1 + R_f / R_g la montajul neinversor și −R_f / R_in la montajul inversor. Precizia amplificării este dată de rezistoare, astfel încât cu rezistoare de 1 % eroarea de amplificare este de cel mult circa 2 %, oricare ar fi amplificatorul folosit, cu condiția ca amplificarea lui în buclă deschisă să fie mult mai mare decât cea a montajului la frecvența de lucru.",
        example: "Montaj inversor cu R_in = 10 kΩ și R_f = 47 kΩ: amplificarea este −4,7, iar rezistența de intrare 10 kΩ.",
      },
      {
        title: "Amplificator sumator și amplificator diferențial",
        text: "Mai multe semnale aplicate prin rezistoare la intrarea inversoare se adună, ca într-un mixer audio. Cu patru rezistoare se obține V_ieș = (R2 / R1) × (V+ − V−), montaj care măsoară tensiunea de pe un șunt sau elimină o tensiune comună ambelor intrări.",
        example: "Șunt de 10 mΩ parcurs de 2 A, cu R2 / R1 = 100 kΩ / 1 kΩ: cei 20 mV devin 2,0 V.",
      },
      {
        title: "Filtre active",
        text: "Rezistoare și condensatoare conectate în jurul unui amplificator operațional formează filtre trece-jos, trece-sus și trece-bandă, cu amplificare și impedanță de ieșire mică, fără bobine. Un etaj Sallen-Key realizează cu un singur amplificator un filtru de ordinul doi, cu o pantă de 40 dB pe decadă.",
        example: "Filtru anti-aliasing înaintea unui convertor analog-numeric care eșantionează la 10 kHz: două etaje Sallen-Key cu f_c = 2 kHz atenuează frecvența de 5 kHz cu circa 30 dB.",
      },
      {
        title: "Integrator și convertor curent-tensiune",
        text: "Cu un condensator pe calea de reacție, tensiunea de ieșire este proporțională cu integrala tensiunii de intrare; montajul se folosește în regulatoarele PID și în generatoarele de semnal. Cu un rezistor pe calea de reacție și un curent aplicat la intrarea inversoare, montajul transformă curentul în tensiune, V_ieș = −I × R_f, și se numește amplificator transimpedanță. Așa se citește curentul unei fotodiode.",
        example: "Fotodiodă cu un curent de 1 µA și R_f = 1 MΩ: 1 V la ieșire. Este nevoie de un amplificator cu intrare JFET sau CMOS, deoarece un curent de polarizare de 100 nA ar produce o eroare de 10 %.",
      },
      {
        title: "Redresor de precizie și detector de vârf",
        text: "O diodă introdusă în bucla de reacție nu mai introduce eroarea dată de căderea ei de 0,6 V, deoarece amplificatorul își ridică tensiunea de ieșire până când rezultatul este corect. Astfel se pot redresa semnale de câțiva milivolți sau li se poate memora valoarea de vârf.",
        example: "Un semnal audio de 50 mV, pe care o diodă simplă nu l-ar redresa deloc, devine o alternanță curată de 50 mV.",
      },
      {
        title: "Oscilatoare și comparatoare cu histerezis",
        text: "O reacție pozitivă prin două rezistoare introduce histerezis, astfel încât o intrare cu zgomot produce comutări curate; montajul se numește comparator cu histerezis sau trigger Schmitt. Cu o rețea RC suplimentară se obține un oscilator de semnal dreptunghiular, iar cu o punte Wien un oscilator sinusoidal cu distorsiuni mici. Pentru fronturi rapide este mai potrivit un comparator propriu-zis.",
        example: "Punte Wien cu 10 kΩ și 16 nF: f = 1 / (2πRC) ≈ 1 kHz.",
      },
    ],
    properties: [
      {
        title: "Ieșirea nu atinge tensiunile de alimentare",
        text: "La amplificatoarele mai vechi, tensiunea de ieșire nu se poate apropia la mai puțin de 1 V până la 2 V de tensiunile de alimentare. Alimentat de la o singură sursă de 5 V, un LM358 dă la ieșire cel mult circa 3,5 V, deși poate coborî până aproape de masă. Chiar și ieșirile rail-to-rail rămân la 10 mV până la 100 mV de tensiunile de alimentare, iar diferența crește odată cu curentul de sarcină.",
      },
      {
        title: "Tensiunea de decalaj este și ea amplificată",
        text: "Orice amplificator operațional real echivalează cu unul ideal care are în serie cu una dintre intrări o mică sursă de tensiune, de 10 µV până la 5 mV. Montajul înmulțește această tensiune de decalaj cu amplificarea de zgomot, 1 + R_f / R_g, astfel încât un etaj cu amplificarea 1000 poate transforma 2 mV într-o eroare de 2 V la ieșire.",
      },
      {
        title: "Curentul de polarizare depinde de tipul etajului de intrare",
        text: "Intrările bipolare absorb 10 nA până la 1 µA, cele cu JFET zeci de picoamperi, iar cele CMOS circa 1 pA la temperatura camerei. Curenții de polarizare ai intrărilor JFET și CMOS se dublează la fiecare 10 °C, deci la 85 °C sunt de circa 60 de ori mai mari decât la 25 °C (2⁶ = 64).",
      },
      {
        title: "Sarcinile capacitive pot produce oscilații",
        text: "Rezistența de ieșire, împreună cu capacitatea sarcinii, introduce un defazaj suplimentar în bucla de reacție. Câteva sute de picofarazi, de exemplu capacitatea unui cablu, pot produce la un repetor oscilații amortizate sau întreținute. Un rezistor de 20 Ω până la 100 Ω montat în serie cu ieșirea înlătură problema.",
      },
      {
        title: "Unele amplificatoare își inversează ieșirea în afara domeniului de intrare",
        text: "La unele amplificatoare cu intrare JFET, de exemplu seria TL07x, o tensiune de intrare care se apropie de tensiunea de alimentare negativă și iese din domeniul de mod comun poate muta ieșirea la tensiunea de alimentare opusă; fenomenul se numește inversare de fază. Într-o buclă de reglare, reacția negativă devine astfel pozitivă și sistemul rămâne blocat într-o stare extremă.",
      },
    ],
    watch: [
      "Tensiunea de alimentare și posibilitatea de funcționare cu o singură sursă de alimentare",
      "Domeniul tensiunii de mod comun la intrare și excursia tensiunii de ieșire la sarcina dată, mai ales în apropierea masei",
      "Produsul amplificare-bandă, de cel puțin 10 ori produsul dintre amplificare și frecvența maximă, și o viteză de variație a tensiunii de ieșire suficientă",
      "Tensiunea de decalaj, deriva ei și curentul de polarizare, înmulțite cu amplificarea, comparate cu precizia cerută",
      "Zgomotul, la semnale mici, și curentul de alimentare, la aparatele cu baterii",
      "Pentru decizii de prag, un comparator în locul unui amplificator operațional",
    ],
  },
  regulator: {
    definition:
      "Stabilizatorul de tensiune este circuitul, de obicei un singur circuit integrat, care menține la bornele consumatorului o tensiune constantă atunci când tensiunea de intrare și curentul de sarcină variază între anumite limite. Stabilizatorul liniar preia surplusul de tensiune pe un tranzistor serie și îl transformă în căldură. Stabilizatorul în comutație transformă tensiunea de intrare în impulsuri, cu ajutorul unor tranzistoare comandate, și le filtrează cu o bobină și condensatoare, de aceea pierde mult mai puțină putere, dar introduce ondulații și zgomot.",
    how: [
      "Un stabilizator liniar are trei părți: o referință de tensiune, de obicei de tip bandgap, de 1,2 V, un amplificator de eroare și un element de reglaj serie, montat între intrare și ieșire. Un divizor rezistiv aduce la amplificator o fracțiune din tensiunea de ieșire, iar amplificatorul comandă elementul de reglaj serie până când această fracțiune devine egală cu tensiunea de referință. Tensiunea de ieșire este V_ref × (1 + R1 / R2). Când sarcina cere mai mult curent, tensiunea de ieșire scade cu câțiva milivolți, iar amplificatorul deschide mai mult tranzistorul în câteva microsecunde.",
      "La un stabilizator liniar, curentul de intrare este egal cu curentul de ieșire, deci randamentul este cel mult V_ieș / V_intr, iar puterea pierdută este (V_intr − V_ieș) × I. Tensiunea de intrare trebuie să depășească tensiunea de ieșire cel puțin cu valoarea căderii minime de tensiune (dropout). Un 7805, cu element de reglaj serie NPN, are nevoie de circa 2 V, iar un stabilizator LDO, cu element de reglaj serie PNP sau MOSFET cu canal P, de 0,1 V până la 0,5 V. Sub această limită, tensiunea de ieșire nu mai este stabilizată și scade odată cu tensiunea de intrare.",
      "Un stabilizator în comutație acumulează energie într-o bobină. La un convertor coborâtor (buck), un tranzistor conectează bobina la intrare pe o parte din fiecare perioadă, apoi o diodă sau un al doilea tranzistor permite curentului prin bobină să continue spre ieșire. Tensiunea de ieșire este aproximativ V_intr × factorul de umplere, la frecvențe de comutație de la 100 kHz până la câțiva MHz. Se conservă aproximativ puterea, nu curentul: curentul mediu de intrare este mai mic decât curentul de ieșire, iar randamentul este de obicei de 85 % până la 95 %.",
    ],
    types: [
      {
        name: "Liniare clasice",
        text: "Seriile 78xx și 79xx și LM317 au element de reglaj serie NPN, o cădere minimă de 2 V până la 3 V, tensiuni de intrare de până la 35 V sau 40 V și protecții interne la scurtcircuit și la supratemperatură. Sunt potrivite pentru coborârea de la 12 V la 5 V la curenți sub circa 100 mA până la 200 mA, fără radiator.",
      },
      {
        name: "LDO (cu cădere mică de tensiune)",
        text: "Stabilizatoarele LDO (low dropout) funcționează cu o diferență între intrare și ieșire de doar 0,1 V până la 0,5 V, dar au adesea tensiunea de intrare limitată la 6 V. Obțin linia de 3,3 V dintr-un acumulator Li-ion sau din cei 5 V ai portului USB, cu un curent de repaus de la circa 1 µA până la câțiva mA.",
      },
      {
        name: "Convertor coborâtor (buck)",
        text: "Coboară tensiunea cu un randament de 85 % până la 95 %. Este soluția obișnuită pentru obținerea tensiunilor de 5 V sau 3,3 V din 12 V sau 24 V. Are nevoie de o bobină, de condensatoare la intrare și la ieșire și de un cablaj atent proiectat al buclei de comutație.",
      },
      {
        name: "Convertor ridicător (boost) și ridicător-coborâtor (buck-boost)",
        text: "Convertorul ridicător crește tensiunea, de exemplu de la un element de 1,2 V la 3,3 V sau de la 5 V la 12 V. Convertorul ridicător-coborâtor dă o tensiune de ieșire fixă indiferent dacă tensiunea de intrare este mai mare sau mai mică decât ea, de exemplu 3,3 V dintr-un acumulator Li-ion a cărui tensiune scade de la 4,2 V la 3,0 V.",
      },
      {
        name: "Referințe de tensiune paralel",
        text: "TL431 funcționează ca o diodă Zener programabilă între 2,5 V și 36 V, care absoarbe atât curent cât este necesar ca să-și mențină tensiunea. Prin intermediul unui optocuplor, stabilește tensiunea de ieșire a majorității adaptoarelor de rețea și oferă referințe cu o precizie de 0,5 % până la 1 %.",
      },
      {
        name: "Pompe de sarcină",
        text: "Condensatoarele comutate de tranzistoare dublează, înjumătățesc sau inversează o tensiune, fără bobină. Sunt potrivite pentru curenți de zeci de mA, de exemplu pentru a obține −5 V pentru un amplificator operațional sau tensiunea de comandă a grilei unui MOSFET montat pe partea pozitivă.",
      },
    ],
    uses: [
      {
        title: "Alimentarea microcontrolerului",
        text: "Un microcontroler are nevoie de o tensiune stabilă de 3,3 V sau 5 V, cu o abatere de cel mult circa ±5 %, iar consumul lui variază în impulsuri scurte. Stabilizatorul menține tensiunea constantă la salturile de curent, iar condensatorul de ieșire furnizează curentul în primele microsecunde ale fiecărui salt.",
        example: "ESP32 alimentat din 5 V USB: puterea pierdută pe LDO este (5 − 3,3) × 0,25 A = 0,43 W la vârfurile de consum Wi-Fi, valoare acceptabilă pentru o capsulă SOT-223.",
      },
      {
        title: "Coborârea tensiunii de la 12 V sau 24 V",
        text: "Tensiunile de alimentare din instalațiile industriale și din autovehicule sunt mult mai mari decât tensiunile circuitelor logice. Un stabilizator liniar ar pierde cea mai mare parte din putere, de aceea coborârea mare de tensiune se face cu un convertor coborâtor, iar placa se încălzește puțin.",
        example: "De la 24 V la 5 V, la 1 A: stabilizatorul liniar pierde 19 W, iar un convertor coborâtor cu randament de 90 % pierde circa 0,56 W.",
      },
      {
        title: "Alimentare cu zgomot redus pentru circuite analogice",
        text: "La ieșirea unui convertor coborâtor rămâne o ondulație de 10 mV până la 50 mV la frecvența de comutație. Un LDO cu zgomot redus, montat după convertor și lucrând cu o diferență de 0,3 V până la 0,5 V între intrare și ieșire, elimină cea mai mare parte a acestei ondulații pentru un convertor analog-numeric, un senzor sau un etaj audio, cu o pierdere suplimentară mică.",
        example: "De la 12 V la 3,8 V cu un convertor coborâtor, apoi la 3,3 V cu un LDO: pe LDO se pierde doar 0,5 V × I.",
      },
      {
        title: "Aparate alimentate de la baterii",
        text: "La un senzor care stă în repaus 99,9 % din timp, durata de funcționare este limitată de curentul de repaus al stabilizatorului. Stabilizatoarele LDO cu 1 µA sau cele în comutație cu sub 1 µA permit funcționarea ani de zile de la o baterie tip monedă sau de la baterii AA.",
        example: "Două baterii AA de 2000 mAh, consum mediu de 10 µA plus 1 µA al stabilizatorului LDO: teoretic 2000 mAh / 11 µA ≈ 180 000 h, adică circa 20 de ani; în practică durata este limitată de autodescărcarea bateriilor.",
      },
      {
        title: "Instalația de 12 V a autovehiculelor",
        text: "Tensiunea bateriei variază de la circa 6 V la pornirea motorului pe frig până la 14,4 V în timpul încărcării, cu supratensiuni tranzitorii de zeci de volți. Stabilizatoarele destinate autovehiculelor suportă la intrare 40 V sau mai mult și rezistă la conectarea inversă a bateriei. Pentru supratensiunea produsă la deconectarea bruscă a sarcinii (load dump) se montează de obicei înaintea lor o diodă de protecție TVS.",
      },
      {
        title: "Surse de laborator reglabile și surse de curent",
        text: "Un LM317 menține 1,25 V între ieșire și terminalul de reglaj. Cu două rezistoare se poate obține orice tensiune între 1,25 V și circa 37 V, cu condiția ca diferența dintre intrare și ieșire să rămână sub 40 V. Un singur rezistor conectat între ieșire și terminalul de reglaj transformă circuitul într-o sursă de curent de 1,25 V / R.",
        example: "LM317 cu 240 Ω și 720 Ω: 1,25 × (1 + 720 / 240) = 5,0 V. Cu un singur rezistor de 12 Ω: 104 mA.",
      },
    ],
    properties: [
      {
        title: "Rejecția ondulațiilor scade cu frecvența",
        text: "Rejecția variațiilor tensiunii de alimentare (PSRR) a unui LDO poate fi de 60 dB până la 80 dB la 100 Hz, dar de numai 20 dB până la 40 dB între 100 kHz și 1 MHz, unde amplificatorul de eroare nu mai are amplificare suficientă. Montat după un convertor coborâtor, un LDO filtrează mult mai puțin decât ar sugera valoarea dată la joasă frecvență.",
      },
      {
        title: "Condensatorul de ieșire face parte din bucla de reacție",
        text: "Bucla de reacție a stabilizatorului este stabilă doar pentru capacitățile și rezistențele serie echivalente (ESR) indicate în foaia de catalog. Stabilizatoarele LDO mai vechi cer condensatoare cu tantal, cu ESR între 0,1 Ω și câțiva ohmi. Un condensator ceramic, cu ESR de câțiva miliohmi, le poate face să oscileze.",
      },
      {
        title: "Un convertor coborâtor absoarbe la intrare mai puțin curent decât furnizează la ieșire",
        text: "La coborârea de la 12 V la 3,3 V, la 1 A, un convertor coborâtor cu randament de 90 % absoarbe la intrare doar circa 0,31 A, în timp ce un stabilizator liniar absoarbe tot 1 A. Diferența contează la dimensionarea sursei principale și a siguranței fuzibile de la intrare.",
      },
      {
        title: "Comutația produce perturbații electromagnetice",
        text: "Fronturile de câteva nanosecunde, repetate la sute de kHz, au componente spectrale până la sute de MHz. Un cablaj prost proiectat al condensatorului de intrare și al buclei de comutație radiază și poate duce la picarea testelor de compatibilitate electromagnetică (EMC). Modulele cu bobină ecranată și cablaj verificat evită în mare parte această problemă.",
      },
      {
        title: "Protecțiile integrate nu acoperă orice situație",
        text: "Majoritatea stabilizatoarelor au limitare de curent și protecție termică, care le oprește în jur de 150 °C. Puține rezistă însă la o tensiune de intrare peste valoarea maximă sau la o tensiune inversă. Dacă ieșirea poate rămâne încărcată în timp ce intrarea scade la 0 V, poate fi necesară o diodă de protecție, cu anodul la ieșire și catodul la intrare.",
      },
    ],
    watch: [
      "Înainte de toate, puterea pierdută în regim liniar, (V_intr − V_ieș) × I: peste circa 1 W se trece la un stabilizator în comutație",
      "Tensiunea maximă de intrare, inclusiv vârfurile, și tensiunea minimă de intrare, comparată cu V_ieș plus căderea minimă de tensiune",
      "Curentul de repaus, la aparatele alimentate de la baterii",
      "Tipul condensatorului de ieșire și domeniul ESR cerut de foaia de catalog",
      "Ondulația și zgomotul la frecvențele care contează pentru circuitele analogice alimentate",
      "Temperatura joncțiunii la temperatura ambiantă maximă, calculată din R_thJA și suprafața de cupru",
    ],
  },
  ic: {
    definition:
      "Circuitul integrat este un dispozitiv electronic alcătuit din componente active și pasive interconectate, realizate pe o singură pastilă de material semiconductor, de obicei siliciu (cip), și închise într-o capsulă prevăzută cu terminale. Numărul de tranzistoare variază de la câteva până la zeci de miliarde. Circuitul îndeplinește o funcție întreagă, de exemplu de poartă logică, amplificator, stabilizator sau procesor, pentru care altfel ar fi nevoie de zeci până la milioane de componente discrete. Deoarece toate componentele lui sunt fabricate simultan, ele au parametri foarte apropiați, iar costul pe componentă este foarte mic, de aceea cea mai mare parte a electronicii moderne este realizată din circuite integrate, completate cu componente pasive și discrete.",
    how: [
      "Circuitul se realizează pe o plachetă de siliciu cu diametrul de 200 mm sau 300 mm, prin repetarea a două operații: expunerea la lumină printr-o mască (fotolitografie) definește un desen, apoi siliciul este dopat, oxidat sau corodat după acel desen. În final, straturi metalice interconectează componentele. Un cip modern are 5 până la 15 straturi de metalizare. Placheta se taie apoi în pastile, cu arii de la sub 1 mm² pentru o poartă logică până la câțiva cm² pentru un procesor.",
      "Fiecare pastilă se lipește pe un cadru metalic sau pe un substrat, iar fire de conexiune din aur sau cupru, cu diametrul de circa 25 µm, leagă zonele de contact ale pastilei de terminalele capsulei. Cipurile mari folosesc bile de lipitură în locul firelor. Ansamblul este apoi înglobat în plastic. Căldura este evacuată prin capsulă, în principal prin terminale, printr-o zonă metalică expusă sau prin bilele de lipitură de sub capsulă.",
      "Pe un cip, rezistoarele au toleranțe mari, de ±20 % sau mai rău, iar condensatoarele sunt limitate la zeci de pF. În schimb, două tranzistoare vecine au parametri egali în limita a 1 % sau mai bine și variază la fel cu temperatura. De aceea, proiectarea circuitelor integrate se bazează pe rapoarte și pe perechi de componente identice, nu pe valori absolute, iar condensatoarele mari, bobinele și rezistoarele de precizie rămân în afara cipului.",
    ],
    types: [
      {
        name: "Circuite logice",
        text: "Porți, bistabile, numărătoare și registre de deplasare, de exemplu din familiile 74HC, 74HCT și 74LVC. Familiile diferă prin domeniul tensiunii de alimentare, pragurile de intrare și curentul de ieșire. Se folosesc ca logică de legătură între circuitele integrate mai complexe.",
      },
      {
        name: "Analogice",
        text: "Amplificatoare operaționale, comparatoare, referințe de tensiune, temporizatoare de tipul 555 și comutatoare analogice. Prelucrează semnale continue în timp, iar foile lor de catalog se referă mai ales la tensiuni de decalaj, zgomot și bandă de frecvență.",
      },
      {
        name: "Cu semnale mixte",
        text: "Convertoarele analog-numerice și numeric-analogice, codecurile și circuitele de interfață pentru senzori leagă intrări analogice de ieșiri digitale. Necesită o atenție separată pentru alimentările și masele analogice și digitale.",
      },
      {
        name: "Microcontrolere și procesoare",
        text: "Un microcontroler (MCU) reunește pe același cip un procesor, memorie flash, memorie RAM, temporizatoare, convertoare analog-numerice și porturi de comunicație. Gama se întinde de la circuite de 8 biți care costă câțiva cenți până la circuite de 32 de biți cu Wi-Fi. Comportarea lor este stabilită prin program, astfel încât același cip poate îndeplini mii de funcții diferite.",
      },
      {
        name: "Memorii",
        text: "Memoriile EEPROM și flash păstrează datele și în lipsa alimentării și se folosesc pentru configurație și pentru programul aparatului. Memoriile SRAM și DRAM sunt memorii de lucru rapide. Memoriile seriale, cu interfață I²C sau SPI, se fabrică în capsule cu 8 terminale.",
      },
      {
        name: "De interfață și de putere",
        text: "Emițătoare-receptoare (transceivere) CAN, RS-485 și USB, circuite de translatare a nivelurilor, circuite de comandă pentru grile și motoare, stabilizatoare și încărcătoare de acumulatoare. Fiind conectate cu exteriorul aparatului, au o rezistență mai mare la descărcări electrostatice și domenii de tensiune mai largi.",
      },
    ],
    uses: [
      {
        title: "Înlocuirea unui circuit discret cu o singură componentă",
        text: "O funcție realizată în interiorul cipului, testată și cu parametri garantați, reduce suprafața plăcii, costul de montaj și timpul de proiectare. Foaia de catalog dă limite garantate pe care un circuit discret realizat de proiectant le-ar atinge abia după săptămâni de încercări.",
        example: "Un LM358 conține, într-o capsulă cu 8 terminale, două amplificatoare operaționale cu circa 20 de tranzistoare fiecare.",
      },
      {
        title: "Comanda cu un microcontroler",
        text: "Un singur microcontroler citește butoane și senzori, măsoară timpul, comandă afișaje și comunică cu alte circuite integrate. Prin modificarea programului se modifică funcționarea produsului, fără schimbarea plăcii.",
        example: "Un termostat: un microcontroler cu 8 terminale, un senzor de temperatură, un etaj de comandă pentru releu și câteva componente pasive.",
      },
      {
        title: "Logică de legătură și adaptarea nivelurilor logice",
        text: "Porțile și etajele tampon individuale combină semnale, adaugă un inversor sau adaptează nivelurile logice între 1,8 V, 3,3 V și 5 V. Capsulele cu o singură poartă, de tip SOT-23, adaugă o funcție logică fără a ocupa încă un pin al microcontrolerului.",
        example: "O poartă ȘI 74LVC1G08 activează circuitul de comandă al unui motor numai când atât microcontrolerul, cât și un circuit de supraveghere hardware (watchdog) permit acest lucru.",
      },
      {
        title: "Temporizare fără program",
        text: "Un 555 cu unul sau două rezistoare și un condensator realizează o temporizare, un circuit de clipire sau un semnal PWM. Funcționează imediat după alimentare, fără program, de aceea este potrivit pentru circuitele simple sau pentru cele cu rol de siguranță.",
        example: "Monostabil cu 100 kΩ și 10 µF: t = 1,1 × RC = 1,1 s.",
      },
      {
        title: "Magistrale de comunicație",
        text: "Circuitele integrate de tip transceiver (emițător-receptor) transformă semnalele logice în tensiunile diferențiale folosite de CAN, RS-485 sau Ethernet. Ele suportă defectele apărute pe cablu și protejează microcontrolerul conectat după ele.",
        example: "Un transceiver CAN rezistă la scurtcircuitarea liniilor magistralei la bateria de 12 V sau 24 V, adesea până la ±40 V sau mai mult.",
      },
    ],
    properties: [
      {
        title: "Terminalele au diode de protecție",
        text: "Majoritatea terminalelor au câte o diodă spre V_CC și una spre masă, ca protecție la descărcări electrostatice. Un semnal mai mare decât V_CC + 0,5 V trimite curent prin aceste diode și poate alimenta întregul cip printr-o intrare, chiar dacă alimentarea lui este oprită. Curentul injectat trebuie menținut sub valoarea de 1 mA până la 10 mA admisă de foaia de catalog.",
      },
      {
        title: "Fenomenul de latch-up poate scurtcircuita alimentarea",
        text: "În orice cip CMOS există structuri parazite NPN și PNP care formează împreună un tiristor. Un curent suficient de mare injectat într-un terminal îl poate amorsa, iar tiristorul scurtcircuitează apoi V_CC la masă până la întreruperea alimentării. Fenomenul, numit latch-up (zăvorâre), poate distruge cipul în mai puțin de o secundă dacă alimentarea nu limitează curentul.",
      },
      {
        title: "Fronturile rapide cer condensatoare de decuplare locale",
        text: "Un cip CMOS consumă curent mai ales în timpul comutării, sub forma unor impulsuri de zeci până la sute de mA cu durata de câteva nanosecunde. Traseul de alimentare are inductanță și nu poate furniza aceste impulsuri, de aceea sarcina necesară este furnizată de un condensator de decuplare de 100 nF montat la câțiva milimetri de fiecare terminal de alimentare.",
      },
      {
        title: "Valorile maxime absolute nu sunt valori de funcționare",
        text: "Tabelul valorilor maxime absolute indică limitele peste care cipul se poate defecta. Parametrii sunt garantați numai în condițiile de funcționare recomandate. Un circuit folosit la valorile maxime absolute poate funcționa în laborator și se poate defecta în exploatare.",
      },
      {
        title: "Circuitele integrate ies din fabricație",
        text: "Producătorii opresc fabricația după 5 până la 20 de ani, iar unele circuite specializate au un singur producător. Funcțiile uzuale, de exemplu 555, LM358 sau porțile 74HC, sunt fabricate de mai mulți producători cu aceeași configurație a terminalelor, ceea ce protejează un proiect de lipsa componentelor.",
      },
    ],
    watch: [
      "Domeniul tensiunii de alimentare și nivelurile logice, comparate cu ale fiecărui circuit conectat",
      "Valorile maxime absolute, mai ales pentru intrările care pot ajunge peste V_CC sau sub potențialul masei",
      "Clasa de temperatură: comercială, industrială sau auto (AEC-Q100)",
      "O capsulă care poate fi lipită și inspectată cu mijloacele disponibile și puterea pe care o poate disipa",
      "Terminalul 1, configurația terminalelor și schema de aplicație tipică din foaia de catalog",
      "Stadiul de fabricație și existența unor producători alternativi, înainte de proiectarea cablajului",
    ],
  },
};
