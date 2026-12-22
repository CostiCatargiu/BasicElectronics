"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import {
  BOARD_H,
  BOARD_W,
  VIEW_H,
  VIEW_W,
  BoardParts,
  CELL,
  COLS,
  LED_MAX,
  MARGIN,
  RESISTOR_RATING,
  ROWS,
  SHORT_CURRENT,
  edgeKey,
  edgesOf,
  isSource,
  isTransistor,
  keyOf,
  netNames,
  circuitTopology,
  nodeColor,
  nodePotentials,
  partNames,
  probePoints,
  px,
  terminals,
  useCircuit,
  useHeld,
  type BoardPart,
  type PartStats,
  type GridPt,
} from "../circuit/board";
import { EXAMPLES, EXAMPLE_GROUPS, PROBE, buildExample, newId, part, type ExampleId } from "../circuit/examples";
import { eng } from "../circuit/physics";
import { Scope, SCOPE_SIZES, type ScopeMath, type ScopeSize, type ScopeView } from "../circuit/Scope";
import { FloatingWindow, PopoutWindow } from "../circuit/ScopeWindow";
import { exampleInfo, type ExampleInfo } from "../circuit/example-info";
import { explain, type Context } from "../circuit/explain";
import { StepList } from "../circuit/StepList";
import { LED_COLORS, pwmAverage, topFrequency, type Kind, type LedColor, type SimResult, type Wave } from "../circuit/solver";
import { applyModel, catalogFor, catalogItem, checkPart, ratingsOf, suggest, type Issue } from "../circuit/catalog";
import { DEFAULT_LAYERS, analyse, viewOverlay, type Analysis, type Method, type OverlayLayers } from "../circuit/analysis";
import { OverlayOver, OverlayUnder, overlayObstacles, overlayTags } from "../circuit/AnalysisOverlay";
import { useConfirm } from "../ui/Modal";
import { ExampleGallery } from "./ExampleGallery";
import { collectCss, pageHtml, saveFile, workshopCode } from "../circuit/standalone-html";
import * as Tabs from "@radix-ui/react-tabs";

type Tool = "select" | "wire" | "erase" | Kind;

