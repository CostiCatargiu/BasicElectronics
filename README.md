<div align="center">

# Ω Learn Electronics · Învață electronică

**An interactive electronics course where you can watch the current flow.**<br>
Free, in English and Romanian, for electronics and telecommunications students.

![How the course teaches: read, see, change, measure, check](docs/images/idea.svg)

[What it is for](#what-it-is-for) · [See it work](#see-it-work) · [The course](#the-course) · [Screenshots](#screenshots) · [Start it](#start-it)

</div>

## What it is for

A schematic in a textbook stands still. You read that the current "flows", that the capacitor "charges" and that the transistor "amplifies", and you have to imagine all of it.

In this course the circuit is a live drawing. Change a resistor, a capacitor or a source, and the charges speed up, the lamp dims and the oscilloscope trace moves. Each lesson mixes short text, math, animated diagrams, circuits you can change, Python that runs in the browser, exercises with automatic checks, and quizzes.

| For | What you get |
|---|---|
| **Students** | The idea first, then the formula, then an experiment you can break safely |
| **Self-learners** | A path from Ohm's law to a radio link, with no account needed |
| **Teachers** | Live demos for the classroom, a progress dashboard and a CSV export |

## See it work

### Build a circuit and measure it

The workshop is a circuit board with an oscilloscope of up to four channels. Start from one of 74 ready-made circuits, or from an empty board.

![Three circuits running in the workshop, with the oscilloscope: a bridge rectifier, a PWM motor drive and an AM detector](docs/images/workshop.gif)

### Look inside a part

Step-by-step animations open the case: here, electrons cross the thin base of a BC547 transistor.

![Animation of the inside of an NPN transistor](docs/images/inside-transistor.gif)

### Change a value and see what it does

A larger resistor makes the capacitor charge more slowly. The curve, the numbers and the charges change together.

![Charging a capacitor with two resistor values](docs/images/rc-lab.gif)

### Look up any component

28 sheets with the terminals, a simple circuit, datasheet parameters, how to choose a real part and common mistakes. Point at any symbol to see what it means.

![Browsing the component sheets](docs/images/components.gif)

## The course

![The eight modules, from circuit basics to telecommunications](docs/images/course-map.svg)

| 35 | 74 | 28 | 349 | 244 | 68 | 70 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| lessons | ready-made circuits | component sheets | formulas | glossary terms | exercises | quizzes |

## Screenshots

The interface in Romanian. The **EN / RO** switch opens the same page in the other language.

**Workshop (Atelier):** four waveforms on four oscilloscope channels

![The workshop with four signal sources and the oscilloscope](docs/images/workshop-ro.png)

**Components (Componente):** units, prefixes and a sheet for each part

![The components page, with the NPN transistor sheet](docs/images/components-ro.png)

**Formulas (Formule):** each with its definition, symbols, units and lesson

![The formulas page](docs/images/formulas-ro.png)

## How it is built

```mermaid
flowchart LR
  L["Lessons<br/>MDX, EN + RO"] --> S["Next.js site<br/>port 3100"]
  C["Components, formulas,<br/>glossary"] --> S
  S --> B["Your browser"]
  B --> W["Circuit solver<br/>and oscilloscope"]
  B --> P["Python<br/>(Pyodide)"]
  S <--> D[("SQLite<br/>accounts, progress")]
```

The circuits and the Python code run in the visitor's browser. The server only sends the pages and keeps the progress of people who made an account. The site has the same structure and style as the `ml-course` site, which uses another port, so both can run at the same time.

## Start it

You need [Node.js](https://nodejs.org) 24 or newer. The site opens at http://localhost:3100.

| System | First time | Then |
|---|---|---|
| **Windows** | double-click `install.bat` | double-click `start.bat` |
| **Linux** | `bash linux/install.sh` | `bash linux/start.sh` |
| **Any, by hand** | `npm install` | `npm run dev` |

For a permanent server: `npm run build` then `npm start`. To see changes right away while writing lessons, use `start-dev.bat` or `bash linux/start-dev.sh`. The Linux scripts are described in [linux/README.md](linux/README.md) (in Romanian).

## Install on a new PC (Windows)

1. Download the code: `git clone https://github.com/CostiCatargiu/BasicElectronics.git`, or download it as a ZIP and unpack it.
2. Install Node.js 24 LTS or newer, from the company software portal or from https://nodejs.org.
3. Double-click `install.bat`. It checks Node.js, creates `.env.local` from `.env.example`, installs the packages with `npm ci`, builds the site and runs the circuit tests. It takes a few minutes the first time.
4. Put the instructor e-mail addresses in `TEACHER_EMAILS` in `.env.local` (see [Settings](#settings-envlocal)).
5. Double-click `start.bat`. The site opens at http://localhost:3100.

The launch scripts use only `cmd` and `node`: no PowerShell, no downloads of programs and no administrator rights, so security software on test benches lets them run. The checks they need (changed files, opening the browser, network addresses) are in `scripts/launcher.mjs`.

Other PCs on the same network use the address `install.bat` prints at the end, for example `http://10.69.1.27:3100`. If the Windows firewall blocks them, an administrator opens port 3100 once with the `netsh` command `install.bat` prints.

On a company network behind a proxy, npm needs the proxy before step 3: `npm config set proxy http://proxy:port` and `npm config set https-proxy http://proxy:port`.

Close the `start.bat` window before running `install.bat` again: a running site keeps its package files open, and npm cannot replace them.

## Languages

Every page exists under `/en` and `/ro`. A visit to `/` goes to the language the visitor chose last (kept in a cookie), otherwise the language their browser asks for. The **EN / RO** switch in the header opens the same page in the other language.

| What | Where |
|---|---|
| Interface texts (menus, buttons, messages) | `src/i18n/dictionaries/en.ts` and `ro.ts` |
| Lesson texts | `src/content/lessons/en/<slug>.mdx` and `ro/<slug>.mdx` |
| Course plan (modules, lessons, titles, summaries, objectives) | `src/content/lessons.ts`, `objectives.ts` |
| Glossary | `src/content/glossary.ts` |
| Texts inside one demo or diagram | `const TXT = { en: {...}, ro: {...} }` at the top of that component |

The compiler refuses a build when a key exists in `en.ts` but not in `ro.ts`. For a text that belongs to one demo, `useText(TXT)` gives the current language.

## What's inside

| Area | Where |
|---|---|
| Circuit symbols (resistor, capacitor, battery, diode, switch, lamp) | `src/components/circuit/parts.tsx` |
| Moving charges along wires | `src/components/circuit/flow.tsx` |
| The formulas behind the animations | `src/components/circuit/physics.ts` |
| Interactive circuits | `src/components/demos/` |
| Animated step-by-step diagrams | `src/components/diagrams/` |
| Python in the browser (Pyodide in a Web Worker) | `public/pyodide-worker.mjs`, `src/lib/python.ts` |
| Accounts, progress, feedback (SQLite in `data/course.db`) | `src/lib/db.ts`, `src/lib/auth.ts`, `src/app/api/` |
| Instructor dashboard | `src/app/[lang]/teacher/` |
| Lesson checker (runs all code and exercises in Edge) | `scripts/check-lessons.mjs` |

## Settings (`.env.local`)

| Variable | Meaning |
|---|---|
| `TEACHER_EMAILS` | Comma-separated e-mail addresses that get the instructor dashboard |
| `CLASS_CODE` | Optional access code needed to create an account. Empty: anyone can register |

## Check the lessons

With the site running (`start.bat` or `npm run dev`):

```bash
node scripts/check-lessons.mjs                 # every lesson, English and Romanian
node scripts/check-lessons.mjs ohms-law        # one lesson
LANGS=ro node scripts/check-lessons.mjs        # one language
```

It opens each lesson in Edge, runs every code cell and every exercise (the starter code must fail a test, the solution must pass them all), and reports broken math, page errors, and English interface text on a Romanian page.

## Notes

- Python runs in each visitor's browser through Pyodide, downloaded from the jsDelivr CDN on first use (about 30 MB with numpy and matplotlib, then cached). The server never runs visitors' code.
- Exercise tests also run in the browser, so a determined learner can read them in the page source. They are for learning, not for exams.
- Data lives in `data/course.db`. Back it up by copying the file while the site is stopped. The instructor dashboard and the CSV export use the English lesson titles.
- Progress is saved under the lesson's slug, so it is shared between the English and the Romanian version of a lesson. Quiz and exercise ids must be the same in both languages.
