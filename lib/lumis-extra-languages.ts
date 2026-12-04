import type { Language, LanguageBundle } from "@lumis-sh/lumis/languages";

const lazy = (id: string, aliases: string[], load: () => Promise<{ default: Language }>) =>
  Object.assign(() => load().then((module) => module.default), { id, aliases });

// wasm-bundle-full leaves these out to fit its Wasm store cap
// (leandrocp/lumis#1968; 0.2.1 took haskell, latex, nushell, objc, ocaml, perl,
// qmljs and vhdl back in #2055). Pass them next to the bundle so snippets in
// these languages keep highlighting. Lazy loaders, like the bundle's own: Lumis
// compiles a parser passed as a plain language when the highlighter is created.
// systemverilog stays out on purpose: its parser is too big.
export const extraLanguages: LanguageBundle = {
  arduino: lazy("arduino", [], () => import("@lumis-sh/wasm-arduino")),
  d: lazy("d", [], () => import("@lumis-sh/wasm-d")),
  fortran: lazy("fortran", [], () => import("@lumis-sh/wasm-fortran")),
  fsharp: lazy("fsharp", ["f#"], () => import("@lumis-sh/wasm-fsharp")),
  julia: lazy("julia", [], () => import("@lumis-sh/wasm-julia")),
  lean: lazy("lean", ["lean4"], () => import("@lumis-sh/wasm-lean")),
  nim: lazy("nim", [], () => import("@lumis-sh/wasm-nim")),
  ocaml_interface: lazy("ocaml_interface", [], () => import("@lumis-sh/wasm-ocaml_interface")),
  tlaplus: lazy("tlaplus", ["tla", "tla+", "pluscal"], () => import("@lumis-sh/wasm-tlaplus")),
};

// Each id matches its parser package name.
export const extraLanguagePackages = Object.keys(extraLanguages).map(
  (id) => `@lumis-sh/wasm-${id}`,
);