const TXT = {
  en: {
    title: "Circuit playground",
    subtitle:
      "Pick a part (or press its key), then click a grid line to place it. Drag with the wire tool to connect. Click a part to inspect and change it. The yellow dots are charges: they move faster where the current is larger. Press ? for every shortcut.",
    groups: { tools: "Tools", sources: "Sources", passive: "Passive", active: "Active", meters: "Instruments" },
    tools: { select: "Select", wire: "Wire", erase: "Erase" },
    names: {
      wire: "Wire",
      battery: "Battery (DC)",
      ac: "AC source",
      resistor: "Resistor",
      lamp: "Lamp",
      switch: "Switch",
      button: "Push button",
      fuse: "Fuse",
      capacitor: "Capacitor",
      inductor: "Coil (inductor)",
      diode: "Diode",
      led: "LED",
      npn: "NPN transistor",
      nmos: "MOSFET (n-channel)",
      isrc: "Current source",
      ammeter: "Ammeter",
      voltmeter: "Voltmeter",
    } as Record<Kind, string>,
    desc: {
      wire: "Connects two points. Its resistance is almost zero (0.01 Ω).",
      battery: "Source: pushes current out of its + terminal. Internal resistance 0.5 Ω, or that of the chosen code.",
      ac: "Signal generator: sine, square with a duty cycle, triangle, sawtooth, PWM pulses, AM and FM, with a DC offset. Internal resistance 0.5 Ω, or 50 Ω as a lab generator.",
      isrc: "Ideal source: pushes the same current out of the arrow's end whatever the load. Never leave it open: the voltage would rise without limit.",
      resistor: "Passive: limits the current, I = V / R, and turns the energy into heat. Rated 0.25 W.",
      lamp: "Passive: a 6 V, 0.5 W lamp (72 Ω). Brighter with more power.",
      switch: "Closed it is a wire, open it is a gap. Click it to toggle.",
      button: "Closed only while you hold the mouse button on it.",
      fuse: "Passive protection: a thin wire that melts above its rated current. Restart replaces it.",
      capacitor: "Passive: stores charge on two plates. Current flows only while its voltage changes, i = C · dv/dt.",
      inductor: "Passive: stores energy in a magnetic field and opposes changes of current, v = L · di/dt.",
      diode: "Semiconductor: conducts from anode to cathode only, above about 0.7 V.",
      led: "Semiconductor: a diode that gives light. Needs a series resistor and burns out above 40 mA.",
      npn: "Active: a small base current (left) lets a collector current (top) about β times larger flow to the emitter (bottom).",
      nmos: "Active: the gate voltage (left) opens a channel from drain (top) to source (bottom) above about 2 V. The gate takes no current.",
      ammeter: "Measures the current through it. Put it in series. Resistance 0.01 Ω.",
      voltmeter: "Measures the voltage between its terminals. Put it in parallel. Resistance 10 MΩ.",
    } as Record<Kind, string>,
    classOf: { passive: "Passive", active: "Active", source: "Source", wire: "Connection", meter: "Instrument", switch: "Electromechanical" },
    exampleGroups: {
      basics: "Basics",
      measure: "Measurements",
      time: "Capacitors and coils",
      ac: "Alternating current and filters",
      diodes: "Diodes and rectifiers",
      transistors: "Transistors",
      stages: "Transistor stages: operating point (I_B, I_C, V_CE)",
      complex: "Complex circuits",
      signals: "Signal generator, PWM and modulation",
      theorems: "Analysis methods and theorems",
    },
    exampleNames: {
      "gen-waves": "Four waveforms side by side (sine, square, triangle, sawtooth)",
      "gen-offset": "Sine with a DC offset and a coupling capacitor",
      "pwm-duty": "PWM: the duty cycle sets the average voltage (RC filter)",
      "pwm-motor": "PWM motor drive with a MOSFET and a flyback diode",
      "am-signal": "AM signal: carrier and envelope",
      "fm-signal": "FM signal: the frequency follows the message",
      "am-detector": "AM envelope detector (diode and RC)",
      "sawtooth-rc": "Sawtooth through an RC filter",
      "nodal-2": "Nodal analysis: two unknown nodes",
      "mesh-2": "Mesh analysis: two meshes, two batteries",
      "two-batteries": "Two batteries in parallel feeding a lamp",
      "thevenin-bridge": "Thévenin: unbalanced bridge with a load",
      "norton-isrc": "Norton: current source, battery and a load",
      "superposition-2": "Superposition: a battery and a current source",
      "millman-3": "Millman: three real sources on one node",
      "max-power": "Maximum power transfer (50 Ω source)",
      "zener-reg": "Zener regulator 5.1 V with real parts",
      overload: "Parts beyond their ratings (warnings)",
      lamp: "Lamp and switch",
      button: "Push button and LED",
      led: "LED with a resistor",
      "led-colors": "Four LED colours",
      "series-parallel": "Lamps in series and in parallel",
      ohm: "Ohm's law: one resistor and a meter",
      "series-resistors": "Three resistors in series",
      "ac-resistor": "AC source and a resistor",
      "nmos-gate": "MOSFET in saturation (fixed gate voltage)",
      "bjt-fixed-bias": "Fixed bias: one resistor from VCC to the base",
      "bjt-divider-bias": "Divider bias with an emitter resistor",
      "bjt-emitter-follower": "Emitter follower (common collector)",
      "bjt-collector-feedback": "Collector-feedback bias",
      "current-mirror": "Current mirror with two NPN transistors",
      "bjt-current-source": "Constant-current source for an LED (two diodes at the base)",
      "zener-pass-regulator": "Series regulator: Zener diode and a pass transistor",
      "two-stage-ce-cc": "Two direct-coupled stages: common emitter + emitter follower",
      "nmos-divider-bias": "MOSFET with divider bias and a source resistor",
      wheatstone: "Wheatstone bridge",
      "ce-amplifier": "Common-emitter amplifier (input and output on the scope)",
      darlington: "Darlington pair: a lamp switched by 16 µA",
      "delay-timer": "Turn-off delay timer (RC and transistor)",
      "and-gate": "AND gate with two transistors",
      "or-gate": "OR gate with diodes and a transistor",
      highpass: "RC high-pass filter (output leads the input)",
      "two-stage-rc": "Two-stage RC filter (3 channels on the scope)",
      "square-rc": "Square wave on an RC circuit (charge and discharge)",
      "rlc-series": "Series RLC at resonance (4 channels on the scope)",
      "half-wave-filter": "Rectifier with a smoothing capacitor (ripple)",
      clipper: "Diode clipper (limits the signal to ±0.7 V)",
      clamper: "Diode clamp (shifts the sine above 0 V)",
      doubler: "Voltage doubler (Greinacher)",
      "not-gate": "NOT gate (inverter) with a transistor",
      "pwm-led": "LED dimmed by PWM through a MOSFET",
      divider: "Voltage divider with meters",
      "parallel-resistors": "Currents in parallel branches",
      fuse: "A fuse against a short circuit",
      rc: "Charging a capacitor",
      "rc-discharge": "Charge, then discharge into an LED",
      rl: "Coil and flyback diode",
      "half-wave": "Half-wave rectifier",
      bridge: "Bridge rectifier with smoothing",
      lowpass: "RC low-pass filter",
      npn: "Transistor switch (NPN)",
      "npn-gain": "Current gain of an NPN",
      nmos: "Transistor switch (MOSFET)",
      "loaded-divider": "Divider with a load (6 V becomes 4 V)",
      "current-divider": "Current divider: R in series with two in parallel",
      "balanced-bridge": "Balanced Wheatstone bridge (0 V in the middle)",
      "mesh-3": "Mesh analysis: three meshes, two batteries",
      "diode-bias": "Diode in forward bias (0.7 V model)",
      "rc-differentiator": "RC differentiator: square wave in, spikes out",
      "rc-integrator": "RC integrator: square wave in, triangle out",
      "rc-impedance": "Series RC on a sine: impedance and phase",
      "rc-phase": "RC filter at its cut-off frequency (−3 dB, 45°)",
      "rl-filter": "RL low-pass filter at its cut-off frequency",
    } as Record<ExampleId, string>,
    groupHelp: {
      basics: "First circuits: a source, a load, a switch",
      measure: "Ammeters, voltmeters, dividers and bridges",
      time: "Charge and discharge, time constant τ",
      ac: "Sine sources, impedance, filters and resonance",
      diodes: "Rectifiers, clippers and voltage multipliers",
      transistors: "Transistors as switches and amplifiers",
      stages: "Bias and DC operating point, solved step by step",
      complex: "Several stages working together",
      signals: "Waveforms, PWM, AM and FM",
      theorems: "Nodes, meshes, Thévenin, Norton, superposition",
    } as Record<keyof typeof EXAMPLE_GROUPS, string>,
    gallery: "Example library",
    galleryOpen: "Examples",
    galleryHelp: "Open the library of ready-made circuits, grouped by topic",
    gallerySearch: "Search examples…",
    galleryAll: "All",
    gallerySolved: "With solution",
    gallerySolvedHelp: "Solved problem: open it, then read About this circuit for the worked solution",
    galleryScope: "Oscilloscope",
    galleryScopeHelp: "The oscilloscope opens with its channels connected",
    galleryCount: "{n} examples",
    galleryNone: "No example matches the search.",
    galleryCurrent: "open",
    galleryClose: "Close",
    examples: "Examples",
    load: "Load an example…",
    file: "File",
    edit: "Edit",
    simulation: "Simulation",
    view: "View",
    exportJson: "Export",
    html: "HTML exercise",
    htmlBusy: "Preparing…",
    htmlHint: "Download this circuit as a solved exercise in one HTML file: the statement with the figure and the data, what the circuit does, the solution step by step with the current method, the results and the other methods. It opens in any browser, without the internet.",
    htmlErrorTitle: "The page could not be prepared",
    htmlError: "The workshop code could not be loaded from the site. Check that the site is running and try again.",
    myCircuit: "My circuit",
    importJson: "Import",
    clear: "Clear",
    undo: "Undo",
    redo: "Redo",
    flip: "Flip",
    delete: "Delete",
    play: "Run",
    pause: "Pause",
    restart: "Restart",
    restartTitle: "Empty capacitors and coils, replace fuses, repair LEDs, time back to 0",
    speed: "Simulation speed",
    slowMotion: "Slow motion: 1 s on screen is 1/{n} s in the circuit",
    fastForward: "Fast forward: 1 s on screen is {n} s in the circuit",
    howTitle: "How these values are found",
    howNote: "The purple tags on the board show the node name and potential at each terminal of the selected part.",
    slower: "Slower",
    faster: "Faster",
    realTime: "real time",
    time: "Time",
    currents: "Currents",
    voltages: "Voltage colours",
    electrons: "Electrons",
    dotsLabel: "Moving dots",
    dotsHelp: "Charges (yellow) follow the conventional current, from + to −. Electrons (blue) move the other way. Both shows the two together.",
    dots: { charges: "Charges", electrons: "Electrons", both: "Both" },
    layoutLabel: "Layout",
    layouts: { work: "Build", solve: "Circuit + solution" },
    layoutHelp: {
      work: "A wide board for building; the panels on the right",
      solve: "The board and the solution share the width, with the loops, nodes and currents of the method drawn on the circuit",
    },
    palette: "Parts",
    paletteShow: "Show the parts",
    paletteHide: "Fold the parts into a strip",
    onBoard: "Show on the circuit",
    rmsV: "Voltage (RMS)",
    rangeV: "Voltage, min … max",
    rmsI: "Current (RMS)",
    rangeI: "Current, min … max",
    avgP: "Average power",
    avgPDelivered: "Average power delivered",
    acNote: "AC circuit: RMS values and extremes over the last {n} periods, refreshed after every {n}. The instantaneous value is on the oscilloscope.",
    acNote1: "AC circuit: RMS values and extremes over the last period, refreshed after every period. The instantaneous value is on the oscilloscope.",
    layersLabel: "What to draw on the circuit",
    layers: { nodes: "Nodes", currents: "Currents", meshes: "Meshes" },
    pickStep: "Show on the circuit only what this step uses (click again for everything)",
    pickHint: "Click a step: the circuit keeps only what that step uses.",
    pickedOnly: "Only step {k} on the circuit",
    showAll: "show all",
    onBoardHelp: "Draws on the circuit what this method uses: the nodes, the meshes and the branch currents with their direction.",
    legendQ: "On the circuit: every node with its potential and the branch currents of the whole circuit, transistor included.",
    legend: {
      nodal: "On the circuit: every node with its potential; the ringed nodes are the unknowns KCL is written for; ⏚ is the reference node, 0 V; the arrows are the branch currents.",
      mesh: "On the circuit: each dashed purple loop is a mesh, turning clockwise, with its current; the arrows are the branch currents (a shared branch carries the difference of two mesh currents).",
      thevenin: "On the circuit: A and B are the terminals of the part taken out; the arrows are the currents with the part removed (the open-circuit state that gives V_th).",
      norton: "On the circuit: A and B are the terminals of the part taken out; the arrows are the currents with the part removed.",
      superposition: "On the circuit: the currents with all sources on, the sum of the contributions in the steps.",
    },
    grid: "Grid",
    fullscreen: "Full screen",
    exitFullscreen: "Exit full screen",
    shortcuts: "Shortcuts",
    inspector: "Inspector",
    aboutTitle: "About this circuit",
    aboutHow: "How it works",
    aboutParts: "What each part does",
    aboutTry: "What to watch and what to try",
    aboutPick: "Click a part name to select it on the board: the inspector, the calculation and the oscilloscope follow it.",
    scopePlace: "Where the oscilloscope is shown",
    scopeDock: "Under the board",
    scopeFloat: "Window",
    scopeWindow: "New window",
    scopeDockHelp: "Put the oscilloscope back under the board",
    scopeFloatHelp: "Open the oscilloscope in a window you can move and resize on the page",
    scopeWindowHelp: "Open the oscilloscope in a separate browser window, for example on a second screen",
    scopeFloatToggle: "Oscilloscope window",
    scopeIsFloating: "The oscilloscope is in a window: drag its title bar to move it, its lower right corner to resize it.",
    scopeIsWindow: "The oscilloscope is in a separate browser window. Close it to bring the oscilloscope back here.",
    scopeBlocked: "The browser blocked the new window. The oscilloscope opens in a window on this page instead.",
    winMinimize: "Minimise",
    winRestore: "Restore",
    winMaximize: "Maximise",
    winDrag: "Drag to move the window; double-click to maximise it",
    winResize: "Drag to resize the window",
    quickTitle: "Quick start",
    quickSteps: ["Pick a part on the left (or press its key) and click a line of the grid.", "Choose Wire (W) and drag between two dots to connect.", "Click a part to read it here and to see the calculation below.", "The oscilloscope under the board draws the voltage or current of a part over time."],
    quickExamples: "Or open an example:",
    nothing: "Click a part to see its readings and change it. Hold the mouse over a part for a quick reading.",
    value: {
      battery: "Voltage",
      ac: "Peak voltage",
      resistor: "Resistance",
      capacitor: "Capacitance",
      inductor: "Inductance",
      npn: "Current gain β",
      fuse: "Rated current",
      isrc: "Current",
    } as Partial<Record<Kind, string>>,
    frequency: "Frequency",
    waveform: "Waveform",
    waves: { sine: "∿ Sine", square: "⊓ Square", triangle: "⋀ Triangle", sawtooth: "⩘ Sawtooth", pulse: "⊓_ PWM", am: "AM", fm: "FM" } as Record<Wave, string>,
    carrier: "Carrier frequency",
    duty: "Duty cycle",
    dutyNote: "High for {on} of every {T}: the average is {avg}.",
    offset: "DC offset",
    modFreq: "Message frequency",
    amDepth: "Modulation depth m",
    amNote: "The envelope swings between {lo} and {hi}. Above m = 1 the envelope crosses zero: overmodulation.",
    fmIndex: "Modulation index β",
    fmNote: "The frequency swings between {lo} and {hi} (Δf = β · f_m = {df}). Carson bandwidth ≈ {bw}.",
    rint: "Internal resistance",
    model: "Code (real part)",
    modelNone: "— generic (ideal limits) —",
    modelHint: "Choose a code to take its datasheet values and ratings. The warnings then follow that part.",
    ratings: "Ratings",
    rPmax: "P max",
    rVmax: "V max",
    rImax: "I max",
    rVgs: "V_GS max",
    rPolar: "Polarized: + on the first terminal",
    rZener: "Zener voltage",
    rVf: "Forward voltage",
    rVth: "Threshold V_th",
    warnings: "Warnings",
    noWarnings: "Every part is inside its ratings.",
    suggest: "Use {code} instead",
    issue: {
      power: "{p}: {v} is above its {l} power rating.",
      current: "{p}: {v} is above its {l} current rating.",
      voltage: "{p}: {v} is above its {l} voltage rating.",
      reverse: "{p}: {v} in reverse. A polarized capacitor fails, a diode or LED breaks down.",
      vgs: "{p}: V_GS = {v} is above the {l} the gate oxide can take.",
      short: "{p}: short circuit! It gives {v}; most of its voltage is lost inside it. Put a resistor or a load in the path.",
      open: "{p}: the current source has no path: its voltage rises to {v}. Close the circuit.",
      ammeter: "{p}: {v} through the ammeter: it is probably connected in parallel with a source. An ammeter goes in series.",
    },
    burnBad: "Far above the rating: a part with a code burns out and opens the circuit. Fix the fault, then press Restart.",
    analysis: "Solve the circuit",
    tabs: { about: "About", inspector: "Inspector", analysis: "Solve", how: "How it is found", summary: "Circuit" } as Record<AsideTab, string>,
    sidePanels: "Circuit information",
    analysisIntro: "The methods of the circuits course, worked step by step with the values on the board. They use the DC part of the circuit.",
    methods: { nodal: "Node potentials", mesh: "Mesh currents", thevenin: "Thévenin", norton: "Norton", superposition: "Superposition" },
    methodHelp: {
      nodal: "Kirchhoff's current law at each node, with the node potentials as unknowns (and Millman's theorem for one node).",
      mesh: "Kirchhoff's voltage law around each window of the circuit, with the mesh currents as unknowns.",
      thevenin: "The circuit seen from the selected part is replaced by one source and one resistor.",
      norton: "The circuit seen from the selected part is replaced by a current source and a resistor in parallel.",
      superposition: "The current or voltage of the selected part is the sum of what each source gives alone.",
    },
    analysisFor: "for {p}",
    analysisSteps: "Solution steps",
    formulaSize: "Formula size",
    formulaSmaller: "Smaller formulas",
    formulaLarger: "Larger formulas",
    topoTitle: "Structure of the circuit",
    topoNodes: "Nodes",
    topoPrincipal: "Principal nodes (3 or more branches)",
    topoBranches: "Branches",
    topoLoops: "Independent loops (meshes)",
    topoLoopsHow: "B − N + {c} = {b} − {n} + {c} = {m}",
    topoEquations: "{kcl} equations from the current law (N − {c}) and {kvl} from the voltage law (B − N + {c}): {b} equations for the {b} branch currents.",
    topoNote: "Each component is a branch between two nodes (a transistor counts as two: base–emitter and collector–emitter). Wires join points into one node. {s} component(s) with both ends on one node are short-circuited and not counted.",
    topoNoteClean: "Each component is a branch between two nodes (a transistor counts as two: base–emitter and collector–emitter). Wires join points into one node.",
    topoPieces: "{c} separate pieces of circuit",
    powerTitle: "Power",
    powerDelivered: "The sources deliver",
    powerTaken: "The components take",
    powerStored: "Difference (stored in capacitors and coils, or rounding)",
    tableTitle: "Readings of every component",
    colPart: "Part",
    colType: "Type",
    colV: "U",
    colI: "I",
    colP: "P",
    aboutCircuit: "{n} nodes · {b} branches · {m} independent loops · {k} components",
    aboutMore: "Details in the Circuit tab",
    none: "none",
    typeHint: "Type a value such as 4k7, 2.2k, 100u or 10m, then Enter.",
    voltage: "Voltage",
    current: "Current",
    power: "Power",
    energy: "Stored energy",
    delivered: "Power delivered",
    ib: "Base current",
    ic: "Collector current",
    gain: "Ic / Ib",
    vgs: "Gate voltage",
    id: "Drain current",
    rating: "Of its rating",
    blown: "Blown",
    burnt: "Burnt out",
    toggle: "Open or close",
    repair: "Repair",
    pin: "Pin to scope",
    unpin: "Unpin",
    color: "Colour",
    colors: { red: "red", yellow: "yellow", green: "green", blue: "blue" } as Record<LedColor, string>,
    scope: "Oscilloscope",
    nodes: "Nodes",
    heldNote: "Values refresh three times a second.",
    howEmpty: "Click a part on the board: here you will see, step by step, how its voltage, current and power follow from the node potentials and Kirchhoff's laws.",
    scopeSteady: "Steady signal (DC): flip a switch or use an AC source to see a waveform.",
    scopeMin: "min",
    scopeMax: "max",
    scopePp: "pk-pk",
    scopeRms: "RMS",
    scopeNow: "now",
    scopeHold: "Hold",
    scopeRun: "Run",
    scopeFollow: "Selected part",
    scopeQuantity: "quantity",
    scopeVoltage: "Voltage",
    scopeCurrent: "Current",
    scopeMode: "Display",
    scopeSplit: "Separate",
    scopeOverlay: "Overlaid",
    scopeAvg: "mean",
    scopeFreq: "frequency",
    scopeCursor: "Cursor",
    scopeTrigd: "Trig'd",
    scopeRoll: "Roll",
    scopeAuto: "Auto",
    scopeDc: "DC",
    scopeScale: "Scale per division: Auto adapts it to the signal",
    scopeAutoScale: "Auto",
    scopeNone: "— (not connected)",
    scopeTrigSrc: "Trigger source and edge: rising (↑) or falling (↓)",
    scopeRise: "Rising edge",
    scopeFall: "Falling edge",
    scopeNoise: "Noise",
    scopeNoiseHelp: "Draws a little noise on the traces, as a real scope shows. The measurements use the clean signal.",
    scopeAutoset: "Autoset",
    scopeAutosetHelp: "Picks the time base (about 4 periods on screen), automatic scales and the edge trigger",
    scopeToggle: "Click: hide or show this channel",
    scopeNoProbe: "click a component",
    scopeNoProbeOff: "pick a part in the list",
    scopeFollowSel: "Follow the selected part",
    scopeFollowSelHelp: "On: clicking a part puts it on CH1 and CH2. Off: you can select parts to read them without putting probes on the circuit; choose a channel's part in its list or with Pin.",
    scopeHide: "Hide the oscilloscope",
    scopeShow: "Show the oscilloscope",
    scopeHiddenNote: "The oscilloscope is hidden: no probes on the circuit, and more room for the board and the solution.",
    fold: "Fold",
    unfold: "Unfold",
    scopeWhere: "Where the probe is connected: the tip (+) on the first node, the clip (−) on the second. For a current, the arrow shows the positive direction. On the board the probe is drawn in the colour of its channel.",
    scopeMarkerHint: "Click the screen to set marker A, then hover: Δt, 1/Δt and the difference of each channel.",
    scopeMarkerClear: "Clear marker A",
    scopeTrigger: "Trigger",
    scopeTriggerEdge: "Triggered",
    scopeTriggerHelp: "Triggered: a periodic signal stands still, centred on a rising edge of CH1. Roll: the newest values enter on the right.",
    resize: "Drag to make the side panel wider or narrower. Double-click: default width.",
    scopeCoupling: "DC shows the whole signal; AC removes its mean value, so a small swing on a large DC level is easy to see.",
    zoomIn: "Zoom in (Ctrl + mouse wheel)",
    zoomOut: "Zoom out (Ctrl + mouse wheel)",
    zoomReset: "Back to 100 %",
    zoomFit: "Fit the view to the circuit",
    zoomFitShort: "Fit",
    zoomAll: "Show the whole board",
    zoomAllShort: "All",
    zoomHint: "Ctrl + wheel: zoom · drag an empty spot: move the board",
    animLabel: "Charge animation",
    animTitle: "Only how fast the yellow dots move on screen. It does not change the simulation, the values or the oscilloscope. Off shows the circuit still.",
    animNames: ["off", "very slow", "slow", "normal", "fast"],
    scopeOf: "showing {name}",
    scopeEmpty: "Select a part (or pin one) and run the circuit to see its voltage and current over time.",
    scopeV: "V",
    scopeI: "I",
    timebase: "Window",
    scopeViews: { yt: "Y–T", xy: "X–Y", fft: "FFT" },
    scopeViewHelp: "Y–T: the signals over time. X–Y: CH2 against CH1 (phase ellipses, characteristic curves). FFT: the spectrum of each channel.",
    scopeXyNeed: "X–Y needs two channels: CH1 on the horizontal axis, CH2 on the vertical one.",
    scopeXyAxes: "X: {x} · Y: {y}",
    scopeMath: "Math",
    scopeMaths: { off: "Off", sub: "A − B", add: "A + B", mul: "A × B" },
    scopeMathHelp: "Math channel M, from the first two channels on screen: their difference (the voltage between two probes), sum or product (voltage × current is power).",
    scopeExportCsv: "CSV",
    scopeExportPng: "PNG",
    scopeExportHelp: "Save the waveform in the window as a table (CSV, opens in Excel) or as a picture (PNG)",
    scopePhase: "phase",
    scopeGain: "gain",
    scopeDuty: "duty",
    scopeRiseT: "rise",
    scopeThd: "THD",
    scopeVs: "against",
    scopeSize: "Screen height",
    scopeSizeHelp: { s: "Small screen: more room for the board", m: "Medium screen", l: "Large screen: the traces are easier to read" },
    scopeChannels: "Channels",
    scopeChannelsHelp: "Choose what each channel measures: the part, voltage or current, AC or DC coupling, and the scale",
    summary: "Circuit",
    partsCount: "{n} parts, {w} wires",
    status: {
      empty: "The board is empty. Pick a part or load an example.",
      noSource: "Add a battery, a signal generator or a current source: without a source no current flows.",
      short: "Short circuit! A source gives more than 2 A. Add a resistor or a lamp to the path.",
      burnt: "A part burnt out ({list}): it was far above its rating. Fix the fault, then press Restart.",
      blown: "A fuse blew: the current passed its rating. Remove the fault, then press Restart.",
      hot: "A part is above its rating: see the warnings ({n}).",
      noConverge: "The simulation could not settle this step.",
      ok: "The circuit runs.",
      paused: "Paused. Press Space to run.",
    },
    confirmClear: "Remove every part from the board?",
    confirmClearBody: "Undo (Ctrl+Z) brings the circuit back. Export it first if you want to keep a copy.",
    confirmClearYes: "Clear the board",
    cancel: "Cancel",
    ok: "OK",
    importError: "This file is not a circuit saved by the playground.",
    importErrorTitle: "The circuit could not be opened",
    aria: "Circuit board with a grid. Parts are placed on the grid lines and charges move along the wires.",
    help: {
      title: "Keyboard shortcuts",
      close: "Close",
      note: "Shortcuts work after you click the board. They pause while you type in a field.",
      groups: [
        { title: "Tools", rows: [["V or Esc", "Select"], ["W", "Wire"], ["X", "Erase"]] },
        {
          title: "Parts",
          rows: [
            ["B / A", "Battery / Signal generator"],
            ["J", "Current source"],
            ["R / L", "Resistor / Lamp"],
            ["S / P", "Switch / Push button"],
            ["U", "Fuse"],
            ["C / I", "Capacitor / Coil"],
            ["D / E", "Diode / LED"],
            ["N / M", "NPN / MOSFET"],
            ["Shift+A / Shift+V", "Ammeter / Voltmeter"],
          ],
        },
        {
          title: "Selected part",
          rows: [
            ["Delete", "Delete it"],
            ["F", "Flip (reverse) it"],
            ["T", "Open or close a switch"],
            ["Arrows", "Move it one cell"],
            ["+ / −", "Next or previous standard value (E12)"],
            ["O", "Pin it to the oscilloscope"],
          ],
        },
        {
          title: "Simulation and view",
          rows: [
            ["Space", "Run or pause"],
            ["[ / ]", "Slower / faster (×2)"],
            ["{ / }", "Slower / faster (×10)"],
            ["0", "Restart"],
            ["Shift+C", "Show currents"],
            ["H", "Voltage colours"],
            ["Shift+E", "Show electrons"],
            ["G", "Grid"],
            ["Shift+N", "Node names"],
            ["Shift+F", "Full screen"],
          ],
        },
        { title: "File", rows: [["Ctrl+Z / Ctrl+Y", "Undo / redo"], ["Ctrl+S", "Export the circuit"], ["?", "This panel"]] },
      ],
    },
  },
  ro: {
    title: "Atelier de circuite",
    subtitle:
      "Alege o componentă (sau apasă tasta ei), apoi dă clic pe o linie a grilei ca s-o așezi. Trage cu unealta Fir ca să legi punctele. Dă clic pe o componentă ca s-o inspectezi și s-o modifici. Punctele galbene sunt sarcini: se mișcă mai repede unde curentul este mai mare. Apasă ? pentru toate scurtăturile.",
    groups: { tools: "Unelte", sources: "Surse", passive: "Pasive", active: "Active", meters: "Aparate de măsură" },
    tools: { select: "Selectează", wire: "Fir", erase: "Șterge" },
    names: {
      wire: "Fir",
      battery: "Baterie (c.c.)",
      ac: "Sursă de c.a.",
      resistor: "Rezistor",
      lamp: "Bec",
      switch: "Întrerupător",
      button: "Buton",
      fuse: "Siguranță fuzibilă",
      capacitor: "Condensator",
      inductor: "Bobină",
      diode: "Diodă",
      led: "LED",
      npn: "Tranzistor NPN",
      nmos: "MOSFET (canal n)",
      isrc: "Sursă de curent",
      ammeter: "Ampermetru",
      voltmeter: "Voltmetru",
    } as Record<Kind, string>,
    desc: {
      wire: "Leagă două puncte. Rezistența lui este aproape zero (0,01 Ω).",
      battery: "Sursă: împinge curentul afară prin borna +. Rezistență internă 0,5 Ω sau cea a codului ales.",
      ac: "Generator de semnal: sinus, dreptunghi cu factor de umplere, triunghi, dinte de fierăstrău, impulsuri PWM, MA și MF, cu componentă continuă. Rezistență internă 0,5 Ω sau 50 Ω ca un generator de laborator.",
      isrc: "Sursă ideală: împinge același curent afară pe la vârful săgeții, oricare ar fi sarcina. Nu o lăsa în gol: tensiunea ar crește fără limită.",
      resistor: "Pasiv: limitează curentul, I = V / R, și transformă energia în căldură. Putere nominală 0,25 W.",
      lamp: "Pasiv: un bec de 6 V și 0,5 W (72 Ω). Luminează mai tare când primește mai multă putere.",
      switch: "Închis este un fir, deschis este o întrerupere. Dă clic pe el ca să-l comuți.",
      button: "Este închis doar cât timp ții apăsat butonul mouse-ului pe el.",
      fuse: "Protecție pasivă: un fir subțire care se topește peste curentul nominal. Repornește o înlocuiește.",
      capacitor: "Pasiv: stochează sarcină pe două armături. Curentul trece doar cât timp i se schimbă tensiunea, i = C · dv/dt.",
      inductor: "Pasiv: stochează energie într-un câmp magnetic și se opune schimbărilor de curent, v = L · di/dt.",
      diode: "Semiconductor: conduce doar de la anod la catod, peste circa 0,7 V.",
      led: "Semiconductor: o diodă care dă lumină. Are nevoie de un rezistor în serie și se arde peste 40 mA.",
      npn: "Activ: un curent mic de bază (stânga) lasă să treacă un curent de colector (sus) de circa β ori mai mare spre emitor (jos).",
      nmos: "Activ: tensiunea de grilă (stânga) deschide un canal de la drenă (sus) la sursă (jos) peste circa 2 V. Grila nu consumă curent.",
      ammeter: "Măsoară curentul care trece prin el. Se leagă în serie. Rezistență 0,01 Ω.",
      voltmeter: "Măsoară tensiunea dintre bornele lui. Se leagă în paralel. Rezistență 10 MΩ.",
    } as Record<Kind, string>,
    classOf: { passive: "Pasiv", active: "Activ", source: "Sursă", wire: "Legătură", meter: "Aparat de măsură", switch: "Electromecanic" },
    exampleGroups: {
      basics: "De bază",
      measure: "Măsurători",
      time: "Condensatoare și bobine",
      ac: "Curent alternativ și filtre",
      diodes: "Diode și redresoare",
      transistors: "Tranzistoare",
      stages: "Etaje cu tranzistoare: punctul static (I_B, I_C, V_CE)",
      complex: "Circuite complexe",
      signals: "Generator de semnal, PWM și modulație",
      theorems: "Metode de analiză și teoreme",
    },
    exampleNames: {
      "gen-waves": "Patru forme de undă alăturate (sinus, dreptunghi, triunghi, dinte de fierăstrău)",
      "gen-offset": "Sinus cu componentă continuă și condensator de cuplaj",
      "pwm-duty": "PWM: factorul de umplere dă tensiunea medie (filtru RC)",
      "pwm-motor": "Comanda PWM a unui motor cu MOSFET și diodă de protecție",
      "am-signal": "Semnal MA: purtătoarea și anvelopa",
      "fm-signal": "Semnal MF: frecvența urmărește mesajul",
      "am-detector": "Detector de anvelopă MA (diodă și RC)",
      "sawtooth-rc": "Dinte de fierăstrău printr-un filtru RC",
      "nodal-2": "Metoda potențialelor la noduri: două noduri necunoscute",
      "mesh-2": "Metoda curenților de ochi: două ochiuri, două baterii",
      "two-batteries": "Două baterii în paralel care alimentează un bec",
      "thevenin-bridge": "Thévenin: punte dezechilibrată cu sarcină",
      "norton-isrc": "Norton: sursă de curent, baterie și o sarcină",
      "superposition-2": "Superpoziție: o baterie și o sursă de curent",
      "millman-3": "Millman: trei surse reale pe un nod",
      "max-power": "Transferul maxim de putere (sursă de 50 Ω)",
      "zener-reg": "Stabilizator Zener de 5,1 V cu componente reale",
      overload: "Componente peste valorile nominale (avertismente)",
      lamp: "Bec și întrerupător",
      button: "Buton și LED",
      led: "LED cu rezistor",
      "led-colors": "LED-uri de patru culori",
      "series-parallel": "Becuri în serie și în paralel",
      ohm: "Legea lui Ohm: un rezistor și un aparat",
      "series-resistors": "Trei rezistoare în serie",
      "ac-resistor": "Sursă de c.a. și un rezistor",
      "nmos-gate": "MOSFET în saturație (tensiune de grilă fixă)",
      "bjt-fixed-bias": "Polarizare fixă: un rezistor de la VCC la bază",
      "bjt-divider-bias": "Polarizare cu divizor în bază și rezistor în emitor",
      "bjt-emitter-follower": "Repetor pe emitor (colector comun)",
      "bjt-collector-feedback": "Polarizare cu reacție din colector",
      "current-mirror": "Oglindă de curent cu două tranzistoare NPN",
      "bjt-current-source": "Sursă de curent constant pentru un LED (două diode în bază)",
      "zener-pass-regulator": "Stabilizator serie: diodă Zener și tranzistor regulator",
      "two-stage-ce-cc": "Două etaje cuplate direct: emitor comun + repetor pe emitor",
      "nmos-divider-bias": "MOSFET polarizat cu divizor și rezistor în sursă",
      wheatstone: "Puntea Wheatstone",
      "ce-amplifier": "Amplificator cu emitor comun (intrare și ieșire pe osciloscop)",
      darlington: "Montaj Darlington: un bec comandat cu 16 µA",
      "delay-timer": "Temporizator de stingere (RC și tranzistor)",
      "and-gate": "Poarta ȘI cu două tranzistoare",
      "or-gate": "Poarta SAU cu diode și tranzistor",
      highpass: "Filtru RC trece-sus (ieșirea e în avans)",
      "two-stage-rc": "Filtru RC în două etaje (3 canale pe osciloscop)",
      "square-rc": "Undă dreptunghiulară pe un RC (încărcare și descărcare)",
      "rlc-series": "RLC serie la rezonanță (4 canale pe osciloscop)",
      "half-wave-filter": "Redresor cu condensator de filtrare (ondulație)",
      clipper: "Limitator cu diode (taie semnalul la ±0,7 V)",
      clamper: "Circuit de deplasare a nivelului (clamp) cu diodă",
      doubler: "Dublor de tensiune (Greinacher)",
      "not-gate": "Poarta NU (inversor) cu tranzistor",
      "pwm-led": "LED reglat prin PWM cu un MOSFET",
      divider: "Divizor de tensiune cu aparate",
      "parallel-resistors": "Curenții din ramuri paralele",
      fuse: "Siguranța fuzibilă la scurtcircuit",
      rc: "Încărcarea unui condensator",
      "rc-discharge": "Încărcare, apoi descărcare printr-un LED",
      rl: "Bobină și diodă de protecție",
      "half-wave": "Redresor monoalternanță",
      bridge: "Redresor în punte cu filtrare",
      lowpass: "Filtru RC trece-jos",
      npn: "Tranzistorul ca întrerupător (NPN)",
      "npn-gain": "Amplificarea în curent a unui NPN",
      nmos: "Tranzistorul ca întrerupător (MOSFET)",
      "loaded-divider": "Divizor cu sarcină (6 V devin 4 V)",
      "current-divider": "Divizor de curent: R în serie cu două în paralel",
      "balanced-bridge": "Punte Wheatstone echilibrată (0 V la mijloc)",
      "mesh-3": "Curenți de ochiuri: trei ochiuri, două baterii",
      "diode-bias": "Diodă polarizată direct (modelul de 0,7 V)",
      "rc-differentiator": "Circuit RC derivator: dreptunghi la intrare, impulsuri la ieșire",
      "rc-integrator": "Circuit RC integrator: dreptunghi la intrare, triunghi la ieșire",
      "rc-impedance": "RC serie în c.a.: impedanță și defazaj",
      "rc-phase": "Filtru RC la frecvența de tăiere (−3 dB, 45°)",
      "rl-filter": "Filtru RL trece-jos la frecvența de tăiere",
    } as Record<ExampleId, string>,
    groupHelp: {
      basics: "Primele circuite: o sursă, un consumator, un întrerupător",
      measure: "Ampermetre, voltmetre, divizoare și punți",
      time: "Încărcare și descărcare, constanta de timp τ",
      ac: "Surse sinusoidale, impedanță, filtre și rezonanță",
      diodes: "Redresoare, limitatoare și multiplicatoare de tensiune",
      transistors: "Tranzistorul ca întrerupător și ca amplificator",
      stages: "Polarizare și punct static de funcționare, rezolvate pas cu pas",
      complex: "Mai multe etaje care lucrează împreună",
      signals: "Forme de undă, PWM, AM și FM",
      theorems: "Noduri, ochiuri, Thévenin, Norton, superpoziție",
    } as Record<keyof typeof EXAMPLE_GROUPS, string>,
    gallery: "Biblioteca de exemple",
    galleryOpen: "Exemple",
    galleryHelp: "Deschide biblioteca de circuite gata făcute, grupate pe teme",
    gallerySearch: "Caută un exemplu…",
    galleryAll: "Toate",
    gallerySolved: "Cu rezolvare",
    gallerySolvedHelp: "Problemă rezolvată: deschide-o, apoi citește Despre acest circuit pentru rezolvarea pas cu pas",
    galleryScope: "Osciloscop",
    galleryScopeHelp: "Osciloscopul se deschide cu canalele deja conectate",
    galleryCount: "{n} exemple",
    galleryNone: "Niciun exemplu nu se potrivește căutării.",
    galleryCurrent: "deschis",
    galleryClose: "Închide",
    examples: "Exemple",
    load: "Încarcă un exemplu…",
    file: "Fișier",
    edit: "Editare",
    simulation: "Simulare",
    view: "Afișare",
    exportJson: "Exportă",
    html: "Exercițiu HTML",
    htmlBusy: "Se pregătește…",
    htmlHint: "Descarcă acest circuit ca exercițiu rezolvat, într-un singur fișier HTML: enunțul cu schema și datele, ce face circuitul, rezolvarea pas cu pas cu metoda aleasă, rezultatele și celelalte metode. Se deschide în orice browser, fără internet.",
    htmlErrorTitle: "Pagina nu s-a putut pregăti",
    htmlError: "Codul atelierului nu s-a putut încărca de pe site. Verifică dacă site-ul rulează și încearcă din nou.",
    myCircuit: "Circuitul meu",
    importJson: "Importă",
    clear: "Golește",
    undo: "Anulează",
    redo: "Refă",
    flip: "Inversează",
    delete: "Șterge",
    play: "Pornește",
    pause: "Pauză",
    restart: "Repornește",
    restartTitle: "Descarcă condensatoarele și bobinele, înlocuiește siguranțele, repară LED-urile, timpul revine la 0",
    speed: "Viteza simulării",
    slowMotion: "Încetinit: 1 s pe ecran înseamnă 1/{n} s în circuit",
    fastForward: "Accelerat: 1 s pe ecran înseamnă {n} s în circuit",
    howTitle: "Cum se obțin aceste valori",
    howNote: "Etichetele mov de pe placă arată numele nodului și potențialul fiecărei borne a componentei selectate.",
    slower: "Mai încet",
    faster: "Mai repede",
    realTime: "timp real",
    time: "Timpul",
    currents: "Curenți",
    voltages: "Culori după tensiune",
    electrons: "Electroni",
    dotsLabel: "Puncte mobile",
    dotsHelp: "Sarcinile (galben) urmează sensul convențional al curentului, de la + la −. Electronii (albastru) merg invers. Ambele le arată împreună.",
    dots: { charges: "Sarcini", electrons: "Electroni", both: "Ambele" },
    layoutLabel: "Aranjare",
    layouts: { work: "Construcție", solve: "Circuit + rezolvare" },
    layoutHelp: {
      work: "O placă lată pentru construit; panourile în dreapta",
      solve: "Placa și rezolvarea împart lățimea, iar pe circuit apar buclele, nodurile și curenții metodei",
    },
    palette: "Componente",
    paletteShow: "Arată componentele",
    paletteHide: "Strânge componentele într-o bară",
    rmsV: "Tensiunea efectivă",
    rangeV: "Tensiunea, min … max",
    rmsI: "Curentul efectiv",
    rangeI: "Curentul, min … max",
    avgP: "Puterea medie",
    avgPDelivered: "Puterea medie debitată",
    acNote: "Circuit în curent alternativ: valori efective și extreme pe ultimele {n} perioade, actualizate după fiecare {n} perioade. Valoarea instantanee se vede pe osciloscop.",
    acNote1: "Circuit în curent alternativ: valori efective și extreme pe ultima perioadă, actualizate după fiecare perioadă. Valoarea instantanee se vede pe osciloscop.",
    onBoard: "Arată pe circuit",
    layersLabel: "Ce se desenează pe circuit",
    layers: { nodes: "Noduri", currents: "Curenți", meshes: "Ochiuri" },
    pickStep: "Arată pe circuit doar ce folosește acest pas (încă un clic pentru tot)",
    pickHint: "Clic pe un pas: pe circuit rămâne doar ce folosește pasul.",
    pickedOnly: "Pe circuit doar pasul {k}",
    showAll: "arată tot",
    onBoardHelp: "Desenează pe circuit ce folosește metoda: nodurile, ochiurile și curenții din laturi cu sensul lor.",
    legendQ: "Pe circuit: fiecare nod cu potențialul lui și curenții din laturi ai întregului circuit, cu tot cu tranzistor.",
    legend: {
      nodal: "Pe circuit: fiecare nod cu potențialul lui; nodurile încercuite sunt necunoscutele pentru care se scrie T1K; ⏚ este nodul de referință, 0 V; săgețile sunt curenții din laturi.",
      mesh: "Pe circuit: fiecare buclă mov punctată este un ochi, parcurs în sens orar, cu curentul lui; săgețile sunt curenții din laturi (o latură comună are diferența a doi curenți de ochi).",
      thevenin: "Pe circuit: A și B sunt bornele componentei scoase; săgețile sunt curenții fără componentă (regimul de mers în gol care dă V_th).",
      norton: "Pe circuit: A și B sunt bornele componentei scoase; săgețile sunt curenții fără componentă.",
      superposition: "Pe circuit: curenții cu toate sursele active, suma contribuțiilor din pași.",
    },
    grid: "Grilă",
    fullscreen: "Ecran complet",
    exitFullscreen: "Ieși din ecran complet",
    shortcuts: "Scurtături",
    inspector: "Inspector",
    aboutTitle: "Despre acest circuit",
    aboutHow: "Cum funcționează",
    aboutParts: "Rolul fiecărei componente",
    aboutTry: "Ce să urmărești și ce să încerci",
    aboutPick: "Dă clic pe numele unei componente ca s-o selectezi pe placă: inspectorul, calculul și osciloscopul o urmăresc.",
    scopePlace: "Unde apare osciloscopul",
    scopeDock: "Sub placă",
    scopeFloat: "Fereastră",
    scopeWindow: "Fereastră nouă",
    scopeDockHelp: "Pune osciloscopul înapoi sub placă",
    scopeFloatHelp: "Deschide osciloscopul într-o fereastră pe care o muți și o redimensionezi în pagină",
    scopeWindowHelp: "Deschide osciloscopul într-o fereastră separată a browserului, de exemplu pe al doilea monitor",
    scopeFloatToggle: "Osciloscop în fereastră",
    scopeIsFloating: "Osciloscopul este într-o fereastră: trage de bara de titlu ca s-o muți și de colțul din dreapta jos ca s-o redimensionezi.",
    scopeIsWindow: "Osciloscopul este într-o fereastră separată a browserului. Închide-o ca să-l aduci înapoi aici.",
    scopeBlocked: "Browserul a blocat fereastra nouă. Osciloscopul se deschide într-o fereastră în pagină.",
    winMinimize: "Minimizează",
    winRestore: "Restaurează",
    winMaximize: "Mărește",
    winDrag: "Trage ca să muți fereastra; dublu clic o mărește",
    winResize: "Trage ca să redimensionezi fereastra",
    quickTitle: "Început rapid",
    quickSteps: ["Alege o componentă din stânga (sau apasă tasta ei) și dă clic pe o linie a grilei.", "Alege Fir (W) și trage între două puncte ca să le legi.", "Dă clic pe o componentă ca s-o citești aici și ca să vezi calculul dedesubt.", "Osciloscopul de sub placă desenează în timp tensiunea sau curentul unei componente."],
    quickExamples: "Sau deschide un exemplu:",
    nothing: "Dă clic pe o componentă ca să-i vezi valorile și s-o modifici. Ține mouse-ul deasupra unei componente pentru o citire rapidă.",
    value: {
      battery: "Tensiunea",
      ac: "Tensiunea de vârf",
      resistor: "Rezistența",
      capacitor: "Capacitatea",
      inductor: "Inductanța",
      npn: "Factorul de amplificare β",
      fuse: "Curentul nominal",
      isrc: "Curentul",
    } as Partial<Record<Kind, string>>,
    frequency: "Frecvența",
    waveform: "Forma de undă",
    waves: { sine: "∿ Sinus", square: "⊓ Dreptunghi", triangle: "⋀ Triunghi", sawtooth: "⩘ Fierăstrău", pulse: "⊓_ PWM", am: "MA", fm: "MF" } as Record<Wave, string>,
    carrier: "Frecvența purtătoarei",
    duty: "Factor de umplere",
    dutyNote: "Sus {on} din fiecare {T}: valoarea medie este {avg}.",
    offset: "Componentă continuă",
    modFreq: "Frecvența mesajului",
    amDepth: "Gradul de modulație m",
    amNote: "Anvelopa variază între {lo} și {hi}. Peste m = 1 anvelopa trece prin zero: supramodulație.",
    fmIndex: "Indicele de modulație β",
    fmNote: "Frecvența variază între {lo} și {hi} (Δf = β · f_m = {df}). Banda Carson ≈ {bw}.",
    rint: "Rezistența internă",
    model: "Cod (componentă reală)",
    modelNone: "— generic (limite ideale) —",
    modelHint: "Alege un cod ca să preiei valorile și limitele din foaia de catalog. Avertismentele urmăresc apoi acea componentă.",
    ratings: "Valori limită",
    rPmax: "P max",
    rVmax: "U max",
    rImax: "I max",
    rVgs: "U_GS max",
    rPolar: "Polarizat: + pe prima bornă",
    rZener: "Tensiunea Zener",
    rVf: "Tensiunea de deschidere",
    rVth: "Tensiunea de prag V_th",
    warnings: "Avertismente",
    noWarnings: "Toate componentele sunt în limitele lor.",
    suggest: "Folosește {code}",
    issue: {
      power: "{p}: {v} depășește puterea nominală de {l}.",
      current: "{p}: {v} depășește curentul maxim de {l}.",
      voltage: "{p}: {v} depășește tensiunea maximă de {l}.",
      reverse: "{p}: {v} în sens invers. Un condensator polarizat se distruge, o diodă sau un LED străpunge.",
      vgs: "{p}: U_GS = {v} depășește cei {l} pe care îi suportă oxidul grilei.",
      short: "{p}: scurtcircuit! Dă {v}; cea mai mare parte din tensiune se pierde în interiorul ei. Pune un rezistor sau o sarcină pe traseu.",
      open: "{p}: sursa de curent nu are pe unde să-și închidă curentul: tensiunea ei urcă la {v}. Închide circuitul.",
      ammeter: "{p}: {v} prin ampermetru: probabil este legat în paralel cu o sursă. Ampermetrul se leagă în serie.",
    },
    burnBad: "Mult peste limită: o componentă cu cod se arde și întrerupe circuitul. Înlătură defectul, apoi apasă Repornește.",
    analysis: "Rezolvă circuitul",
    tabs: { about: "Despre", inspector: "Inspector", analysis: "Rezolvă", how: "Cum se obțin", summary: "Circuit" } as Record<AsideTab, string>,
    sidePanels: "Informații despre circuit",
    analysisIntro: "Metodele de la cursul de circuite, aplicate pas cu pas cu valorile de pe placă. Se folosește partea de curent continuu a circuitului.",
    methods: { nodal: "Potențiale la noduri", mesh: "Curenți de ochi", thevenin: "Thévenin", norton: "Norton", superposition: "Superpoziție" },
    methodHelp: {
      nodal: "Prima teoremă a lui Kirchhoff în fiecare nod, cu potențialele nodurilor ca necunoscute (și teorema lui Millman pentru un singur nod).",
      mesh: "A doua teoremă a lui Kirchhoff pe fiecare ochi al circuitului, cu curenții de ochi ca necunoscute.",
      thevenin: "Circuitul văzut de la componenta selectată se înlocuiește cu o sursă și un rezistor (generatorul echivalent de tensiune).",
      norton: "Circuitul văzut de la componenta selectată se înlocuiește cu o sursă de curent și un rezistor în paralel (generatorul echivalent de curent).",
      superposition: "Curentul sau tensiunea componentei selectate este suma a ceea ce dă fiecare sursă singură.",
    },
    analysisFor: "pentru {p}",
    analysisSteps: "Pașii rezolvării",
    formulaSize: "Mărimea formulelor",
    formulaSmaller: "Formule mai mici",
    formulaLarger: "Formule mai mari",
    topoTitle: "Structura circuitului",
    topoNodes: "Noduri",
    topoPrincipal: "Noduri principale (3 sau mai multe laturi)",
    topoBranches: "Laturi",
    topoLoops: "Ochiuri independente",
    topoLoopsHow: "L − N + {c} = {b} − {n} + {c} = {m}",
    topoEquations: "{kcl} ecuații din prima teoremă a lui Kirchhoff (N − {c}) și {kvl} din a doua (L − N + {c}): {b} ecuații pentru cei {b} curenți din laturi.",
    topoNote: "Fiecare componentă este o latură între două noduri (un tranzistor contează ca două: bază–emitor și colector–emitor). Firele unesc punctele într-un singur nod. {s} componentă(e) cu ambele capete în același nod sunt scurtcircuitate și nu se numără.",
    topoNoteClean: "Fiecare componentă este o latură între două noduri (un tranzistor contează ca două: bază–emitor și colector–emitor). Firele unesc punctele într-un singur nod.",
    topoPieces: "{c} bucăți de circuit separate",
    powerTitle: "Puteri",
    powerDelivered: "Sursele debitează",
    powerTaken: "Componentele consumă",
    powerStored: "Diferența (stocată în condensatoare și bobine sau din rotunjiri)",
    tableTitle: "Valorile fiecărei componente",
    colPart: "Comp.",
    colType: "Tip",
    colV: "U",
    colI: "I",
    colP: "P",
    aboutCircuit: "{n} noduri · {b} laturi · {m} ochiuri independente · {k} componente",
    aboutMore: "Detalii în tabul Circuit",
    none: "niciunul",
    typeHint: "Scrie o valoare ca 4k7, 2,2k, 100u sau 10m, apoi Enter.",
    voltage: "Tensiunea",
    current: "Curentul",
    power: "Puterea",
    energy: "Energia stocată",
    delivered: "Puterea debitată",
    ib: "Curentul de bază",
    ic: "Curentul de colector",
    gain: "Ic / Ib",
    vgs: "Tensiunea de grilă",
    id: "Curentul de drenă",
    rating: "Din valoarea nominală",
    blown: "Arsă",
    burnt: "Ars",
    toggle: "Deschide sau închide",
    repair: "Repară",
    pin: "Fixează pe osciloscop",
    unpin: "Eliberează",
    color: "Culoarea",
    colors: { red: "roșu", yellow: "galben", green: "verde", blue: "albastru" } as Record<LedColor, string>,
    scope: "Osciloscop",
    nodes: "Noduri",
    heldNote: "Valorile se actualizează de trei ori pe secundă.",
    howEmpty: "Dă clic pe o componentă de pe placă: aici vei vedea, pas cu pas, cum rezultă tensiunea, curentul și puterea ei din potențialele nodurilor și din teoremele lui Kirchhoff.",
    scopeSteady: "Semnal constant (c.c.): comută un întrerupător sau folosește o sursă de c.a. ca să vezi o formă de undă.",
    scopeMin: "min",
    scopeMax: "max",
    scopePp: "vârf-vârf",
    scopeRms: "efectivă",
    scopeNow: "acum",
    scopeHold: "Îngheață",
    scopeRun: "Reia",
    scopeFollow: "Componenta selectată",
    scopeQuantity: "mărime",
    scopeVoltage: "Tensiune",
    scopeCurrent: "Curent",
    scopeMode: "Afișare",
    scopeSplit: "Separate",
    scopeOverlay: "Suprapuse",
    scopeAvg: "medie",
    scopeFreq: "frecvență",
    scopeCursor: "Cursor",
    scopeTrigd: "Declanșat",
    scopeRoll: "Rulant",
    scopeAuto: "Auto",
    scopeDc: "c.c.",
    scopeScale: "Scara pe diviziune: Auto o potrivește semnalului",
    scopeAutoScale: "Auto",
    scopeNone: "— (neconectat)",
    scopeTrigSrc: "Sursa declanșării și frontul: crescător (↑) sau descrescător (↓)",
    scopeRise: "Front crescător",
    scopeFall: "Front descrescător",
    scopeNoise: "Zgomot",
    scopeNoiseHelp: "Desenează puțin zgomot pe urme, ca un osciloscop real. Măsurătorile folosesc semnalul curat.",
    scopeAutoset: "Autoset",
    scopeAutosetHelp: "Alege singur baza de timp (circa 4 perioade pe ecran), scări automate și declanșare pe front",
    scopeToggle: "Clic: ascunde sau arată canalul",
    scopeNoProbe: "dă clic pe o componentă",
    scopeNoProbeOff: "alege o componentă din listă",
    scopeFollowSel: "Urmărește componenta selectată",
    scopeFollowSelHelp: "Pornit: un clic pe o componentă o pune pe CH1 și CH2. Oprit: poți selecta componente ca să le citești fără să apară sonde pe circuit; alegi componenta unui canal din lista lui sau cu Fixează.",
    scopeHide: "Ascunde osciloscopul",
    scopeShow: "Arată osciloscopul",
    scopeHiddenNote: "Osciloscopul este ascuns: nicio sondă pe circuit și mai mult loc pentru placă și pentru rezolvare.",
    fold: "Strânge",
    unfold: "Extinde",
    scopeWhere: "Unde e conectată sonda: vârful (+) pe primul nod, clema (−) pe al doilea. Pentru curent, săgeata arată sensul pozitiv. Pe placă sonda e desenată în culoarea canalului.",
    scopeMarkerHint: "Dă clic pe ecran ca să pui marcajul A, apoi mișcă mouse-ul: Δt, 1/Δt și diferența fiecărui canal.",
    scopeMarkerClear: "Șterge marcajul A",
    scopeTrigger: "Declanșare",
    scopeTriggerEdge: "Declanșat",
    scopeTriggerHelp: "Declanșat: un semnal periodic stă pe loc, centrat pe un front crescător al lui CH1. Rulant: valorile noi intră prin dreapta.",
    resize: "Trage ca să lărgești sau să îngustezi panoul lateral. Dublu clic: lățimea implicită.",
    scopeCoupling: "DC arată tot semnalul; AC îi scade valoarea medie, ca o variație mică peste o tensiune continuă mare să se vadă ușor.",
    zoomIn: "Mărește (Ctrl + rotița mouse-ului)",
    zoomOut: "Micșorează (Ctrl + rotița mouse-ului)",
    zoomReset: "Înapoi la 100 %",
    zoomFit: "Încadrează circuitul",
    zoomFitShort: "Încadrează",
    zoomAll: "Arată toată placa",
    zoomAllShort: "Tot",
    zoomHint: "Ctrl + rotița: zoom · trage de un loc gol: mută placa",
    animLabel: "Animație sarcini",
    animTitle: "Doar cât de repede se mișcă punctele galbene pe ecran. Nu schimbă simularea, valorile sau osciloscopul. Oprit arată circuitul nemișcat.",
    animNames: ["oprite", "foarte lent", "lent", "normal", "rapid"],
    scopeOf: "arată {name}",
    scopeEmpty: "Selectează o componentă (sau fixeaz-o) și pornește circuitul ca să-i vezi tensiunea și curentul în timp.",
    scopeV: "V",
    scopeI: "I",
    timebase: "Fereastra",
    scopeViews: { yt: "Y–T", xy: "X–Y", fft: "FFT" },
    scopeViewHelp: "Y–T: semnalele în timp. X–Y: CH2 în funcție de CH1 (elipse de defazaj, caracteristici). FFT: spectrul fiecărui canal.",
    scopeXyNeed: "X–Y are nevoie de două canale: CH1 pe axa orizontală, CH2 pe cea verticală.",
    scopeXyAxes: "X: {x} · Y: {y}",
    scopeMath: "Calcul",
    scopeMaths: { off: "Oprit", sub: "A − B", add: "A + B", mul: "A × B" },
    scopeMathHelp: "Canalul de calcul M, din primele două canale de pe ecran: diferența lor (tensiunea dintre două sonde), suma sau produsul (tensiune × curent înseamnă putere).",
    scopeExportCsv: "CSV",
    scopeExportPng: "PNG",
    scopeExportHelp: "Salvează forma de undă din fereastră ca tabel (CSV, se deschide în Excel) sau ca imagine (PNG)",
    scopePhase: "defazaj",
    scopeGain: "amplif.",
    scopeDuty: "umplere",
    scopeRiseT: "front",
    scopeThd: "THD",
    scopeVs: "față de",
    scopeSize: "Înălțimea ecranului",
    scopeSizeHelp: { s: "Ecran mic: mai mult loc pentru placă", m: "Ecran mediu", l: "Ecran mare: urmele se citesc mai ușor" },
    scopeChannels: "Canale",
    scopeChannelsHelp: "Alege ce măsoară fiecare canal: componenta, tensiunea sau curentul, cuplajul AC sau DC și scara",
    summary: "Circuit",
    partsCount: "{n} componente, {w} fire",
    status: {
      empty: "Placa este goală. Alege o componentă sau încarcă un exemplu.",
      noSource: "Adaugă o baterie, un generator de semnal sau o sursă de curent: fără sursă nu trece niciun curent.",
      short: "Scurtcircuit! O sursă dă mai mult de 2 A. Pune un rezistor sau un bec pe traseu.",
      burnt: "O componentă s-a ars ({list}): a fost mult peste limita ei. Înlătură defectul, apoi apasă Repornește.",
      blown: "O siguranță s-a ars: curentul a depășit valoarea nominală. Înlătură defectul, apoi apasă Repornește.",
      hot: "O componentă depășește o valoare limită: vezi avertismentele ({n}).",
      noConverge: "Simularea nu a putut găsi soluția la acest pas.",
      ok: "Circuitul funcționează.",
      paused: "Pauză. Apasă Space ca să pornești.",
    },
    confirmClear: "Ștergi toate componentele de pe placă?",
    confirmClearBody: "Anulează (Ctrl+Z) aduce circuitul înapoi. Exportă-l întâi dacă vrei să păstrezi o copie.",
    confirmClearYes: "Golește placa",
    cancel: "Anulează",
    ok: "OK",
    importError: "Fișierul nu este un circuit salvat din atelier.",
    importErrorTitle: "Circuitul nu a putut fi deschis",
    aria: "Placă de circuit cu o grilă. Componentele se așază pe liniile grilei, iar sarcinile se mișcă de-a lungul firelor.",
    help: {
      title: "Scurtături de tastatură",
      close: "Închide",
      note: "Scurtăturile merg după ce dai clic pe placă. Nu acționează cât timp scrii într-un câmp.",
      groups: [
        { title: "Unelte", rows: [["V sau Esc", "Selectează"], ["W", "Fir"], ["X", "Șterge"]] },
        {
          title: "Componente",
          rows: [
            ["B / A", "Baterie / Generator de semnal"],
            ["J", "Sursă de curent"],
            ["R / L", "Rezistor / Bec"],
            ["S / P", "Întrerupător / Buton"],
            ["U", "Siguranță fuzibilă"],
            ["C / I", "Condensator / Bobină"],
            ["D / E", "Diodă / LED"],
            ["N / M", "NPN / MOSFET"],
            ["Shift+A / Shift+V", "Ampermetru / Voltmetru"],
          ],
        },
        {
          title: "Componenta selectată",
          rows: [
            ["Delete", "O șterge"],
            ["F", "O inversează"],
            ["T", "Deschide sau închide un întrerupător"],
            ["Săgeți", "O mută cu o celulă"],
            ["+ / −", "Valoarea standard următoare sau anterioară (E12)"],
            ["O", "O fixează pe osciloscop"],
          ],
        },
        {
          title: "Simulare și afișare",
          rows: [
            ["Space", "Pornește sau pune pauză"],
            ["[ / ]", "Mai încet / mai repede (×2)"],
            ["{ / }", "Mai încet / mai repede (×10)"],
            ["0", "Repornește"],
            ["Shift+C", "Arată curenții"],
            ["H", "Culori după tensiune"],
            ["Shift+E", "Arată electronii"],
            ["G", "Grila"],
            ["Shift+N", "Numele nodurilor"],
            ["Shift+F", "Ecran complet"],
          ],
        },
        { title: "Fișier", rows: [["Ctrl+Z / Ctrl+Y", "Anulează / refă"], ["Ctrl+S", "Exportă circuitul"], ["?", "Acest panou"]] },
      ],
    },
  },
};

