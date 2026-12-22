# Writing lessons

This guide is for anyone adding or editing lessons. A lesson is two MDX files, one per language: `src/content/lessons/en/<slug>.mdx` and `src/content/lessons/ro/<slug>.mdx`. MDX is Markdown plus math, plus the components listed below. The two files have the same structure, the same components, and the same `id` on every quiz and exercise.

## Add a lesson

1. Write `en/<slug>.mdx` and `ro/<slug>.mdx`.
2. Add the lesson to `src/content/lessons.ts` (title, summary and the module in both languages). The order in that file is the course order.
3. Import both files in `src/content/lesson-content.ts`.
4. Add its learning objectives to `src/content/objectives.ts`, and new words to `src/content/glossary.ts`.
5. Run `node scripts/check-mdx.mjs <slug>` (compiles the MDX and the math, no server needed), then `node scripts/check-lessons.mjs <slug>` with the site running.

A module lists the lessons still to come in its `planned` list. The course page shows them as "Coming soon" until a lesson exists.

## Audience and style

The readers are electronics and telecommunications students. Assume school physics and algebra, and a first course in calculus for the later modules. Every idea comes with intuition first, then an animated picture, then the math, then code.

- Plain words, short sentences, one idea per sentence. Explain every symbol the first time it appears.
- Say what something does, with a number or an example. Avoid vague praise.
- No em dashes. Straight quotes. Sentence-case headings.
- Romanian: write it as a Romanian engineer would, not word for word. Use the standard terms ("rezistor", "condensator", "tensiune", "curent"). Decimal comma in text and in tables (`0,7 V`), and in math write `0{,}7` so the comma has no extra space. Code keeps the decimal point.
- Mark glossary words the first time with `<Term id="...">word</Term>`. The id is in `src/content/glossary.ts`, which has the English and Romanian text.

## Layout

The lesson page is compact. Paragraphs run up to 60rem. Demos, code, exercises, figures, tables, `<Cards>` and `<Columns>` use the whole width. `info`, `tip` and `warning` callouts stay in the flow of the text as short notes: keep them under about 60 words.

```mdx
<Columns>
<Column>

Text with $math$ and **bold** words.

</Column>
<Column>

<WaterAnalogyAnimDiagram />

</Column>
</Columns>
```

A lesson has: an opening paragraph (2 to 4 sentences), three to six `##` sections, at least one interactive circuit, one or two `<CodeCell>`, two `<Exercise>`, two `<Quiz>`, a `<UseCases>` band, and a final `<KeyIdeas>` list. The `##` headings are numbered in the page and in the outline: keep them short and plain text.

### The lesson pattern

`rc-circuit` is the model lesson. Every lesson follows the same route, so a student always knows where they are:

1. Two short opening paragraphs: what the lesson explains, and where it shows up in real devices.
2. `<LessonMap>`: what the reader needs first (3 or 4 items) and the route through the lesson (one `<Stage>` per `##` section, with a line on what it answers).
3. Each `##` section goes from intuition (an `<Analogy>` or a picture) to the reasoning (`<Steps>`, revealed one step at a time) to the math (`<Formula>` cards). Then the reader tries it in a demo with an `exercise` callout of 2 or 3 experiments, and the section ends with an `<InShort>`.
4. One `<Quiz>` inside the lesson, right after the idea it checks. The second one goes at the end.
5. A `## Worked problems` section: three or four `<Problem>` cards from easy to hard, each with given, find, numbered steps, a check and an `<Answer>`. Then two "Try it yourself" questions with the answer in `<details>`, and a `<Mistakes>` grid.
6. Python: one `<CodeCell>` and two `<Exercise>`.
7. `<KeyIdeas>`: 4 or 5 bullets, one per idea the reader must keep.

