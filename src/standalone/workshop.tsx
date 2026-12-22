// A circuit saved as a solved exercise ("HTML exercise" in the workshop). scripts/build-standalone.mjs bundles this
// file with React and the solving code into public/standalone/workshop.js; the saved page carries that code, the
// site's styles and the circuit (in the #elc-data element), and opens without a server or the internet.
import { createRoot } from "react-dom/client";
import type { Snapshot } from "@/components/demos/CircuitPlayground";
import { ExerciseSheet } from "@/components/demos/ExerciseSheet";
import type { PageData } from "@/components/circuit/standalone-html";
import { ConfirmProvider } from "@/components/ui/Modal";
import { I18nProvider } from "@/i18n/client";
import { en } from "@/i18n/dictionaries/en";
import { ro } from "@/i18n/dictionaries/ro";

const data = JSON.parse(document.getElementById("elc-data")?.textContent ?? "{}") as PageData;
const locale = data.locale === "ro" ? "ro" : "en";

createRoot(document.getElementById("elc-root")!).render(
  <I18nProvider locale={locale} dict={locale === "ro" ? ro : en}>
    <ConfirmProvider>
      <ExerciseSheet snapshot={data.snapshot as Snapshot} saved={data.saved} />
    </ConfirmProvider>
  </I18nProvider>,
);