const PALETTE: { group: "sources" | "passive" | "active" | "meters"; kinds: Kind[] }[] = [
  { group: "sources", kinds: ["battery", "ac", "isrc"] },
  { group: "passive", kinds: ["resistor", "lamp", "switch", "button", "fuse", "capacitor", "inductor"] },
  { group: "active", kinds: ["diode", "led", "npn", "nmos"] },
  { group: "meters", kinds: ["ammeter", "voltmeter"] },
];

const KEY_OF: Partial<Record<Tool, string>> = {
  select: "V",
  wire: "W",
  erase: "X",
  battery: "B",
  ac: "A",
  isrc: "J",
  resistor: "R",
  lamp: "L",
  switch: "S",
  button: "P",
  fuse: "U",
  capacitor: "C",
  inductor: "I",
  diode: "D",
  led: "E",
  npn: "N",
  nmos: "M",
  ammeter: "⇧A",
  voltmeter: "⇧V",
};

const TOOL_KEYS: Record<string, Tool> = {
  v: "select",
  w: "wire",
  x: "erase",
  b: "battery",
  a: "ac",
  j: "isrc",
  r: "resistor",
  l: "lamp",
  s: "switch",
  p: "button",
  u: "fuse",
  c: "capacitor",
  i: "inductor",
  d: "diode",
  e: "led",
  n: "npn",
  m: "nmos",
  A: "ammeter",
  V: "voltmeter",
};

const classOf = (k: Kind) =>
  k === "wire"
    ? "wire"
    : isSource(k)
      ? "source"
      : k === "ammeter" || k === "voltmeter"
        ? "meter"
        : k === "switch" || k === "button"
          ? "switch"
          : ["diode", "led", "npn", "nmos"].includes(k)
            ? "active"
            : "passive";

/** Speed slider: the exponent of ten, from 0.00001× (slow motion for fast AC) to 1000× (slow RC and RL circuits). */
const SPEED_MIN = -5;
const SPEED_MAX = 3;
const SPEED_PRESETS = [0.001, 0.01, 0.1, 1, 10, 100, 1000];
const SPANS = [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20];

/** Value limits and units of the editable parts. Log kinds use a log slider. */
const VALUE: Partial<Record<Kind, { min: number; max: number; unit: string; log: boolean }>> = {
  battery: { min: 0.1, max: 48, unit: "V", log: false },
  ac: { min: 0.1, max: 48, unit: "V", log: false },
  resistor: { min: 0.1, max: 1e8, unit: "Ω", log: true },
  capacitor: { min: 1e-12, max: 10, unit: "F", log: true },
  inductor: { min: 1e-6, max: 100, unit: "H", log: true },
  npn: { min: 10, max: 1000, unit: "", log: false },
  fuse: { min: 0.01, max: 20, unit: "A", log: true },
  isrc: { min: 1e-6, max: 5, unit: "A", log: true },
};
const FREQ = { min: 0.01, max: 1000 };
const WAVES: Wave[] = ["sine", "square", "triangle", "sawtooth", "pulse", "am", "fm"];

const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

/** The next or previous value of the E12 series, the standard values of resistors and capacitors. */
function e12Step(value: number, dir: 1 | -1) {
  const dec = Math.floor(Math.log10(value) + 1e-9);
  const series = [-1, 0, 1].flatMap((d) => E12.map((m) => Number((m * Math.pow(10, dec + d)).toPrecision(2))));
  return dir > 0 ? (series.find((v) => v > value * 1.0001) ?? value) : ([...series].reverse().find((v) => v < value * 0.9999) ?? value);
}

const PREFIX: Record<string, number> = { p: 1e-12, n: 1e-9, u: 1e-6, µ: 1e-6, m: 1e-3, "": 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9 };

/** Reads 4k7, 4.7k, 2,2k, 100u, 10m, 1M, 0.5 or 50Hz. Returns null if it is not a number. */
export function parseEng(text: string): number | null {
  const s = text.trim().replace(/\s+/g, "").replace(",", ".").replace(/(Ω|ohms?|Hz|F|H|V|A)$/i, "");
  const rkm = /^(\d+)([pnuµmkKMGR])(\d+)$/.exec(s);
  if (rkm) return Number(`${rkm[1]}.${rkm[3]}`) * (rkm[2] === "R" ? 1 : PREFIX[rkm[2]]);
  const m = /^([0-9]*\.?[0-9]+(?:e[-+]?\d+)?)([pnuµmkKMG]?)$/.exec(s);
  return m ? Number(m[1]) * PREFIX[m[2]] : null;
}

const STORAGE = "elc-playground";

type ChannelSetting = { src: string; q: "v" | "i"; on: boolean; ac?: boolean; /** Fixed scale per division; null is automatic. */ perDiv?: number | null };

/** The colours of CH1 to CH4, as on most bench scopes: yellow, cyan, magenta, blue. */
const CH_COLORS = ["#facc15", "#22d3ee", "#f472b6", "#60a5fa"];
/** The same colours, dark enough to read on a light page. */
const CH_TEXT = ["#ca8a04", "#0891b2", "#db2777", "#2563eb"];

/**
 * CH1 and CH2: the voltage and the current of the selected part, unless an example asks for other parts.
 * CH3 and CH4 start unconnected (src ""), unless the example connects them.
 */
function defaultChannels(scope?: { id: string; q: "v" | "i"; ac?: boolean }[]): ChannelSetting[] {
  return [0, 1, 2, 3].map((k) =>
    scope?.[k]
      ? { src: scope[k].id, q: scope[k].q, on: true, ac: scope[k].ac }
      : k < 2
        ? { src: "sel", q: k ? "i" : "v", on: true }
        : { src: "", q: "v", on: false },
  );
}

type View = { x: number; y: number; w: number; h: number };
const DEFAULT_VIEW: View = { x: 0, y: 0, w: VIEW_W, h: VIEW_H };
const ZOOM_MIN_W = 330;

/** Keeps the view inside the board, with the default aspect ratio. */
/** Keeps the view inside the board. `aspect` is height / width of the board area on screen. */
function clampView(v: View, aspect: number): View {
  const w = Math.max(ZOOM_MIN_W, Math.min(Math.max(BOARD_W, BOARD_H / aspect), v.w));
  const h = w * aspect;
  return { w, h, x: Math.max(-w * 0.1, Math.min(BOARD_W - w * 0.9, v.x)), y: Math.max(-h * 0.1, Math.min(BOARD_H - h * 0.9, v.y)) };
}

const ANIM = [0, 0.12, 0.25, 0.5, 1];

/** The panels that can be folded. The palette folds to a narrow strip of icons; the others to their title bar. */
type PanelId = "palette" | "inspector" | "analysis" | "how" | "summary";
const DEFAULT_PANELS: Record<PanelId, boolean> = { palette: true, inspector: true, analysis: true, how: true, summary: true };

/** The tabs of the right column, one shown at a time. */
const ASIDE_TABS = ["about", "inspector", "analysis", "how", "summary"] as const;
type AsideTab = (typeof ASIDE_TABS)[number];
/** The body of a tab: fills the column and scrolls inside it. */
const TAB_BODY = "min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 outline-none focus-visible:ring-2 focus-visible:ring-accent-2/60 focus-visible:ring-inset";

// Workshop preferences (folded panels, layout) live in localStorage and are read from it on every render, through
// useSyncExternalStore. Copying them into state at start-up could be lost while the page is still hydrating.
const prefListeners = new Set<() => void>();
const prefMemory = new Map<string, string>();
const readPref = (key: string) => {
  try {
    return localStorage.getItem(key) ?? prefMemory.get(key) ?? null;
  } catch {
    return prefMemory.get(key) ?? null;
  }
};
const writePref = (key: string, value: string) => {
  prefMemory.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {
    // private mode: the choice lasts for this page only
  }
  prefListeners.forEach((l) => l());
};
const subscribePref = (cb: () => void) => {
  prefListeners.add(cb);
  return () => prefListeners.delete(cb);
};
function usePref(key: string) {
  return useSyncExternalStore(
    subscribePref,
    () => readPref(key),
    () => null,
  );
}