```mdx
<LessonMap recap={["Ohm's law: $I = V / R$", "…"]}>
<Stage icon="🫙" title="What a capacitor does">Two plates that collect charge</Stage>
</LessonMap>

<Formula title="The time constant" tex="\tau = R \cdot C" symbols={[["\\tau", "time constant", "s"], ["R", "resistance", "Ω"]]}>

When it holds, or a quick example.

</Formula>

<Problem title="Voltage after 2 ms" level={1} given={["$V = 5$ V", "$R = 1$ kΩ"]} find={["$v_C$"]}>
<Step title="Time constant">

$\tau = R \cdot C = 1$ ms

</Step>
<Answer>$v_C = 4.32$ V</Answer>
</Problem>

<Mistakes>
<Mistake wrong="Thinking the capacitor is full after one τ">It is at 63 %. Wait about 5τ.</Mistake>
</Mistakes>
```

In `symbols`, `given`, `find` and `recap`, text between dollar signs is typeset as math, and a symbol is always typeset as math. Inside these double-quoted attributes write a LaTeX backslash twice (`"\\tau"`). In the `tex` attribute of `<Formula>` write it once (`tex="\tau = R \cdot C"`).

Keep the page compact. Put two blocks of similar height side by side in `<Columns>`: two short `<Formula>` cards, a table next to a `<Compare>`, the two "Try it yourself" questions. A `<Formula>` in a half column puts its symbol list under the formula, and a wide one puts it beside. A `<Problem>` lays out its data on the left and its steps in two columns, and a `<Quiz>` with short options shows them on one row.

A `<Problem>` shows all its steps at once, so the reader can compare it with their own work. `<Steps>` reveals them one at a time, for a derivation the reader should follow in order.

## MDX rules that break the build if ignored

- Put a blank line before and after every block inside a component, especially fenced code inside `<CodeCell>`, `<Starter>`, `<Tests>` and `<Solution>`.
- Never write a bare `<` or `{` in normal text. Write "less than", or put it in math (`$a \lt b$`) or in `code`.
- Math: inline `$...$`, display `$$...$$` on their own lines. Use `\lt` and `\gt` inside math. No math in `##` headings.
- Attributes with text use double quotes. Arrays use braces: `options={["A", "B"]}`.
- Don't start a line inside a component with four spaces: Markdown treats it as a code block.

## Components

All components are available in every lesson without importing.

```mdx
<Callout type="info|tip|warning|math|exercise" title="Optional title">Markdown</Callout>
<Term id="current">current</Term>
<Analogy title="A bucket under a tap" icon="🪣" limits="Where it stops being true.">Markdown</Analogy>
<InShort>One line that sums up a hard paragraph.</InShort>
<Steps title="Deriving the current"><Step title="First">Markdown and $math$</Step><Step>…</Step></Steps>
<Cards cols={3}><Card title="Series" icon="➡️">Markdown</Card></Cards>
<UseCases title="Where you meet this"><UseCase sector="Consumer" icon="🔦" title="Flashlight" impact="One line">Text</UseCase></UseCases>
<Timeline title="From the Leyden jar to the MLCC"><Milestone year="1745" title="Leyden jar">How it came to be, in one or two sentences.</Milestone></Timeline>
<Quiz id="same-in-both-languages" question="…" options={["…", "…"]} answer={1} explanation="…" />
<KeyIdeas>

- A bullet list.

</KeyIdeas>
```

### Runnable Python

```mdx
<CodeCell title="ohm.py">

```python
print(9 / 450)
```

</CodeCell>
```

Python runs in the browser with Pyodide: the standard library, numpy, matplotlib, pandas, scipy and scikit-learn. Cells on a page share variables, in page order. Keep each cell under 2 seconds. `plt.show()` shows a figure.

### Graded exercises

````mdx
<Exercise id="parallel" title="Resistors in parallel">

Instructions, with $math$. Say exactly what the function must return.

<Starter>

```python
def parallel(*resistances):
    # your code here
    return 0
```

</Starter>

<Tests>

```python
check(lambda: close(parallel(100, 100), 50), "two equal resistors give half")
```

</Tests>

<Hint>A gentle hint.</Hint>

<Solution>

```python
def parallel(*resistances):
    return 1 / sum(1 / r for r in resistances)
```

</Solution>

</Exercise>
````

`id` must be unique in the lesson and the same in both languages. Tests run after the student's code. `check(lambda: condition, "message")` and `close(a, b, tol=1e-6)` are available. If a test uses numpy, the starter and the solution must both `import numpy as np`, because the tests run in the same namespace. Write 3 to 5 tests. The starter must fail at least one test and the solution must pass all of them.

