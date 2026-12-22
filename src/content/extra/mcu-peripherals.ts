import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Drive LEDs and loads from GPIO pins, read buttons with pull-ups and debouncing, measure voltages with the ADC, make analog levels with PWM, keep time with timers and interrupts, and talk to modules over UART, I2C and SPI, on an Arduino Uno and an ESP32.",
    ro: "Comanzi LED-uri și sarcini de la pinii GPIO, citești butoane cu pull-up și debounce, măsori tensiuni cu ADC-ul, obții niveluri analogice cu PWM, măsori timpul cu timere și întreruperi și vorbești cu module prin UART, I2C și SPI, pe un Arduino Uno și pe un ESP32.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🔌",
  objectives: [
    {
      en: "Size the resistor and the switch for a load on a GPIO pin, and wire a button with a pull-up and debouncing",
      ro: "Dimensionezi rezistorul și comutatorul pentru o sarcină pe un pin GPIO și legi un buton cu pull-up și debounce",
    },
    {
      en: "Convert between ADC codes and volts, PWM duty cycles and average voltages, and timer settings and tick rates",
      ro: "Treci de la coduri ADC la volți, de la factor de umplere PWM la tensiune medie și de la setările unui timer la frecvența lui",
    },
    {
      en: "Keep time with millis(), timers and interrupts instead of delay(), and keep an interrupt service routine short",
      ro: "Măsori timpul cu millis(), timere și întreruperi în loc de delay() și ții scurtă rutina de tratare a unei întreruperi",
    },
    {
      en: "Choose between UART, I2C and SPI for a module, wire it correctly and check how busy each bus is",
      ro: "Alegi între UART, I2C și SPI pentru un modul, îl conectezi corect și verifici cât de ocupată este fiecare magistrală",
    },
  ],
  glossary: [
    {
      id: "pull-up-resistor",
      term: { en: "Pull-up resistor", ro: "Rezistor de pull-up" },
      definition: {
        en: "A resistor from an input to the supply that holds it at 1 while nothing else drives it. The ATmega328P has internal pull-ups of about 20 to 50 kΩ; a pull-down goes to ground instead.",
        ro: "Un rezistor de la o intrare la alimentare care o ține pe 1 cât timp nimic altceva nu o comandă. ATmega328P are pull-up-uri interne de circa 20 până la 50 kΩ; un pull-down merge în schimb la masă.",
      },
    },
    {
      id: "contact-bounce",
      term: { en: "Contact bounce", ro: "Vibrația contactelor" },
      definition: {
        en: "The rapid opening and closing of a mechanical switch for a few milliseconds after it is pressed or released, which a microcontroller sees as several edges. Debouncing removes it.",
        ro: "Deschiderea și închiderea rapidă a unui contact mecanic timp de câteva milisecunde după apăsare sau eliberare, pe care microcontrolerul o vede ca mai multe fronturi. Debounce-ul o elimină.",
      },
    },
    {
      id: "timer-prescaler",
      term: { en: "Timer prescaler", ro: "Prescaler de timer" },
      definition: {
        en: "A divider between the system clock and a timer's counter. On a 16 MHz Uno a prescaler of 64 makes the timer count at 250 kHz, once every 4 µs.",
        ro: "Un divizor între ceasul sistemului și numărătorul unui timer. Pe un Uno de 16 MHz, un prescaler de 64 face timerul să numere cu 250 kHz, o dată la 4 µs.",
      },
    },
    {
      id: "interrupt-service-routine",
      term: { en: "Interrupt service routine (ISR)", ro: "Rutină de tratare a întreruperii (ISR)" },
      definition: {
        en: "A short function that the processor runs at once when a hardware event happens, such as a pin change or a timer match, before it returns to the interrupted program.",
        ro: "O funcție scurtă pe care procesorul o rulează imediat la un eveniment hardware, de exemplu o schimbare a unui pin sau o egalitate la timer, apoi revine la programul întrerupt.",
      },
    },
    {
      id: "uart",
      term: { en: "UART", ro: "UART" },
      definition: {
        en: "Universal asynchronous receiver-transmitter: a serial link with one wire each way (TX to RX) and no clock line. Each byte goes as a start bit, 8 data bits and a stop bit at an agreed baud rate.",
        ro: "Receptor-emițător asincron universal: o legătură serială cu câte un fir pe fiecare sens (TX la RX) și fără linie de ceas. Fiecare octet pleacă cu un bit de start, 8 biți de date și un bit de stop, la o viteză în baud stabilită dinainte.",
      },
    },
    {
      id: "baud-rate",
      term: { en: "Baud rate", ro: "Viteza în baud" },
      definition: {
        en: "The number of symbols per second on a serial line; on a UART, bits per second. At 9600 baud a bit lasts 104 µs and a byte with start and stop bits takes 1.04 ms.",
        ro: "Numărul de simboluri pe secundă pe o linie serială; la UART, biți pe secundă. La 9600 baud un bit durează 104 µs, iar un octet cu biții de start și stop durează 1,04 ms.",
      },
    },
    {
      id: "i2c-bus",
      term: { en: "I2C bus", ro: "Magistrala I2C" },
      definition: {
        en: "A two-wire bus, SDA for data and SCL for clock, with pull-up resistors and a 7-bit address for each device. It runs at 100 kHz or 400 kHz.",
        ro: "O magistrală pe două fire, SDA pentru date și SCL pentru ceas, cu rezistoare de pull-up și o adresă de 7 biți pentru fiecare dispozitiv. Lucrează la 100 kHz sau 400 kHz.",
      },
    },
    {
      id: "spi-bus",
      term: { en: "SPI bus", ro: "Magistrala SPI" },
      definition: {
        en: "A fast four-wire bus: MOSI, MISO, a clock SCK from the master, and one chip-select line per device. Data moves both ways at once, at several MHz.",
        ro: "O magistrală rapidă pe patru fire: MOSI, MISO, ceasul SCK dat de master și câte o linie de selecție (CS) pentru fiecare dispozitiv. Datele circulă în ambele sensuri deodată, cu câțiva MHz.",
      },
    },
  ],
};

export default extra;
