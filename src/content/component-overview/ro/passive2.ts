import type { OverviewRo } from "./types";

export const passive2Ro: Record<string, OverviewRo> = {
  potentiometer: {
    definition:
      "Potențiometrul este un rezistor reglabil cu trei terminale. În interior are un strat dintr-un material care conduce slab curentul, de exemplu carbon, numit pistă. La fiecare capăt al pistei este legat câte un terminal, iar al treilea terminal este legat la cursor, un contact metalic care alunecă pe pistă atunci când se rotește butonul. Dacă se folosesc toate cele trei terminale, potențiometrul este un divizor de tensiune reglabil. Dacă se folosesc numai cursorul și unul dintre capete, devine un rezistor variabil, numit reostat. Se folosește pentru reglaje făcute de utilizator, de exemplu volumul unui radio, sau pentru calibrarea unui aparat în fabrică.",
    how: [
      "Pista este elementul care dă rezistența potențiometrului. Ea poate fi o bandă de carbon, de cermet (un amestec de ceramică și metal) sau de plastic conductiv, ori un fir bobinat dintr-un aliaj cu rezistivitate mare. La potențiometrele rotative are forma unui arc de circa 270°, iar la cele culisante este dreaptă. Terminalele de la capete sunt fixe, așa că rezistența dintre ele rămâne constantă, de exemplu 10 kΩ. Cursorul apasă pe pistă cu mai multe lamele elastice și o împarte în două porțiuni, care se comportă ca două rezistoare legate în serie: când una crește, cealaltă scade cu aceeași valoare. Dacă la cursor nu este legată nicio sarcină, tensiunea lui este U_ieș = α × U_in, unde α arată poziția cursorului: 0 la un capăt al pistei și 1 la celălalt.",
      "Pentru circuitul legat la cursor, potențiometrul este o sursă de tensiune cu rezistență internă. Această rezistență este egală cu cele două porțiuni ale pistei legate în paralel și are valoarea maximă la mijlocul cursei, R_T / 4. Dacă sarcina consumă curent, tensiunea la cursor scade sub valoarea calculată și nu mai variază proporțional cu rotirea butonului. Modul în care tensiunea variază de-a lungul cursei se numește caracteristică și depinde de construcția pistei. La caracteristica liniară (B), tensiunea crește uniform. La caracteristica logaritmică (A), crește încet la început și repede spre final. Pista logaritmică este realizată de obicei din două sau trei porțiuni cu rezistivități diferite, deci doar aproximează o lege logaritmică.",
      "Punctul slab al potențiometrului este contactul alunecător. Rezistența de contact variază în timpul deplasării cursorului, iar dacă prin cursor trece curent apare zgomot, care într-un amplificator audio se aude ca un pârâit. Praful, oxidarea și uzura pistei agravează fenomenul în timp. La capetele pistei există și o rezistență reziduală, de la câțiva ohmi până la câteva procente din R_T, de aceea tensiunea la cursor nu ajunge niciodată exact la 0 sau la U_in.",
    ],
    types: [
      {
        name: "Cu pistă de carbon",
        text: "Pista este un amestec de carbon și liant, imprimat pe un suport din pertinax sau din ceramică. Este ieftin, are toleranța de ±20 % și rezistă la 10 000 până la 30 000 de manevre. Este potențiometrul obișnuit de pe panoul frontal al aparatelor de larg consum.",
      },
      {
        name: "Cu cermet",
        text: "Pista este formată din particule ceramice și metalice sinterizate pe un suport ceramic. Este stabil termic, cu un coeficient de temperatură de circa ±100 ppm/°C, iar un trimer mic de acest tip poate disipa până la 0,5 W. Este materialul obișnuit pentru trimerele reglate o singură dată, în fabrică.",
      },
      {
        name: "Cu plastic conductiv",
        text: "Pista este un polimer încărcat cu carbon, cu suprafața foarte netedă. Zgomotul cursorului este mic, iar durata de viață ajunge la un milion de manevre sau mai mult. Se folosește la potențiometrele culisante din pupitrele de studio și ca traductor de poziție în utilaje.",
      },
      {
        name: "Bobinat",
        text: "Pista este un fir dintr-un aliaj cu rezistivitate mare, bobinat pe un suport izolant. Disipă de la 1 W până la zeci de wați și are o derivă mică, dar cursorul trece de pe o spiră pe alta, deci rezistența variază în trepte mici. Se folosește ca reostat și la potențiometrele de precizie cu 10 ture.",
      },
      {
        name: "Trimer și trimer multitură",
        text: "Trimerul este un potențiometru mic, reglat cu șurubelnița. Poate avea o singură tură sau un mecanism cu șurub de 10 până la 25 de ture. Este proiectat pentru câteva sute de reglaje pe toată durata de viață, nu pentru manevre zilnice.",
      },
      {
        name: "Potențiometru digital",
        text: "Este un circuit integrat care conține un lanț de rezistoare și comutatoare analogice, comandat prin SPI sau I²C în 32 până la 1024 de trepte. Nu se uzează și nu are zgomot de contact. În schimb, tensiunile pe terminale trebuie să rămână între masă și tensiunea de alimentare a circuitului, iar curentul admis este de doar câțiva miliamperi.",
      },
    ],
    uses: [
      {
        title: "Reglajul volumului",
        text: "Potențiometrul se montează ca divizor între sursa de semnal și intrarea amplificatorului. Urechea percepe nivelul sonor pe o scară logaritmică, în decibeli, de aceea se folosește o pistă logaritmică: nivelul perceput crește uniform pe toată cursa butonului.",
        example: "La jumătatea cursei, un potențiometru cu caracteristică A transmite circa 10 % până la 15 % din semnalul de intrare, adică aproximativ −20 dB până la −16,5 dB.",
      },
      {
        title: "Reglajul tensiunii unui stabilizator",
        text: "Montat în divizorul de reacție al unui stabilizator reglabil, potențiometrul stabilește tensiunea de ieșire. Un rezistor fix în serie limitează domeniul de reglaj, astfel încât o alunecare a șurubelniței să nu poată fixa o tensiune care distruge sarcina.",
        example: "LM317 cu R1 = 240 Ω și un potențiometru de 5 kΩ: tensiunea U_ieș = 1,25 × (1 + R2 / 240) se reglează între 1,25 V și circa 27 V.",
      },
      {
        title: "Măsurarea unei poziții sau a unui unghi",
        text: "Dacă la capetele pistei se aplică o tensiune de referință, tensiunea la cursor este proporțională cu unghiul de rotație al axului. Un servomotor de modelism compară această tensiune cu semnalul de comandă, iar un joystick conține două potențiometre, câte unul pentru fiecare axă.",
        example: "Joystick cu potențiometre de 10 kΩ alimentate la 5 V: în repaus cursorul este la 2,5 V, iar la capetele fiecărei axe tensiunea variază între 0 V și 5 V.",
      },
      {
        title: "Calibrarea în fabricație",
        text: "Trimerul compensează toleranțele celorlalte componente: tensiunea de decalaj a unui amplificator operațional, amplificarea unui etaj de senzor sau pragul unui comparator. Reglajul se face o singură dată, cu un aparat de referință, iar trimerul se blochează de obicei cu o picătură de lac.",
      },
      {
        title: "Reglajul unei durate sau al unei frecvențe",
        text: "Montat ca reostat într-un circuit RC, potențiometrul modifică constanta de timp. Un rezistor fix în serie păstrează o rezistență minimă, astfel încât circuitul să funcționeze și cu cursorul la capătul cursei.",
        example: "Circuit 555 în regim astabil, cu R1 = 1 kΩ, R2 = 1 kΩ plus un potențiometru de 100 kΩ și C = 1 µF: frecvența f = 1,44 / ((R1 + 2R2) × C) se reglează de la circa 480 Hz până la circa 7 Hz.",
      },
      {
        title: "Reglajul din program",
        text: "Potențiometrul digital înlocuiește trimerul atunci când un microcontroler trebuie să fixeze sau să corecteze o valoare: la calibrarea automată, la contrastul unui afișaj LCD sau la amplificarea unui etaj de senzor. Unele variante păstrează poziția într-o memorie nevolatilă proprie.",
        example: "Un potențiometru digital de 10 kΩ pe 7 biți are 128 de poziții ale cursorului, separate de 127 de pași de circa 79 Ω.",
      },
    ],
    properties: [
      {
        title: "Cursorul limitează curentul",
        text: "Puterea nominală presupune că curentul străbate toată pista. Când potențiometrul este folosit ca reostat și cursorul se află aproape de un capăt, tot curentul trece prin câțiva milimetri de pistă și prin contactul mic al cursorului, care se ard cu mult înainte de atingerea puterii nominale.",
      },
      {
        title: "Componenta continuă prin cursor produce pârâituri",
        text: "Dacă printr-un potențiometru de volum trece și un curent continuu, fiecare variație a rezistenței de contact produce un salt de tensiune, care se aude ca un pârâit. Un condensator de cuplaj care oprește componenta continuă înainte de potențiometru elimină aproape complet acest zgomot.",
      },
      {
        title: "Potențiometrele duble nu sunt perfect identice",
        text: "Cele două piste ale unui potențiometru logaritmic dublu, folosit pentru stereo, diferă între ele cu câțiva decibeli la volum mic, iar sunetul se deplasează spre un canal. Producătorii componentelor de calitate specifică această abatere, de exemplu o diferență de cel mult 3 dB între cele două piste, în domeniul de atenuare de la 0 la −40 dB.",
      },
      {
        title: "Raportul este mai precis decât rezistența",
        text: "În montajul de divizor, ambele porțiuni provin din aceeași pistă, așa că toleranța și deriva termică a materialului se compensează. Un potențiometru cu toleranța de ±20 % dă un raport de divizare reproductibil, dar folosit ca reostat dă o rezistență cu toleranța de ±20 %.",
      },
      {
        title: "Potențiometrul digital nu este un rezistor izolat",
        text: "Tensiunile pe terminale trebuie să rămână între pinul de masă și pinul de alimentare, cursorul are o rezistență proprie de circa 50 Ω până la 100 Ω, iar rezistența totală poate avea o abatere de ±20 %. Un potențiometru digital nu poate înlocui un potențiometru aflat la 30 V sau parcurs de 50 mA.",
      },
    ],
    watch: [
      "Montajul ca divizor sau ca reostat și, în cazul reostatului, curentul prin cursor",
      "Caracteristica: A pentru nivelul audio, B pentru traductoare de poziție și reglaje de tensiune",
      "Rezistența pistei în raport cu sarcina de pe cursor: sarcina trebuie să fie de cel puțin 10 ori mai mare",
      "Materialul pistei și numărul de manevre: trimer, carbon sau plastic conductiv",
      "Rezoluția: o tură, mai multe ture sau un potențiometru mic în serie cu rezistoare fixe",
      "Axul, bucșa, modul de fixare și etanșarea împotriva prafului",
    ],
  },
  capacitor: {
    definition:
      "Condensatorul este o componentă pasivă formată din două armături conductoare separate de un strat izolant subțire, numit dielectric, care înmagazinează energie în câmpul electric dintre armături. Proprietatea lui principală este capacitatea electrică, măsurată în farazi. Curentul prin condensator este proporțional cu viteza de variație a tensiunii la borne, i = C × du/dt, de aceea condensatorul se opune variațiilor rapide de tensiune, blochează curentul continuu după încărcare și permite trecerea curentului alternativ. În circuit, condensatorul menține constantă tensiunea de alimentare, stabilește durate și frecvențe și transmite semnalul între etaje aflate la potențiale continue diferite.",
    how: [
      "Când se aplică o tensiune între armături, electronii se acumulează pe una dintre ele și părăsesc cealaltă, astfel încât armăturile se încarcă cu sarcini egale și de semn opus, Q = C × U. Prin dielectric nu trec purtători de sarcină: în timpul variației tensiunii, circuitul se închide prin curentul de deplasare, produs de variația câmpului electric dintre armături. Capacitatea este C = ε_0 × ε_r × A / d, deci crește cu aria armăturilor și cu permitivitatea relativă ε_r a dielectricului și scade cu grosimea lui. Aerul are ε_r = 1, polipropilena circa 2,2, ceramica C0G între 20 și 100, iar titanatul de bariu din ceramica X7R între 2000 și 4000. Energia înmagazinată este W = ½ × C × U².",
      "Reactanța condensatorului scade cu frecvența: X_C = 1 / (2π × f × C). Un condensator de 100 nF are 1,6 kΩ la 1 kHz și numai 0,16 Ω la 10 MHz. La încărcarea printr-un rezistor, tensiunea crește exponențial, cu constanta de timp τ = RC: după un τ atinge 63 % din valoarea finală, iar după cinci τ, 99 %. Condensatoarele ceramice multistrat (MLCC) ajung la capacități de ordinul µF într-o capsulă de 1 mm, deoarece conțin sute de straturi ceramice de câțiva µm, intercalate între electrozi.",
      "Condensatorul real are în serie o rezistență, numită rezistență serie echivalentă (ESR), și o inductanță, numită inductanță serie echivalentă (ESL), datorate electrozilor și terminalelor. Inductanța ESL formează cu capacitatea un circuit rezonant serie, cu frecvența de autorezonanță f = 1 / (2π × √(L × C)). Sub această frecvență componenta este un condensator, la rezonanță impedanța se reduce la ESR, iar peste ea componenta este practic o bobină. Un MLCC de 100 nF în capsulă 0603, cu circa 0,7 nH, are autorezonanța în jur de 19 MHz. De aceea, pe plăcile cu circuite rapide se montează lângă condensatorul de 100 nF și condensatoare mai mici, de 1 nF sau 10 nF.",
    ],
    types: [
      {
        name: "Ceramic de clasa 1 (C0G, NP0)",
        text: "Dielectricul este o ceramică paraelectrică, cu coeficientul de temperatură 0 ±30 ppm/°C. Capacitatea nu depinde de tensiune și nu scade în timp, iar pierderile sunt foarte mici. Se fabrică de la 0,5 pF până la circa 100 nF și se folosesc în filtre, oscilatoare, circuite de temporizare RC și circuite de radiofrecvență.",
      },
      {
        name: "Ceramic de clasa 2 (X7R, X5R, Y5V)",
        text: "Dielectricul este titanat de bariu, un material feroelectric, care dă o capacitate pe unitatea de volum de circa 100 de ori mai mare decât la C0G, până la 100 µF într-un MLCC. Capacitatea variază cu temperatura, cu tensiunea continuă aplicată și în timp. Tipul X7R rămâne în ±15 % între −55 °C și 125 °C, pe când tipul Y5V poate pierde circa 80 % din valoare la capetele domeniului de temperatură. Se folosesc la decuplarea și filtrarea alimentării.",
      },
      {
        name: "Cu peliculă de polipropilenă (MKP)",
        text: "Armăturile sunt straturi metalice depuse în vid pe o peliculă de plastic, bobinată sau stivuită. Pierderile sunt sub 0,05 %, capacitatea este stabilă, tensiunea nominală ajunge la sute de volți, iar condensatorul suportă curenți mari de impuls și de ondulație. Se folosesc în audio, în circuite snubber, ca condensatoare de funcționare pentru motoare și în convertoare rezonante.",
      },
      {
        name: "Cu peliculă de poliester (MKT, MKS)",
        text: "Poliesterul are o permitivitate mai mare decât polipropilena, deci la aceeași capacitate condensatorul este mai mic. În schimb, pierderile sunt de circa 1 %, iar capacitatea variază mai mult cu temperatura. Este condensatorul cu terminale de uz general, de la 1 nF până la câțiva µF.",
      },
      {
        name: "Condensatoare de siguranță (X și Y)",
        text: "Sunt condensatoare cu peliculă sau ceramice, certificate pentru conectarea la rețea. Condensatoarele X se montează între fază și nul și se pot defecta în scurtcircuit, caz în care se arde doar siguranța. Condensatoarele Y se montează între fază și pământ și sunt construite să se întrerupă la defectare, astfel încât carcasa aparatului să nu ajungă niciodată sub tensiune.",
      },
      {
        name: "Cu mică și cu sticlă",
        text: "Condensatoarele cu mică argintată și cele cu sticlă sunt foarte stabile, au pierderi mici și funcționează la sute de MHz, dar sunt scumpe și voluminoase. Se folosesc în circuitele de radiofrecvență de putere și în etaloanele de măsură.",
      },
    ],
    uses: [
      {
        title: "Decuplarea alimentării unui circuit integrat",
        text: "Un circuit integrat digital consumă curent în impulsuri de câteva nanosecunde, la fiecare front al semnalului de ceas. Traseele de alimentare au inductanță și nu pot furniza curentul atât de repede. Un condensator montat chiar lângă pinul de alimentare furnizează sarcina necesară și împiedică scăderea tensiunii.",
        example: "Un impuls de 100 mA cu durata de 5 ns necesită 0,5 nC. Preluată dintr-un condensator de 100 nF, această sarcină scade tensiunea cu ΔU = Q / C = 5 mV.",
      },
      {
        title: "Separarea componentei continue",
        text: "Montat în serie între două etaje, condensatorul transmite semnalul audio și separă tensiunile continue de polarizare ale etajelor. Împreună cu rezistența de intrare a etajului următor formează un filtru trece-sus, deci valoarea lui determină frecvența minimă transmisă.",
        example: "Condensator de 1 µF și rezistență de intrare de 10 kΩ: f_t = 1 / (2π × 10 kΩ × 1 µF) = 16 Hz, sub limita inferioară a benzii audio.",
      },
      {
        title: "Filtrarea zgomotului",
        text: "Împreună cu un rezistor sau cu o bobină, condensatorul formează un filtru trece-jos care elimină componentele de frecvență înaltă din semnalul unui senzor, de exemplu la intrarea unui convertor analog-numeric (ADC). Condensatorul este totodată o rezervă de sarcină pentru condensatorul de eșantionare al convertorului.",
        example: "Rezistor de 1 kΩ și condensator C0G de 10 nF la intrarea unui ADC: frecvența de tăiere este 16 kHz.",
      },
      {
        title: "Stabilirea unei durate sau a unei frecvențe",
        text: "Într-un temporizator 555, într-un oscilator RC sau într-un circuit de întârziere a resetului, durata este proporțională cu C. Durata rămâne stabilă numai cu condensatoare C0G sau cu peliculă. Cu un condensator X7R, ea variază cu zeci de procente în funcție de tensiune și de temperatură.",
        example: "Întârziere de reset cu 100 kΩ și 100 nF: τ = 10 ms.",
      },
      {
        title: "Acordarea unui circuit rezonant",
        text: "Împreună cu o bobină, condensatorul stabilește frecvența de rezonanță f = 1 / (2π × √(LC)) a unui filtru de radiofrecvență, a unui oscilator sau a bobinei unui încărcător fără fir. În aceste circuite se folosesc condensatoare C0G sau cu polipropilenă, deoarece pierderile reduc factorul de calitate Q.",
        example: "O bobină de 100 µH și un condensator de 253 pF rezonează la 1 MHz.",
      },
      {
        title: "Suprimarea perturbațiilor de rețea",
        text: "În filtrul de compatibilitate electromagnetică (EMI) al unei surse de rețea, un condensator X2 scurtcircuitează perturbațiile de mod diferențial dintre fază și nul, iar două condensatoare Y conduc perturbațiile de mod comun spre pământ. Un rezistor montat în paralel cu condensatorul X2 îl descarcă după scoaterea ștecherului din priză.",
        example: "Condensatoarele Y au de obicei între 1 nF și 4,7 nF. La 230 V și 50 Hz, prin 4,7 nF trece spre pământ un curent de circa 0,34 mA.",
      },
    ],
    properties: [
      {
        title: "Capacitatea ceramicii de clasa 2 scade sub tensiune continuă",
        text: "Câmpul electric continuu aliniază domeniile feroelectrice, care apoi mai pot urmări doar în mică măsură variațiile tensiunii, așa că permitivitatea efectivă scade. Efectul este cu atât mai mare cu cât capsula este mai mică și tensiunea aplicată mai apropiată de cea nominală. Un condensator X5R de 10 µF, 6,3 V, în capsulă 0603, poate avea la 3,3 V doar 4 până la 5 µF. Condensatoarele C0G și cele cu peliculă nu prezintă acest efect.",
      },
      {
        title: "Ceramica de clasa 2 îmbătrânește",
        text: "Un condensator X7R pierde circa 1 până la 2 % din capacitate de fiecare dată când timpul scurs de la ultima încălzire peste circa 125 °C crește de 10 ori, de exemplu între 100 h și 1000 h. Lipirea reface capacitatea inițială, de aceea un condensator măsurat imediat după lipire are o capacitate mai mare decât după o săptămână.",
      },
      {
        title: "Ceramica de clasa 2 este piezoelectrică",
        text: "O tensiune de ondulație cu frecvență audio face condensatorul să vibreze, iar placa emite un țiuit. Invers, un șoc mecanic aplicat plăcii produce o tensiune în calea de semnal. În circuitele audio și în circuitele analogice cu zgomot redus se folosesc condensatoare C0G sau cu peliculă.",
      },
      {
        title: "Condensatoarele cu peliculă se autoregenerează",
        text: "Stratul metalic al armăturilor are doar câteva zeci de nanometri. Când dielectricul se străpunge într-un punct slab, descărcarea vaporizează metalul din jurul punctului și izolează defectul. Condensatorul pierde puțin din capacitate, dar nu intră în scurtcircuit.",
      },
      {
        title: "Un MLCC fisurat poate intra în scurtcircuit",
        text: "Ceramica este casantă. Încovoierea plăcii sau un șurub strâns prea aproape fisurează condensatorul, electrozii ajung în contact și scurtcircuitează alimentarea, uneori abia după câteva ore. Un MLCC fisurat conectat direct la bateria unui autoturism se poate aprinde.",
      },
    ],
    watch: [
      "Dielectricul potrivit aplicației: C0G sau peliculă acolo unde contează valoarea, X7R sau X5R pentru decuplare",
      "Capacitatea efectivă la tensiunea continuă și la temperatura de lucru, citită din curbele producătorului",
      "Tensiunea nominală cu rezervă și, la conectarea la rețea, numai condensatoare de siguranță X sau Y",
      "ESR, ESL și frecvența de autorezonanță, pentru decuplare și pentru filtre de ordinul MHz",
      "Dimensiunea capsulei în raport cu riscul de încovoiere a plăcii și de fisurare",
    ],
  },
  electrolytic: {
    definition:
      "Condensatorul electrolitic este un condensator polarizat al cărui dielectric este un strat de oxid format pe suprafața anodului metalic, iar a doua armătură, catodul, este un electrolit lichid sau un polimer conductor. Stratul de oxid este foarte subțire, de la circa zece nanometri la condensatoarele de joasă tensiune până la aproape un micrometru la cele de 450 V, iar folia anodului are o suprafață reală foarte mare, obținută prin corodare. De aceea, la același volum, condensatorul electrolitic are o capacitate de 10 până la 100 de ori mai mare decât un condensator cu peliculă. În schimb, trebuie montat cu polaritatea corectă, are toleranța de ±20 %, o rezistență serie mare și o durată de viață limitată.",
    how: [
      "Anodul este o folie de aluminiu corodată în acid până când suprafața ei reală devine de 20 până la 100 de ori mai mare decât a foliei netede. Pe această suprafață, producătorul formează apoi electrochimic un strat de oxid de aluminiu, operație numită formare. Grosimea oxidului crește cu circa 1,2 până la 1,4 nm pentru fiecare volt al tensiunii de formare, așa că un condensator de 16 V are un strat de oxid de doar câteva zeci de nanometri. O hârtie îmbibată cu electrolit lichid face contactul cu toată suprafața rugoasă a anodului și conduce curentul spre a doua folie, catodul. Foliile se bobinează și se închid într-o carcasă de aluminiu etanșată cu un dop de cauciuc.",
      "Stratul de oxid izolează numai la polarizarea corectă, cu anodul pozitiv. La o tensiune inversă de peste circa 1 V, oxidul nu mai izolează, prin condensator trece un curent mare, iar electroliza produce gaze. Presiunea crește până când se deschide supapa de siguranță, crestătura în formă de cruce sau de K de pe capacul carcasei. Fără supapă sau dacă supapa nu se deschide la timp, carcasa poate exploda, împrăștiind electrolit fierbinte și bucăți de hârtie. În funcționare normală, electrolitul reface micile defecte ale oxidului, de aceea prin condensator trece permanent un curent de fugă de ordinul microamperilor.",
      "Electrolitul lichid are conducție ionică, așa că rezistența serie echivalentă (ESR) este cuprinsă între zeci de miliohmi și câțiva ohmi și crește de câteva ori la temperaturi scăzute. Curentul de ondulație încălzește condensatorul prin această rezistență. Electrolitul se evaporă lent prin garnitura de cauciuc, mai repede la cald, iar în timp capacitatea scade și ESR crește. Ca regulă practică, durata de viață se dublează la fiecare 10 °C cu care scade temperatura: un condensator garantat 2000 h la 105 °C funcționează circa 16 000 h la 75 °C și circa 64 000 h la 55 °C.",
    ],
    types: [
      {
        name: "Cu aluminiu și electrolit lichid",
        text: "Este condensatorul cilindric obișnuit, cu terminale radiale sau în variantă SMD, de la 0,1 µF la 1 F și de la 6,3 V până la 450 V sau mai mult. Are cel mai mic preț pe microfarad. Durata de viață este de 1000 până la 10 000 h la 85 °C sau la 105 °C. Se folosește la filtrarea tensiunii redresate și ca rezervor de energie pe liniile de alimentare.",
      },
      {
        name: "Cu aluminiu și polimer",
        text: "Electrolitul lichid este înlocuit cu un polimer conductor solid. ESR este de 5 până la 30 mΩ și aproape nu crește la frig, iar condensatorul nu se usucă, deci la temperaturi moderate durează mult mai mult. Se fabrică pentru tensiuni nominale de circa 2,5 V până la 100 V. Se folosește la ieșirea surselor în comutație și la alimentarea procesoarelor.",
      },
      {
        name: "Cu tantal și dioxid de mangan",
        text: "Anodul este o pastilă de tantal sinterizat, iar catodul este dioxid de mangan. Condensatorul este mic, stabil și nu se uzează. Un vârf de tensiune îl poate scurtcircuita, iar scurtcircuitul se poate aprinde, de aceea se folosește la cel mult jumătate din tensiunea nominală. Este frecvent în aparatele compacte mai vechi și în echipamentele militare.",
      },
      {
        name: "Cu tantal și polimer",
        text: "Catodul din polimer reduce ESR, iar la defectare condensatorul nu se aprinde. Poate lucra la circa 80 % din tensiunea nominală. Se folosește când este nevoie de o capacitate mare într-un volum mic, pe liniile de alimentare de tensiune joasă.",
      },
      {
        name: "Electrolitic bipolar (nepolarizat)",
        text: "Conține în aceeași carcasă doi anozi acoperiți cu oxid, legați în opoziție, deci suportă tensiune alternativă. Se folosește în filtrele de separare ale incintelor acustice și ca condensator de pornire pentru motoare.",
      },
      {
        name: "Supercondensator (cu strat dublu)",
        text: "Electrozii sunt din carbon activ, cu o suprafață de peste 1000 m² pe gram, iar sarcina se acumulează într-un strat de ioni cu grosimea sub un nanometru. Capacitatea este de la 0,1 F până la mii de farazi, dar tensiunea pe o celulă este de doar circa 2,7 V. Se folosește pentru menținerea datelor în memorie, în sistemele de recuperare a energiei și pentru vârfuri scurte de putere.",
      },
    ],
    uses: [
      {
        title: "Filtrarea tensiunii redresate",
        text: "După puntea redresoare, condensatorul se încarcă la fiecare vârf al tensiunii și alimentează sarcina în intervalul dintre vârfuri. Capacitățile necesare, de sute sau mii de microfarazi, se pot obține la un volum și un preț rezonabile numai cu condensatoare electrolitice.",
        example: "Condensatorul de filtrare al unui alimentator de rețea de 60 W: circa 68 până la 100 µF, 400 V, încărcat la circa 325 V.",
      },
      {
        title: "Menținerea alimentării la întreruperi scurte",
        text: "Energia înmagazinată, W = ½CU², menține circuitul în funcțiune la o întrerupere scurtă a tensiunii de intrare. Timpul este suficient pentru salvarea datelor sau pentru a trece peste o cădere de tensiune de câteva milisecunde.",
        example: "Un condensator de 2200 µF a cărui tensiune scade de la 12 V la 8 V cedează ½ × 2,2 mF × (144 − 64) = 88 mJ, adică 10 W timp de circa 9 ms.",
      },
      {
        title: "Intrarea și ieșirea surselor în comutație",
        text: "Condensatorul de intrare furnizează curentul pulsatoriu absorbit de comutator, iar cel de ieșire netezește ondulația curentului prin bobină. Aici contează mai mult ESR și curentul de ondulație admis decât capacitatea, de aceea se folosesc condensatoare cu ESR mic sau cu polimer, adesea în paralel cu condensatoare ceramice.",
        example: "Un curent de ondulație de 1 A printr-un ESR de 50 mΩ produce o ondulație de 50 mV și o putere disipată de 50 mW.",
      },
      {
        title: "Cuplajul în circuitele audio",
        text: "Când condensatorul de cuplaj trebuie să transmită frecvențe joase spre o impedanță mică, valoarea necesară este prea mare pentru un condensator cu peliculă. Se folosește atunci un electrolitic de 10 până la 1000 µF, cu borna pozitivă spre punctul cu tensiunea continuă mai mare.",
        example: "Ieșire pentru căști pe 32 Ω, frecvența de tăiere 20 Hz: C = 1 / (2π × 32 × 20) = 250 µF, se alege 470 µF.",
      },
      {
        title: "Rezervă de energie cu supercondensatoare",
        text: "Un supercondensator menține în funcțiune un ceas de timp real (RTC) sau o memorie timp de mai multe zile, fără o baterie care trebuie înlocuită, și se reîncarcă în câteva secunde. Poate furniza și vârfuri de curent pe care o baterie mică nu le poate da, de exemplu în timpul unei emisii radio.",
        example: "Un supercondensator de 0,47 F care se descarcă de la 3,3 V la 2,0 V pe un RTC de 2 µA: t = C × ΔU / I = 0,47 × 1,3 / 2 µA ≈ 3,5 zile.",
      },
    ],
    properties: [
      {
        title: "Se uzează",
        text: "Condensatorul electrolitic este una dintre puținele componente electronice cu o durată de viață limitată prin construcție. Electrolitul se usucă, capacitatea scade cu circa 20 %, iar ESR se dublează. Condensatoarele electrolitice uscate sunt cea mai frecventă cauză de defectare a surselor de alimentare și a monitoarelor după 5 până la 10 ani.",
      },
      {
        title: "Curentul de ondulație îl încălzește din interior",
        text: "Puterea I²_ef × ESR încălzește interiorul rolei peste temperatura mediului. La curentul de ondulație nominal, interiorul condensatorului este cu circa 5 până la 10 °C mai cald, iar fiecare 10 °C în plus înjumătățește durata de viață.",
      },
      {
        title: "După o depozitare lungă trebuie reformat",
        text: "Dacă un condensator stă ani de zile fără tensiune, stratul de oxid se dizolvă treptat. La prima punere sub tensiune, curentul de fugă poate fi de 10 până la 100 de ori mai mare decât normal și încălzește condensatorul. Condensatoarele vechi de înaltă tensiune se aduc treptat la tensiunea nominală printr-un rezistor, pentru ca stratul de oxid să se refacă.",
      },
      {
        title: "La frecvențe înalte impedanța nu scade sub ESR",
        text: "Impedanța scade cu frecvența până la valoarea ESR, rămâne apoi practic rezistivă pe un domeniu larg de frecvențe și, la frecvențe și mai mari, crește din cauza inductanței ESL. Un condensator de 1000 µF cu ESR de 50 mΩ nu are la 1 MHz o impedanță mai mică de 50 mΩ, de aceea frecvențele înalte sunt preluate de un condensator ceramic montat în paralel.",
      },
      {
        title: "Banda de marcare are semnificații diferite",
        text: "Pe condensatoarele cu aluminiu, banda marchează terminalul negativ, care este și mai scurt decât cel pozitiv. Pe condensatoarele cu tantal în capsulă SMD, banda marchează terminalul pozitiv. Montarea cu polaritate inversă distruge ambele tipuri.",
      },
    ],
    watch: [
      "Polaritatea și cea mai mare tensiune inversă care poate apărea în circuit, chiar și pentru scurt timp",
      "Tensiunea nominală în raport cu tensiunea de vârf în gol plus ondulația",
      "Curentul de ondulație nominal în raport cu valoarea efectivă reală a curentului de ondulație",
      "Temperatura nominală și durata de viață în ore, recalculate pentru temperatura din interiorul aparatului",
      "ESR la frecvența de comutație și la temperatura minimă de lucru",
      "Tehnologia, aluminiu cu electrolit lichid, polimer sau tantal, aleasă după ESR, dimensiuni, durata de viață și modul de defectare",
    ],
  },
  inductor: {
    definition:
      "Bobina este o componentă pasivă formată dintr-un conductor înfășurat, de obicei pe un miez magnetic, care înmagazinează energie în câmpul magnetic produs de curent. Proprietatea ei principală este inductanța, măsurată în henry. Tensiunea la bornele bobinei este proporțională cu viteza de variație a curentului, u = L × di/dt, de aceea bobina se opune variațiilor rapide de curent, iar în curent continuu are doar rezistența conductorului. Rolul ei este dual față de al condensatorului: condensatorul se opune variațiilor tensiunii, iar bobina se opune variațiilor curentului.",
    how: [
      "Curentul prin spire produce un flux magnetic care străbate toate spirele. Când curentul variază, fluxul variabil induce în bobină o tensiune care se opune variației, conform legii lui Lenz. Inductanța crește cu pătratul numărului de spire, L = N² / R_m, unde R_m este reluctanța circuitului magnetic. Ferita are o permeabilitate de sute până la mii de ori mai mare decât aerul, așa că pe un miez de ferită aceeași inductanță se obține cu mult mai puține spire și cu mai puțin cupru. Energia înmagazinată este W = ½ × L × I².",
      "Reactanța bobinei crește cu frecvența: X_L = 2π × f × L. O bobină de 10 µH are 0,06 Ω la 1 kHz și 63 Ω la 1 MHz. La întreruperea curentului, bobina tinde să mențină curentul și își ridică tensiunea cât este necesar pentru aceasta. Pe acest fenomen se bazează convertorul ridicător de tensiune și bobina de inducție. Într-un convertor coborâtor, bobina asigură curentul de sarcină cât timp comutatorul este blocat, astfel încât curentul de ieșire rămâne practic constant.",
      "Un miez magnetic suportă doar o inducție magnetică limitată, circa 0,3 până la 0,4 T la ferită. Peste această valoare miezul se saturează, permeabilitatea scade brusc, inductanța poate ajunge la o fracțiune din valoarea nominală, iar curentul crește abrupt. Bobinele de putere au în miez un întrefier mic, care înmagazinează cea mai mare parte a energiei și deplasează saturația spre curenți mai mari. Conductorul înfășurării are o rezistență în curent continuu (DCR), iar capacitatea dintre spire determină o frecvență de autorezonanță (SRF), peste care bobina se comportă capacitiv.",
    ],
    types: [
      {
        name: "Fără miez (cu aer)",
        text: "Nu are miez, deci nu se saturează și nu are pierderi în miez, iar inductanța nu depinde de curent sau de temperatură. Se pot obține doar inductanțe mici, de la nH la câțiva µH. Se folosesc în circuitele acordate de radiofrecvență și în rețelele de adaptare.",
      },
      {
        name: "Bobină de putere cu ferită",
        text: "Miezul este de tip tambur sau oală, din ferită MnZn sau NiZn, cu pierderi mici între zeci de kHz și câțiva MHz. Variantele ecranate au circuitul magnetic închis, iar câmpul rămâne în interiorul bobinei. Saturația apare brusc. Este bobina obișnuită din convertoarele de curent continuu.",
      },
      {
        name: "Cu pulbere de fier sau compozit metalic",
        text: "Miezul este format din particule metalice înglobate într-un liant izolant, deci întrefierul este distribuit în tot volumul miezului. Saturația este progresivă, inductanța scade treptat cu curentul, iar bobina suportă curenți mari în raport cu dimensiunile. Pierderile în miez cresc la frecvențe înalte. Se folosesc la bobinele de corecție a factorului de putere (PFC), în convertoarele de curent mare și la bobinele SMD turnate.",
      },
      {
        name: "Bobine cuplate",
        text: "Au două sau mai multe înfășurări pe același miez. Se folosesc în convertoarele SEPIC și Ćuk, în regulatoarele multifazice și ca transformator mic pentru convertoare flyback.",
      },
      {
        name: "Bobină de șoc de mod comun",
        text: "Are două înfășurări pe același miez, bobinate astfel încât fluxurile produse de curentul de ducere și de cel de întoarcere se anulează. Perturbațiile care circulă în același sens pe ambele conductoare întâlnesc o impedanță mare. Se montează la intrările de rețea și pe liniile USB, CAN și Ethernet.",
      },
      {
        name: "Perlă de ferită",
        text: "Este un conductor care trece printr-un tub de ferită cu pierderi mari. Sub câțiva MHz are o inductanță mică, iar la 100 MHz impedanța ei este în mare parte rezistivă, așa că transformă perturbațiile în căldură în loc să le reflecte. Se specifică prin impedanța la 100 MHz, de exemplu 600 Ω.",
      },
    ],
    uses: [
      {
        title: "Stocarea energiei într-un convertor în comutație",
        text: "În convertoarele coborâtoare, ridicătoare și inversoare, bobina preia energie cât timp comutatorul conduce și o cedează ieșirii cât timp comutatorul este blocat. Transferul are loc aproape fără pierderi, de aceea randamentul convertorului ajunge la 85 până la 95 %, pe când un stabilizator liniar transformă în căldură toată diferența de tensiune.",
        example: "De la 12 V la 5 V, la 2 A: un stabilizator liniar disipă 14 W, iar un convertor coborâtor cu o bobină de 10 µH pierde circa 1 W.",
      },
      {
        title: "Filtru LC pe alimentare",
        text: "O bobină în serie și un condensator spre masă formează un filtru trece-jos de ordinul doi, a cărui atenuare crește cu 40 dB pe decadă, de două ori mai repede decât la un filtru RC. Spre deosebire de un rezistor, bobina are o cădere de tensiune continuă neglijabilă.",
        example: "10 µH și 22 µF: f_0 = 1 / (2π × √(10 µH × 22 µF)) ≈ 10,7 kHz, deci ondulația de 500 kHz este atenuată cu circa 67 dB.",
      },
      {
        title: "Acordarea unui circuit de radiofrecvență",
        text: "Împreună cu un condensator, bobina formează un circuit rezonant care selectează o anumită frecvență. Rețelele de adaptare a antenelor și filtrele de radiofrecvență folosesc bobine fără miez sau bobine ceramice în capsulă SMD, de la câțiva nH până la ordinul µH.",
        example: "La 433 MHz rezonează o bobină de 10 nH cu un condensator de 13,5 pF.",
      },
      {
        title: "Blocarea perturbațiilor",
        text: "O bobină de șoc de mod comun montată pe un cablu oprește perturbațiile care ar face cablul să radieze ca o antenă, fără să afecteze semnalul util. O perlă de ferită pe pinul de alimentare al unui PLL sau al unui convertor analog-numeric împiedică pătrunderea zgomotului produs de circuitele digitale.",
      },
      {
        title: "Corecția factorului de putere",
        text: "În Uniunea Europeană, limitele de armonici impuse de standardul EN 61000-3-2 obligă majoritatea surselor de peste 75 W să absoarbă din rețea un curent aproape sinusoidal. Un convertor ridicător cu o bobină mare, cu miez din pulbere de fier sau din ferită, face ca forma curentului de intrare să urmărească forma tensiunii rețelei.",
      },
      {
        title: "Obținerea unei tensiuni înalte sau a unei scântei",
        text: "La întreruperea curentului printr-o bobină, tensiunea u = L × di/dt devine foarte mare. Bobina de inducție a unui automobil produce astfel zeci de kV, iar un convertor flyback obține mai multe tensiuni de ieșire cu un singur comutator.",
      },
    ],
    properties: [
      {
        title: "Se saturează brusc",
        text: "O bobină cu ferită parcursă de un curent cu 20 % mai mare decât curentul de saturație își poate pierde jumătate din inductanță. Panta curentului se dublează atunci, iar comutatorul se poate distruge într-o singură perioadă de comutație.",
      },
      {
        title: "La deconectare apare un vârf de tensiune",
        text: "Întreruperea în 1 µs a unui curent de 50 mA printr-o bobină de releu de 10 mH ar necesita 500 V. Fără o diodă de descărcare, tranzistorul de comandă se străpunge. Orice releu, electromagnet sau motor trebuie să aibă o cale pe care acest curent să se poată închide.",
      },
      {
        title: "Câmpul magnetic se dispersează",
        text: "O bobină tambur neecranată induce perturbații în traseele din apropiere, iar două bobine montate alăturat se cuplează magnetic. Lângă circuitele sensibile, orientarea și ecranarea bobinei sunt la fel de importante ca valoarea inductanței.",
      },
      {
        title: "Poate produce zgomot audibil",
        text: "Miezul își modifică ușor dimensiunile sub acțiunea fluxului, prin magnetostricțiune, iar spirele vibrează în câmpul magnetic. Dacă un convertor lucrează la sarcină mică în regim de rafale, cu o frecvență de câțiva kHz, bobina se poate auzi.",
      },
      {
        title: "Pierderile nu apar doar în cupru",
        text: "La frecvențe înalte miezul se încălzește la fiecare ciclu de magnetizare, iar curentul se concentrează la suprafața conductorului, prin efectul pelicular. În cupru, la 500 kHz, adâncimea de pătrundere este de circa 0,1 mm. De aceea și o bobină cu DCR mic se poate încălzi puternic.",
      },
    ],
    watch: [
      "Inductanța și toleranța la curentul real de lucru, nu doar la curent zero",
      "Curentul de saturație mai mare decât curentul de vârf, cu rezervă la temperatura maximă",
      "Curentul efectiv nominal și DCR, pentru încălzire și randament",
      "Materialul miezului și pierderile la frecvența de comutație",
      "Varianta ecranată sau neecranată, în funcție de circuitele din apropiere",
      "Frecvența de autorezonanță mult peste frecvențele pe care bobina trebuie să le blocheze",
    ],
  },
  transformer: {
    definition:
      "Transformatorul este un dispozitiv electric static format din două sau mai multe înfășurări așezate pe un miez magnetic comun, care transferă energie electrică în curent alternativ dintr-un circuit, primarul, în altul, secundarul, pe baza inducției electromagnetice. Între înfășurări nu există legătură electrică. Raportul numerelor de spire, numit raport de transformare, determină raportul tensiunilor, raportul invers al curenților și, la pătrat, raportul impedanțelor. Transformatorul este singura componentă pasivă care modifică nivelul tensiunii și asigură în același timp separarea galvanică a circuitelor.",
    how: [
      "Tensiunea alternativă aplicată înfășurării primare produce în miez un flux magnetic variabil. Același flux străbate înfășurarea secundară și induce în fiecare spiră aceeași tensiune, deci U_s / U_p = N_s / N_p. Puterea de ieșire este egală cu puterea de intrare minus pierderile, așa că raportul curenților este invers: I_s / I_p = N_p / N_s. O rezistență de sarcină R conectată în secundar este văzută din primar ca o rezistență R × (N_p / N_s)². Un transformator de 230 V la 12 V are un raport de transformare de circa 19:1, deci unui curent de 1 A în secundar îi corespunde un curent de circa 52 mA în primar.",
      "Chiar și în gol, primarul absoarbe un curent mic, numit curent de magnetizare, care produce fluxul din miez. Inducția necesară depinde de tensiune, de numărul de spire, de frecvență și de secțiunea miezului: B_max = U / (4,44 × f × N × A_miez). O tensiune continuă nu produce variație de flux, deci nu se transmite în secundar, ci doar încălzește înfășurarea și saturează miezul. La frecvență mai mare, aceeași tensiune necesită un flux mai mic, deci sunt suficiente mai puține spire și un miez mai mic. Un transformator de 50 Hz și 100 W cântărește circa 1,5 kg, pe când un transformator cu ferită de aceeași putere, la 100 kHz, ocupă un volum de circa 10 până la 20 cm³.",
      "Pierderile apar în înfășurări, ca putere I²R disipată în cupru, și în miez, prin histerezis și prin curenți turbionari. Miezurile transformatoarelor de rețea sunt construite din tole subțiri de oțel electrotehnic, de circa 0,35 până la 0,5 mm, izolate între ele pentru a limita curenții turbionari. La zeci de kHz pierderile sunt prea mari chiar și în tole subțiri, de aceea sursele în comutație folosesc miezuri de ferită. Din cauza rezistenței înfășurărilor, tensiunea secundară scade când crește sarcina. O parte din flux nu străbate ambele înfășurări. Această parte determină inductanța de scăpări, care limitează curentul de scurtcircuit și produce vârfuri de tensiune în sursele în comutație.",
    ],
    types: [
      {
        name: "Transformator de rețea cu tole E și I",
        text: "Miezul este format din tole de oțel în formă de E și de I, introduse într-o carcasă de plastic pe care se află înfășurările. Este ieftin, se fabrică de la sub 1 VA până la ordinul kVA și are un curent de conectare moderat. Variantele încapsulate se montează direct pe placa de circuit imprimat. Este soluția obișnuită pentru sursele liniare de putere mică.",
      },
      {
        name: "Transformator toroidal",
        text: "Miezul este un inel din bandă de oțel bobinată, iar înfășurările sunt dispuse în jurul inelului. Are circa jumătate din greutatea și din înălțimea unui transformator cu tole E și I de aceeași putere, un randament de până la circa 95 % și un câmp de dispersie mic. La conectare absoarbe un curent mare. Se folosește în amplificatoarele audio și în sursele de laborator.",
      },
      {
        name: "Transformator cu ferită pentru surse în comutație",
        text: "Miezurile de ferită, de tip EE, EFD, PQ sau RM, lucrează la frecvențe între 20 kHz și 500 kHz, în convertoarele flyback, forward și rezonante. De obicei se proiectează la comandă pentru un anumit circuit de control și o anumită putere.",
      },
      {
        name: "Transformator audio",
        text: "Este proiectat să transmită banda de 20 Hz până la 20 kHz cu distorsiuni mici. Se folosește la ieșirea amplificatoarelor cu tuburi electronice, unde adaptează o impedanță de câțiva kΩ la un difuzor de 8 Ω, la intrările de microfon și pentru întreruperea buclelor de masă dintre aparatele audio.",
      },
      {
        name: "Transformator de curent",
        text: "Primarul este chiar conductorul al cărui curent se măsoară, de obicei o singură spiră care trece printr-un miez inelar. Secundarul are, de exemplu, 1000 de spire, se închide pe un rezistor de sarcină de valoare mică și furnizează, izolat, a mia parte din curentul primar. Secundarul nu trebuie lăsat niciodată în gol, deoarece la borne apare o tensiune periculoasă.",
      },
      {
        name: "Transformator de impulsuri și de comandă a grilei",
        text: "Sunt transformatoare mici, cu ferită, care transmit fronturi rapide peste o barieră de izolație. Se folosesc la comanda grilei unui tranzistor MOSFET sau IGBT conectat la plusul alimentării, la aprinderea tiristoarelor și la izolarea porturilor Ethernet.",
      },
    ],
    uses: [
      {
        title: "Coborârea tensiunii rețelei pentru o sursă liniară",
        text: "Transformatorul de rețea furnizează o tensiune alternativă joasă, care este apoi redresată și stabilizată cu un stabilizator liniar. Sursa obținută nu produce zgomot de comutație, dar este grea și are un randament total de 50 până la 70 %.",
        example: "Transformator de 230 V la 15 V, 30 VA, pentru o sursă de 12 V și 1 A cu stabilizator 7812.",
      },
      {
        title: "Separarea unui circuit de rețea",
        text: "Un transformator de separare de siguranță izolează partea accesibilă utilizatorului de rețea printr-o izolație întărită, încercată la 4 kV sau mai mult. Datorită acestei izolații, partea de joasă tensiune a unui încărcător certificat poate fi atinsă fără pericol.",
      },
      {
        title: "Sursă în comutație cu separare galvanică",
        text: "Un convertor flyback sau forward comută tensiunea redresată a rețelei la zeci sau sute de kHz, printr-un transformator mic cu ferită. Astfel un încărcător de telefon cu o masă de câteva zeci de grame obține 5 V din tensiunea rețelei de 230 V.",
        example: "Un convertor flyback de 10 W care lucrează la 65 kHz folosește un transformator cu miezul lat de circa 16 mm.",
      },
      {
        title: "Adaptarea impedanțelor",
        text: "Impedanța se transferă prin transformator proporțional cu pătratul raportului de transformare, de aceea transformatorul permite ca sursa să lucreze pe sarcina optimă. Un amplificator cu tuburi electronice necesită o sarcină de câțiva kΩ, iar un difuzor are 8 Ω.",
        example: "De la 5 kΩ la 8 Ω: raportul de transformare este √(5000 / 8) = 25, deci primarul are de 25 de ori mai multe spire decât secundarul.",
      },
      {
        title: "Măsurarea curenților alternativi mari",
        text: "Un transformator de curent montat în jurul unui conductor furnizează o copie redusă și izolată a curentului. Contoarele de energie, cleștii ampermetrici și convertizoarele pentru motoare îl folosesc, deoarece un șunt ar disipa prea multă putere și s-ar afla la potențialul rețelei.",
        example: "Un curent de 100 A printr-un transformator cu raportul 1:2000 dă în secundar 50 mA, adică 1 V pe un rezistor de sarcină de 20 Ω.",
      },
      {
        title: "Transmiterea datelor peste o barieră de izolație",
        text: "Fiecare port Ethernet conține transformatoare mici care izolează cablul de placă până la 1500 V și atenuează perturbațiile de mod comun. Transformatoarele de comandă a grilei îndeplinesc același rol pentru semnalele de comandă ale comutatoarelor.",
      },
    ],
    properties: [
      {
        title: "Tensiunea în gol este mai mare decât cea nominală",
        text: "Tensiunea înscrisă pe eticheta transformatorului este cea la sarcină nominală. Un transformator mic, de câțiva VA, poate da în gol o tensiune cu 20 până la 40 % mai mare, deoarece pe rezistența înfășurărilor nu mai apare nicio cădere de tensiune.",
      },
      {
        title: "Transformatoarele toroidale au un curent de conectare foarte mare",
        text: "La conectarea în momentul trecerii prin zero a tensiunii rețelei, fluxul din miez ajunge la dublul valorii normale, iar miezul se saturează. Timp de o semiperioadă, curentul poate atinge de 20 până la 50 de ori valoarea nominală și este limitat în principal de rezistența înfășurării.",
      },
      {
        title: "Dimensiunile scad cu frecvența",
        text: "La aceeași inducție, puterea pe care o poate transfera un miez este aproximativ proporțională cu frecvența, până când pierderile în miez obligă la reducerea inducției. Din acest motiv, sursele în comutație au înlocuit transformatoarele de 50 Hz în încărcătoare și în calculatoare.",
      },
      {
        title: "Transformatorul de curent cu secundarul în gol este periculos",
        text: "Curentul din primar este impus de circuitul în care este montat conductorul. Dacă rezistorul de sarcină lipsește, tot acest curent magnetizează miezul, care se saturează, iar în secundar apar vârfuri de tensiune de sute de volți sau mai mult.",
      },
      {
        title: "Între înfășurări există o capacitate",
        text: "Înfășurările nu sunt legate electric, dar între ele există o capacitate de zeci până la sute de pF. Perturbațiile rapide din nodul de comutație trec prin această capacitate, de aceea sursele în comutație au un condensator Y și uneori o înfășurare de ecranare.",
      },
    ],
    watch: [
      "Tensiunea și frecvența primarului: 230 V sau 115 V, 50 Hz sau 60 Hz, ori frecvența de comutație",
      "Tensiunea secundarului în sarcină și în gol, la o variație a tensiunii rețelei de ±10 %",
      "Puterea aparentă în VA, cu un factor de circa 1,8 pentru redresoarele cu filtru capacitiv",
      "Clasa de izolație și certificarea, dacă utilizatorul poate atinge secundarul",
      "Curentul de conectare și tipul siguranței din primar",
      "Câmpul de dispersie, modul de fixare și greutatea, lângă circuitele audio sau de măsură",
    ],
  },
  fuse: {
    definition:
      "Siguranța fuzibilă este un element de protecție care întrerupe circuitul în care este montată atunci când curentul depășește o anumită valoare un timp suficient de lung, prin topirea unui element fuzibil. Ea este punctul cel mai slab al circuitului, ales intenționat. Siguranța protejează conductoarele și sursa împotriva supraîncălzirii și a incendiului în caz de defect, nu componentele electronice din aval. După ardere, siguranța trebuie înlocuită, dar numai după ce cauza defectului a fost găsită și înlăturată.",
    how: [
      "Elementul fuzibil este un fir sau o lamelă din cupru, argint, zinc sau dintr-un aliaj, adesea cu o porțiune îngustată în care se produce topirea. Curentul încălzește elementul prin efect Joule, cu puterea I²R. La curentul nominal, căldura este evacuată spre capacele de contact, iar temperatura elementului rămâne sub punctul de topire. La un curent mai mare temperatura crește, iar dacă suprasarcina durează, elementul se topește, între capete se formează un arc electric, iar siguranța trebuie să stingă acest arc. Timpul de topire scade abrupt cu creșterea curentului: o siguranță IEC de 5 × 20 mm suportă 1,5 × I_N timp de o oră, dar la 10 × I_N se întrerupe în câteva milisecunde dacă este rapidă (F) sau în câteva zeci de milisecunde dacă este lentă (T).",
      "La impulsuri scurte căldura nu are timp să se disipe, deci topirea depinde de energia impulsului, exprimată prin integrala de topire I²t, în A²s. Siguranța rapidă (F) are un element subțire, cu I²t mic, și se întrerupe repede la orice supracurent. Siguranța lentă (T) are un element mai masiv, un fir spiralat sau o picătură de aliaj cu punct de topire mai scăzut. Ea suportă curentul de pornire al unui motor sau al unui transformator, dar se întrerupe la o suprasarcină de durată.",
      "Cea mai dificilă etapă este întreruperea. Arcul electric trebuie stins înainte să cedeze corpul siguranței. În curent alternativ, arcul se stinge singur la următoarea trecere prin zero a curentului, după cel mult 10 ms la 50 Hz. În curent continuu nu există treceri prin zero, de aceea tensiunea nominală în curent continuu este mai mică. Capacitatea de rupere este cel mai mare curent pe care siguranța îl poate întrerupe fără pericol: 35 A pentru un tub de sticlă și 1500 A pentru un tub ceramic umplut cu nisip de cuarț. Nisipul se topește și se vitrifică, absorbind energia arcului și răcindu-l.",
    ],
    types: [
      {
        name: "Siguranță cu tub de sticlă de 5 × 20 mm",
        text: "Este siguranța obișnuită din suporturile aparatelor alimentate de la rețea, cu caracteristică rapidă (F) sau lentă (T), de la 32 mA până la circa 16 A, pentru 250 V c.a. Elementul fuzibil este vizibil, așa că o siguranță arsă se recunoaște ușor. Capacitatea de rupere este mică, 35 A sau 10 × I_N.",
      },
      {
        name: "Siguranță ceramică cu nisip de cuarț",
        text: "Are aceleași dimensiuni, dar corpul ceramic umplut cu nisip de cuarț îi dă o capacitate de rupere de 1500 A la 250 V c.a. Se montează chiar la intrarea de rețea, unde un scurtcircuit în aparat poate absorbi din rețea sute sau mii de amperi.",
      },
      {
        name: "Siguranță auto cu lamele",
        text: "Are un element de zinc într-un corp de plastic colorat, pentru 32 V c.c., și se fabrică în mărimile micro, mini, normală și maxi. Culoarea indică curentul nominal: 5 A bej, 7,5 A maro, 10 A roșu, 15 A albastru, 20 A galben, 25 A incolor, 30 A verde.",
      },
      {
        name: "Siguranțe SMD și pentru montare pe placă",
        text: "Sunt siguranțe în capsule de la 0402 la 2410 și siguranțe radiale mici, lipite pe placă. Nu sunt destinate înlocuirii de către utilizator, ci împiedică aprinderea unei plăci defecte.",
      },
      {
        name: "Siguranță resetabilă PTC (polyfuse)",
        text: "Este un polimer încărcat cu particule de carbon, cu coeficient de temperatură pozitiv (PTC). La suprasarcină, polimerul se încălzește și se dilată, lanțurile conductoare de carbon se întrerup, iar rezistența crește de mii de ori. Componenta rămâne caldă și cu rezistență mare cât timp persistă defectul, apoi se răcește și conduce din nou. Se folosește la porturile USB și la ieșirile care pot fi scurtcircuitate de utilizator.",
      },
      {
        name: "Siguranță termică și eFuse",
        text: "Siguranța termică se întrerupe la o anumită temperatură, de exemplu 130 °C, indiferent de curent. Se montează în interiorul transformatoarelor, al motoarelor și al uscătoarelor de păr. Siguranța electronică eFuse este un circuit integrat cu un tranzistor MOSFET, care limitează curentul în câteva microsecunde, semnalează defectul și poate reporni circuitul.",
      },
    ],
    uses: [
      {
        title: "Protecția intrării de rețea a unui aparat",
        text: "O siguranță montată pe fază, imediat după conectorul de rețea, se întrerupe când o componentă din aparat intră în scurtcircuit, de exemplu o punte redresoare defectă sau un condensator străpuns. Întreruperea are loc înainte să se aprindă cordonul de alimentare sau placa.",
        example: "O sursă de 60 W absoarbe circa 0,5 A la 230 V: la intrare se montează o siguranță ceramică T2A.",
      },
      {
        title: "Protecția cablajului unui autoturism",
        text: "Fiecare circuit al autoturismului are o siguranță cu lamele, dimensionată după cel mai subțire conductor al circuitului. Bateria auto poate debita într-un scurtcircuit sute de amperi, suficient pentru a topi izolația în câteva secunde.",
        example: "Conductor de 1 mm² într-un fascicul de cabluri: siguranță de circa 10 până la 15 A, în funcție de fascicul și de temperatură.",
      },
      {
        title: "Protecția primarului unui transformator",
        text: "O siguranță lentă (T) în primar se întrerupe dacă secundarul este scurtcircuitat sau dacă transformatorul se supraîncălzește. Ea trebuie să suporte fără să se ardă curentul de conectare din prima semiperioadă.",
      },
      {
        title: "Protecția unui acumulator",
        text: "Un acumulator cu litiu poate debita într-un scurtcircuit zeci până la sute de amperi. O siguranță montată chiar lângă celulă, cu tensiunea nominală în curent continuu mai mare decât tensiunea acumulatorului, este ultima protecție atunci când circuitul de protecție sau tranzistoarele MOSFET se defectează.",
      },
      {
        title: "Protecția unui port care poate fi scurtcircuitat",
        text: "Un port USB sau o ieșire de alimentare pentru senzori este scurtcircuitată din când în când de un cablu defect. O siguranță PTC acționează și revine singură, deci aparatul nu trebuie desfăcut.",
        example: "Port USB 2.0 de 500 mA: siguranță PTC cu I_hold de circa 0,75 A și I_trip de circa 1,5 A.",
      },
      {
        title: "Oprirea supraîncălzirii",
        text: "O siguranță termică montată într-un radiator electric, într-un fierbător sau în înfășurarea unui transformator se întrerupe când termostatul se blochează sau ventilatorul se oprește, chiar dacă curentul are valoarea normală.",
      },
    ],
    properties: [
      {
        title: "Curentul nominal nu este curentul de topire",
        text: "Standardele prevăd timpi lungi de funcționare peste I_N. O siguranță IEC de 1 A poate conduce 1,5 A timp de o oră. O siguranță miniaturală UL trebuie să conducă 110 % din curentul nominal cel puțin 4 ore și să se întrerupă la 135 % în cel mult o oră. Siguranța protejează împotriva incendiului, nu limitează curentul.",
      },
      {
        title: "Siguranțele îmbătrânesc",
        text: "Fiecare impuls de curent la pornire încălzește și răcește elementul fuzibil. Mii de impulsuri apropiate de limita I²t produc oboseala materialului, iar după luni sau ani siguranța se întrerupe la o pornire normală, fără să existe vreun defect.",
      },
      {
        title: "Căldura reduce curentul de întrerupere",
        text: "Elementul se topește când atinge o anumită temperatură, deci o carcasă caldă, un suport încălzit sau un contact imperfect în suport reduc curentul la care siguranța se întrerupe. Un suport cu contact slab se poate încălzi până la topirea plasticului din jur.",
      },
      {
        title: "Siguranța PTC nu întrerupe complet circuitul",
        text: "În starea declanșată, siguranța PTC conduce un curent mic, adesea de zeci de miliamperi, care o menține caldă, și disipă circa 1 W. După câteva declanșări, rezistența ei rămâne ceva mai mare decât a unei piese noi.",
      },
      {
        title: "Siguranța se alege după conductor",
        text: "Curentul nominal al siguranței trebuie să fie mai mare decât curentul sarcinii, dar limita lui superioară este dată de cel mai subțire conductor din aval. Cu o siguranță de 30 A pe un conductor de 0,5 mm², izolația conductorului se topește înainte ca siguranța să se întrerupă. De aceea, înlocuirea unei siguranțe arse cu una de curent mai mare este periculoasă.",
      },
    ],
    watch: [
      "Curentul nominal ales după sarcină, corectat cu temperatura și cel mult egal cu curentul admis de conductor",
      "Caracteristica, rapidă (F) sau lentă (T), și valoarea I²t în raport cu impulsul de pornire",
      "Tensiunea nominală pentru felul curentului, alternativ sau continuu",
      "Capacitatea de rupere mai mare decât cel mai mare curent de scurtcircuit posibil",
      "Siguranță fuzibilă, PTC sau eFuse, după cine o readuce în funcțiune și cât de repede trebuie să acționeze",
      "Montarea pe fază sau pe plus, cât mai aproape de sursă",
    ],
  },
  crystal: {
    definition:
      "Cristalul de cuarț este un rezonator piezoelectric pasiv: o plăcuță subțire de cuarț, tăiată cu precizie și prevăzută cu electrozi metalici, care vibrează mecanic la o frecvență determinată de dimensiunile plăcuței și de unghiul la care a fost tăiată din cristal. Cuarțul este piezoelectric, deci vibrația mecanică este legată de tensiunea dintre electrozi, iar cristalul este echivalent cu un circuit rezonant cu selectivitate foarte mare. Într-un oscilator, cristalul fixează frecvența de ceas cu o abatere de 10 până la 50 ppm, de sute până la mii de ori mai mică decât la un oscilator RC sau LC.",
    how: [
      "O tensiune aplicată cuarțului îl deformează, iar o deformare mecanică produce o tensiune electrică. Acesta este efectul piezoelectric. O plăcuță tăiată sub unghiul potrivit vibrează într-un singur mod, prin forfecare sau prin încovoiere, cu o frecvență determinată de grosime sau de lungime. O plăcuță cu tăietură AT pentru 10 MHz are circa 0,17 mm grosime. Frecvențele mai mari necesită plăcuțe mai subțiri, de aceea peste circa 50 MHz cristalele lucrează pe o armonică impară, a treia sau a cincea. Cristalul de ceas de 32,768 kHz este un diapazon minuscul, ale cărui brațe vibrează prin încovoiere.",
      "Din punct de vedere electric, cristalul este echivalent cu un circuit serie format dintr-o inductanță mare L1, o capacitate foarte mică C1, de câțiva fF, și o rezistență R1, toate în paralel cu capacitatea electrozilor C0, de câțiva pF. Circuitul are două frecvențe de rezonanță apropiate. La rezonanța serie, f_s = 1 / (2π × √(L1 × C1)), cristalul are o rezistență mică. La rezonanța paralel, mai sus cu aproximativ C1 / (2 × C0), adică de ordinul a 0,1 %, are o impedanță foarte mare. Factorul de calitate Q = 2π × f × L1 / R1 este cuprins între 10⁴ și 10⁶, față de circa 100 la un circuit LC bun. De aceea faza variază foarte rapid cu frecvența, iar oscilatorul nu poate oscila decât în imediata apropiere a frecvenței cristalului.",
      "Majoritatea microcontrolerelor folosesc oscilatorul Pierce, format dintr-un inversor care are rol de amplificator, cristalul montat în bucla de reacție și două condensatoare spre masă. Cristalul lucrează între cele două frecvențe de rezonanță, unde are un caracter inductiv, iar frecvența exactă depinde de capacitatea de sarcină totală C_L. Producătorul ajustează cristalul la frecvența nominală pentru o anumită capacitate de sarcină, deci condensatoarele din montaj trebuie alese pentru acea valoare. Din cauza factorului de calitate mare, amplitudinea oscilațiilor crește lent la pornire: durata de pornire este de circa 1 ms la cristalele de ordinul MHz și de 0,5 până la 2 s la cele de 32,768 kHz.",
    ],
    types: [
      {
        name: "Cristal cu tăietură AT, de ordinul MHz",
        text: "Plăcuța vibrează prin forfecare pe grosime, pe frecvența fundamentală, între circa 1 MHz și 50 MHz. Variația frecvenței cu temperatura are forma unui S aplatizat, cu abateri de ±10 până la ±50 ppm între −40 °C și 85 °C. Este sursa de ceas obișnuită pentru microcontrolere și pentru circuitele USB, Ethernet și radio.",
      },
      {
        name: "Diapazon de 32,768 kHz",
        text: "Este un diapazon care vibrează prin încovoiere. Variația frecvenței cu temperatura este o parabolă cu maximul în jur de 25 °C: de o parte și de alta, frecvența scade cu 0,034 ppm/°C² × (T − 25 °C)². Frecvența de 2¹⁵ Hz se divide cu un numărător cu 15 etaje și dă exact 1 Hz. Oscilatorul consumă mult sub 1 µA, așa că un ceas de timp real poate funcționa ani de zile de la o baterie de tip pastilă.",
      },
      {
        name: "Rezonator ceramic",
        text: "Rezonatorul ceramic folosește o ceramică piezoelectrică în locul cuarțului și are adesea condensatoarele de sarcină integrate. Factorul de calitate este de doar câteva mii, iar toleranța de circa ±0,5 %, dar rezonatorul este ieftin și pornește repede. Este suficient pentru o interfață UART, dar nu pentru USB sau pentru un ceas.",
      },
      {
        name: "Oscilator cu cristal (XO) și oscilator MEMS",
        text: "Este un oscilator complet într-o singură capsulă, cu pin de alimentare și ieșire de ceas, care nu mai necesită componente externe sau reglaje. Oscilatoarele MEMS au un rezonator de siliciu, rezistă bine la șocuri și se pot fabrica pentru orice frecvență, dar au un jitter mai mare decât un oscilator cu cuarț de calitate.",
      },
      {
        name: "TCXO și OCXO",
        text: "Oscilatorul compensat termic (TCXO) își măsoară temperatura și corectează frecvența, ajungând la o abatere de circa ±0,5 până la ±2 ppm. Oscilatorul termostatat (OCXO) menține cristalul într-o incintă încălzită la temperatură constantă și ajunge la circa ±0,01 ppm, dar consumă câțiva wați în timpul încălzirii. Se folosesc în receptoarele GPS, în telecomunicații și în aparatele de măsură.",
      },
    ],
    uses: [
      {
        title: "Ceasul unui microcontroler",
        text: "Oscilatorul RC intern al unui microcontroler are o precizie de circa ±1 până la ±3 %. Un cristal extern asigură ±50 ppm sau mai bine, precizie necesară pentru USB, CAN și temporizări exacte. Bucla PLL multiplică frecvența cristalului până la frecvența de ceas a nucleului.",
        example: "Un cristal de 8 MHz și o multiplicare cu 9 în PLL dau un ceas de nucleu de 72 MHz.",
      },
      {
        title: "Măsurarea orei",
        text: "Un cristal de 32,768 kHz conectat la un circuit de ceas de timp real (RTC) numără secundele cât timp restul sistemului este în repaus. Precizia totală depinde de toleranța cristalului și de abaterea temperaturii față de 25 °C.",
        example: "O abatere de ±20 ppm înseamnă 1,7 s pe zi, adică circa 52 s pe lună.",
      },
      {
        title: "Stabilirea unui canal radio",
        text: "Un circuit radio obține frecvența purtătoare din frecvența cristalului, printr-o buclă PLL. Fiecare ppm de eroare a cristalului devine un ppm de eroare a purtătoarei, deci abaterile emițătorului și receptorului trebuie să fie destul de mici pentru ca semnalul să rămână în banda recepționată.",
        example: "La 868 MHz, o eroare de 20 ppm înseamnă o abatere de 17 kHz.",
      },
      {
        title: "Ceasul unei interfețe de comunicație",
        text: "La USB, Ethernet și CAN, cele două capete ale legăturii trebuie să lucreze cu aceeași viteză de transmisie. Ethernet impune o abatere de cel mult ±100 ppm, de aceea circuitele de nivel fizic (PHY) folosesc un cristal de 25 MHz.",
      },
      {
        title: "Filtrarea unei benzi înguste",
        text: "Datorită factorului de calitate mare, câteva cristale pot forma un filtru trece-bandă cu lățimea de doar câțiva kHz la frecvențe de ordinul MHz. Receptoarele de unde scurte folosesc astfel de filtre pe frecvența intermediară, pentru a selecta un singur canal de voce.",
        example: "Filtru de 9 MHz cu banda de 2,4 kHz, pentru recepția cu bandă laterală unică (SSB).",
      },
      {
        title: "Măsurarea timpului și a frecvenței",
        text: "Frecvențmetrele, osciloscoapele și receptoarele GPS folosesc ca bază de timp un TCXO sau un OCXO, deoarece de această bază de timp depinde toată precizia aparatului.",
      },
    ],
    properties: [
      {
        title: "Capacitatea de sarcină modifică frecvența",
        text: "Capacitatea din jurul cristalului îi modifică frecvența, de obicei cu 10 până la 20 ppm pe pF în apropierea capacității de sarcină nominale. Vechiul obicei de a monta condensatoare de 22 pF la orice cristal poate abate cu zeci de ppm frecvența unui cristal modern specificat pentru 8 pF.",
      },
      {
        title: "1 ppm înseamnă 86 ms pe zi",
        text: "O zi are 86 400 s, deci o eroare de 1 ppm înseamnă 86,4 ms pe zi, adică circa 31,5 s pe an. Un ceas cu o eroare de cel mult un minut pe an necesită circa ±2 ppm, precizie atinsă numai cu un TCXO sau cu un RTC calibrat.",
      },
      {
        title: "Cristalele de ceas rămân în urmă și la frig, și la cald",
        text: "Variația frecvenței diapazonului cu temperatura este o parabolă cu maximul la 25 °C. La 0 °C și la 50 °C frecvența este mai mică cu circa 21 ppm, ceea ce înseamnă aproape 2 s pe zi. De aceea un ceas montat într-un autoturism sau în exterior are o abatere mai mare decât unul de birou.",
      },
      {
        title: "Se poate sparge",
        text: "Plăcuța de cuarț este subțire și casantă. O cădere pe o suprafață dură sau curățarea cu ultrasunete o poate fisura sau îi poate modifica frecvența. O putere de excitație prea mare are același efect în timp.",
      },
      {
        title: "Oscilatorul poate să nu pornească",
        text: "Oscilatoarele de consum redus au o amplificare mică. Un cristal cu rezistență serie echivalentă (ESR) mare, un traseu lung sau resturile de flux de pe placă pot împiedica pornirea oscilațiilor. Defectul apare adesea numai la temperaturi scăzute sau doar la câteva plăci din câteva sute.",
      },
    ],
    watch: [
      "Frecvența cerută de circuit și dacă acesta necesită un cristal sau un oscilator complet",
      "Bugetul total de abatere în ppm: toleranță, temperatură, îmbătrânire și influența capacității de sarcină",
      "Capacitatea de sarcină și condensatoarele C0G corespunzătoare",
      "ESR și nivelul de excitație, compatibile cu oscilatorul din circuit",
      "Durata de pornire, mai ales la cristalele de 32,768 kHz",
      "Trasee scurte, plan de masă sub cristal și niciun semnal în apropiere",
    ],
  },
};
