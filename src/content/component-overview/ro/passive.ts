import type { OverviewRo } from "./types";

export const passiveRo: Record<string, OverviewRo> = {
  resistor: {
    definition:
      "Rezistorul este componenta pasivă a cărei proprietate principală este rezistența electrică, măsurată în ohmi. Conform legii lui Ohm, curentul prin rezistor este proporțional cu tensiunea aplicată la borne: I = U / R. În circuit, rezistorul limitează curentul, creează căderi de tensiune și împarte tensiunea în proporții cunoscute, iar energia pe care o primește o transformă integral în căldură.",
    how: [
      "Corpul rezistorului conține un material care conduce mai greu decât cuprul: o peliculă de carbon, un strat metalic sau un fir dintr-un aliaj rezistiv. Electronii care trec prin el se ciocnesc de atomii materialului și pierd energie, de aceea trecerea curentului cere o tensiune. Rezistența depinde de material și de dimensiuni, după relația R = ρ × L / A. La rezistoarele cu peliculă, valoarea se ajustează în fabrică tăind cu laserul un șanț elicoidal în strat, ceea ce permite toleranțe de 1 % sau chiar 0,1 %.",
      "Rezistorul este un element liniar: dacă tensiunea se dublează, se dublează și curentul, indiferent de sensul curentului. La valorile uzuale, comportarea nu depinde practic de frecvență până la zeci de MHz. Puterea disipată, P = U × I = R × I², se transformă în căldură. Un rezistor axial de 0,25 W încărcat la puterea nominală se încălzește cu circa 100 °C peste temperatura mediului, de aceea în practică se lucrează la cel mult jumătate din puterea nominală.",
      "Rezistorul real nu este o rezistență pură. Terminalele introduc o inductanță parazită de ordinul a 10 nH, iar corpul o capacitate parazită de 0,1 până la 0,5 pF. La valorile uzuale, aceste elemente parazite contează peste câteva sute de MHz, dar la un rezistor de ordinul MΩ capacitatea parazită se simte deja de la câteva sute de kHz. Rezistoarele bobinate sunt de fapt niște bobine, cu o inductanță de ordinul µH, care la valori mici ale rezistenței contează încă de la frecvențe de ordinul kHz. Orice rezistor produce și zgomot termic, cu valoarea efectivă √(4kTRB): la temperatura camerei, un rezistor de 10 kΩ generează circa 1,8 µV într-o bandă de 20 kHz.",
    ],
    types: [
      {
        name: "Cu peliculă de carbon",
        text: "Varianta axială cea mai ieftină, de obicei cu corp bej și patru inele colorate. Are toleranța de ±5 % și un coeficient de temperatură de circa −300 ppm/°C. Este potrivită pentru limitarea curentului prin LED-uri și pentru rezistențele de pull-up.",
      },
      {
        name: "Cu peliculă metalică",
        text: "Are de obicei corp albastru și cinci inele colorate. Toleranța este de ±1 %, coeficientul de temperatură de circa ±50 ppm/°C, iar zgomotul este mai mic decât la cel cu carbon. Este alegerea obișnuită pentru divizoare, pentru stabilirea amplificării și în audio.",
      },
      {
        name: "SMD cu peliculă groasă",
        text: "Sunt dreptunghiurile mici și negre de pe orice placă modernă, marcate cu un cod din 3 sau 4 cifre. Se fabrică în capsule de la 0402 la 2512, cu toleranțe de ±1 % sau ±5 %, și costă o fracțiune de cent bucata.",
      },
      {
        name: "De precizie, cu peliculă subțire",
        text: "Stratul metalic se depune prin pulverizare catodică, ceea ce permite toleranțe de până la ±0,01 % și coeficienți de temperatură de până la ±2 ppm/°C. Se folosesc în aparatele de măsură, în referințele pentru convertoarele analog-numerice și în divizoarele de precizie.",
      },
      {
        name: "Bobinate și de putere",
        text: "Sunt realizate dintr-un fir rezistiv înfășurat pe un suport ceramic, adesea închis într-o carcasă de ciment sau de aluminiu cu radiator. Disipă de la 2 W până la sute de wați și suportă bine impulsurile, dar au un caracter inductiv.",
      },
      {
        name: "Șunturi pentru măsurarea curentului",
        text: "Sunt benzi metalice cu rezistențe între 0,1 mΩ și 100 mΩ. Variantele cu patru terminale permit măsurarea tensiunii direct pe porțiunea rezistivă, astfel încât rezistența lipiturilor să nu intre în măsurare.",
      },
    ],
    uses: [
      {
        title: "Limitarea curentului prin LED",
        text: "După intrarea în conducție, un LED are o rezistență dinamică foarte mică, așa că, fără un element care să limiteze curentul, acesta ar crește până la distrugerea diodei. Rezistorul preia diferența dintre tensiunea de alimentare și tensiunea directă a LED-ului.",
        example: "Alimentare 5 V, LED roșu cu 2 V, curent 10 mA: R = 3 V / 10 mA = 300 Ω, se alege 330 Ω.",
      },
      {
        title: "Divizor de tensiune",
        text: "Două rezistoare în serie furnizează o fracțiune fixă din tensiunea aplicată. Așa se măsoară cu un convertor analog-numeric tensiunea unui acumulator mai mare decât tensiunea lui de referință. Divizorul se folosește numai pentru semnale, deoarece o sarcină care consumă curent îi modifică tensiunea de ieșire.",
        example: "Acumulator de 12,6 V citit de un convertor de 3,3 V: cu 100 kΩ și 27 kΩ se obține 12,6 × 27 / 127 = 2,68 V.",
      },
      {
        title: "Rezistențe de pull-up și pull-down",
        text: "O intrare digitală lăsată neconectată are un potențial nedefinit și poate citi orice valoare. Un rezistor de 4,7 până la 100 kΩ conectat la alimentare sau la masă fixează nivelul logic atunci când butonul este eliberat sau ieșirea cu drenă în gol este blocată.",
        example: "Magistrală I²C la 400 kHz, cu o capacitate a traseelor de 100 pF: rezistențele de pull-up de 2,2 kΩ asigură fronturi crescătoare de circa 0,2 µs.",
      },
      {
        title: "Măsurarea curentului",
        text: "Un rezistor de valoare mică, montat în serie, transformă curentul într-o tensiune care este apoi amplificată și măsurată. Alegerea valorii este un compromis: o rezistență mai mare dă un semnal mai mare, dar și o cădere de tensiune și o putere disipată mai mari.",
        example: "Motor de 10 A, șunt de 5 mΩ: semnal de 50 mV și 0,5 W disipați.",
      },
      {
        title: "Stabilirea amplificării și a constantelor de timp",
        text: "Într-un amplificator cu amplificator operațional, raportul a două rezistoare fixează amplificarea. Împreună cu un condensator, rezistorul fixează o constantă de timp τ = RC sau frecvența de tăiere a unui filtru, f = 1 / (2πRC).",
        example: "10 kΩ și 100 nF: τ = 1 ms, iar filtrul trece-jos are frecvența de tăiere de 159 Hz.",
      },
      {
        title: "Terminarea liniilor de transmisie",
        text: "Pe un cablu sau un traseu lung, semnalul se reflectă la capăt dacă linia nu este închisă pe o rezistență egală cu impedanța ei caracteristică. Magistrala CAN se termină cu 120 Ω la fiecare capăt, iar liniile video și de radiofrecvență cu 50 Ω sau 75 Ω.",
      },
      {
        title: "Limitarea curentului de pornire și descărcarea condensatoarelor",
        text: "Un rezistor de putere montat în serie face ca un condensator de filtrare mare să se încarce treptat la conectarea alimentării. Un rezistor de valoare mare montat în paralel cu un condensator conectat la rețea îl descarcă după deconectare, ca să nu rămână tensiune periculoasă pe pinii ștecherului.",
      },
    ],
    properties: [
      {
        title: "Se fabrică doar anumite valori",
        text: "Valorile standard sunt grupate în seriile E: seria E12 are 12 valori pe decadă (10, 12, 15, 18, 22 ...), iar seria E96 are 96. Pasul dintre două valori vecine este apropiat de lățimea intervalului de toleranță (circa 20 % la seria E12, prevăzută pentru ±10 %), astfel încât orice rezistor fabricat se încadrează în toleranța uneia dintre valori.",
      },
      {
        title: "Puterea admisibilă scade la temperaturi mari",
        text: "Puterea nominală este garantată până la o temperatură ambiantă de circa 70 °C și scade liniar până la zero în jur de 155 °C. Într-o carcasă închisă, la 85 °C, un rezistor de 0,25 W mai poate disipa doar circa 0,2 W.",
      },
      {
        title: "Are și o tensiune maximă, nu doar o putere maximă",
        text: "Un rezistor SMD de dimensiuni mici suportă doar între 50 și 200 V. Un rezistor de 10 MΩ în capsulă 0603, la 400 V, disipă numai 16 mW, mult sub puterea nominală, dar tensiunea depășește de câteva ori tensiunea maximă de lucru a capsulei, iar între capetele lui se poate amorsa un arc electric.",
      },
      {
        title: "Produce zgomot",
        text: "Zgomotul termic crește proporțional cu √R și nu poate fi eliminat. Rezistoarele cu carbon și cele cu peliculă groasă au în plus un zgomot de curent. De aceea, într-un preamplificator de microfon se folosesc rezistoare de valoare mică, cu peliculă metalică.",
      },
      {
        title: "La suprasarcină, de obicei se întrerupe",
        text: "Un rezistor cu peliculă suprasolicitat se arde și se întrerupe, adesea lăsând o pată maronie pe corp; de regulă nu intră în scurtcircuit. Rezistoarele fuzibile sunt proiectate să se întrerupă la o suprasarcină cunoscută, deci protejează circuitul ca o siguranță.",
      },
    ],
    watch: [
      "Valoarea din seria E și toleranța cerută de circuit: 5 % pentru LED-uri și pull-up, 1 % sau mai bine pentru măsurare",
      "Puterea în cazul cel mai defavorabil, la tensiunea maximă de alimentare: cel mult jumătate din puterea nominală la temperatura maximă de lucru",
      "Tensiunea maximă de lucru a capsulei, importantă peste circa 50 V",
      "Coeficientul de temperatură, la orice circuit de măsură",
      "Rezistența la impulsuri, pentru rezistoarele de limitare a curentului de pornire, pentru circuitele snubber și pentru rezistoarele de grilă",
    ],
  },
};