/** The fold button of a panel: a framed chevron that points right when folded and down when open. */
function FoldChevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border transition ${open ? "border-current/40 bg-current/10" : "border-current/60 bg-current/15"}`}
    >
      <svg viewBox="0 0 16 16" className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3.5L10.5 8L6 12.5" />
      </svg>
    </span>
  );
}

/** The 1-2-5 steps a channel's scale can be fixed to: 1 mV to 50 V per division, or 1 µA to 5 A. */
const PER_DIV = { v: [-3, -2, -1, 0, 1].flatMap((e) => [1, 2, 5].map((m) => Number((m * 10 ** e).toPrecision(1)))), i: [-6, -5, -4, -3, -2, -1, 0].flatMap((e) => [1, 2, 5].map((m) => Number((m * 10 ** e).toPrecision(1)))) };

/** Simulated time as a clock: 12.5 s, 3:07, 1:02:45. */
function clock(t: number) {
  if (t < 60) return eng(t, "s");
  const s = Math.floor(t % 60);
  const m = Math.floor(t / 60) % 60;
  const h = Math.floor(t / 3600);
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

function isBoardPart(x: unknown): x is BoardPart {
  if (!x || typeof x !== "object") return false;
  const p = x as BoardPart;
  return typeof p.id === "string" && typeof p.kind === "string" && Array.isArray(p.a) && Array.isArray(p.b) && typeof p.value === "number";
}

/** A small icon of each part or command. */
function Icon({ name }: { name: string }) {
  const s = { stroke: "currentColor", strokeWidth: 1.8, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const icons: Record<string, ReactNode> = {
    select: <path {...s} d="M7 4l10 8-5 1 3 6-2 1-3-6-3 4z" />,
    wire: <path {...s} d="M3 18h6V6h12" />,
    erase: <path {...s} d="M5 15l8-9 7 6-7 8H8zM9 20h11" />,
    battery: <path {...s} d="M2 12h8M10 8v8M14 4v16M14 12h8" />,
    ac: (
      <g {...s}>
        <circle cx="12" cy="12" r="8" />
        <path d="M7 12c1.5-4 3.5-4 5 0s3.5 4 5 0" />
      </g>
    ),
    resistor: <path {...s} d="M2 12h4l2-5 3 10 3-10 3 10 2-5h3" />,
    lamp: (
      <g {...s}>
        <circle cx="12" cy="12" r="6" />
        <path d="M8 8l8 8M8 16l8-8M2 12h4M18 12h4" />
      </g>
    ),
    switch: <path {...s} d="M2 14h6l8-7M16 14h6" />,
    button: <path {...s} d="M2 16h6M16 16h6M7 11h10M12 11V5M9 5h6" />,
    fuse: (
      <g {...s}>
        <rect x="6" y="8" width="12" height="8" rx="2" />
        <path d="M2 12h20" />
      </g>
    ),
    capacitor: <path {...s} d="M2 12h8M10 5v14M14 5v14M14 12h8" />,
    inductor: <path {...s} d="M2 14h3a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 5 0h2" />,
    diode: <path {...s} d="M2 12h6M8 6v12l9-6zM17 6v12M17 12h5" />,
    led: <path {...s} d="M2 14h5M7 8v12l8-6zM15 8v12M15 14h7M12 6l3-4M16 7l3-4" />,
    npn: (
      <g {...s}>
        <circle cx="13" cy="12" r="8" />
        <path d="M2 12h8M10 7v10M10 9l6-5v-2M10 15l6 5v2" />
      </g>
    ),
    nmos: (
      <g {...s}>
        <circle cx="13" cy="12" r="8" />
        <path d="M2 12h6M8 7v10M11 7v3M11 11v2M11 14v3M11 8h5V2M11 16h5v6M11 12h5v4" />
      </g>
    ),
    isrc: (
      <g {...s}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 17V7M8.5 10.5L12 7l3.5 3.5" />
      </g>
    ),
    ammeter: (
      <g {...s}>
        <circle cx="12" cy="12" r="8" />
        <path d="M9 16l3-8 3 8M10 13h4" />
      </g>
    ),
    voltmeter: (
      <g {...s}>
        <circle cx="12" cy="12" r="8" />
        <path d="M9 8l3 8 3-8" />
      </g>
    ),
    undo: <path {...s} d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" />,
    redo: <path {...s} d="M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3" />,
    flip: <path {...s} d="M4 8h14l-3-3M20 16H6l3 3" />,
    trash: <path {...s} d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
    play: <path {...s} d="M7 5l12 7-12 7z" fill="currentColor" />,
    pause: <path {...s} d="M8 5v14M16 5v14" strokeWidth={3} />,
    restart: <path {...s} d="M4 4v6h6M4.5 15a8 8 0 1 0 1.5-8.5L4 10" />,
    download: <path {...s} d="M12 3v12M7 10l5 5 5-5M4 20h16" />,
    html: <path {...s} d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    upload: <path {...s} d="M12 21V9M7 14l5-5 5 5M4 4h16" />,
    clear: <path {...s} d="M6 6l12 12M18 6L6 18" />,
    currents: <path {...s} d="M3 12h15M14 7l5 5-5 5" />,
    voltages: (
      <g {...s}>
        <path d="M4 18L10 6l4 8 2-4 4 8" />
      </g>
    ),
    electrons: (
      <g {...s}>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="4" />
        <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)" />
      </g>
    ),
    grid: <path {...s} d="M4 4h16v16H4zM4 12h16M12 4v16" />,
    nodes: (
      <g {...s}>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M8.5 6h7M7.5 8l3.5 7.5M16.5 8L13 15.5" />
      </g>
    ),
    fullscreen: <path {...s} d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
    keyboard: (
      <g {...s}>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 10h1M10 10h1M14 10h1M18 10h0M7 14h10" />
      </g>
    ),
    pin: <path {...s} d="M9 4h6l-1 6 3 3H7l3-3zM12 13v8" />,
    scope: (
      <g {...s}>
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <path d="M5 13c2-6 3-6 4.5 0s2.5 6 4.5 0 3-6 5 0M8 21h8" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden>
      {icons[name]}
    </svg>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded border border-border bg-background/60 px-1 font-mono text-[10px] leading-4 text-foreground/55">{children}</kbd>;
}

/** A toolbar button with an icon, a label and its shortcut in the tooltip. */
function TB({
  icon,
  label,
  onClick,
  active,
  disabled,
  kbd,
  tone,
  hint,
}: {
  icon: string;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  kbd?: string;
  tone?: "primary" | "danger";
  /** A longer tooltip than the label. */
  hint?: string;
}) {
  const cls =
    tone === "primary"
      ? "bg-accent text-white hover:brightness-110"
      : tone === "danger"
        ? "text-red-300 hover:bg-red-400/10"
        : active
          ? "bg-accent/20 text-foreground ring-1 ring-accent/60"
          : "text-foreground/80 hover:bg-soft-strong";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      aria-label={label}
      title={hint ?? (kbd ? `${label} (${kbd})` : label)}
      className={`flex h-8 items-center gap-1.5 rounded-md px-2 text-[13px] font-medium transition disabled:opacity-35 ${cls}`}
    >
      <Icon name={icon} />
      <span className="hidden @min-[1350px]:inline">{label}</span>
    </button>
  );
}

/** Part names in a text (R1, C2, VM1...) become buttons that select the part on the board. */
function PartLinks({ text, byName, selected, onPick }: { text: string; byName: Map<string, string>; selected: string | null; onPick: (id: string) => void }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(/\b(VM\d+|[VRCLDQXSFAI]\d+)\b/g)) {
    const id = byName.get(m[1]);
    if (!id) continue;
    out.push(text.slice(last, m.index));
    out.push(
      <button
        key={m.index}
        type="button"
        onClick={() => onPick(id)}
        className={`rounded px-1 font-mono text-[0.92em] font-semibold transition ${selected === id ? "bg-accent text-white" : "bg-accent/15 text-accent hover:bg-accent/30"}`}
      >
        {m[1]}
      </button>,
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

/** "About this circuit": what the example does, how the current flows, the role of each part, what to try. */
function ExampleAbout({
  info,
  title,
  names,
  selected,
  onPick,
  x,
}: {
  info: ExampleInfo;
  title: string;
  names: Record<string, string>;
  selected: string | null;
  onPick: (id: string) => void;
  x: (typeof TXT)["en"];
}) {
  const byName = new Map(Object.entries(names).map(([id, n]) => [n, id]));
  const link = (s: string) => <PartLinks text={s} byName={byName} selected={selected} onPick={onPick} />;
  return (
    <section>
      <p className="text-[10px] font-semibold tracking-wider text-accent-2 uppercase">{x.aboutTitle}</p>
      <p className="mb-2 text-sm font-semibold">{title}</p>
        <div className="space-y-3 text-[13px] leading-relaxed">
          <p className="text-foreground/85">{link(info.what)}</p>
          {info.key && <p className="rounded-lg border border-border bg-background/50 px-2.5 py-1.5 font-mono text-[12px] text-accent-2">{info.key}</p>}
          <div>
            <p className="mb-1 text-[11px] font-semibold tracking-wider text-foreground/55 uppercase">{x.aboutHow}</p>
            <ol className="space-y-1">
              {info.how.map((s, k) => (
                <li key={k} className="flex gap-2">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent-2/20 text-[10px] font-bold text-accent-2">{k + 1}</span>
                  <span className="text-foreground/80">{link(s)}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold tracking-wider text-foreground/55 uppercase">{x.aboutParts}</p>
            <ul className="space-y-1">
              {info.parts.map((p) => {
                const id = byName.get(p.name);
                return (
                  <li key={p.name} className="flex gap-2">
                    {id ? (
                      <button
                        type="button"
                        onClick={() => onPick(id)}
                        className={`h-fit shrink-0 rounded px-1.5 font-mono text-[12px] font-bold transition ${selected === id ? "bg-accent text-white" : "bg-accent/15 text-accent hover:bg-accent/30"}`}
                      >
                        {p.name}
                      </button>
                    ) : (
                      <span className="h-fit shrink-0 rounded bg-soft-strong px-1.5 font-mono text-[12px] font-bold">{p.name}</span>
                    )}
                    <span className="text-foreground/80">{link(p.role)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold tracking-wider text-foreground/55 uppercase">{x.aboutTry}</p>
            <ul className="list-disc space-y-1 pl-4 text-foreground/80 marker:text-accent-2">
              {info.try.map((s, k) => (
                <li key={k}>{link(s)}</li>
              ))}
            </ul>
          </div>
          <p className="text-[11px] text-foreground/45">{x.aboutPick}</p>
        </div>
    </section>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-0.5 border-border px-1 [&+&]:border-l" role="group" aria-label={label}>
      {children}
    </div>
  );
}

/** A text box for engineering values: shows 4.7 k, accepts 4k7 or 4700. */
function EngInput({ value, unit, min, max, onChange, label }: { value: number; unit: string; min: number; max: number; onChange: (v: number) => void; label: string }) {
  const shown = eng(value, unit).replace(/\s/g, "");
  const [text, setText] = useState(shown);
  const [editing, setEditing] = useState(false);
  const commit = () => {
    const v = parseEng(text);
    if (v !== null && Number.isFinite(v)) onChange(Math.max(min, Math.min(max, v)));
    setEditing(false);
  };
  return (
    <input
      aria-label={label}
      value={editing ? text : shown}
      onFocus={(e) => {
        setText(shown);
        setEditing(true);
        e.currentTarget.select();
      }}
      onChange={(e) => setText(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== "Escape") return;
        if (e.key === "Escape") setEditing(false);
        // Give the keyboard back to the playground, so its shortcuts work again at once.
        const root = e.currentTarget.closest<HTMLElement>("[data-playground]");
        e.currentTarget.blur();
        root?.focus({ preventScroll: true });
      }}
      className="w-28 rounded-md border border-border bg-background/70 px-2 py-1 text-right font-mono text-sm focus:border-accent focus:outline-none"
    />
  );
}

/** A circuit as a saved page starts it: the board, the example it came from, and how it was being solved. */
export type Snapshot = { parts: BoardPart[]; exampleId: ExampleId | null; speed: number; span: number; method: Method; selected: string | null };

export function CircuitPlayground({ example = "lamp", persist = false, saved }: { example?: ExampleId; persist?: boolean; saved?: Snapshot }) {
  const x = useText(TXT);
  const dialogs = useConfirm();
  const initial = useMemo<ReturnType<typeof buildExample>>(() => (saved ? { parts: saved.parts, speed: saved.speed, span: saved.span } : buildExample(example)), [example, saved]);
  const [parts, setParts] = useState<BoardPart[]>(initial.parts);
  const partsRef = useRef<BoardPart[]>(initial.parts);
  const [past, setPast] = useState<BoardPart[][]>([]);
  const [future, setFuture] = useState<BoardPart[][]>([]);
  const [tool, setTool] = useState<Tool>("select");
  const [selected, setSelected] = useState<string | null>(saved?.selected ?? null);
  // The example on the board, for its description; null after clearing or importing a circuit.
  const [exampleId, setExampleId] = useState<ExampleId | null>(saved ? saved.exampleId : example);
  const { locale } = useI18n();
  const [hover, setHover] = useState<{ edge?: [GridPt, GridPt]; point?: GridPt; part?: string; cx: number; cy: number } | null>(null);
  const [speed, setSpeed] = useState(initial.speed ?? 1);
  const [span, setSpan] = useState(initial.span ?? 5);
  const [paused, setPaused] = useState(false);
  const [electrons, setElectrons] = useState<"charges" | "electrons" | "both">("charges");
  const [showCurrents, setShowCurrents] = useState(false);
  const [voltages, setVoltages] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [help, setHelp] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const boardRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const drag = useRef<GridPt | null>(null);
  const pressed = useRef<string | null>(null);
  const loaded = useRef(false);
  /** The parts of the last committed render, to tell whether an early update reached the screen. */
  const shownParts = useRef<BoardPart[] | null>(null);

  const sel = parts.find((p) => p.id === selected) ?? null;
  // Oscilloscope preferences, kept in this browser: hidden altogether, and whether CH1/CH2 follow the selection.
  const scopeHidden = usePref("elc-scope-hidden") === "1";
  const scopeFollowSel = usePref("elc-scope-follow") !== "0";
  // The height of the docked screen, and whether the channel settings are unfolded.
  const scopeSizeRaw = usePref("elc-scope-size");
  const scopeSize: ScopeSize = scopeSizeRaw && scopeSizeRaw in SCOPE_SIZES ? (scopeSizeRaw as ScopeSize) : "m";
  const scopeChOpen = usePref("elc-scope-ch") === "1";
  // Oscilloscope channels: each follows the selected part ("sel") or a fixed part, and shows its voltage or current.
  const [channels, setChannels] = useState<ChannelSetting[]>(() => defaultChannels(initial.scope));
  const follow = !scopeFollowSel ? null : sel && sel.kind !== "wire" ? sel.id : parts.some((p) => p.id === PROBE) ? PROBE : null;
  // A hidden oscilloscope measures nothing, so no probes are drawn on the circuit and nothing is recorded.
  const resolved = channels.map((c) => ({ ...c, id: scopeHidden ? null : c.src === "sel" ? follow : c.src && parts.some((p) => p.id === c.src) ? c.src : null }));
  const channelKey = resolved.map((c) => `${c.on && c.id ? c.id : "-"}:${c.q}`).join("|");
  const scopeChannels = useMemo(
    () => resolved.filter((c) => c.on && c.id).map((c) => ({ id: c.id as string, q: c.q })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [channelKey],
  );
  const pinned = !!sel && channels.every((c) => c.src === sel.id);
  const [anim, setAnim] = useState(0.25);
  const [view, setView] = useState<View>(DEFAULT_VIEW);
  // The board area has a fixed height that suits the screen; the view takes its shape, so nothing is letterboxed.
  const [aspect, setAspect] = useState(VIEW_H / VIEW_W);
  const aspectRef = useRef(VIEW_H / VIEW_W);
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        aspectRef.current = height / width;
        setAspect(height / width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const pan = useRef<{ x: number; y: number; view: View; moved: boolean } | null>(null);

  /** Shows the part on both channels (voltage and current); pressing again follows the selection again. */
  const pinToScope = (id: string) =>
    setChannels((cs) =>
      cs[0].src === id && cs[1].src === id
        ? [...defaultChannels().slice(0, 2), ...cs.slice(2)]
        : [{ src: id, q: "v", on: true }, { src: id, q: "i", on: true }, ...cs.slice(2)],
    );

  /** Zooms by `factor` around a point of the board (the centre of the view if none). */
  const zoomAt = (factor: number, cx?: number, cy?: number) =>
    setView((v) => {
      const px0 = cx ?? v.x + v.w / 2;
      const py0 = cy ?? v.y + (v.w * aspectRef.current) / 2;
      const w = Math.max(ZOOM_MIN_W, Math.min(BOARD_W, v.w / factor));
      const k = w / v.w;
      return clampView({ x: px0 - (px0 - v.x) * k, y: py0 - (py0 - v.y) * k, w, h: 0 }, aspectRef.current);
    });

  /** Fits the view to the parts on the board. */
  const fitView = () => {
    const list = partsRef.current;
    if (!list.length) return setView(DEFAULT_VIEW);
    let c0 = Infinity;
    let r0 = Infinity;
    let c1 = -Infinity;
    let r1 = -Infinity;
    for (const p of list)
      for (const g of [p.a, p.b]) {
        c0 = Math.min(c0, g[0]);
        r0 = Math.min(r0, g[1]);
        c1 = Math.max(c1, g[0]);
        r1 = Math.max(r1, g[1]);
      }
    const [x0, y0] = px([c0 - 1, r0 - 1]);
    const [x1, y1] = px([c1 + 1.6, r1 + 1]);
    const w = Math.max(x1 - x0, (y1 - y0) / aspectRef.current);
    setView(clampView({ x: x0 - (w - (x1 - x0)) / 2, y: y0 - (w * aspectRef.current - (y1 - y0)) / 2, w, h: 0 }, aspectRef.current));
  };

  // The mouse wheel zooms around the pointer. React's onWheel is passive, so the listener is added here.
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      // Ctrl (or ⌘) + wheel zooms the board; the plain wheel keeps scrolling the page.
      if (!e.ctrlKey && !e.metaKey) return;
      const svg = svgRef.current;
      const m = svg?.getScreenCTM();
      if (!svg || !m) return;
      e.preventDefault();
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
      zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, p.x, p.y);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const { result, phases, broken, time, trace, running, reset, repair, heat, stats: acStats } = useCircuit(parts, { speed, paused, ref: rootRef, channels: scopeChannels, span, anim });
  const heatOf = (id: string) => (running ? heat?.[id] : undefined);
  const [method, setMethod] = useState<Method>(saved?.method ?? "nodal");
  // Draw what the method uses (nodes, meshes, branch currents) on the circuit.
  const [onBoard, setOnBoard] = useState(true);
  // Readings and the worked calculation refresh three times a second; the board itself stays live.
  const held = useHeld(result, 330, `${selected}|${parts.length}|${running}`);
  const heldStats = useHeld(acStats, 400, `${selected}|${parts.length}|${running}`);
  const names = useMemo(() => partNames(parts), [parts]);
  const nets = useMemo(() => netNames(parts), [parts]);
  const [scopeMode, setScopeMode] = useState<"split" | "overlay">("split");
  const [scopeView, setScopeView] = useState<ScopeView>("yt");
  const [scopeMath, setScopeMath] = useState<ScopeMath>("off");
  const [trigger, setTrigger] = useState<"edge" | "roll">("edge");
  const [trigSrc, setTrigSrc] = useState(1);
  const [slope, setSlope] = useState<"rise" | "fall">("rise");
  const [noise, setNoise] = useState(true);
  const [scopeOpen, setScopeOpen] = useState(true);
  // Where the oscilloscope is: under the board, in a window inside the page, or in a separate browser window.
  const [scopeDock, setScopeDock] = useState<"dock" | "float" | "window">("dock");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (persist && localStorage.getItem("elc-scope-dock") === "float") setScopeDock("float");
  }, [persist]);
  const placeScope = (d: "dock" | "float" | "window") => {
    setScopeDock(d);
    setScopeOpen(true);
    if (persist)
      try {
        localStorage.setItem("elc-scope-dock", d === "window" ? "float" : d);
      } catch {
        // private mode
      }
  };
  // Width of the side panel (inspector and worked calculation); the board takes the rest.
  const [asideW, setAsideW] = useState(400);
  const gridRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const resizing = useRef(false);
  // Which panels are open, and the layout: "work" (a wide board) or "solve" (board and solution share the width).
  const panelsRaw = usePref("elc-panels");
  const panels = useMemo<Record<PanelId, boolean>>(() => {
    try {
      const p = JSON.parse(panelsRaw ?? "null");
      return p && typeof p === "object" ? { ...DEFAULT_PANELS, ...p } : DEFAULT_PANELS;
    } catch {
      return DEFAULT_PANELS;
    }
  }, [panelsRaw]);
  const layout: "work" | "solve" = usePref("elc-layout") === "solve" ? "solve" : "work";
  const setLayout = (l: "work" | "solve") => writePref("elc-layout", l);
  // The width of the solution column in the solving layout: half of the space until the reader drags the border.
  const solveWRaw = Number(usePref("elc-solve-w") ?? "");
  // The font size of the worked solutions, set with the slider above them (12 px unless the reader changed it).
  const formulaRaw = Number(usePref("elc-formula-size") ?? "");
  const formulaSize = formulaRaw >= 9 && formulaRaw <= 20 ? formulaRaw : 12;
  const solveW = solveWRaw >= 300 ? solveWRaw : null;
  // The tab shown on the right; "about" only when the circuit on the board is an example with a description.
  const tabRaw = usePref("elc-aside-tab");
  const hasAbout = !!(exampleId && exampleInfo(exampleId, locale === "ro" ? "ro" : "en"));
  const asideTab: AsideTab =
    tabRaw && (ASIDE_TABS as readonly string[]).includes(tabRaw) && (tabRaw !== "about" || hasAbout) ? (tabRaw as AsideTab) : hasAbout ? "about" : "inspector";
  const showTab = (t: AsideTab) => writePref("elc-aside-tab", t);
  // The solution runs (and is drawn on the circuit) while its tab is open, and always in the solving layout.
  const analysisOpen = asideTab === "analysis" || layout === "solve";
  useEffect(() => {
    const saved = Number(localStorage.getItem("elc-aside"));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved >= 300 && saved <= 1000) setAsideW(saved);
  }, []);
  const togglePanel = (id: PanelId, open?: boolean) => {
    // Read the latest value from storage, so two changes in one click (the layout button) both stay.
    let current = DEFAULT_PANELS;
    try {
      current = { ...DEFAULT_PANELS, ...JSON.parse(readPref("elc-panels") ?? "{}") };
    } catch {
      // a damaged entry: start from the defaults
    }
    writePref("elc-panels", JSON.stringify({ ...current, [id]: open ?? !current[id] }));
  };
  const chooseLayout = (l: "work" | "solve") => {
    setLayout(l);
    // The solving layout shows the solution and folds the palette, so the board and the steps get the room.
    if (l === "solve") {
      showTab("analysis");
      togglePanel("palette", false);
    }
  };
  /** Drags the border between the board and the right column. The layout stays as it is; each keeps its own width. */
  const resizeTo = (clientX: number) => {
    const box = gridRef.current?.getBoundingClientRect();
    if (!box) return;
    // The board keeps at least 420 px.
    const w = Math.round(Math.max(300, Math.min(box.width - 420, box.right - clientX - 6)));
    if (layout === "solve") {
      writePref("elc-solve-w", String(w));
      return;
    }
    setAsideW(Math.min(1000, w));
    try {
      localStorage.setItem("elc-aside", String(Math.min(1000, w)));
    } catch {
      // private mode: the width lasts for this page only
    }
  };
  const [frozen, setFrozen] = useState<typeof trace | null>(null);
  const [showNodes, setShowNodes] = useState(false);
  const autoset = (freq: number | null) => {
    if (freq && freq > 0) {
      const want = 4 / freq;
      setSpan(SPANS.reduce((best, s) => (Math.abs(Math.log(s / want)) < Math.abs(Math.log(best / want)) ? s : best), SPANS[0]));
    } else setSpan(5);
    setTrigger("edge");
    setChannels((cs) => cs.map((c) => ({ ...c, perDiv: null })));
  };
  const probes = resolved.flatMap((c, k) => (c.on && c.id ? [{ id: c.id, q: c.q, color: CH_COLORS[k], label: `CH${k + 1} ${c.q === "v" ? "V" : "I"}` }] : []));
  /** Where a channel is connected, by node: "+N3 −N0" for a voltage, "N3 → N0" for a current. */
  const where = (id: string | null, q: "v" | "i") => {
    const p = id ? parts.find((r) => r.id === id) : undefined;
    if (!p) return "";
    const ts = terminals(p);
    const [a, b] = q === "v" ? probePoints(p) : isTransistor(p.kind) ? [ts[1], ts[2]] : [ts[0], ts[1]];
    const na = nets.get(keyOf(a)) ?? "?";
    const nb = nets.get(keyOf(b)) ?? "?";
    return q === "v" ? `+${na} −${nb}` : `${na} → ${nb}`;
  };

  // The standalone page keeps the circuit in this browser.
  useEffect(() => {
    // Loading twice is harmless (React runs this twice in development), so there is no run-once guard.
    if (!persist) {
      // In a lesson the example fills the board.
      requestAnimationFrame(fitView);
      return;
    }
    loaded.current = true;
    // A link such as /playground?example=divider (from the formulas page) opens that example.
    const asked = new URLSearchParams(window.location.search).get("example");
    if (asked && (EXAMPLES as readonly string[]).includes(asked)) {
      const ex = buildExample(asked as ExampleId);
      const apply = () => {
        partsRef.current = ex.parts;
        setParts(ex.parts);
        setSpeed(ex.speed ?? 1);
        setSpan(ex.span ?? 5);
        setChannels(defaultChannels(ex.scope));
        setExampleId(asked as ExampleId);
        // Start the simulation again for the new circuit (an AC circuit then begins at its operating point).
        reset();
      };
      try {
        localStorage.setItem("elc-example", asked);
      } catch {
        // private mode
      }
      // While the page is still hydrating, React can drop an update made this early. Check a moment later and
      // apply the example again if the board still shows the default circuit.
      // Once the example has been on screen, the checks stop, so an edit made right away is never undone.
      const check = (tries: number) =>
        setTimeout(() => {
          if (shownParts.current === ex.parts) return requestAnimationFrame(fitView);
          apply();
          if (tries > 0) check(tries - 1);
        }, 250);
      apply();
      check(4);
      requestAnimationFrame(fitView);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) ?? "null");
      if (Array.isArray(saved) && saved.every(isBoardPart)) {
        partsRef.current = saved;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setParts(saved);
        const ex = localStorage.getItem("elc-example");
        setExampleId(ex && (EXAMPLES as readonly string[]).includes(ex) ? (ex as ExampleId) : null);
        reset();
      }
    } catch {
      // a damaged entry: start from the example
    }
    requestAnimationFrame(fitView);
    // Runs once, when the page opens; reset only starts the simulation again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [persist]);
  useEffect(() => {
    shownParts.current = parts;
    if (!persist || !loaded.current) return;
    try {
      localStorage.setItem(STORAGE, JSON.stringify(parts));
    } catch {
      // private mode: the circuit lasts for this page only
    }
  }, [parts, persist]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // A push button opens again when the mouse is released anywhere.
  useEffect(() => {
    const release = () => {
      const id = pressed.current;
      if (!id) return;
      pressed.current = null;
      setRaw((prev) => prev.map((p) => (p.id === id ? { ...p, closed: false } : p)));
    };
    window.addEventListener("pointerup", release);
    return () => window.removeEventListener("pointerup", release);
  }, []);

  const occupied = useMemo(() => {
    const m = new Map<string, BoardPart>();
    for (const p of parts) for (const e of edgesOf(p)) m.set(e, p);
    return m;
  }, [parts]);

  /** Changes the parts without an undo step (pressing a push button). */
  function setRaw(fn: (prev: BoardPart[]) => BoardPart[]) {
    const value = fn(partsRef.current);
    partsRef.current = value;
    setParts(value);
  }

  const commit = (next: BoardPart[] | ((prev: BoardPart[]) => BoardPart[])) => {
    // Fast wire drags fire several moves before React renders again, so build on the latest list, not the rendered one.
    const prev = partsRef.current;
    const value = typeof next === "function" ? next(prev) : next;
    if (value === prev) return;
    partsRef.current = value;
    setPast((h) => [...h.slice(-99), prev]);
    setFuture([]);
    setParts(value);
  };

  // Read the current list now: a state updater runs later, after partsRef has already changed.
  const undo = () => {
    const prev = past[past.length - 1];
    if (!prev) return;
    const current = partsRef.current;
    setPast((h) => h.slice(0, -1));
    setFuture((f) => [current, ...f]);
    partsRef.current = prev;
    setParts(prev);
  };
  const redo = () => {
    const next = future[0];
    if (!next) return;
    const current = partsRef.current;
    setFuture((f) => f.slice(1));
    setPast((h) => [...h, current]);
    partsRef.current = next;
    setParts(next);
  };

  const toGrid = (e: { clientX: number; clientY: number }) => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { gx: (p.x - MARGIN) / CELL, gy: (p.y - MARGIN) / CELL };
  };

  const clampPt = (c: number, r: number): GridPt => [Math.max(0, Math.min(COLS - 1, c)), Math.max(0, Math.min(ROWS - 1, r))];

  const nearestEdge = (gx: number, gy: number): [GridPt, GridPt] => {
    const rx = Math.round(gx);
    const ry = Math.round(gy);
    if (Math.abs(gy - ry) <= Math.abs(gx - rx)) {
      const c = Math.max(0, Math.min(COLS - 2, Math.floor(gx)));
      const r = Math.max(0, Math.min(ROWS - 1, ry));
      return [
        [c, r],
        [c + 1, r],
      ];
    }
    const c = Math.max(0, Math.min(COLS - 1, rx));
    const r = Math.max(0, Math.min(ROWS - 2, Math.floor(gy)));
    return [
      [c, r],
      [c, r + 1],
    ];
  };

  const partAt = (g: { gx: number; gy: number }) => {
    const [a, b] = nearestEdge(g.gx, g.gy);
    return occupied.get(edgeKey(a, b)) ?? null;
  };

  const inBounds = (p: BoardPart) =>
    isTransistor(p.kind)
      ? p.a[0] >= 1 && p.a[0] <= COLS - 2 && p.a[1] >= 1 && p.a[1] <= ROWS - 2
      : [p.a, p.b].every(([c, r]) => c >= 0 && c < COLS && r >= 0 && r < ROWS);

  const place = (kind: Kind, g: { gx: number; gy: number }) => {
    if (isTransistor(kind)) {
      const at = clampPt(Math.round(g.gx), Math.round(g.gy));
      const probePart = part(kind, at, at, { id: newId() });
      if (!inBounds(probePart)) return;
      const covered = edgesOf(probePart)
        .map((e) => occupied.get(e))
        .filter((p): p is BoardPart => !!p);
      const blocker = covered.find((p) => p.kind !== "wire");
      if (blocker) {
        setSelected(blocker.id);
        return;
      }
      const gone = new Set(covered.map((p) => p.id));
      commit((prev) => [...prev.filter((p) => !gone.has(p.id)), probePart]);
      setSelected(probePart.id);
      return;
    }
    const [a, b] = nearestEdge(g.gx, g.gy);
    const there = occupied.get(edgeKey(a, b));
    if (there && there.kind !== "wire") {
      setSelected(there.id);
      return;
    }
    const extra: Partial<BoardPart> = {
      id: newId(),
      ...(kind === "led" ? { led: "red" as LedColor } : {}),
      ...(kind === "switch" ? { closed: true } : {}),
      ...(kind === "ac" ? { freq: 1 } : {}),
      ...(kind === "resistor" ? { model: "CFR-25" } : {}),
    };
    // A vertical source gets its + at the top, like the examples.
    const fresh = isSource(kind) && a[0] === b[0] ? part(kind, b, a, extra) : part(kind, a, b, extra);
    commit((prev) => [...prev.filter((p) => p.id !== there?.id), fresh]);
    setSelected(fresh.id);
  };

  const addWires = (from: GridPt, to: GridPt) => {
    const steps: [GridPt, GridPt][] = [];
    let [c, r] = from;
    while (c !== to[0] || r !== to[1]) {
      const dc = to[0] - c;
      const dr = to[1] - r;
      const next: GridPt = Math.abs(dc) >= Math.abs(dr) ? [c + Math.sign(dc), r] : [c, r + Math.sign(dr)];
      steps.push([[c, r], next]);
      [c, r] = next;
    }
    if (!steps.length) return;
    commit((prev) => {
      const taken = new Set(prev.flatMap(edgesOf));
      const add = steps.filter(([a, b]) => !taken.has(edgeKey(a, b))).map(([a, b]) => part("wire", a, b, { id: newId() }));
      return add.length ? [...prev, ...add] : prev;
    });
  };

  const update = (id: string, change: Partial<BoardPart>) => commit((prev) => prev.map((p) => (p.id === id ? { ...p, ...change } : p)));
  const remove = (id: string) => {
    commit((prev) => prev.filter((p) => p.id !== id));
    if (selected === id) setSelected(null);
    setChannels((cs) => cs.map((c) => (c.src === id ? { ...c, src: "sel" } : c)));
  };
  const flip = (p: BoardPart) => {
    if (!isTransistor(p.kind) && p.kind !== "wire") update(p.id, { a: p.b, b: p.a });
  };
  const move = (p: BoardPart, dc: number, dr: number) => {
    const moved: BoardPart = { ...p, a: [p.a[0] + dc, p.a[1] + dr], b: [p.b[0] + dc, p.b[1] + dr] };
    if (!inBounds(moved)) return;
    const others = new Set(partsRef.current.filter((q) => q.id !== p.id).flatMap(edgesOf));
    if (edgesOf(moved).some((e) => others.has(e))) return;
    update(p.id, { a: moved.a, b: moved.b });
  };
  const stepValue = (p: BoardPart, dir: 1 | -1) => {
    const spec = VALUE[p.kind];
    if (!spec || (p.model && !catalogItem(p.model)?.keepValue)) return;
    const next = spec.log ? e12Step(p.value, dir) : p.kind === "npn" ? p.value + dir * 10 : Math.round((p.value + dir * 0.5) * 10) / 10;
    update(p.id, { value: Math.max(spec.min, Math.min(spec.max, next)) });
  };

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    rootRef.current?.focus({ preventScroll: true });
    const g = toGrid(e);
    if (!g) return;
    // Middle button, or the Select tool on an empty spot: drag the board.
    if (e.button === 1 || (tool === "select" && !partAt(g))) {
      e.preventDefault();
      pan.current = { x: e.clientX, y: e.clientY, view, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    if (tool === "wire") {
      drag.current = clampPt(Math.round(g.gx), Math.round(g.gy));
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    if (tool === "erase") {
      const p = partAt(g);
      if (p) remove(p.id);
      return;
    }
    if (tool === "select") {
      const p = partAt(g);
      setSelected(p?.id ?? null);
      if (p?.kind === "switch") commit((prev) => prev.map((q) => (q.id === p.id ? { ...q, closed: !q.closed } : q)));
      if (p?.kind === "button") {
        pressed.current = p.id;
        setRaw((prev) => prev.map((q) => (q.id === p.id ? { ...q, closed: true } : q)));
      }
      return;
    }
    place(tool, g);
  };

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    const box = boardRef.current?.getBoundingClientRect();
    if (pan.current && box) {
      const k = pan.current.view.w / box.width;
      const dx = e.clientX - pan.current.x;
      const dy = e.clientY - pan.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) pan.current.moved = true;
      setView(clampView({ ...pan.current.view, x: pan.current.view.x - dx * k, y: pan.current.view.y - dy * k }, aspectRef.current));
      return;
    }
    const g = toGrid(e);
    if (!g || !box) return;
    const cx = e.clientX - box.left;
    const cy = e.clientY - box.top;
    if (tool === "wire" && drag.current) {
      const to = clampPt(Math.round(g.gx), Math.round(g.gy));
      if (keyOf(to) !== keyOf(drag.current)) {
        addWires(drag.current, to);
        drag.current = to;
      }
    }
    if (tool === "select") setHover({ part: partAt(g)?.id, cx, cy });
    else if (isTransistor(tool as Kind) || tool === "wire") setHover({ point: clampPt(Math.round(g.gx), Math.round(g.gy)), cx, cy });
    else setHover({ edge: nearestEdge(g.gx, g.gy), part: tool === "erase" ? partAt(g)?.id : undefined, cx, cy });
  };

  const onPointerUp = () => {
    // A click on an empty spot (no drag) clears the selection.
    if (pan.current && !pan.current.moved) setSelected(null);
    pan.current = null;
    drag.current = null;
  };

  const exportCircuit = () => {
    const blob = new Blob([JSON.stringify({ app: "learn-electronics", version: 2, parts: partsRef.current }, null, 1)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "circuit.json";
    a.click();
    URL.revokeObjectURL(url);
  };
  // The workshop with this circuit as one HTML file, which opens offline with the simulation and the solution.
  const [packing, setPacking] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const downloadHtml = async () => {
    setPacking(true);
    try {
      const [js, css] = await Promise.all([workshopCode(), collectCss()]);
      const title = exampleId ? x.exampleNames[exampleId] : x.myCircuit;
      const prefs: Record<string, string> = {};
      for (const k of ["elc-layout", "elc-solve-w", "elc-aside-tab", "elc-formula-size", "elc-scope-hidden", "elc-scope-follow", "elc-panels", "elc-aside"]) {
        const v = localStorage.getItem(k);
        if (v !== null) prefs[k] = v;
      }
      const snapshot: Snapshot = { parts: partsRef.current, exampleId, speed, span, method, selected };
      const html = pageHtml(
        { locale: locale === "ro" ? "ro" : "en", title: `${title} · ${x.title}`, saved: new Date().toISOString(), theme: document.documentElement.dataset.theme ?? "dark", prefs, snapshot },
        css,
        js,
        document.documentElement.className,
      );
      const slug = (exampleId ?? "circuit").replace(/[^a-z0-9-]/gi, "-");
      saveFile(`exercitiu-${slug}.html`, html, "text/html");
    } catch {
      void dialogs.alert({ title: x.htmlErrorTitle, body: x.htmlError, ok: x.ok });
    } finally {
      setPacking(false);
    }
  };
  const importCircuit = async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      const list = Array.isArray(data) ? data : data?.parts;
      if (!Array.isArray(list) || !list.every(isBoardPart)) throw new Error("not a circuit");
      commit(list);
      setSelected(null);
      setChannels(defaultChannels());
      setExampleId(null);
      if (persist)
        try {
          localStorage.removeItem("elc-example");
        } catch {
          // private mode
        }
      reset();
    } catch {
      void dialogs.alert({ title: x.importErrorTitle, body: x.importError, ok: x.ok });
    }
  };

  const loadExample = (id: ExampleId) => {
    const ex = buildExample(id);
    commit(ex.parts);
    setExampleId(id);
    // A new example opens its description, unless the reader is solving.
    if (layout !== "solve" && exampleInfo(id, locale === "ro" ? "ro" : "en")) showTab("about");
    if (persist)
      try {
        localStorage.setItem("elc-example", id);
      } catch {
        // private mode
      }
    setSpeed(ex.speed ?? 1);
    setSpan(ex.span ?? 5);
    setSelected(null);
    setChannels(defaultChannels(ex.scope));
    requestAnimationFrame(fitView);
    setTool("select");
    reset();
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.();
  };

  const changeSpeed = (factor: number) => setSpeed((s) => Number(Math.max(1e-5, Math.min(1000, s * factor)).toPrecision(2)));

  const onKeyDown = (e: React.KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    const k = e.key;
    const ctrl = e.ctrlKey || e.metaKey;
    const handled = () => e.preventDefault();
    if (ctrl) {
      const key = k.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        handled();
        undo();
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        handled();
        redo();
      } else if (key === "s") {
        handled();
        exportCircuit();
      }
      return;
    }
    if (k === "Escape") {
      if (help) setHelp(false);
      setTool("select");
      setSelected(null);
      return;
    }
    if (k === "?") return (handled(), setHelp((h) => !h));
    if (k === " ") return (handled(), setPaused((p) => !p));
    if (k === "[") return (handled(), changeSpeed(0.5));
    if (k === "]") return (handled(), changeSpeed(2));
    if (k === "{") return (handled(), changeSpeed(0.1));
    if (k === "}") return (handled(), changeSpeed(10));
    if (k === "0") return (handled(), reset());
    if (k === "C" && e.shiftKey) return (handled(), setShowCurrents((v) => !v));
    if (k === "E" && e.shiftKey) return (handled(), setElectrons((v) => (v === "charges" ? "electrons" : v === "electrons" ? "both" : "charges")));
    if (k === "F" && e.shiftKey) return (handled(), toggleFullscreen());
    if (k === "h") return (handled(), setVoltages((v) => !v));
    if (k === "g") return (handled(), setShowGrid((v) => !v));
    if (k === "N" && e.shiftKey) return (handled(), setShowNodes((v) => !v));
    if (sel) {
      if (k === "Delete" || k === "Backspace") return (handled(), remove(sel.id));
      if (k === "f") return (handled(), flip(sel));
      if (k === "t" && (sel.kind === "switch" || sel.kind === "button")) return (handled(), update(sel.id, { closed: !sel.closed }));
      if (k === "o") return (handled(), pinToScope(sel.id));
      if (k === "+" || k === "=") return (handled(), stepValue(sel, 1));
      if (k === "-" || k === "_") return (handled(), stepValue(sel, -1));
      const arrows: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (arrows[k]) return (handled(), move(sel, ...arrows[k]));
    }
    const t = TOOL_KEYS[k];
    if (t && !(k === "V" && !e.shiftKey) && !(k === "A" && !e.shiftKey) && !e.altKey) {
      handled();
      setTool(t);
    }
  };

  // Warnings: every part against its ratings (its code's, or a typical part's). The readings are held, so the list stays readable.
  const issues = useMemo(() => {
    if (!held) return [] as Issue[];
    return parts.flatMap((p) => {
      if (broken.has(p.id)) return [];
      let vgs: number | undefined;
      if (p.kind === "nmos") {
        const [g, , s] = terminals(p).map(keyOf);
        vgs = (held.v.get(g) ?? 0) - (held.v.get(s) ?? 0);
      }
      return checkPart(p, held.parts.get(p.id), { heat: heatOf(p.id), vgs });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held, parts, broken]);
  const alerts = useMemo(() => {
    const m = new Map<string, "warn" | "bad">();
    for (const i of issues) if (m.get(i.id) !== "bad") m.set(i.id, i.level);
    for (const id of broken) m.set(id, "bad");
    return m;
  }, [issues, broken]);

  // Status: the most important warning first.
  const sources = parts.filter((p) => isSource(p.kind));
  const shorted = issues.some((i) => i.kind === "short");
  const burnt = parts.filter((p) => p.kind !== "fuse" && broken.has(p.id));
  const blownFuse = parts.some((p) => p.kind === "fuse" && broken.has(p.id));
  const status = !parts.length
    ? { text: x.status.empty, tone: "info" }
    : !sources.length
      ? { text: x.status.noSource, tone: "info" }
      : shorted
        ? { text: x.status.short, tone: "bad" }
        : blownFuse
          ? { text: x.status.blown, tone: "bad" }
          : burnt.length
            ? { text: x.status.burnt.replace("{list}", burnt.map((p) => names[p.id]).join(", ")), tone: "bad" }
            : issues.length
              ? { text: x.status.hot.replace("{n}", String(issues.length)), tone: issues.some((i) => i.level === "bad") ? "bad" : "warn" }
              : result && !result.converged
                ? { text: x.status.noConverge, tone: "warn" }
                : !running
                  ? { text: x.status.paused, tone: "info" }
                  : { text: x.status.ok, tone: "ok" };
  const dot = { info: "bg-foreground/40", ok: "bg-emerald-400", warn: "bg-amber-400", bad: "bg-red-400" }[status.tone];

  // Diodes and transistors are solved with their model at the operating point: the analysis follows that point when
  // it moves (3 significant digits), not every simulation step.
  const opKey = useMemo(
    () =>
      held
        ? parts
            .filter((p) => p.kind === "diode" || p.kind === "led" || p.kind === "npn" || p.kind === "nmos")
            .map((p) => {
              const r = held.parts.get(p.id);
              return r ? `${r.i.toPrecision(3)}/${r.v.toPrecision(3)}` : "-";
            })
            .join("|")
        : "none",
    [held, parts],
  );
  // The analysis follows the circuit, not every simulation step: it is recomputed when the parts or the selection change.
  const analysis = useMemo(() => {
    if (!analysisOpen || !parts.length) return null;
    const target = sel && sel.kind !== "wire" ? sel : null;
    return analyse(method, { locale: locale === "ro" ? "ro" : "en", parts, broken, names, nets, op: held }, target, target ? held?.parts.get(target.id) : undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analysisOpen, method, parts, broken, names, nets, sel?.id, locale, opKey, method === "nodal" || method === "mesh" ? 0 : held]);
  // What the method uses, drawn on the circuit while the solution is open and "Show on the circuit" is on.
  // What is drawn: the layers the reader switched on, or only what the picked step uses.
  const layersRaw = usePref("elc-layers");
  const layers = useMemo<OverlayLayers>(() => {
    try {
      return { ...DEFAULT_LAYERS, ...JSON.parse(layersRaw ?? "{}") };
    } catch {
      return DEFAULT_LAYERS;
    }
  }, [layersRaw]);
  const setLayer = (k: keyof OverlayLayers, on: boolean) => writePref("elc-layers", JSON.stringify({ ...layers, [k]: on }));
  // The picked step belongs to one solution: a new solution (another method, a changed circuit) starts with none.
  const [picked, setPicked] = useState<{ of: Analysis; k: number } | null>(null);
  const pickedStep = analysis && picked?.of === analysis ? picked.k : null;
  const pickStep = (k: number) => setPicked(pickedStep === k || !analysis ? null : { of: analysis, k });
  const overlay =
    analysisOpen && onBoard && analysis?.overlay && !analysis.problem ? viewOverlay(analysis.overlay, layers, pickedStep !== null ? analysis.steps[pickedStep]?.focus : null) : undefined;

  const toolButton = (t: Tool, label: string) => (
    <button
      key={t}
      type="button"
      onClick={() => setTool(t)}
      aria-pressed={tool === t}
      title={KEY_OF[t] ? `${label} (${KEY_OF[t]})` : label}
      className={`relative flex min-h-[3.4rem] flex-col items-center justify-center gap-0.5 rounded-lg border px-1 py-1.5 text-center text-[11px] leading-tight transition ${tool === t ? "border-accent bg-accent text-white" : "border-border/60 bg-background/30 text-foreground/85 hover:border-accent/50 hover:bg-soft-strong"}`}
    >
      <span className="[&_svg]:h-5 [&_svg]:w-5">
        <Icon name={t} />
      </span>
      <span className="line-clamp-2 w-full">{label}</span>
      {KEY_OF[t] && <span className={`absolute top-0.5 right-1 font-mono text-[9px] ${tool === t ? "text-white/80" : "text-foreground/35"}`}>{KEY_OF[t]}</span>}
    </button>
  );

  const hovered = hover?.part ? parts.find((p) => p.id === hover.part) : undefined;
  const hoverReading = hovered && hovered.kind !== "wire" ? result?.parts.get(hovered.id) : undefined;
  const boardHeight = fullscreen
    ? scopeDock === "dock" && !scopeHidden
      ? "calc(100vh - 380px)"
      : "calc(100vh - 190px)"
    : scopeDock === "dock" && !scopeHidden
      ? "clamp(360px, 60vh, 760px)"
      : "clamp(420px, calc(100vh - 220px), 1100px)";
  const floating = scopeDock !== "dock";
  const seg = (on: boolean) => `rounded-md px-2 py-0.5 ${on ? "bg-accent text-white" : "hover:bg-soft-strong"}`;
  const activeChannels = resolved.filter((c) => c.on && c.id).length;
  const scopePanel = (
    <section className={`flex flex-col gap-1.5 rounded-xl border border-border bg-panel/60 p-2 ${floating ? "h-full min-h-0" : ""}`}>
      {/* One row of controls: what is used most on the left, where the scope sits on the right */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-foreground/75">
        {!floating && (
          <button
            type="button"
            onClick={() => setScopeOpen((o) => !o)}
            aria-expanded={scopeOpen}
            title={scopeOpen ? x.fold : x.unfold}
            className="mr-1 flex items-center gap-2 text-[11px] font-semibold tracking-wider text-foreground/70 uppercase hover:text-foreground"
          >
            <FoldChevron open={scopeOpen} />
            {x.scope}
          </button>
        )}
        {scopeOpen && (
          <>
            <button
              type="button"
              onClick={() => setFrozen((f) => (f ? null : trace))}
              aria-pressed={!!frozen}
              className={`rounded-lg border px-2 py-0.5 font-semibold ${frozen ? "border-accent bg-accent text-white" : "border-border hover:bg-soft-strong"}`}
            >
              {frozen ? `▶ ${x.scopeRun}` : `❚❚ ${x.scopeHold}`}
            </button>
            <label className="flex items-center gap-1" title={x.timebase}>
              <span className="sr-only">{x.timebase}</span>
              <select value={span} onChange={(e) => setSpan(Number(e.target.value))} aria-label={x.timebase} className="rounded-lg border border-border bg-panel px-1 py-0.5 font-mono">
                {SPANS.map((s) => (
                  <option key={s} value={s}>
                    {eng(s / 10, "s")}/div
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center gap-0.5 rounded-lg border border-border p-0.5" role="group" aria-label={x.scopeTrigger} title={x.scopeTriggerHelp}>
              {(["edge", "roll"] as const).map((m) => (
                <button key={m} type="button" onClick={() => setTrigger(m)} aria-pressed={trigger === m} className={seg(trigger === m)}>
                  {m === "edge" ? x.scopeTriggerEdge : x.scopeRoll}
                </button>
              ))}
              {trigger === "edge" && (
                <>
                  <span className="mx-0.5 h-4 w-px bg-border" />
                  <select
                    value={trigSrc}
                    onChange={(e) => setTrigSrc(Number(e.target.value))}
                    aria-label={x.scopeTrigSrc}
                    title={x.scopeTrigSrc}
                    className="rounded-md bg-transparent px-0.5 py-0.5 font-mono font-semibold"
                    style={{ color: CH_TEXT[trigSrc - 1] }}
                  >
                    {[1, 2, 3, 4].map((ch) => (
                      <option key={ch} value={ch}>
                        CH{ch}
                      </option>
                    ))}
                  </select>
                  {(["rise", "fall"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlope(s)}
                      aria-pressed={slope === s}
                      title={s === "rise" ? x.scopeRise : x.scopeFall}
                      aria-label={s === "rise" ? x.scopeRise : x.scopeFall}
                      className={`${seg(slope === s)} px-1.5 font-bold`}
                    >
                      {s === "rise" ? "↑" : "↓"}
                    </button>
                  ))}
                </>
              )}
            </div>
            <div className="flex rounded-lg border border-border p-0.5 font-mono" role="group" aria-label={x.scopeViewHelp} title={x.scopeViewHelp}>
              {(["yt", "xy", "fft"] as const).map((v) => (
                <button key={v} type="button" onClick={() => setScopeView(v)} aria-pressed={scopeView === v} className={seg(scopeView === v)}>
                  {x.scopeViews[v]}
                </button>
              ))}
            </div>
            {scopeView === "yt" && (
              <div className="flex rounded-lg border border-border p-0.5" role="group" aria-label={x.scopeMode}>
                {(["split", "overlay"] as const).map((m) => (
                  <button key={m} type="button" onClick={() => setScopeMode(m)} aria-pressed={scopeMode === m} className={seg(scopeMode === m)}>
                    {m === "split" ? x.scopeSplit : x.scopeOverlay}
                  </button>
                ))}
              </div>
            )}
            <label className="flex items-center gap-1 rounded-lg border border-border py-0.5 pr-0.5 pl-2" title={x.scopeMathHelp}>
              <span>{x.scopeMath}</span>
              <select
                value={scopeMath}
                onChange={(e) => setScopeMath(e.target.value as ScopeMath)}
                aria-label={x.scopeMath}
                className="rounded-md bg-transparent px-0.5 py-0.5 font-mono font-semibold"
                style={{ color: scopeMath === "off" ? undefined : "#65a30d" }}
              >
                {(["off", "sub", "add", "mul"] as const).map((m) => (
                  <option key={m} value={m}>
                    {x.scopeMaths[m]}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => setNoise((v) => !v)}
              aria-pressed={noise}
              title={x.scopeNoiseHelp}
              className={`rounded-lg border px-2 py-0.5 ${noise ? "border-accent/60 bg-accent/15" : "border-border hover:bg-soft-strong"}`}
            >
              {x.scopeNoise}
            </button>
            <button
              type="button"
              onClick={() => writePref("elc-scope-ch", scopeChOpen ? "0" : "1")}
              aria-expanded={scopeChOpen}
              title={x.scopeChannelsHelp}
              className={`flex items-center gap-1.5 rounded-lg border px-2 py-0.5 ${scopeChOpen ? "border-accent/60 bg-accent/15" : "border-border hover:bg-soft-strong"}`}
            >
              <span className={`inline-block text-[9px] transition-transform ${scopeChOpen ? "rotate-90" : ""}`} aria-hidden>
                ▶
              </span>
              {x.scopeChannels}
              <span className="flex gap-0.5" aria-hidden>
                {resolved.map((c, k) => (
                  <span key={k} className="h-2 w-2 rounded-full" style={{ background: c.on && c.id ? CH_COLORS[k] : "transparent", boxShadow: `inset 0 0 0 1px ${CH_COLORS[k]}` }} />
                ))}
              </span>
              <span className="sr-only">{activeChannels}</span>
            </button>
          </>
        )}
        <div className="ml-auto flex items-center gap-1.5">
          {scopeOpen && !floating && (
            <div className="flex rounded-lg border border-border p-0.5 font-mono" role="group" aria-label={x.scopeSize} title={x.scopeSize}>
              {(["s", "m", "l"] as const).map((s) => (
                <button key={s} type="button" onClick={() => writePref("elc-scope-size", s)} aria-pressed={scopeSize === s} title={x.scopeSizeHelp[s]} className={`${seg(scopeSize === s)} px-1.5 uppercase`}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-center gap-0.5 rounded-lg border border-border p-0.5" role="group" aria-label={x.scopePlace}>
            {(["dock", "float", "window"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => placeScope(d)}
                aria-pressed={scopeDock === d}
                title={d === "dock" ? x.scopeDockHelp : d === "float" ? x.scopeFloatHelp : x.scopeWindowHelp}
                aria-label={d === "dock" ? x.scopeDock : d === "float" ? x.scopeFloat : x.scopeWindow}
                className={`${seg(scopeDock === d)} px-1.5`}
              >
                {d === "dock" ? "⤓" : d === "float" ? "⧉" : "↗"}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => writePref("elc-scope-hidden", "1")}
            title={x.scopeHide}
            aria-label={x.scopeHide}
            className="grid h-6 w-6 place-items-center rounded-lg border border-border text-foreground/70 hover:bg-soft-strong"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Channel settings, folded by default: the screen shows what each channel measures */}
      {scopeOpen && scopeChOpen && (
        <div className="@container shrink-0">
          <label className="mb-1 flex w-fit items-center gap-1.5 text-xs text-foreground/75" title={x.scopeFollowSelHelp}>
            <input type="checkbox" checked={scopeFollowSel} onChange={(e) => writePref("elc-scope-follow", e.target.checked ? "1" : "0")} />
            {x.scopeFollowSel}
          </label>
          <div className="grid gap-1.5 @min-[560px]:grid-cols-2 @min-[1100px]:grid-cols-4">
            {channels.map((c, k) => {
              const id = resolved[k].id;
              return (
                <div key={k} className="flex min-w-0 flex-col gap-1 rounded-lg border border-l-4 border-border bg-background/50 px-1.5 py-1 text-xs" style={{ borderLeftColor: CH_COLORS[k] }}>
                  <div className="flex min-w-0 items-center gap-1.5">
                    <label className="flex shrink-0 items-center gap-1 font-semibold" style={{ color: CH_TEXT[k] }}>
                      <input type="checkbox" checked={c.on} onChange={(e) => setChannels((cs) => cs.map((q, j) => (j === k ? { ...q, on: e.target.checked } : q)))} />
                      CH{k + 1}
                    </label>
                    <select
                      value={c.src}
                      onChange={(e) => setChannels((cs) => cs.map((q, j) => (j === k ? { ...q, src: e.target.value, on: e.target.value !== "" } : q)))}
                      aria-label={`CH${k + 1}`}
                      className="min-w-0 flex-1 rounded border border-border bg-panel px-1 py-0.5"
                    >
                      <option value="">{x.scopeNone}</option>
                      <option value="sel">{x.scopeFollow}</option>
                      {parts
                        .filter((p) => p.kind !== "wire")
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {names[p.id]} · {x.names[p.kind]}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="flex min-w-0 items-center gap-1">
                    <select
                      value={c.q}
                      onChange={(e) => setChannels((cs) => cs.map((q, j) => (j === k ? { ...q, q: e.target.value as "v" | "i" } : q)))}
                      aria-label={`CH${k + 1} ${x.scopeQuantity}`}
                      className="rounded border border-border bg-panel px-1 py-0.5"
                    >
                      <option value="v">{x.scopeVoltage}</option>
                      <option value="i">{x.scopeCurrent}</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setChannels((cs) => cs.map((q, j) => (j === k ? { ...q, ac: !q.ac } : q)))}
                      aria-pressed={!!c.ac}
                      title={x.scopeCoupling}
                      className={`rounded px-1.5 py-0.5 font-mono font-semibold ${c.ac ? "bg-accent text-white" : "border border-border hover:bg-soft-strong"}`}
                    >
                      {c.ac ? "AC" : "DC"}
                    </button>
                    <select
                      value={c.perDiv ?? ""}
                      onChange={(e) => setChannels((cs) => cs.map((q, j) => (j === k ? { ...q, perDiv: e.target.value ? Number(e.target.value) : null } : q)))}
                      aria-label={`CH${k + 1} ${x.scopeScale}`}
                      title={x.scopeScale}
                      className="rounded border border-border bg-panel px-1 py-0.5 font-mono"
                    >
                      <option value="">{x.scopeAutoScale}</option>
                      {PER_DIV[c.q].map((v) => (
                        <option key={v} value={v}>
                          {eng(v, c.q === "v" ? "V" : "A")}/div
                        </option>
                      ))}
                    </select>
                    {id ? (
                      <span className="min-w-0 truncate font-mono text-[11px] text-foreground/60" title={x.scopeWhere}>
                        {c.src === "sel" ? `${names[id]} ` : ""}
                        {where(id, c.q)}
                      </span>
                    ) : (
                      <span className="min-w-0 truncate text-[11px] text-foreground/50 italic">{c.src === "sel" && !scopeFollowSel ? x.scopeNoProbeOff : x.scopeNoProbe}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {scopeOpen && (
        <div className={floating ? "min-h-0 flex-1" : ""}>
          <Scope
            samples={frozen ?? trace}
            span={span}
            mode={scopeMode}
            trigger={trigger}
            trigSrc={trigSrc}
            slope={slope}
            noise={noise}
            size={scopeSize}
            fill={floating}
            view={scopeView}
            math={scopeMath}
            title={(exampleId ?? "circuit").replace(/[^a-z0-9-]/gi, "-")}
            onToggle={(ch) => setChannels((cs) => cs.map((q, j) => (j === ch - 1 ? { ...q, on: !q.on } : q)))}
            onAutoset={autoset}
            hidden={resolved.flatMap((c, k) => (!c.on && c.id ? [{ ch: k + 1, label: `${names[c.id] ?? ""} ${c.q === "v" ? "V" : "I"}`, color: CH_COLORS[k] }] : []))}
            traces={resolved
              .filter((c) => c.on && c.id)
              .map((c) => {
                const k = resolved.indexOf(c);
                return { ch: k + 1, label: `${names[c.id as string] ?? ""} ${c.q === "v" ? "V" : "I"}`, unit: c.q === "v" ? "V" : "A", color: CH_COLORS[k], ac: c.ac, perDiv: c.perDiv, where: where(c.id, c.q) };
              })}
            t={{
              empty: x.scopeEmpty,
              steady: x.scopeSteady,
              now: x.scopeNow,
              min: x.scopeMin,
              max: x.scopeMax,
              pp: x.scopePp,
              avg: x.scopeAvg,
              rms: x.scopeRms,
              freq: x.scopeFreq,
              cursor: x.scopeCursor,
              trigd: x.scopeTrigd,
              roll: x.scopeRoll,
              auto: x.scopeAuto,
              dc: x.scopeDc,
              markerHint: x.scopeMarkerHint,
              markerClear: x.scopeMarkerClear,
              autoset: x.scopeAutoset,
              autosetHelp: x.scopeAutosetHelp,
              toggle: x.scopeToggle,
              views: x.scopeViews,
              viewHelp: x.scopeViewHelp,
              xyNeed: x.scopeXyNeed,
              xyAxes: x.scopeXyAxes,
              math: x.scopeMath,
              maths: x.scopeMaths,
              mathHelp: x.scopeMathHelp,
              exportCsv: x.scopeExportCsv,
              exportPng: x.scopeExportPng,
              exportHelp: x.scopeExportHelp,
              phase: x.scopePhase,
              gain: x.scopeGain,
              duty: x.scopeDuty,
              rise: x.scopeRiseT,
              thd: x.scopeThd,
              vs: x.scopeVs,
            }}
          />
        </div>
      )}
    </section>
  );
  const speedLabel = `${speed >= 10 ? Math.round(speed) : speed >= 0.1 ? Number(speed.toFixed(2)) : Number(speed.toPrecision(2))}×`;

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div
        ref={rootRef}
        data-playground
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={`@container relative outline-none ${fullscreen ? "h-screen overflow-auto bg-background p-4 text-foreground" : ""}`}
      >
        {scopeDock === "float" && !scopeHidden && (
          <FloatingWindow
            title={x.scope}
            storageKey="elc-scope-window"
            container={fullscreen ? rootRef.current : typeof document === "undefined" ? null : document.body}
            onDock={() => placeScope("dock")}
            onPopout={() => placeScope("window")}
            t={{ dock: x.scopeDockHelp, popout: x.scopeWindowHelp, minimize: x.winMinimize, restore: x.winRestore, maximize: x.winMaximize, drag: x.winDrag, resize: x.winResize }}
          >
            {scopePanel}
          </FloatingWindow>
        )}
        {scopeDock === "window" && !scopeHidden && (
          <PopoutWindow
            title={`${x.scope} · ${x.title}`}
            onClose={() => placeScope("dock")}
            onBlocked={() => {
              placeScope("float");
              void dialogs.alert({ title: x.scopeWindow, body: x.scopeBlocked, ok: x.ok });
            }}
          >
            {scopePanel}
          </PopoutWindow>
        )}
        <ExampleGallery open={galleryOpen} onOpenChange={setGalleryOpen} onPick={loadExample} current={exampleId} locale={locale === "ro" ? "ro" : "en"} x={x} />
        {/* Toolbar */}
        <div className="mb-3 flex flex-wrap items-center gap-y-1 rounded-xl border border-border bg-panel/70 p-1 shadow-sm">
          <Group label={x.file}>
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              title={x.galleryHelp}
              className="flex h-8 items-center gap-1.5 rounded-md bg-accent/15 px-2.5 text-[13px] font-semibold text-foreground ring-1 ring-accent/50 transition hover:bg-accent/25"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
              </svg>
              {x.galleryOpen}
            </button>
            <select
              value=""
              onChange={(e) => e.target.value && loadExample(e.target.value as ExampleId)}
              className="h-8 max-w-[11rem] rounded-md bg-transparent px-1.5 text-[13px] font-medium focus:outline-none"
              aria-label={x.examples}
            >
              <option value="">{x.load}</option>
              {(Object.keys(EXAMPLE_GROUPS) as (keyof typeof EXAMPLE_GROUPS)[]).map((g) => (
                <optgroup key={g} label={x.exampleGroups[g]}>
                  {EXAMPLE_GROUPS[g].map((id) => (
                    <option key={id} value={id}>
                      {x.exampleNames[id]}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <TB icon="download" label={x.exportJson} kbd="Ctrl+S" onClick={exportCircuit} disabled={!parts.length} />
            <TB icon="upload" label={x.importJson} onClick={() => fileRef.current?.click()} />
            <TB icon="html" label={packing ? x.htmlBusy : x.html} hint={x.htmlHint} onClick={() => void downloadHtml()} disabled={!parts.length || packing} />
            <TB
              icon="clear"
              label={x.clear}
              onClick={async () => {
                if (parts.length && (await dialogs.confirm({ title: x.confirmClear, body: x.confirmClearBody, confirm: x.confirmClearYes, cancel: x.cancel, danger: true }))) {
                  commit([]);
                  setSelected(null);
                  setExampleId(null);
                  if (persist) localStorage.removeItem("elc-example");
                  setChannels(defaultChannels());
                }
              }}
            />
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void importCircuit(f);
                e.target.value = "";
              }}
            />
          </Group>
          <Group label={x.edit}>
            <TB icon="undo" label={x.undo} kbd="Ctrl+Z" onClick={undo} disabled={!past.length} />
            <TB icon="redo" label={x.redo} kbd="Ctrl+Y" onClick={redo} disabled={!future.length} />
            <TB icon="flip" label={x.flip} kbd="F" onClick={() => sel && flip(sel)} disabled={!sel || sel.kind === "wire" || isTransistor(sel.kind)} />
            <TB icon="trash" label={x.delete} kbd="Delete" onClick={() => sel && remove(sel.id)} disabled={!sel} />
          </Group>
          <Group label={x.simulation}>
            <TB icon={paused ? "play" : "pause"} label={paused ? x.play : x.pause} kbd="Space" onClick={() => setPaused((p) => !p)} tone={paused ? "primary" : undefined} />
            <TB icon="restart" label={x.restart} kbd="0" onClick={reset} />
            <div className="flex h-8 items-center gap-2 px-2 text-[13px]" title={`${x.slower} [ · ] ${x.faster}  ·  ÷10 { · } ×10`}>
              <span className="text-foreground/60">{x.speed}</span>
              <input
                type="range"
                min={SPEED_MIN}
                max={SPEED_MAX}
                step={0.01}
                value={Math.log10(speed)}
                onChange={(e) => setSpeed(Number(Math.pow(10, Number(e.target.value)).toPrecision(2)))}
                className="w-36 sm:w-48"
                aria-label={x.speed}
                aria-valuetext={speedLabel}
                list="speed-marks"
              />
              <datalist id="speed-marks">
                {SPEED_PRESETS.map((s) => (
                  <option key={s} value={Math.log10(s)} />
                ))}
              </datalist>
              <span className={`w-14 text-right font-mono text-xs ${speed === 1 ? "text-foreground/60" : "font-semibold text-accent-2"}`}>{speedLabel}</span>

            </div>
          </Group>
          <Group label={x.view}>
            <TB icon="currents" label={x.currents} kbd="Shift+C" active={showCurrents} onClick={() => setShowCurrents((v) => !v)} />
            <TB icon="voltages" label={x.voltages} kbd="H" active={voltages} onClick={() => setVoltages((v) => !v)} />
            <div className="flex h-8 items-center gap-1 px-1 text-[13px]" role="group" aria-label={x.dotsLabel} title={`${x.dotsHelp} (Shift+E)`}>
              <span className="text-foreground/60">{x.dotsLabel}</span>
              <div className="flex rounded-md border border-border p-0.5">
                {(["charges", "electrons", "both"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setElectrons(m)}
                    aria-pressed={electrons === m}
                    className={`flex items-center gap-1 rounded px-1.5 py-0.5 text-xs ${electrons === m ? "bg-accent/25 text-foreground ring-1 ring-accent/60" : "text-foreground/70 hover:bg-soft-strong"}`}
                  >
                    {m !== "electrons" && <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden />}
                    {m !== "charges" && <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden />}
                    {x.dots[m]}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex h-8 items-center gap-1.5 px-1.5 text-[13px]" title={x.animTitle}>
              <span className="text-foreground/60">{x.animLabel}</span>
              <select value={anim} onChange={(e) => setAnim(Number(e.target.value))} className="rounded border border-border bg-panel px-1 py-0.5 text-xs">
                {ANIM.map((a, k) => (
                  <option key={a} value={a}>
                    {x.animNames[k]}
                  </option>
                ))}
              </select>
            </label>
            <TB icon="grid" label={x.grid} kbd="G" active={showGrid} onClick={() => setShowGrid((v) => !v)} />
            <TB icon="nodes" label={x.nodes} kbd="Shift+N" active={showNodes} onClick={() => setShowNodes((v) => !v)} />
            <TB icon="scope" label={scopeHidden ? x.scopeShow : x.scopeHide} active={!scopeHidden} onClick={() => writePref("elc-scope-hidden", scopeHidden ? "0" : "1")} />
            <TB icon="scope" label={x.scopeFloatToggle} active={scopeDock !== "dock"} disabled={scopeHidden} onClick={() => placeScope(scopeDock === "dock" ? "float" : "dock")} />
            <div className="flex h-8 items-center gap-1 px-1 text-[13px]" role="group" aria-label={x.layoutLabel}>
              <span className="text-foreground/60">{x.layoutLabel}</span>
              <div className="flex rounded-md border border-border p-0.5">
                {(["work", "solve"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => chooseLayout(l)}
                    aria-pressed={layout === l}
                    title={x.layoutHelp[l]}
                    className={`rounded px-1.5 py-0.5 text-xs ${layout === l ? "bg-accent/25 text-foreground ring-1 ring-accent/60" : "text-foreground/70 hover:bg-soft-strong"}`}
                  >
                    {x.layouts[l]}
                  </button>
                ))}
              </div>
            </div>
            <TB icon="fullscreen" label={fullscreen ? x.exitFullscreen : x.fullscreen} kbd="Shift+F" active={fullscreen} onClick={toggleFullscreen} />
            <TB icon="keyboard" label={x.shortcuts} kbd="?" active={help} onClick={() => setHelp((h) => !h)} />
          </Group>
        </div>

        <div
          ref={gridRef}
          className="grid gap-3 @min-[900px]:grid-cols-[var(--pal)_minmax(0,1fr)] @min-[1180px]:grid-cols-[var(--pal)_minmax(0,1fr)_10px_var(--aside)] @min-[1180px]:gap-x-1.5"
          style={
            {
              "--pal": panels.palette ? "12.5rem" : "3.25rem",
              // In the solving layout the solution takes the same width as the board.
              "--aside": layout === "solve" ? (solveW ? `${solveW}px` : "minmax(0,1fr)") : `${asideW}px`,
            } as React.CSSProperties
          }
        >
          {/* Palette: full, or folded into a narrow strip of icons (each still a tool, with its name in the tooltip) */}
          {panels.palette ? (
            <nav className="grid grid-cols-1 gap-3 self-start rounded-xl border border-border bg-panel/60 p-2 sm:grid-cols-2 @min-[900px]:sticky @min-[900px]:top-16 @min-[900px]:block @min-[900px]:space-y-2.5" aria-label={x.groups.tools}>
              <div>
                <div className="mb-1 flex items-center justify-between px-1">
                  <p className="text-[10px] font-semibold tracking-wider text-foreground/45 uppercase">{x.groups.tools}</p>
                  <button
                    type="button"
                    onClick={() => togglePanel("palette", false)}
                    aria-label={x.paletteHide}
                    title={x.paletteHide}
                    className="hidden h-5 w-5 place-items-center rounded text-foreground/55 hover:bg-soft-strong hover:text-foreground @min-[900px]:grid"
                  >
                    «
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1 [&_button]:text-[10px]">
                  {toolButton("select", x.tools.select)}
                  {toolButton("wire", x.tools.wire)}
                  {toolButton("erase", x.tools.erase)}
                </div>
              </div>
              {PALETTE.map((g) => (
                <div key={g.group}>
                  <p className="mb-1 px-1 text-[10px] font-semibold tracking-wider text-foreground/45 uppercase">{x.groups[g.group]}</p>
                  <div className="grid grid-cols-3 gap-1 @min-[900px]:grid-cols-2">{g.kinds.map((k) => toolButton(k, x.names[k]))}</div>
                </div>
              ))}
            </nav>
          ) : (
            <nav className="flex flex-wrap gap-1 self-start rounded-xl border border-border bg-panel/60 p-1 @min-[900px]:sticky @min-[900px]:top-16 @min-[900px]:flex-col" aria-label={x.groups.tools}>
              <button
                type="button"
                onClick={() => togglePanel("palette", true)}
                aria-label={x.paletteShow}
                title={x.paletteShow}
                className="grid h-9 w-9 place-items-center rounded-lg text-foreground/60 hover:bg-soft-strong hover:text-foreground"
              >
                »
              </button>
              {(["select", "wire", "erase", ...PALETTE.flatMap((g) => g.kinds)] as Tool[]).map((t) => {
                const label = t === "select" || t === "wire" || t === "erase" ? x.tools[t] : x.names[t];
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTool(t)}
                    aria-pressed={tool === t}
                    aria-label={label}
                    title={KEY_OF[t] ? `${label} (${KEY_OF[t]})` : label}
                    className={`grid h-9 w-9 place-items-center rounded-lg transition [&_svg]:h-5 [&_svg]:w-5 ${tool === t ? "bg-accent text-white" : "text-foreground/80 hover:bg-soft-strong"}`}
                  >
                    <Icon name={t} />
                  </button>
                );
              })}
            </nav>
          )}

          {/* Board */}
          <div className="min-w-0">
            <div ref={boardRef} className="relative overflow-hidden rounded-xl border border-border bg-inset" style={{ height: boardHeight }}>
              <svg
                ref={svgRef}
                viewBox={`${view.x} ${view.y} ${view.w} ${view.w * aspect}`}
                className="block h-full w-full touch-none select-none"
                role="img"
                aria-label={x.aria}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={() => setHover(null)}
                onContextMenu={(e) => e.preventDefault()}
                style={{ cursor: pan.current ? "grabbing" : tool === "select" ? (hovered ? "pointer" : "grab") : tool === "erase" ? "not-allowed" : "crosshair" }}
              >
                {/* The edge of the board, visible when zoomed out. */}
                <defs>
                  <pattern id={`${uid}-grid`} width={CELL} height={CELL} patternUnits="userSpaceOnUse" x={MARGIN} y={MARGIN}>
                    <path d={`M${CELL},0 L0,0 L0,${CELL}`} fill="none" stroke="currentColor" strokeOpacity={0.055} strokeWidth={1} />
                  </pattern>
                </defs>
                <rect x={MARGIN / 3} y={MARGIN / 3} width={BOARD_W - (2 * MARGIN) / 3} height={BOARD_H - (2 * MARGIN) / 3} rx={14} fill="currentColor" fillOpacity={0.022} stroke="currentColor" strokeOpacity={0.15} strokeDasharray="6 6" />
                {showGrid && (
                  <g pointerEvents="none">
                    <rect x={MARGIN} y={MARGIN} width={(COLS - 1) * CELL} height={(ROWS - 1) * CELL} fill={`url(#${uid}-grid)`} />
                    <rect x={MARGIN} y={MARGIN} width={(COLS - 1) * CELL} height={(ROWS - 1) * CELL} fill="none" stroke="currentColor" strokeOpacity={0.055} />
                    {Array.from({ length: COLS * ROWS }, (_, i) => {
                      const [cx, cy] = px([i % COLS, Math.floor(i / COLS)]);
                      return <circle key={i} cx={cx} cy={cy} r={1.8} fill="currentColor" opacity={0.32} />;
                    })}
                  </g>
                )}
                {hover?.edge && tool !== "select" && (
                  <line
                    x1={px(hover.edge[0])[0]}
                    y1={px(hover.edge[0])[1]}
                    x2={px(hover.edge[1])[0]}
                    y2={px(hover.edge[1])[1]}
                    stroke={tool === "erase" ? "#f87171" : "#7c5cff"}
                    strokeWidth={14}
                    strokeLinecap="round"
                    opacity={0.3}
                  />
                )}
                {hover?.point && (
                  <circle cx={px(hover.point)[0]} cy={px(hover.point)[1]} r={tool === "wire" ? 8 : 28} fill="#7c5cff" opacity={0.25} />
                )}
                <BoardParts
                  parts={parts}
                  result={result}
                  labelResult={held}
                  rms={heldStats}
                  phases={phases}
                  broken={broken}
                  alerts={alerts}
                  electrons={electrons}
                  showCurrents={showCurrents}
                  voltages={voltages}
                  selected={selected}
                  probes={probes}
                  names={names}
                  tagNodes={!overlay}
                  nets={nets}
                  showNodes={showNodes && !overlay}
                  colorNets={!!overlay && method === "nodal"}
                  hideCharges={anim === 0}
                  underlay={overlay ? <OverlayUnder overlay={overlay} /> : null}
                  overlayArt={overlay ? <OverlayOver overlay={overlay} /> : null}
                  extraTags={overlay ? overlayTags(overlay, locale === "ro" ? "ro" : "en") : undefined}
                  extraObstacles={overlay ? overlayObstacles(overlay) : undefined}
                />
              </svg>
              {hovered && hoverReading && tool === "select" && hover && (
                <div
                  className="pointer-events-none absolute z-10 rounded-lg border border-border bg-panel/95 px-2.5 py-1.5 text-xs shadow-lg"
                  style={{ left: Math.min(hover.cx + 14, (boardRef.current?.clientWidth ?? 600) - 170), top: hover.cy + 14 }}
                >
                  <p className="font-semibold">
                    {names[hovered.id]} · {x.names[hovered.kind]}
                  </p>
                  <p className="font-mono text-foreground/75">
                    {eng(Math.abs(hoverReading.v), "V")} · {eng(Math.abs(hoverReading.i), "A")} · {eng(Math.abs(hoverReading.p), "W")}
                  </p>
                </div>
              )}
              {/* Zoom controls */}
              <div className="absolute right-2 bottom-2 z-10 flex items-center gap-0.5 rounded-lg border border-border bg-panel/90 p-0.5 text-xs shadow-lg backdrop-blur">
                <button type="button" onClick={() => zoomAt(1 / 1.25)} title={x.zoomOut} aria-label={x.zoomOut} className="grid h-7 w-7 place-items-center rounded-md text-base hover:bg-soft-strong">
                  −
                </button>
                <button type="button" onClick={() => setView(DEFAULT_VIEW)} title={x.zoomReset} className="h-7 min-w-12 rounded-md px-1.5 font-mono hover:bg-soft-strong">
                  {Math.round((VIEW_W / view.w) * 100)} %
                </button>
                <button type="button" onClick={() => zoomAt(1.25)} title={x.zoomIn} aria-label={x.zoomIn} className="grid h-7 w-7 place-items-center rounded-md text-base hover:bg-soft-strong">
                  +
                </button>
                <span className="mx-0.5 h-5 w-px bg-border" />
                <button type="button" onClick={fitView} title={x.zoomFit} className="h-7 rounded-md px-2 hover:bg-soft-strong">
                  ⤢ {x.zoomFitShort}
                </button>
                <button type="button" onClick={() => setView({ x: 0, y: 0, w: Math.max(BOARD_W, BOARD_H / aspect), h: 0 })} title={x.zoomAll} className="h-7 rounded-md px-2 hover:bg-soft-strong">
                  ▦ {x.zoomAllShort}
                </button>
              </div>
              <p className="pointer-events-none absolute bottom-2 left-3 text-[10px] text-foreground/40">{x.zoomHint}</p>
              {help && <HelpPanel x={x} onClose={() => setHelp(false)} />}
            </div>
            {/* Status bar */}
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-border bg-panel/60 px-3 py-1.5 text-xs">
              <span className="flex items-center gap-2" role="status">
                <span className={`h-2 w-2 rounded-full ${dot}`} />
                <span className={status.tone === "bad" ? "text-red-300" : status.tone === "warn" ? "text-amber-300" : "text-foreground/75"}>{status.text}</span>
              </span>
              <span className="ml-auto font-mono text-foreground/55">
                {x.time} {clock(time)} · {speedLabel}
              </span>
            </div>

            {/* Under the board: the oscilloscope, unless it is hidden or in a window of its own */}
            {scopeHidden ? (
              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-border bg-panel/40 px-3 py-2 text-xs text-foreground/65">
                <span>{x.scopeHiddenNote}</span>
                <button type="button" onClick={() => writePref("elc-scope-hidden", "0")} className="rounded-md border border-border px-2 py-0.5 font-semibold text-foreground/80 hover:bg-soft-strong">
                  {x.scopeShow}
                </button>
              </div>
            ) : scopeDock === "dock" ? (
              <div className="mt-3">{scopePanel}</div>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-border bg-panel/40 px-3 py-2 text-xs text-foreground/65">
                <span>{scopeDock === "float" ? x.scopeIsFloating : x.scopeIsWindow}</span>
                <button type="button" onClick={() => placeScope("dock")} className="rounded-md border border-border px-2 py-0.5 font-semibold text-foreground/80 hover:bg-soft-strong">
                  ⤓ {x.scopeDock}
                </button>
              </div>
            )}
          </div>

          {/* Drag handle between the board and the side panel */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label={x.resize}
            title={x.resize}
            tabIndex={0}
            onPointerDown={(e) => {
              resizing.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => resizing.current && resizeTo(e.clientX)}
            onPointerUp={() => (resizing.current = false)}
            onDoubleClick={() => {
              // Back to the default width of the current layout: half the space when solving, 400 px when building.
              if (layout === "solve") writePref("elc-solve-w", "");
              else {
                setAsideW(400);
                localStorage.removeItem("elc-aside");
              }
            }}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              const step = e.key === "ArrowLeft" ? 20 : -20;
              if (layout === "solve") {
                const now = solveW ?? Math.round(asideRef.current?.getBoundingClientRect().width ?? 600);
                writePref("elc-solve-w", String(Math.max(300, now + step)));
              } else setAsideW((w) => Math.max(300, Math.min(1000, w + step)));
            }}
            className="group hidden cursor-col-resize touch-none items-stretch justify-center @min-[1180px]:flex"
          >
            <span className="w-1 rounded-full bg-border transition group-hover:bg-accent group-active:bg-accent" />
          </div>

          {/* Right: tabs (about, inspector, solution, how it is found, circuit). One shows at a time, in a column as tall as
              the board, and its content scrolls inside, so whatever is read stays beside the circuit. */}
          <aside
            ref={asideRef}
            className={`flex min-h-0 flex-col gap-2 self-start @min-[900px]:col-span-2 @min-[1180px]:sticky @min-[1180px]:col-span-1 @min-[1180px]:h-(--aside-h) ${fullscreen ? "@min-[1180px]:top-2" : "@min-[1180px]:top-16"} max-h-[85vh] @min-[1180px]:max-h-none`}
            style={{ "--aside-h": `calc(${boardHeight} + 2.6rem)` } as React.CSSProperties}
          >
            <WarningsPanel issues={issues} parts={parts} names={names} broken={broken} x={x} locale={locale === "ro" ? "ro" : "en"} onPick={(id) => setSelected(id)} onApply={(id, code) => update(id, applyModel(partsRef.current.find((p) => p.id === id)!, code))} />
            <Tabs.Root value={asideTab} onValueChange={(v) => showTab(v as AsideTab)} className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-panel/60">
              <Tabs.List aria-label={x.sidePanels} className="flex shrink-0 flex-wrap gap-1 border-b border-border bg-background/30 p-1.5">
                {ASIDE_TABS.filter((t) => t !== "about" || hasAbout).map((t) => (
                  <Tabs.Trigger
                    key={t}
                    value={t}
                    className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold text-foreground/70 hover:bg-soft-strong hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:outline-none data-[state=active]:bg-accent data-[state=active]:text-white"
                  >
                    {x.tabs[t]}
                    {(t === "inspector" || t === "how") && sel && names[sel.id] && <span className="rounded bg-black/20 px-1 font-mono text-[10px]">{names[sel.id]}</span>}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              {hasAbout && exampleId && (
                <Tabs.Content value="about" className={TAB_BODY} tabIndex={0}>
                  {(() => {
                    const topo = circuitTopology(parts, nets);
                    const k = parts.filter((p) => p.kind !== "wire").length;
                    return (
                      <button
                        type="button"
                        onClick={() => showTab("summary")}
                        className="mb-3 flex w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-lg border border-accent-2/30 bg-accent-2/5 px-2.5 py-1.5 text-left text-xs hover:bg-accent-2/10"
                      >
                        <span className="font-mono font-semibold text-accent-2">
                          {x.aboutCircuit.replace("{n}", String(topo.nodes.length)).replace("{b}", String(topo.branches)).replace("{m}", String(topo.loops)).replace("{k}", String(k))}
                        </span>
                        <span className="ml-auto text-[11px] text-foreground/55">{x.aboutMore} →</span>
                      </button>
                    );
                  })()}
                  <ExampleAbout
                    info={exampleInfo(exampleId, locale === "ro" ? "ro" : "en")!}
                    title={x.exampleNames[exampleId]}
                    names={names}
                    selected={selected}
                    onPick={(id) => {
                      setTool("select");
                      setSelected(id);
                    }}
                    x={x}
                  />
                </Tabs.Content>
              )}

              <Tabs.Content value="inspector" className={TAB_BODY} tabIndex={0}>
              {sel ? (
                <Inspector
                  part={sel}
                  name={names[sel.id]}
                  result={held}
                  stats={heldStats?.get(sel.id)}
                  broken={broken.has(sel.id)}
                  pinned={pinned}
                  x={x}
                  onChange={(c) => update(sel.id, c)}
                  onFlip={() => flip(sel)}
                  onDelete={() => remove(sel.id)}
                  onRepair={() => repair(sel.id)}
                  onPin={() => pinToScope(sel.id)}
                />
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-foreground/60">{x.nothing}</p>
                  <div className="rounded-lg border border-border bg-background/40 p-2.5">
                    <p className="mb-1.5 text-xs font-semibold">{x.quickTitle}</p>
                    <ol className="space-y-1 text-xs text-foreground/70">
                      {x.quickSteps.map((s, k) => (
                        <li key={k} className="flex gap-2">
                          <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/20 text-[10px] font-bold text-accent">{k + 1}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-2.5 mb-1.5 text-[11px] text-foreground/55">{x.quickExamples}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(["lamp", "loaded-divider", "current-divider", "rc-phase", "rc-differentiator", "half-wave-filter", "rlc-series", "ce-amplifier"] as const).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => loadExample(id)}
                          className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-foreground/80 transition hover:border-accent hover:bg-accent/10 hover:text-foreground"
                        >
                          {x.exampleNames[id]}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setGalleryOpen(true)}
                      className="mt-2.5 w-full rounded-lg border border-accent/50 bg-accent/10 px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-accent/20"
                    >
                      ▦ {x.gallery} · {x.galleryCount.replace("{n}", String(EXAMPLES.length))} →
                    </button>
                  </div>
                </div>
              )}
              {tool !== "select" && tool !== "wire" && tool !== "erase" && (
                <div className="mt-3 rounded-lg border border-accent/40 bg-accent/5 p-2.5 text-xs">
                  <p className="font-semibold">{x.names[tool]}</p>
                  <p className="mt-0.5 text-foreground/70">{x.desc[tool]}</p>
                </div>
              )}
              </Tabs.Content>

              <Tabs.Content value="analysis" className={`${TAB_BODY} !pt-0`} tabIndex={0} aria-label={x.analysisSteps}>
                <Tabs.Root value={method} onValueChange={(v) => setMethod(v as Method)} className="space-y-2">
                  {/* The methods stay at the top while the steps scroll under them. */}
                  <div className="sticky top-0 z-10 -mx-3 space-y-1.5 border-b border-border bg-panel px-3 pt-2.5 pb-2">
                    <Tabs.List className="flex flex-wrap gap-1" aria-label={x.analysis}>
                      {(["nodal", "mesh", "thevenin", "norton", "superposition"] as const).map((m) => (
                        <Tabs.Trigger
                          key={m}
                          value={m}
                          title={x.methodHelp[m]}
                          className="rounded-md border border-border px-2 py-1 text-xs font-medium hover:bg-soft-strong focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:outline-none data-[state=active]:border-accent-2 data-[state=active]:bg-accent-2 data-[state=active]:text-[#0b1120]"
                        >
                          {x.methods[m]}
                        </Tabs.Trigger>
                      ))}
                    </Tabs.List>
                    {analysis?.overlay && !analysis.problem && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <label className="flex items-center gap-2 text-[11px] font-semibold text-accent-2" title={x.onBoardHelp}>
                          <input type="checkbox" checked={onBoard} onChange={(e) => setOnBoard(e.target.checked)} />
                          {x.onBoard}
                        </label>
                        {onBoard &&
                          (pickedStep !== null ? (
                            // A step is picked: only what it uses is on the circuit.
                            <span className="flex items-center gap-1.5 rounded-md bg-accent-2/15 px-2 py-0.5 text-[11px] text-accent-2">
                              {x.pickedOnly.replace("{k}", String(pickedStep + 1))}
                              <button type="button" onClick={() => setPicked(null)} className="rounded px-1 font-semibold underline hover:bg-accent-2/20">
                                {x.showAll}
                              </button>
                            </span>
                          ) : (
                            <span className="flex items-center gap-1" role="group" aria-label={x.layersLabel}>
                              {(["nodes", "currents", "meshes"] as const)
                                .filter((k) => k !== "meshes" || analysis.overlay!.meshes.length > 0)
                                .map((k) => (
                                  <button
                                    key={k}
                                    type="button"
                                    aria-pressed={layers[k]}
                                    onClick={() => setLayer(k, !layers[k])}
                                    className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium transition ${layers[k] ? "border-accent-2 bg-accent-2/15 text-accent-2" : "border-border text-foreground/50 hover:bg-soft-strong"}`}
                                  >
                                    {x.layers[k]}
                                  </button>
                                ))}
                            </span>
                          ))}
                        {sel && names[sel.id] && method !== "nodal" && method !== "mesh" && (
                          <span className="ml-auto text-[11px] font-normal text-foreground/60">{x.analysisFor.replace("{p}", names[sel.id])}</span>
                        )}
                      </div>
                    )}
                    {onBoard && analysis?.overlay && !analysis.problem && pickedStep === null && analysis.steps.some((s) => s.focus) && <p className="text-[10px] text-foreground/45">{x.pickHint}</p>}
                    {analysis && !analysis.problem && <FormulaSize size={formulaSize} x={x} />}
                  </div>
                  <Tabs.Content value={method} className="space-y-2 outline-none">
                    <p className="text-[11px] text-foreground/60">{x.methodHelp[method]}</p>
                    {onBoard && analysis?.overlay && !analysis.problem && <p className="rounded-lg bg-accent-2/5 px-2 py-1.5 text-[11px] text-foreground/70">{(method === "thevenin" || method === "norton") && sel && (sel.kind === "npn" || sel.kind === "nmos") ? x.legendQ : x.legend[method]}</p>}
                    {analysis?.problem ? (
                      <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-2.5 py-1.5 text-xs text-amber-200">{analysis.problem}</p>
                    ) : analysis ? (
                      <StepList steps={analysis.steps} columns={layout === "solve"} size={formulaSize} active={onBoard ? pickedStep : null} onPick={onBoard ? pickStep : undefined} pickLabel={x.pickStep} />
                    ) : null}
                  </Tabs.Content>
                </Tabs.Root>
              </Tabs.Content>

              <Tabs.Content value="how" className={TAB_BODY} tabIndex={0}>
                {sel && (
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-foreground/50">{x.heldNote}</p>
                    <FormulaSize size={formulaSize} x={x} />
                  </div>
                )}
                {sel ? <HowItIsFound part={sel} result={held} x={x} ctx={{ names, nets, parts }} size={formulaSize} /> : <p className="text-sm text-foreground/60">{x.howEmpty}</p>}
              </Tabs.Content>

              <Tabs.Content value="summary" className={`${TAB_BODY} @container`} tabIndex={0}>
                <CircuitDetails
                  parts={parts}
                  names={names}
                  nets={nets}
                  result={held}
                  x={x}
                  locale={locale === "ro" ? "ro" : "en"}
                  selected={selected}
                  onPick={(id) => {
                    setTool("select");
                    setSelected(id);
                  }}
                />
              </Tabs.Content>
            </Tabs.Root>
          </aside>
        </div>
      </div>
    </DemoFrame>
  );
}

type T = (typeof TXT)["en"];

/** The workshop's texts, for pages built from its parts (the solved exercise). */
export const usePlaygroundText = () => useText(TXT);

/** A value with its unit, with a decimal comma in Romanian. */
const fmtUnit = (v: number, unit: string, locale: "en" | "ro") => {
  const s = eng(Math.abs(v) < 1e-12 ? 0 : v, unit);
  return locale === "ro" ? s.replace(".", ",") : s;
};

/** The "Circuit" tab: the structure (nodes, branches, loops), the components, the power balance and every reading. */
export function CircuitDetails({
  parts,
  names,
  nets,
  result,
  x,
  locale,
  selected,
  onPick,
}: {
  parts: readonly BoardPart[];
  names: Record<string, string>;
  nets: Map<string, string>;
  result: SimResult | null;
  x: T;
  locale: "en" | "ro";
  selected: string | null;
  onPick: (id: string) => void;
}) {
  const topo = circuitTopology(parts, nets);
  const potentials = result ? nodePotentials(parts, nets, result.v) : undefined;
  const comps = parts.filter((p) => p.kind !== "wire");
  const byKind = new Map<Kind, BoardPart[]>();
  for (const p of comps) byKind.set(p.kind, [...(byKind.get(p.kind) ?? []), p]);
  let delivered = 0;
  let taken = 0;
  for (const p of parts) {
    const pw = result?.parts.get(p.id)?.p ?? 0;
    if (isSource(p.kind)) delivered -= pw;
    else taken += pw;
  }
  const c = topo.pieces;
  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));
  const chip = (id: string) => (
    <button
      key={id}
      type="button"
      onClick={() => onPick(id)}
      className={`rounded px-1.5 font-mono text-[11px] font-bold transition ${selected === id ? "bg-accent text-white" : "bg-accent/15 text-accent hover:bg-accent/30"}`}
    >
      {names[id]}
    </button>
  );
  const h = "mb-1.5 text-[10px] font-semibold tracking-wider text-foreground/50 uppercase";
  const stat = (label: string, value: number | string, hint?: string) => (
    <div className="rounded-lg bg-background/50 px-2.5 py-1.5" title={hint}>
      <div className="text-[10px] text-foreground/55">{label}</div>
      <div className="font-mono text-lg leading-tight font-semibold text-accent-2">{value}</div>
    </div>
  );
  return (
    <div className="space-y-4 text-xs">
      <section>
        <p className={h}>{x.topoTitle}</p>
        <div className="grid grid-cols-2 gap-1.5 @min-[1500px]:grid-cols-4">
          {stat(x.topoNodes, topo.nodes.length)}
          {stat(x.topoBranches, topo.branches)}
          {stat(x.topoLoops, topo.loops, fill(x.topoLoopsHow, { b: topo.branches, n: topo.nodes.length, c, m: topo.loops }))}
          {stat(x.topoPrincipal.split(" (")[0], topo.principal.length, x.topoPrincipal)}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {topo.nodes.map((n) => {
            const v = potentials?.get(n);
            return (
              <span key={n} className="rounded-full px-2 py-0.5 font-mono text-[11px] font-bold text-[#0b1020]" style={{ background: nodeColor(n) }}>
                {n === "N0" ? `${n} ⏚ 0 V` : v === undefined ? n : `${n} = ${fmtUnit(v, "V", locale)}`}
              </span>
            );
          })}
        </div>
        <p className="mt-2 text-foreground/70">
          <span className="font-semibold">{x.topoPrincipal}:</span> {topo.principal.length ? topo.principal.join(", ") : x.none}
        </p>
        <p className="mt-1 font-mono text-[11px] text-accent-2">{x.topoLoops}: {fill(x.topoLoopsHow, { b: topo.branches, n: topo.nodes.length, c, m: topo.loops })}</p>
        <p className="mt-1 text-foreground/70">{fill(x.topoEquations, { kcl: topo.kcl, kvl: topo.loops, c, b: topo.branches })}</p>
        {c > 1 && <p className="mt-1 text-amber-300">{fill(x.topoPieces, { c })}</p>}
        <p className="mt-1 text-[11px] text-foreground/50">{topo.shorted ? fill(x.topoNote, { s: topo.shorted }) : x.topoNoteClean}</p>
      </section>

      <section>
        <p className={h}>{x.partsCount.replace("{n}", String(comps.length)).replace("{w}", String(parts.length - comps.length))}</p>
        <ul className="space-y-1">
          {[...byKind].map(([kind, list]) => (
            <li key={kind} className="flex flex-wrap items-center gap-1">
              <span className="mr-1 text-foreground/75">
                {x.names[kind]} <span className="text-foreground/45">× {list.length}</span>
              </span>
              {list.map((p) => chip(p.id))}
            </li>
          ))}
        </ul>
      </section>

      {result && (
        <section>
          <p className={h}>{x.powerTitle}</p>
          <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5">
            <dt className="text-foreground/70">{x.powerDelivered}</dt>
            <dd className="text-right font-mono text-amber-300">{fmtUnit(delivered, "W", locale)}</dd>
            <dt className="text-foreground/70">{x.powerTaken}</dt>
            <dd className="text-right font-mono text-amber-300">{fmtUnit(taken, "W", locale)}</dd>
            <dt className="text-foreground/50">{x.powerStored}</dt>
            <dd className="text-right font-mono text-foreground/60">{fmtUnit(delivered - taken, "W", locale)}</dd>
          </dl>
        </section>
      )}

      {result && comps.length > 0 && (
        <section>
          <p className={h}>{x.tableTitle}</p>
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="text-left text-[10px] text-foreground/50">
                <th className="py-1 pr-2 font-semibold">{x.colPart}</th>
                <th className="py-1 pr-2 font-sans font-semibold">{x.colType}</th>
                <th className="py-1 pr-2 text-right font-semibold">{x.colV}</th>
                <th className="py-1 pr-2 text-right font-semibold">{x.colI}</th>
                <th className="py-1 text-right font-semibold">{x.colP}</th>
              </tr>
            </thead>
            <tbody>
              {comps.map((p) => {
                const r = result.parts.get(p.id);
                return (
                  <tr key={p.id} className={`border-t border-border/50 ${selected === p.id ? "bg-accent/10" : ""}`}>
                    <td className="py-1 pr-2">{chip(p.id)}</td>
                    <td className="py-1 pr-2 font-sans text-foreground/70">{x.names[p.kind]}</td>
                    <td className="py-1 pr-2 text-right">{r ? fmtUnit(Math.abs(r.v), "V", locale) : "–"}</td>
                    <td className="py-1 pr-2 text-right">{r ? fmtUnit(Math.abs(r.i), "A", locale) : "–"}</td>
                    <td className="py-1 text-right">{r ? fmtUnit(r.p, "W", locale) : "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

/** Every part above a rating, with what is wrong and, when the catalog has one, a part that would cope. */
function WarningsPanel({
  issues,
  parts,
  names,
  broken,
  x,
  locale,
  onPick,
  onApply,
}: {
  issues: Issue[];
  parts: readonly BoardPart[];
  names: Record<string, string>;
  broken: ReadonlySet<string>;
  x: T;
  locale: "en" | "ro";
  onPick: (id: string) => void;
  onApply: (id: string, code: string) => void;
}) {
  const burnt = parts.filter((p) => p.kind !== "fuse" && broken.has(p.id));
  if (!issues.length && !burnt.length) return null;
  const fmt = (v: number, u: string) => {
    const s = eng(v, u);
    return locale === "ro" ? s.replace(".", ",") : s;
  };
  const bad = issues.some((i) => i.level === "bad") || burnt.length > 0;
  return (
    <section className={`max-h-44 shrink-0 overflow-y-auto overscroll-contain rounded-xl border p-3 ${bad ? "border-red-400/50 bg-red-400/5" : "border-amber-400/50 bg-amber-400/5"}`} role="alert">
      <p className={`mb-2 text-[10px] font-semibold tracking-wider uppercase ${bad ? "text-red-300" : "text-amber-300"}`}>
        ⚠ {x.warnings} ({issues.length + burnt.length})
      </p>
      <ul className="space-y-1.5 text-xs">
        {burnt.map((p) => (
          <li key={`b-${p.id}`} className="rounded-md bg-red-400/10 px-2 py-1.5 text-red-200">
            <button type="button" onClick={() => onPick(p.id)} className="mr-1 rounded bg-red-400/25 px-1 font-mono font-bold">
              {names[p.id]}
            </button>
            {x.burnt}. {x.burnBad}
          </li>
        ))}
        {issues.map((i, k) => {
          const p = parts.find((q) => q.id === i.id);
          if (!p) return null;
          const fix = suggest(p, issues.filter((j) => j.id === i.id));
          const text = x.issue[i.kind].replace("{p}", "").replace("{v}", fmt(i.value, i.unit)).replace("{l}", fmt(i.limit, i.unit)).replace(/^:\s*/, "");
          return (
            <li key={k} className={`rounded-md px-2 py-1.5 ${i.level === "bad" ? "bg-red-400/10 text-red-200" : "bg-amber-400/10 text-amber-100"}`}>
              <button type="button" onClick={() => onPick(i.id)} className={`mr-1 rounded px-1 font-mono font-bold ${i.level === "bad" ? "bg-red-400/25" : "bg-amber-400/25"}`}>
                {names[i.id]}
              </button>
              {p.model && <span className="mr-1 font-mono text-[11px] opacity-70">[{p.model}]</span>}
              {text}
              {fix && fix.code !== p.model && (
                <button type="button" onClick={() => onApply(i.id, fix.code)} className="ml-1.5 rounded border border-emerald-400/50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-400/10">
                  ✓ {x.suggest.replace("{code}", fix.code)}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The code picker of a part and the ratings that come with it. */
function ModelPicker({ part: p, x, onChange }: { part: BoardPart; x: T; onChange: (c: Partial<BoardPart>) => void }) {
  const { locale } = useI18n();
  const list = catalogFor(p.kind);
  if (!list.length) return null;
  const lang = locale === "ro" ? "ro" : "en";
  const item = catalogItem(p.model);
  const rt = ratingsOf(p);
  const fmt = (v: number, u: string) => {
    const s = eng(v, u);
    return lang === "ro" ? s.replace(".", ",") : s;
  };
  const chips: string[] = [];
  if (rt.pmax) chips.push(`${x.rPmax} ${fmt(rt.pmax, "W")}`);
  if (rt.vmax) chips.push(`${x.rVmax} ${fmt(rt.vmax, "V")}`);
  if (rt.imax) chips.push(`${x.rImax} ${fmt(rt.imax, "A")}`);
  if (rt.vgsmax) chips.push(`${x.rVgs} ±${fmt(rt.vgsmax, "V")}`);
  if (p.bv) chips.push(`${x.rZener} ${fmt(p.bv, "V")}`);
  if (p.vf && (p.kind === "diode" || p.kind === "led")) chips.push(`${x.rVf} ${fmt(p.vf, "V")}`);
  if (p.vth) chips.push(`${x.rVth} ${fmt(p.vth, "V")}`);
  if (p.rint !== undefined) chips.push(`${x.rint} ${fmt(p.rint, "Ω")}`);
  if (rt.polarized) chips.push(x.rPolar);
  return (
    <div className="space-y-1.5 rounded-lg border border-border bg-background/40 p-2">
      <label className="flex flex-col gap-1 text-xs">
        <span className="text-foreground/70">{x.model}</span>
        <select
          value={p.model ?? ""}
          onChange={(e) => onChange(applyModel(p, e.target.value || null))}
          className="rounded border border-border bg-panel px-1.5 py-1 font-mono text-xs"
        >
          <option value="">{x.modelNone}</option>
          {list.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} · {c.desc[lang]}
            </option>
          ))}
        </select>
      </label>
      {item && <p className="text-[11px] text-foreground/60">{item.desc[lang]}</p>}
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-1">
          <span className="text-[10px] font-semibold tracking-wider text-foreground/45 uppercase">{x.ratings}</span>
          {chips.map((c) => (
            <span key={c} className="rounded bg-soft-strong px-1.5 py-0.5 font-mono text-[11px] text-foreground/80">
              {c}
            </span>
          ))}
        </div>
      )}
      {!p.model && <p className="text-[11px] text-foreground/45">{x.modelHint}</p>}
    </div>
  );
}

/** The settings of a signal generator: frequency, waveform, duty cycle, offset, and the message of AM and FM. */
function GeneratorControls({ part: p, x, onChange }: { part: BoardPart; x: T; onChange: (c: Partial<BoardPart>) => void }) {
  const { locale } = useI18n();
  const wave = p.wave ?? "sine";
  const f = p.freq ?? 1;
  const fmt = (v: number, u: string) => {
    const s = eng(v, u);
    return locale === "ro" ? s.replace(".", ",") : s;
  };
  const duty = p.duty ?? 0.5;
  const modF = p.modFreq ?? 1;
  const idx = p.modIndex ?? (wave === "fm" ? 5 : 0.5);
  const logSlider = (label: ReactNode, value: number, min: number, max: number, set: (v: number) => void) => (
    <Slider label={label} value={Math.log10(value)} min={Math.log10(min)} max={Math.log10(max)} step={0.01} onChange={(v) => set(Number(Math.pow(10, v).toPrecision(2)))} format={() => ""} />
  );
  return (
    <div className="space-y-2 rounded-lg border border-accent-2/30 bg-accent-2/5 p-2">
      <div className="flex flex-wrap items-center gap-1" role="group" aria-label={x.waveform}>
        <span className="mr-1 text-xs text-foreground/70">{x.waveform}</span>
        {WAVES.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => onChange({ wave: w, ...(w === "am" && p.modIndex === undefined ? { modIndex: 0.5 } : {}), ...(w === "fm" && (p.modIndex ?? 0) < 1 ? { modIndex: 5 } : {}) })}
            aria-pressed={wave === w}
            className={`rounded-md border px-1.5 py-0.5 text-xs ${wave === w ? "border-accent bg-accent text-white" : "border-border hover:bg-soft-strong"}`}
          >
            {x.waves[w]}
          </button>
        ))}
      </div>
      {logSlider(
        <span className="flex items-center gap-2">
          {wave === "am" || wave === "fm" ? x.carrier : x.frequency}
          <EngInput key={`${p.id}-f`} value={f} unit="Hz" min={FREQ.min} max={FREQ.max} onChange={(v) => onChange({ freq: v })} label={x.frequency} />
        </span>,
        f,
        FREQ.min,
        FREQ.max,
        (v) => onChange({ freq: v }),
      )}
      {(wave === "square" || wave === "pulse") && (
        <div>
          <Slider label={x.duty} value={Math.round(duty * 100)} min={1} max={99} step={1} onChange={(v) => onChange({ duty: v / 100 })} format={(v) => `${v} %`} />
          <p className="text-[11px] text-foreground/60">
            {x.dutyNote
              .replace("{on}", fmt(duty / f, "s"))
              .replace("{T}", fmt(1 / f, "s"))
              .replace("{avg}", fmt(pwmAverage(p), "V"))}
          </p>
        </div>
      )}
      {(wave === "am" || wave === "fm") && (
        <>
          {logSlider(
            <span className="flex items-center gap-2">
              {x.modFreq}
              <EngInput key={`${p.id}-mf`} value={modF} unit="Hz" min={FREQ.min} max={FREQ.max} onChange={(v) => onChange({ modFreq: v })} label={x.modFreq} />
            </span>,
            modF,
            FREQ.min,
            FREQ.max,
            (v) => onChange({ modFreq: v }),
          )}
          {wave === "am" ? (
            <div>
              <Slider label={x.amDepth} value={idx} min={0} max={1.5} step={0.05} onChange={(v) => onChange({ modIndex: v })} format={(v) => `${Math.round(v * 100)} %`} />
              <p className={`text-[11px] ${idx > 1 ? "text-amber-300" : "text-foreground/60"}`}>
                {x.amNote.replace("{lo}", fmt(p.value * Math.max(0, 1 - idx), "V")).replace("{hi}", fmt(p.value * (1 + idx), "V"))}
              </p>
            </div>
          ) : (
            <div>
              <Slider label={x.fmIndex} value={idx} min={0} max={20} step={0.5} onChange={(v) => onChange({ modIndex: v })} format={(v) => v.toFixed(1)} />
              <p className="text-[11px] text-foreground/60">
                {x.fmNote
                  .replace("{lo}", fmt(Math.max(0, f - idx * modF), "Hz"))
                  .replace("{hi}", fmt(f + idx * modF, "Hz"))
                  .replace("{df}", fmt(idx * modF, "Hz"))
                  .replace("{bw}", fmt(2 * (idx * modF + modF), "Hz"))}
              </p>
            </div>
          )}
        </>
      )}
      <Slider label={x.offset} value={p.offset ?? 0} min={-24} max={24} step={0.5} onChange={(v) => onChange({ offset: v })} format={(v) => fmt(v, "V")} />
      {topFrequency(p) > 0.4 * FREQ.max && <p className="text-[11px] text-amber-300">f ≈ {fmt(topFrequency(p), "Hz")}</p>}
    </div>
  );
}

function Inspector({
  part: p,
  name,
  result,
  broken,
  pinned,
  x,
  onChange,
  onFlip,
  onDelete,
  onRepair,
  onPin,
  stats,
}: {
  part: BoardPart;
  name?: string;
  result: SimResult | null;
  /** In an AC circuit: the RMS values, extremes and average power over whole periods. */
  stats?: PartStats;
  broken: boolean;
  pinned: boolean;
  x: T;
  onChange: (c: Partial<BoardPart>) => void;
  onFlip: () => void;
  onDelete: () => void;
  onRepair: () => void;
  onPin: () => void;
}) {
  const r = result?.parts.get(p.id);
  const spec = VALUE[p.kind];
  const rows: [string, string, boolean?][] = [];
  // In an AC circuit the instantaneous values change too fast to read: show the RMS values, the range and the
  // average power over whole periods instead (transistors keep their bias values, which hardly move).
  const ac = stats && p.kind !== "npn" && p.kind !== "nmos" && p.kind !== "wire" ? stats : undefined;
  if (ac) {
    const range = (lo: number, hi: number, u: string) => `${eng(lo, u)} … ${eng(hi, u)}`;
    const vRows: [string, string, boolean?][] = [
      [x.rmsV, eng(ac.vRms, "V")],
      [x.rangeV, range(ac.vMin, ac.vMax, "V")],
    ];
    const iRows: [string, string, boolean?][] = [
      [x.rmsI, eng(ac.iRms, "A")],
      [x.rangeI, range(ac.iMin, ac.iMax, "A")],
    ];
    if (p.kind === "ammeter") rows.push(...iRows);
    else if (p.kind === "voltmeter") rows.push(...vRows);
    else if (p.kind === "battery" || p.kind === "ac" || p.kind === "isrc") rows.push(...vRows, ...iRows, [x.avgPDelivered, eng(-ac.pAvg, "W")]);
    else if (p.kind === "resistor") {
      const pmax = ratingsOf(p).pmax ?? RESISTOR_RATING;
      rows.push(...vRows, ...iRows, [x.avgP, eng(ac.pAvg, "W"), ac.pAvg > pmax], [x.rating, `${Math.round((100 * ac.pAvg) / pmax)} %`, ac.pAvg > pmax]);
    } else if (p.kind === "led") {
      const imax = ratingsOf(p).imax ?? LED_MAX;
      const peak = Math.max(Math.abs(ac.iMin), Math.abs(ac.iMax));
      rows.push(...vRows, ...iRows, [x.avgP, eng(ac.pAvg, "W")], [x.rating, `${Math.round((100 * peak) / imax)} %`, peak > imax]);
    } else rows.push(...vRows, ...iRows, [x.avgP, eng(ac.pAvg, "W")]);
  } else if (r) {
    const av = Math.abs(r.v);
    const ai = Math.abs(r.i);
    switch (p.kind) {
      case "npn":
        rows.push([x.ib, eng(r.terms?.[0] ?? 0, "A")], [x.ic, eng(r.terms?.[1] ?? 0, "A")]);
        rows.push([x.gain, Math.abs(r.terms?.[0] ?? 0) > 1e-9 ? ((r.terms?.[1] ?? 0) / (r.terms?.[0] ?? 1)).toFixed(0) : "–"], ["VCE", eng(r.v, "V")]);
        rows.push([x.power, eng(r.p, "W")]);
        break;
      case "nmos": {
        const [g, , s] = terminals(p).map(keyOf);
        rows.push([x.vgs, eng((result?.v.get(g) ?? 0) - (result?.v.get(s) ?? 0), "V")], [x.id, eng(r.i, "A")], ["VDS", eng(r.v, "V")], [x.power, eng(r.p, "W")]);
        break;
      }
      case "battery":
      case "ac":
        rows.push([x.voltage, eng(av, "V")], [x.current, eng(ai, "A"), ai > SHORT_CURRENT], [x.delivered, eng(-r.p, "W")]);
        break;
      case "isrc":
        rows.push([x.current, eng(ai, "A")], [x.voltage, eng(av, "V"), av > 100], [x.delivered, eng(-r.p, "W")]);
        break;
      case "ammeter":
        rows.push([x.current, eng(r.i, "A")]);
        break;
      case "voltmeter":
        rows.push([x.voltage, eng(r.v, "V")]);
        break;
      case "capacitor":
        rows.push([x.voltage, eng(av, "V")], [x.current, eng(ai, "A")], [x.energy, eng(0.5 * p.value * r.v * r.v, "J")]);
        break;
      case "inductor":
        rows.push([x.current, eng(ai, "A")], [x.voltage, eng(av, "V")], [x.energy, eng(0.5 * p.value * r.i * r.i, "J")]);
        break;
      case "led": {
        const imax = ratingsOf(p).imax ?? LED_MAX;
        rows.push([x.voltage, eng(av, "V")], [x.current, eng(ai, "A"), ai > imax], [x.power, eng(Math.abs(r.p), "W")], [x.rating, `${Math.round((100 * ai) / imax)} %`, ai > imax]);
        break;
      }
      case "fuse":
        rows.push([x.current, eng(ai, "A")], [x.rating, `${Math.round((100 * ai) / p.value)} %`, ai > 0.8 * p.value]);
        break;
      case "resistor": {
        const pmax = ratingsOf(p).pmax ?? RESISTOR_RATING;
        rows.push([x.voltage, eng(av, "V")], [x.current, eng(ai, "A")], [x.power, eng(Math.abs(r.p), "W"), r.p > pmax], [x.rating, `${Math.round((100 * Math.abs(r.p)) / pmax)} %`, r.p > pmax]);
        break;
      }
      default:
        rows.push([x.voltage, eng(av, "V")], [x.current, eng(ai, "A")], [x.power, eng(Math.abs(r.p), "W")]);
    }
  }
  const btn = "flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-2.5 py-1.5 text-xs font-medium hover:bg-soft-strong";
  return (
    <div className="space-y-3">
      <div>
        <p className="text-[10px] font-semibold tracking-wider text-accent-2 uppercase">{x.classOf[classOf(p.kind)]}</p>
        <p className="text-base leading-tight font-semibold">
          {name ? `${name} · ` : ""}
          {x.names[p.kind]}
          {broken && <span className="ml-2 rounded bg-red-400/15 px-1.5 py-0.5 text-[11px] text-red-300">{p.kind === "fuse" ? x.blown : x.burnt}</span>}
        </p>
        <p className="mt-1 text-xs text-foreground/65">{x.desc[p.kind]}</p>
      </div>
      {spec && (!p.model || catalogItem(p.model)?.keepValue) && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="text-foreground/75">{x.value[p.kind]}</span>
            {p.kind === "npn" ? (
              <span className="font-mono text-accent-2">{p.value}</span>
            ) : (
              <EngInput key={`${p.id}-v`} value={p.value} unit={spec.unit} min={spec.min} max={spec.max} onChange={(v) => onChange({ value: v })} label={x.value[p.kind] ?? ""} />
            )}
          </div>
          <input
            type="range"
            aria-label={x.value[p.kind]}
            min={spec.log ? Math.log10(spec.min) : spec.min}
            max={spec.log ? Math.log10(spec.max) : p.kind === "npn" ? 500 : 48}
            step={spec.log ? 0.01 : p.kind === "npn" ? 10 : 0.5}
            value={spec.log ? Math.log10(p.value) : Math.min(p.value, p.kind === "npn" ? 500 : 48)}
            onChange={(e) => {
              const v = Number(e.target.value);
              onChange({ value: spec.log ? Number(Math.pow(10, v).toPrecision(2)) : v });
            }}
            className="w-full"
          />
          {p.kind !== "npn" && <p className="text-[11px] text-foreground/45">{x.typeHint}</p>}
        </div>
      )}
      {p.kind === "ac" && <GeneratorControls part={p} x={x} onChange={onChange} />}
      <ModelPicker part={p} x={x} onChange={onChange} />
      {p.kind === "led" && (
        <div className="flex flex-wrap items-center gap-1.5 text-sm">
          <span className="text-foreground/70">{x.color}</span>
          {(Object.keys(LED_COLORS) as LedColor[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onChange({ led: c })}
              aria-pressed={p.led === c}
              title={x.colors[c]}
              className={`h-6 w-6 rounded-full border-2 ${p.led === c ? "border-foreground" : "border-transparent"}`}
              style={{ background: LED_COLORS[c].glow }}
            >
              <span className="sr-only">{x.colors[c]}</span>
            </button>
          ))}
        </div>
      )}
      {ac && <p className="text-[11px] text-foreground/55">{ac.periods === 1 ? x.acNote1 : x.acNote.replaceAll("{n}", String(ac.periods))}</p>}
      {rows.length > 0 && (
        <dl className="grid grid-cols-2 gap-1.5 text-sm">
          {rows.map(([label, value, warn]) => (
            <div key={label} className="rounded-md bg-background/50 px-2 py-1.5">
              <dt className="text-[11px] text-foreground/55">{label}</dt>
              <dd className={`font-mono text-[13px] ${warn ? "text-red-300" : "text-amber-300"}`}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-wrap gap-1.5">
        {(p.kind === "switch" || p.kind === "button") && (
          <button type="button" onClick={() => onChange({ closed: !p.closed })} className="rounded-md bg-accent px-2.5 py-1.5 text-xs font-medium text-white hover:brightness-110">
            {x.toggle}
          </button>
        )}
        {p.kind !== "wire" && !isTransistor(p.kind) && (
          <button type="button" onClick={onFlip} className={btn}>
            <Icon name="flip" />
            {x.flip}
          </button>
        )}
        {p.kind !== "wire" && (
          <button type="button" onClick={onPin} className={`${btn} ${pinned ? "border-emerald-400/60 text-emerald-300" : ""}`}>
            <Icon name="pin" />
            {pinned ? x.unpin : x.pin}
          </button>
        )}
        {broken && (
          <button type="button" onClick={onRepair} className={`${btn} border-emerald-400/50 text-emerald-300`}>
            {x.repair}
          </button>
        )}
        <button type="button" onClick={onDelete} className={`${btn} border-red-400/40 text-red-300`}>
          <Icon name="trash" />
          {x.delete}
        </button>
      </div>
    </div>
  );
}

/** The slider that sets the font size of the worked solutions, with A− and A+ buttons at its ends. */
function FormulaSize({ size, x }: { size: number; x: T }) {
  const set = (v: number) => writePref("elc-formula-size", String(Math.max(9, Math.min(20, v))));
  const btn = "grid h-6 w-6 shrink-0 place-items-center rounded-md border border-border font-semibold text-foreground/75 hover:bg-soft-strong disabled:opacity-40";
  return (
    <div className="flex items-center gap-1.5 text-[11px] text-foreground/65">
      <span className="whitespace-nowrap">{x.formulaSize}</span>
      <button type="button" className={`${btn} text-[10px]`} onClick={() => set(size - 1)} disabled={size <= 9} aria-label={x.formulaSmaller} title={x.formulaSmaller}>
        A−
      </button>
      <input type="range" min={9} max={20} step={1} value={size} onChange={(e) => set(Number(e.target.value))} aria-label={x.formulaSize} className="w-36 min-w-0 shrink" />
      <button type="button" className={`${btn} text-[13px]`} onClick={() => set(size + 1)} disabled={size >= 20} aria-label={x.formulaLarger} title={x.formulaLarger}>
        A+
      </button>
      <span className="w-9 text-right font-mono">{size} px</span>
    </div>
  );
}

/** The formulas behind the readings, with this circuit's numbers. */
function HowItIsFound({ part: p, result, x, ctx, size }: { part: BoardPart; result: SimResult | null; x: T; ctx: Context; size: number }) {
  const { locale } = useI18n();
  const steps = explain(p, result?.parts.get(p.id), result, locale, ctx);
  if (!steps.length) return null;
  return (
    <div>
      <StepList steps={steps} columns size={size} />
      {p.kind !== "wire" && <p className="mt-2 text-[11px] text-foreground/55">{x.howNote}</p>}
    </div>
  );
}

/** The keyboard shortcuts, drawn over the board. The close button takes the focus, so Esc and Tab work at once. */
function HelpPanel({ x, onClose }: { x: T; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => before?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="absolute inset-0 z-20 overflow-auto bg-background/92 p-5 backdrop-blur-sm" role="dialog" aria-modal="false" aria-labelledby={titleId}>
      <div className="mb-3 flex items-center justify-between">
        <h2 id={titleId} className="text-lg font-semibold">{x.help.title}</h2>
        <button ref={closeRef} type="button" onClick={onClose} className="rounded-md border border-border px-2.5 py-1 text-sm hover:bg-soft-strong">
          {x.help.close} <Kbd>Esc</Kbd>
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {x.help.groups.map((g) => (
          <div key={g.title}>
            <p className="mb-1.5 text-[11px] font-semibold tracking-wider text-accent-2 uppercase">{g.title}</p>
            <dl className="space-y-1 text-sm">
              {g.rows.map(([k, label]) => (
                <div key={k} className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-1">
                  <dt className="text-foreground/75">{label}</dt>
                  <dd className="shrink-0">
                    <Kbd>{k}</Kbd>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-foreground/55">{x.help.note}</p>
    </div>
  );
}

/** The name of a workshop example in the given language (for links to the workshop from lessons). */
export function exampleTitle(id: ExampleId, locale: "en" | "ro") {
  return TXT[locale].exampleNames[id];
}