## Component sheets

The components page (`/en/components`) has a short card per component in `src/content/components.ts`: symbol, letter, unit, formula, typical values and tip. The table and search use it.

The Overview tab of the Explorer is in `src/content/component-overview/`, one file per group: a definition of two or three sentences, two or three paragraphs on how it works, the kinds of the part, five to eight uses with what the part does there and a numeric example, the properties a beginner does not expect, and what to watch when choosing. `resistor` in `passive.ts` is the model. The Romanian text is written in Romanian, not translated, in `component-overview/ro/`: one sheet per component with the same number of items in the same order as the English one, which the build checks. `ro/README.md` gives the style rules.

The other tabs hold the engineering detail, kept in `src/content/component-details/`, one file per group:

| Tab | Field | What to write |
|---|---|---|
| Datasheet parameters | `params` | 6 to 8 parameters as the datasheet names them, the symbol (`V_RRM` shows as a subscript), typical values with numbers, and why each one matters when choosing |
| How to choose | `choose` | 5 or 6 steps, each with a rule and a number |
| Worked selection | `example` | requirements, the working step by step with numbers, and the part chosen |
| Real parts | `parts` | 4 to 6 common order codes or families with their key specs |
| Mistakes | `mistakes` | 3 or 4 real mistakes and what to do instead |
| In the course | `lessons` | `{ slug, section }`, where `section` is the exact English `##` or `###` heading of the lesson |

Texts are plain (no Markdown or LaTeX), in English and Romanian, with a decimal comma in Romanian. A `lessons` entry whose heading does not exist stops the build, so a renamed heading is caught. The general guide above the cards ("How to choose a real component") and the derating table are in `component-details/guide.ts`.

## Circuits and animation

The drawing parts are in `src/components/circuit/`:

- `parts.tsx`: `Resistor`, `Capacitor`, `Battery`, `AcSource`, `Diode`, `Switch`, `Lamp`, `Wire`, `Junction`, `Arrow`, `Polarity`, `Ground`. Each part is drawn between two terminals `a` and `b`. The battery's + terminal is `b`. A diode conducts from `a` to `b`.
- `flow.tsx`: `FlowLayer` draws charges moving along one or more polylines. The `speed` of each flow is in pixels per second, negative for the other way. `speedFor(current, maxCurrent)` turns a current into a speed, so a larger current moves faster. Inside an `AnimatedDiagram`, the charges follow its Play and Pause buttons. On their own they play while on screen and stop when the reader pauses all animations or the system asks for reduced motion.
- `physics.ts`: the formulas (Ohm, series and parallel, RC, diode, rectifier) and `eng(value, "Ω")` for engineering units. The numbers on screen come from here.

### Interactive circuits

A demo is a client component in `src/components/demos/`, named `<Name>Lab` (or `Demo`, `Explorer`, `Playground`, `Simulator`: the course page counts those names). Wrap it in `DemoFrame` and use `Slider` and `Button` from `demos/ui.tsx`. Keep its texts in a `TXT = { en: {...}, ro: {...} }` table and read them with `useText(TXT)`. Register it in `src/mdx-components.tsx`. A demo that runs its own animation loop must start only while on screen (`useOnScreen`), respect `useStartPaused()`, and have its own Pause button.

### Animated diagrams

Where a process unfolds step by step, use `AnimatedDiagram` (`src/components/diagrams/anim/`). Name the file `<Name>AnimDiagram.tsx`, export it from `index.ts`, and keep the step captions in a `TXT` table. See `WaterAnalogyAnimDiagram.tsx`.

- Draw the whole picture for step `s`. Opacity, fill, stroke and CSS transform glide between steps.
- 4 to 16 steps. Each caption is one sentence that says what changed, with the numbers.
- Text at least 12 units high. Use `currentColor` for lines and text. Accent colours: `#7c5cff`, `#22d3ee`, `#f472b6`, `#fbbf24`, `#34d399`.
- Add `role="img"` through the frame's `ariaLabel`, describing the whole animation.

Check how it looks: `node scripts/screenshot.mjs /en/lessons/<slug> out.png [dark|light]`.
