import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Use Shannon's capacity, decibels, free-space path loss and antenna gain to add up a link budget and find the margin of a Wi-Fi or satellite link.",
    ro: "Folosește capacitatea Shannon, decibelii, atenuarea în spațiu liber și câștigul antenelor ca să aduni bilanțul unei legături și să afli marja unei legături Wi-Fi sau prin satelit.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🛰️",
  objectives: [
    {
      en: "Compute the Shannon capacity and the spectral efficiency of a channel from its bandwidth and SNR",
      ro: "Calculezi capacitatea Shannon și eficiența spectrală a unui canal din banda și SNR-ul lui",
    },
    {
      en: "Convert powers to dBm and compute the free-space path loss for a distance and a frequency",
      ro: "Convertești puteri în dBm și calculezi atenuarea în spațiu liber pentru o distanță și o frecvență",
    },
    {
      en: "Include antenna gain, cable loss and the EIRP limit when planning a link",
      ro: "Ții cont de câștigul antenei, de pierderea din cablu și de limita EIRP când planifici o legătură",
    },
    {
      en: "Add up a link budget and find the received power, the SNR and the margin over the receiver sensitivity",
      ro: "Aduni bilanțul unei legături și afli puterea recepționată, SNR-ul și marja față de sensibilitatea receptorului",
    },
  ],
  glossary: [
    {
      id: "channel-capacity",
      term: { en: "Channel capacity", ro: "Capacitatea canalului" },
      definition: {
        en: "The highest bit rate a noisy channel can carry without errors, C = B log2(1 + SNR). A 20 MHz channel at 30 dB has about 199 Mbit/s.",
        ro: "Debitul maxim pe care un canal cu zgomot îl poate transporta fără erori, C = B log2(1 + SNR). Un canal de 20 MHz la 30 dB are circa 199 Mbit/s.",
      },
    },
    {
      id: "spectral-efficiency",
      term: { en: "Spectral efficiency", ro: "Eficiență spectrală" },
      definition: {
        en: "The bit rate carried per hertz of bandwidth, in bit/s/Hz. 16-QAM gives about 4 bit/s/Hz.",
        ro: "Debitul transportat pe fiecare hertz de bandă, în bit/s/Hz. 16-QAM dă circa 4 bit/s/Hz.",
      },
    },
    {
      id: "dbm",
      term: { en: "dBm", ro: "dBm" },
      definition: {
        en: "A power in decibels compared with 1 mW: 0 dBm is 1 mW, 20 dBm is 100 mW and −90 dBm is 1 pW.",
        ro: "O putere în decibeli raportată la 1 mW: 0 dBm înseamnă 1 mW, 20 dBm înseamnă 100 mW, iar −90 dBm înseamnă 1 pW.",
      },
    },
    {
      id: "free-space-path-loss",
      term: { en: "Free-space path loss (FSPL)", ro: "Atenuare în spațiu liber (FSPL)" },
      definition: {
        en: "The loss between two isotropic antennas with nothing in between, (4π d f / c)². At 2.4 GHz it is 80 dB at 100 m and grows by 6 dB for each doubling of the distance.",
        ro: "Pierderea dintre două antene izotrope fără obstacole între ele, (4π d f / c)². La 2,4 GHz este 80 dB la 100 m și crește cu 6 dB la fiecare dublare a distanței.",
      },
    },
    {
      id: "antenna-gain",
      term: { en: "Antenna gain (dBi)", ro: "Câștigul antenei (dBi)" },
      definition: {
        en: "How much more power an antenna sends in its best direction than an isotropic antenna, in dBi. A half-wave dipole has 2.15 dBi, a 60 cm dish at 12 GHz about 36 dBi.",
        ro: "De câte ori mai multă putere trimite o antenă în direcția ei cea mai bună decât o antenă izotropă, în dBi. Un dipol în semiundă are 2,15 dBi, o parabolă de 60 cm la 12 GHz circa 36 dBi.",
      },
    },
    {
      id: "link-budget",
      term: { en: "Link budget", ro: "Bilanțul legăturii" },
      definition: {
        en: "The sum, in dB, of all gains and losses between a transmitter and a receiver: P_rx = P_tx + G_tx + G_rx − L.",
        ro: "Suma, în dB, a tuturor câștigurilor și pierderilor dintre emițător și receptor: P_rx = P_tx + G_tx + G_rx − L.",
      },
    },
    {
      id: "receiver-sensitivity",
      term: { en: "Receiver sensitivity", ro: "Sensibilitatea receptorului" },
      definition: {
        en: "The weakest received power at which a receiver still works at a given rate. An 802.11n receiver must decode 6.5 Mbit/s at −82 dBm.",
        ro: "Puterea recepționată cea mai mică la care un receptor încă funcționează la un anumit debit. Un receptor 802.11n trebuie să decodeze 6,5 Mbit/s la −82 dBm.",
      },
    },
    {
      id: "link-margin",
      term: { en: "Link margin", ro: "Marja legăturii" },
      definition: {
        en: "How many dB the received power is above the receiver sensitivity. It covers fading and losses the budget did not predict.",
        ro: "Cu câți dB este puterea recepționată peste sensibilitatea receptorului. Acoperă fadingul și pierderile pe care bilanțul nu le-a prevăzut.",
      },
    },
  ],
};

export default extra;
