# Learn Electronics: interactive course for electronics and telecommunications students

![The home page of the course site](docs/images/home.png)

A free website with electronics lessons in English and Romanian. Every circuit is a live drawing: change a resistor, a capacitor or a source and watch the current and the voltages react. Each lesson mixes text, LaTeX math, animated diagrams, interactive circuits, Python that runs in the browser, coding exercises with automatic checks, and quizzes. Reading needs no account. A free account keeps progress across devices. Instructors listed in the settings get a dashboard and a CSV export.

The site has the same structure and style as the `ml-course` site: Next.js, MDX lessons, Tailwind. It runs on port **3100**, so both sites can run at the same time.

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

## Start it

Double-click `start.bat`, or in a terminal:

```bash
npm install
npm run dev        # http://localhost:3100
```

For a permanent server: `npm run build` then `npm start`. Use `start-dev.bat` while writing lessons: changes show in the browser right away.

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
