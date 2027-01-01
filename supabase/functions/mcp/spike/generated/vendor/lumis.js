/* eslint-disable -- Generated third-party code; see vendor-licenses.txt and vendor-manifest.json. */

import { n as __esmMin, r as __toESM, t as __commonJSMin } from "./rolldown-runtime-QN87gb9p.js";

// node_modules/pathe/dist/shared/pathe.M-eThtNZ.mjs
function normalizeWindowsPath(input = "") {
  if (!input) return input;
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
var _DRIVE_LETTER_START_RE, basename;
function init_pathe_M_eThtNZ() {
  return (init_pathe_M_eThtNZ = __esmMin(() => {
    _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
    basename = function (p, extension) {
      const segments = normalizeWindowsPath(p).split("/");
      let lastSegment = "";
      for (let i = segments.length - 1; i >= 0; i--) {
        const val = segments[i];
        if (val) {
          lastSegment = val;
          break;
        }
      }
      return extension && lastSegment.endsWith(extension)
        ? lastSegment.slice(0, -extension.length)
        : lastSegment;
    };
  }))();
}

// node_modules/@lumis-sh/lumis/dist/chunk-6EZ4U4JR.js
function normalize(value) {
  return value
    .replaceAll(/^\p{White_Space}+|\p{White_Space}+$/gu, "")
    .replaceAll(/[A-Z]/gu, (character) => character.toLowerCase());
}
function escapeRegex(value) {
  return value.replaceAll(/[|\\{}()[\]^$+?.]/gu, "\\$&");
}
function globToRegExp(glob) {
  return new RegExp(`^${escapeRegex(glob).replaceAll("*", ".*")}$`, "u");
}
function idMatchingGlob(candidate) {
  return GLOB_REGEXES.find((matcher) => matcher.regex.test(candidate))?.id;
}
function languageIdForFilename(path) {
  const name = basename(normalize(path));
  if (name.length === 0) return void 0;
  return idMatchingGlob(name);
}
function parseLanguageHint(language) {
  if (language == null) return void 0;
  const normalized = normalize(language);
  if (normalized.length === 0) return PLAINTEXT_LANG_ID;
  const direct = EXACT_LANGUAGE_MAP[normalized];
  if (direct) return direct;
  const byFileName = languageIdForFilename(normalized);
  if (byFileName) return byFileName;
  const extension = normalized.startsWith(".") ? normalized.slice(1) : normalized;
  if (extension.length > 0) return idMatchingGlob(`*.${extension}`);
}
function fromEmacsModeHeader(source) {
  const lines = source.split(/\r?\n/u).slice(0, 2);
  for (const line of lines) {
    const modeMatch = line.match(/-\*-.*?mode: *([a-zA-Z0-9_+-]+).*-\*-/u);
    const shorthandMatch = line.match(/-\*-(.+)-\*-/u);
    const rawMode = modeMatch?.[1] ?? shorthandMatch?.[1];
    if (rawMode == null) continue;
    const language = EMACS_MODE_MAP[normalize(rawMode)];
    if (language) return language;
  }
}
function normalizeShebangCommand(command) {
  return basename(command)
    .toLowerCase()
    .replace(/\d+(?:\.\d+)*$/u, "");
}
function fromShebang(source) {
  const command = (source.split("\n", 1)[0] ?? "")
    .replace(/\r$/u, "")
    .match(/^#![ \t]*(?:\/usr\/bin\/env[ \t]+(?:(?:-S|--split-string)[ \t]+)?)?([^ \t]+)/u)?.[1];
  if (!command) return void 0;
  return SHEBANG_MAP[normalizeShebangCommand(command)];
}
function trimStartWhiteSpace(source) {
  return source.replace(/^\p{White_Space}+/u, "");
}
function looksLikeHtml(source) {
  return trimStartWhiteSpace(source).toLowerCase().startsWith("<!doctype html");
}
function looksLikeXml(source) {
  return trimStartWhiteSpace(source).toLowerCase().startsWith("<?xml");
}
function looksLikeObjc(language, source) {
  if (language == null || !basename(language).toLowerCase().endsWith(".h")) return false;
  return source
    .split(/\r?\n/u)
    .slice(0, 100)
    .some((line) =>
      ["#import", "@interface", "@protocol"].some((keyword) => line.startsWith(keyword)),
    );
}
function guessLanguage(language, source = "") {
  const explicit = parseLanguageHint(language);
  if (explicit) return explicit;
  const content = source.startsWith("﻿") ? source.slice(1) : source;
  const emacsMode = fromEmacsModeHeader(content);
  if (emacsMode) return emacsMode;
  const shebang = fromShebang(content);
  if (shebang) return shebang;
  if (looksLikeHtml(content)) return "html";
  if (looksLikeXml(content)) return "xml";
  if (looksLikeObjc(language, content)) return "objc";
  return PLAINTEXT_LANG_ID;
}
function normalizeLanguageName(value) {
  return value.replaceAll(/[A-Z]/gu, (character) => character.toLowerCase());
}
function cloneLanguageInfo(language) {
  return {
    ...language,
    aliases: [...language.aliases],
    extensions: [...language.extensions],
    globs: [...language.globs],
    emacsModes: [...language.emacsModes],
    shebangs: [...language.shebangs],
  };
}
var EXACT_LANGUAGE_MAP,
  EMACS_MODE_MAP,
  SHEBANG_MAP,
  GLOB_MATCHERS,
  PLAINTEXT_LANG_ID,
  DEFAULT_MATCH_LIMIT,
  MAX_MATCH_LIMIT,
  DEFAULT_TIME_LIMIT,
  GLOB_REGEXES,
  LANGUAGES;
function init_chunk_6EZ4U4JR() {
  return (init_chunk_6EZ4U4JR = __esmMin(() => {
    init_pathe_M_eThtNZ();
    EXACT_LANGUAGE_MAP = {
      angular: "angular",
      arduino: "arduino",
      asm: "asm",
      assembly: "asm",
      astro: "astro",
      bash: "bash",
      console: "bash",
      sh: "bash",
      "sh-session": "bash",
      shell: "bash",
      "shell-session": "bash",
      terminal: "bash",
      bend: "bend",
      bicep: "bicep",
      c: "c",
      caddy: "caddy",
      carve: "carve",
      clojure: "clojure",
      cmake: "cmake",
      comment: "comment",
      commonlisp: "commonlisp",
      cl: "commonlisp",
      cpp: "cpp",
      "c++": "cpp",
      csharp: "csharp",
      "c#": "csharp",
      css: "css",
      csv: "csv",
      d: "d",
      dart: "dart",
      flutter: "dart",
      diff: "diff",
      dockerfile: "dockerfile",
      docker: "dockerfile",
      dot: "dot",
      editorconfig: "editorconfig",
      eex: "eex",
      leex: "eex",
      ejs: "ejs",
      elixir: "elixir",
      elm: "elm",
      erb: "erb",
      erlang: "erlang",
      "erl-sh": "erlang",
      "erlang-repl": "erlang",
      fish: "fish",
      fortran: "fortran",
      fsharp: "fsharp",
      "f#": "fsharp",
      gitattributes: "gitattributes",
      gitignore: "gitignore",
      gleam: "gleam",
      glimmer: "glimmer",
      ember: "glimmer",
      handlebars: "glimmer",
      glsl: "glsl",
      go: "go",
      golang: "go",
      graphql: "graphql",
      gql: "graphql",
      groovy: "groovy",
      haskell: "haskell",
      hcl: "hcl",
      heex: "heex",
      html: "html",
      htmldjango: "htmldjango",
      django: "htmldjango",
      http: "http",
      hurl: "hurl",
      iex: "iex",
      ini: "ini",
      java: "java",
      javadoc: "javadoc",
      javascript: "javascript",
      js: "javascript",
      jsx: "javascript",
      jinja: "jinja",
      jinja2: "jinja",
      jinja_inline: "jinja_inline",
      jq: "jq",
      json: "json",
      jsonc: "json",
      jsonld: "json",
      json5: "json5",
      julia: "julia",
      just: "just",
      kdl: "kdl",
      kotlin: "kotlin",
      latex: "latex",
      tex: "latex",
      lean: "lean",
      lean4: "lean",
      liquid: "liquid",
      llvm: "llvm",
      lua: "lua",
      luadoc: "luadoc",
      make: "make",
      man: "man",
      manpage: "man",
      markdown: "markdown",
      markdown_inline: "markdown_inline",
      matlab: "matlab",
      mdx: "mdx",
      mermaid: "mermaid",
      nginx: "nginx",
      nim: "nim",
      nix: "nix",
      nushell: "nushell",
      nu: "nushell",
      objc: "objc",
      "objective-c": "objc",
      ocaml: "ocaml",
      ocaml_interface: "ocaml_interface",
      pascal: "pascal",
      perl: "perl",
      php: "php",
      plaintext: "plaintext",
      text: "plaintext",
      txt: "plaintext",
      plain: "plaintext",
      powershell: "powershell",
      pwsh: "powershell",
      prisma: "prisma",
      protobuf: "protobuf",
      puppet: "puppet",
      python: "python",
      python3: "python",
      qmljs: "qmljs",
      qml: "qmljs",
      r: "r",
      racket: "racket",
      regex: "regex",
      rst: "rst",
      restructuredtext: "rst",
      ruby: "ruby",
      rust: "rust",
      scala: "scala",
      scheme: "scheme",
      scss: "scss",
      slim: "slim",
      solidity: "solidity",
      sql: "sql",
      psql: "sql",
      surface: "surface",
      svelte: "svelte",
      swift: "swift",
      systemverilog: "systemverilog",
      verilog: "systemverilog",
      tcl: "tcl",
      terraform: "terraform",
      tlaplus: "tlaplus",
      tla: "tlaplus",
      "tla+": "tlaplus",
      pluscal: "tlaplus",
      toml: "toml",
      toon: "toon",
      tsx: "tsx",
      typescript: "typescript",
      ts: "typescript",
      typst: "typst",
      vhdl: "vhdl",
      vim: "vim",
      viml: "vim",
      vimscript: "vim",
      vue: "vue",
      wat: "wat",
      wasm: "wat",
      webassembly: "wat",
      wgsl: "wgsl",
      xml: "xml",
      yaml: "yaml",
      zig: "zig",
      zsh: "zsh",
    };
    EMACS_MODE_MAP = {
      sh: "bash",
      c: "c",
      clojure: "clojure",
      lisp: "commonlisp",
      "c++": "cpp",
      csharp: "csharp",
      css: "css",
      csv: "csv",
      elixir: "elixir",
      elm: "elm",
      fsharp: "fsharp",
      gleam: "gleam",
      go: "go",
      groovy: "groovy",
      haskell: "haskell",
      hcl: "hcl",
      html: "html",
      django: "htmldjango",
      java: "java",
      js: "javascript",
      js2: "javascript",
      julia: "julia",
      lean: "lean",
      lean4: "lean",
      nix: "nix",
      objc: "objc",
      tuareg: "ocaml",
      perl: "perl",
      fundamental: "plaintext",
      text: "plaintext",
      python: "python",
      ruby: "ruby",
      rust: "rust",
      scala: "scala",
      scss: "scss",
      slim: "slim",
      sql: "sql",
      surface: "surface",
      swift: "swift",
      tla: "tlaplus",
      "tla+": "tlaplus",
      toml: "toml",
      tsx: "tsx",
      typescript: "typescript",
      nxml: "xml",
      yaml: "yaml",
      zig: "zig",
    };
    SHEBANG_MAP = {
      ash: "bash",
      bash: "bash",
      dash: "bash",
      ksh: "bash",
      mksh: "bash",
      pdksh: "bash",
      rc: "bash",
      sh: "bash",
      tcc: "c",
      lisp: "commonlisp",
      sbcl: "commonlisp",
      ccl: "commonlisp",
      clisp: "commonlisp",
      ecl: "commonlisp",
      elixir: "elixir",
      groovy: "groovy",
      runghc: "haskell",
      runhaskell: "haskell",
      runhugs: "haskell",
      node: "javascript",
      bun: "javascript",
      nu: "nushell",
      ocaml: "ocaml",
      ocamlrun: "ocaml",
      ocamlscript: "ocaml",
      perl: "perl",
      python: "python",
      rscript: "r",
      racket: "racket",
      ruby: "ruby",
      macruby: "ruby",
      rake: "ruby",
      jruby: "ruby",
      rbx: "ruby",
      guile: "scheme",
      scheme: "scheme",
      swift: "swift",
      tclsh: "tcl",
      wish: "tcl",
      deno: "typescript",
      "ts-node": "typescript",
      zsh: "zsh",
    };
    GLOB_MATCHERS = [
      {
        id: "angular",
        glob: "*.angular",
      },
      {
        id: "angular",
        glob: "component.html",
      },
      {
        id: "arduino",
        glob: "*.ino",
      },
      {
        id: "arduino",
        glob: "*.pde",
      },
      {
        id: "asm",
        glob: "*.s",
      },
      {
        id: "asm",
        glob: "*.asm",
      },
      {
        id: "asm",
        glob: "*.assembly",
      },
      {
        id: "astro",
        glob: "*.astro",
      },
      {
        id: "bash",
        glob: "*.bash",
      },
      {
        id: "bash",
        glob: "*.bats",
      },
      {
        id: "bash",
        glob: "*.cgi",
      },
      {
        id: "bash",
        glob: "*.command",
      },
      {
        id: "bash",
        glob: "*.env",
      },
      {
        id: "bash",
        glob: "*.fcgi",
      },
      {
        id: "bash",
        glob: "*.ksh",
      },
      {
        id: "bash",
        glob: "*.sh",
      },
      {
        id: "bash",
        glob: "*.sh.in",
      },
      {
        id: "bash",
        glob: "*.tool",
      },
      {
        id: "bash",
        glob: ".bash_aliases",
      },
      {
        id: "bash",
        glob: ".bash_history",
      },
      {
        id: "bash",
        glob: ".bash_logout",
      },
      {
        id: "bash",
        glob: ".bash_profile",
      },
      {
        id: "bash",
        glob: ".bashrc",
      },
      {
        id: "bash",
        glob: ".cshrc",
      },
      {
        id: "bash",
        glob: ".env",
      },
      {
        id: "bash",
        glob: ".env.example",
      },
      {
        id: "bash",
        glob: ".flaskenv",
      },
      {
        id: "bash",
        glob: ".kshrc",
      },
      {
        id: "bash",
        glob: ".login",
      },
      {
        id: "bash",
        glob: ".profile",
      },
      {
        id: "bash",
        glob: "9fs",
      },
      {
        id: "bash",
        glob: "pkgbuild",
      },
      {
        id: "bash",
        glob: "bash_aliases",
      },
      {
        id: "bash",
        glob: "bash_logout",
      },
      {
        id: "bash",
        glob: "bash_profile",
      },
      {
        id: "bash",
        glob: "bashrc",
      },
      {
        id: "bash",
        glob: "cshrc",
      },
      {
        id: "bash",
        glob: "ebuild",
      },
      {
        id: "bash",
        glob: "eclass",
      },
      {
        id: "bash",
        glob: "gradlew",
      },
      {
        id: "bash",
        glob: "kshrc",
      },
      {
        id: "bash",
        glob: "login",
      },
      {
        id: "bash",
        glob: "man",
      },
      {
        id: "bash",
        glob: "profile",
      },
      {
        id: "bend",
        glob: "*.bend",
      },
      {
        id: "bicep",
        glob: "*.bicep",
      },
      {
        id: "bicep",
        glob: "*.bicepparam",
      },
      {
        id: "c",
        glob: "*.c",
      },
      {
        id: "caddy",
        glob: "caddyfile",
      },
      {
        id: "caddy",
        glob: "caddyfile",
      },
      {
        id: "carve",
        glob: "*.crv",
      },
      {
        id: "clojure",
        glob: "*.bb",
      },
      {
        id: "clojure",
        glob: "*.boot",
      },
      {
        id: "clojure",
        glob: "*.clj",
      },
      {
        id: "clojure",
        glob: "*.cljc",
      },
      {
        id: "clojure",
        glob: "*.clje",
      },
      {
        id: "clojure",
        glob: "*.cljs",
      },
      {
        id: "clojure",
        glob: "*.cljx",
      },
      {
        id: "clojure",
        glob: "*.edn",
      },
      {
        id: "clojure",
        glob: "*.joke",
      },
      {
        id: "clojure",
        glob: "*.joker",
      },
      {
        id: "cmake",
        glob: "*.cmake",
      },
      {
        id: "cmake",
        glob: "*.cmake.in",
      },
      {
        id: "cmake",
        glob: "cmakelists.txt",
      },
      {
        id: "commonlisp",
        glob: "*.lisp",
      },
      {
        id: "commonlisp",
        glob: "*.lsp",
      },
      {
        id: "commonlisp",
        glob: "*.asd",
      },
      {
        id: "cpp",
        glob: "*.cc",
      },
      {
        id: "cpp",
        glob: "*.cpp",
      },
      {
        id: "cpp",
        glob: "*.h",
      },
      {
        id: "cpp",
        glob: "*.hh",
      },
      {
        id: "cpp",
        glob: "*.hpp",
      },
      {
        id: "cpp",
        glob: "*.cxx",
      },
      {
        id: "cpp",
        glob: "*.cu",
      },
      {
        id: "cpp",
        glob: "*.hxx",
      },
      {
        id: "csharp",
        glob: "*.cs",
      },
      {
        id: "css",
        glob: "*.css",
      },
      {
        id: "csv",
        glob: "*.csv",
      },
      {
        id: "d",
        glob: "*.d",
      },
      {
        id: "dart",
        glob: "*.dart",
      },
      {
        id: "diff",
        glob: "*.diff",
      },
      {
        id: "dockerfile",
        glob: "dockerfile",
      },
      {
        id: "dockerfile",
        glob: "dockerfile",
      },
      {
        id: "dockerfile",
        glob: "docker",
      },
      {
        id: "dockerfile",
        glob: "containerfile",
      },
      {
        id: "dockerfile",
        glob: "container",
      },
      {
        id: "dockerfile",
        glob: "*.dockerfile",
      },
      {
        id: "dockerfile",
        glob: "*.docker",
      },
      {
        id: "dockerfile",
        glob: "*.container",
      },
      {
        id: "dot",
        glob: "*.dot",
      },
      {
        id: "dot",
        glob: "*.gv",
      },
      {
        id: "editorconfig",
        glob: ".editorconfig",
      },
      {
        id: "eex",
        glob: "*.eex",
      },
      {
        id: "ejs",
        glob: "*.ejs",
      },
      {
        id: "elixir",
        glob: "*.ex",
      },
      {
        id: "elixir",
        glob: "*.exs",
      },
      {
        id: "elm",
        glob: "*.elm",
      },
      {
        id: "erb",
        glob: "*.erb",
      },
      {
        id: "erlang",
        glob: "*.erl",
      },
      {
        id: "erlang",
        glob: "*.app",
      },
      {
        id: "erlang",
        glob: "*.app.src",
      },
      {
        id: "erlang",
        glob: "*.es",
      },
      {
        id: "erlang",
        glob: "*.escript",
      },
      {
        id: "erlang",
        glob: "*.hrl",
      },
      {
        id: "erlang",
        glob: "*.xrl",
      },
      {
        id: "erlang",
        glob: "*.yrl",
      },
      {
        id: "erlang",
        glob: "emakefile",
      },
      {
        id: "erlang",
        glob: "rebar.config",
      },
      {
        id: "fish",
        glob: "*.fish",
      },
      {
        id: "fortran",
        glob: "*.f",
      },
      {
        id: "fortran",
        glob: "*.f03",
      },
      {
        id: "fortran",
        glob: "*.f08",
      },
      {
        id: "fortran",
        glob: "*.f90",
      },
      {
        id: "fortran",
        glob: "*.f95",
      },
      {
        id: "fortran",
        glob: "*.for",
      },
      {
        id: "fortran",
        glob: "*.ftn",
      },
      {
        id: "fsharp",
        glob: "*.fs",
      },
      {
        id: "fsharp",
        glob: "*.fsx",
      },
      {
        id: "fsharp",
        glob: "*.fsi",
      },
      {
        id: "gitattributes",
        glob: ".gitattributes",
      },
      {
        id: "gitattributes",
        glob: "gitattributes",
      },
      {
        id: "gitignore",
        glob: ".gitignore",
      },
      {
        id: "gitignore",
        glob: ".ignore",
      },
      {
        id: "gitignore",
        glob: ".fdignore",
      },
      {
        id: "gitignore",
        glob: ".rgignore",
      },
      {
        id: "gleam",
        glob: "*.gleam",
      },
      {
        id: "glimmer",
        glob: "*.hbs",
      },
      {
        id: "glimmer",
        glob: "*.handlebars",
      },
      {
        id: "glimmer",
        glob: "*.html.handlebars",
      },
      {
        id: "glimmer",
        glob: "*.glimmer",
      },
      {
        id: "glsl",
        glob: "*.comp",
      },
      {
        id: "glsl",
        glob: "*.frag",
      },
      {
        id: "glsl",
        glob: "*.geom",
      },
      {
        id: "glsl",
        glob: "*.glsl",
      },
      {
        id: "glsl",
        glob: "*.tesc",
      },
      {
        id: "glsl",
        glob: "*.tese",
      },
      {
        id: "glsl",
        glob: "*.vert",
      },
      {
        id: "go",
        glob: "*.go",
      },
      {
        id: "graphql",
        glob: "*.graphql",
      },
      {
        id: "graphql",
        glob: "*.gql",
      },
      {
        id: "graphql",
        glob: "*.graphqls",
      },
      {
        id: "groovy",
        glob: "*.gradle",
      },
      {
        id: "groovy",
        glob: "*.groovy",
      },
      {
        id: "groovy",
        glob: "jenkinsfile",
      },
      {
        id: "haskell",
        glob: "*.hs",
      },
      {
        id: "haskell",
        glob: "*.hs-boot",
      },
      {
        id: "hcl",
        glob: "*.hcl",
      },
      {
        id: "hcl",
        glob: "*.nomad",
      },
      {
        id: "hcl",
        glob: "*.workflow",
      },
      {
        id: "heex",
        glob: "*.heex",
      },
      {
        id: "heex",
        glob: "*.neex",
      },
      {
        id: "html",
        glob: "*.html",
      },
      {
        id: "html",
        glob: "*.htm",
      },
      {
        id: "html",
        glob: "*.xhtml",
      },
      {
        id: "htmldjango",
        glob: "*.djhtml",
      },
      {
        id: "htmldjango",
        glob: "*.html.django",
      },
      {
        id: "http",
        glob: "*.http",
      },
      {
        id: "http",
        glob: "*.rest",
      },
      {
        id: "hurl",
        glob: "*.hurl",
      },
      {
        id: "iex",
        glob: "*.iex",
      },
      {
        id: "ini",
        glob: "*.ini",
      },
      {
        id: "ini",
        glob: "*.cfg",
      },
      {
        id: "ini",
        glob: "*.cnf",
      },
      {
        id: "ini",
        glob: ".gitmodules",
      },
      {
        id: "ini",
        glob: ".npmrc",
      },
      {
        id: "java",
        glob: "*.java",
      },
      {
        id: "javascript",
        glob: "*.cjs",
      },
      {
        id: "javascript",
        glob: "*.js",
      },
      {
        id: "javascript",
        glob: "*.mjs",
      },
      {
        id: "javascript",
        glob: "*.snap",
      },
      {
        id: "javascript",
        glob: "*.jsx",
      },
      {
        id: "jinja",
        glob: "*.j2",
      },
      {
        id: "jinja",
        glob: "*.jinja",
      },
      {
        id: "jinja",
        glob: "*.jinja2",
      },
      {
        id: "jq",
        glob: "*.jq",
      },
      {
        id: "json",
        glob: "*.json",
      },
      {
        id: "json",
        glob: "*.jsonc",
      },
      {
        id: "json",
        glob: "*.avsc",
      },
      {
        id: "json",
        glob: "*.geojson",
      },
      {
        id: "json",
        glob: "*.gltf",
      },
      {
        id: "json",
        glob: "*.har",
      },
      {
        id: "json",
        glob: "*.ice",
      },
      {
        id: "json",
        glob: "*.json-tmlanguage",
      },
      {
        id: "json",
        glob: "*.jsonl",
      },
      {
        id: "json",
        glob: "*.mcmeta",
      },
      {
        id: "json",
        glob: "*.tfstate",
      },
      {
        id: "json",
        glob: "*.tfstate.backup",
      },
      {
        id: "json",
        glob: "*.topojson",
      },
      {
        id: "json",
        glob: "*.webapp",
      },
      {
        id: "json",
        glob: "*.webmanifest",
      },
      {
        id: "json",
        glob: ".arcconfig",
      },
      {
        id: "json",
        glob: ".auto-changelog",
      },
      {
        id: "json",
        glob: ".c8rc",
      },
      {
        id: "json",
        glob: ".htmlhintrc",
      },
      {
        id: "json",
        glob: ".imgbotconfig",
      },
      {
        id: "json",
        glob: ".nycrc",
      },
      {
        id: "json",
        glob: ".tern-config",
      },
      {
        id: "json",
        glob: ".tern-project",
      },
      {
        id: "json",
        glob: ".watchmanconfig",
      },
      {
        id: "json",
        glob: "pipfile.lock",
      },
      {
        id: "json",
        glob: "composer.lock",
      },
      {
        id: "json",
        glob: "mcmod.info",
      },
      {
        id: "json",
        glob: "flake.lock",
      },
      {
        id: "json5",
        glob: "*.json5",
      },
      {
        id: "julia",
        glob: "*.jl",
      },
      {
        id: "just",
        glob: "*.just",
      },
      {
        id: "just",
        glob: ".just",
      },
      {
        id: "just",
        glob: ".justfile",
      },
      {
        id: "just",
        glob: ".justfile",
      },
      {
        id: "just",
        glob: ".justfile",
      },
      {
        id: "just",
        glob: "justfile",
      },
      {
        id: "just",
        glob: "justfile",
      },
      {
        id: "just",
        glob: "justfile",
      },
      {
        id: "kdl",
        glob: "*.kdl",
      },
      {
        id: "kotlin",
        glob: "*.kt",
      },
      {
        id: "kotlin",
        glob: "*.ktm",
      },
      {
        id: "kotlin",
        glob: "*.kts",
      },
      {
        id: "latex",
        glob: "*.aux",
      },
      {
        id: "latex",
        glob: "*.cls",
      },
      {
        id: "latex",
        glob: "*.sty",
      },
      {
        id: "latex",
        glob: "*.tex",
      },
      {
        id: "lean",
        glob: "*.lean",
      },
      {
        id: "liquid",
        glob: "*liquid",
      },
      {
        id: "llvm",
        glob: "*.llvm",
      },
      {
        id: "llvm",
        glob: "*.ll",
      },
      {
        id: "lua",
        glob: "*.lua",
      },
      {
        id: "make",
        glob: "*.mak",
      },
      {
        id: "make",
        glob: "*.d",
      },
      {
        id: "make",
        glob: "*.make",
      },
      {
        id: "make",
        glob: "*.makefile",
      },
      {
        id: "make",
        glob: "*.mk",
      },
      {
        id: "make",
        glob: "*.mkfile",
      },
      {
        id: "make",
        glob: "*.dsp",
      },
      {
        id: "make",
        glob: "bsdmakefile",
      },
      {
        id: "make",
        glob: "gnumakefile",
      },
      {
        id: "make",
        glob: "kbuild",
      },
      {
        id: "make",
        glob: "makefile",
      },
      {
        id: "make",
        glob: "makefile",
      },
      {
        id: "make",
        glob: "makefile.am",
      },
      {
        id: "make",
        glob: "makefile.boot",
      },
      {
        id: "make",
        glob: "makefile.frag",
      },
      {
        id: "make",
        glob: "makefile*.in",
      },
      {
        id: "make",
        glob: "makefile.inc",
      },
      {
        id: "make",
        glob: "makefile.wat",
      },
      {
        id: "make",
        glob: "makefile",
      },
      {
        id: "make",
        glob: "makefile.sco",
      },
      {
        id: "make",
        glob: "mkfile",
      },
      {
        id: "markdown",
        glob: "*.md",
      },
      {
        id: "markdown",
        glob: "*.markdown",
      },
      {
        id: "markdown",
        glob: "*.mdown",
      },
      {
        id: "markdown",
        glob: "*.mkd",
      },
      {
        id: "markdown",
        glob: ".md",
      },
      {
        id: "markdown",
        glob: "readme",
      },
      {
        id: "markdown",
        glob: "license",
      },
      {
        id: "matlab",
        glob: "*.m",
      },
      {
        id: "mdx",
        glob: "*.mdx",
      },
      {
        id: "mermaid",
        glob: "*.mmd",
      },
      {
        id: "mermaid",
        glob: "*.mermaid",
      },
      {
        id: "nginx",
        glob: "*.nginx",
      },
      {
        id: "nginx",
        glob: "nginx.conf",
      },
      {
        id: "nim",
        glob: "*.nim",
      },
      {
        id: "nim",
        glob: "*.nims",
      },
      {
        id: "nim",
        glob: "*.nimble",
      },
      {
        id: "nix",
        glob: "*.nix",
      },
      {
        id: "nushell",
        glob: "*.nu",
      },
      {
        id: "objc",
        glob: "*.m",
      },
      {
        id: "objc",
        glob: "*.objc",
      },
      {
        id: "ocaml",
        glob: "*.ml",
      },
      {
        id: "ocaml_interface",
        glob: "*.mli",
      },
      {
        id: "pascal",
        glob: "*.pas",
      },
      {
        id: "pascal",
        glob: "*.pp",
      },
      {
        id: "pascal",
        glob: "*.lpr",
      },
      {
        id: "pascal",
        glob: "*.dpr",
      },
      {
        id: "perl",
        glob: "*.pm",
      },
      {
        id: "perl",
        glob: "*.pl",
      },
      {
        id: "perl",
        glob: "*.t",
      },
      {
        id: "php",
        glob: "*.php",
      },
      {
        id: "php",
        glob: "*.phtml",
      },
      {
        id: "php",
        glob: "*.php3",
      },
      {
        id: "php",
        glob: "*.php4",
      },
      {
        id: "php",
        glob: "*.php5",
      },
      {
        id: "php",
        glob: "*.php7",
      },
      {
        id: "php",
        glob: "*.phps",
      },
      {
        id: "powershell",
        glob: "*.ps1",
      },
      {
        id: "powershell",
        glob: "*.psm1",
      },
      {
        id: "prisma",
        glob: "*.prisma",
      },
      {
        id: "protobuf",
        glob: "*.proto",
      },
      {
        id: "protobuf",
        glob: "*.protobuf",
      },
      {
        id: "protobuf",
        glob: "*.proto2",
      },
      {
        id: "protobuf",
        glob: "*.proto3",
      },
      {
        id: "puppet",
        glob: "*.pp",
      },
      {
        id: "puppet",
        glob: "puppetfile",
      },
      {
        id: "python",
        glob: "*.py",
      },
      {
        id: "python",
        glob: "*.py3",
      },
      {
        id: "python",
        glob: "*.pyi",
      },
      {
        id: "python",
        glob: "*.bzl",
      },
      {
        id: "python",
        glob: "targets",
      },
      {
        id: "python",
        glob: "buck",
      },
      {
        id: "python",
        glob: "deps",
      },
      {
        id: "qmljs",
        glob: "*.qml",
      },
      {
        id: "qmljs",
        glob: "*.qmljs",
      },
      {
        id: "qmljs",
        glob: "*.qmltypes",
      },
      {
        id: "r",
        glob: "*.r",
      },
      {
        id: "r",
        glob: "*.r",
      },
      {
        id: "r",
        glob: "*.rd",
      },
      {
        id: "r",
        glob: "*.rsx",
      },
      {
        id: "r",
        glob: ".rprofile",
      },
      {
        id: "r",
        glob: "expr-dist",
      },
      {
        id: "racket",
        glob: "*.rkt",
      },
      {
        id: "racket",
        glob: "*.rktd",
      },
      {
        id: "racket",
        glob: "*.rktl",
      },
      {
        id: "regex",
        glob: "*.regex",
      },
      {
        id: "rst",
        glob: "*.rst",
      },
      {
        id: "ruby",
        glob: "*.rb",
      },
      {
        id: "ruby",
        glob: "*.builder",
      },
      {
        id: "ruby",
        glob: "*.spec",
      },
      {
        id: "ruby",
        glob: "*.rake",
      },
      {
        id: "ruby",
        glob: "gemfile",
      },
      {
        id: "ruby",
        glob: "rakefile",
      },
      {
        id: "rust",
        glob: "*.rs",
      },
      {
        id: "scala",
        glob: "*.scala",
      },
      {
        id: "scala",
        glob: "*.sbt",
      },
      {
        id: "scala",
        glob: "*.sc",
      },
      {
        id: "scheme",
        glob: "*.scm",
      },
      {
        id: "scheme",
        glob: "*.sld",
      },
      {
        id: "scheme",
        glob: "*.ss",
      },
      {
        id: "scss",
        glob: "*.scss",
      },
      {
        id: "slim",
        glob: "*.slim",
      },
      {
        id: "solidity",
        glob: "*.sol",
      },
      {
        id: "sql",
        glob: "*.sql",
      },
      {
        id: "sql",
        glob: "*.pgsql",
      },
      {
        id: "surface",
        glob: "*.surface",
      },
      {
        id: "surface",
        glob: "*.sface",
      },
      {
        id: "svelte",
        glob: "*.svelte",
      },
      {
        id: "swift",
        glob: "*.swift",
      },
      {
        id: "systemverilog",
        glob: "*.sv",
      },
      {
        id: "systemverilog",
        glob: "*.svh",
      },
      {
        id: "tcl",
        glob: "*.itcl",
      },
      {
        id: "tcl",
        glob: "*.tcl",
      },
      {
        id: "tcl",
        glob: "*.tk",
      },
      {
        id: "terraform",
        glob: "*.tf",
      },
      {
        id: "terraform",
        glob: "*.tfvars",
      },
      {
        id: "terraform",
        glob: "*.tfvars.json",
      },
      {
        id: "tlaplus",
        glob: "*.tla",
      },
      {
        id: "toml",
        glob: "*.toml",
      },
      {
        id: "toml",
        glob: "cargo.lock",
      },
      {
        id: "toml",
        glob: "gopkg.lock",
      },
      {
        id: "toml",
        glob: "pipfile",
      },
      {
        id: "toml",
        glob: "pdm.lock",
      },
      {
        id: "toml",
        glob: "poetry.lock",
      },
      {
        id: "toml",
        glob: "uv.lock",
      },
      {
        id: "toon",
        glob: "*.toon",
      },
      {
        id: "tsx",
        glob: "*.tsx",
      },
      {
        id: "typescript",
        glob: "*.ts",
      },
      {
        id: "typescript",
        glob: "*.mts",
      },
      {
        id: "typescript",
        glob: "*.cts",
      },
      {
        id: "typst",
        glob: "*.typ",
      },
      {
        id: "typst",
        glob: "*.typst",
      },
      {
        id: "vhdl",
        glob: "*.vhd",
      },
      {
        id: "vhdl",
        glob: "*.vhdl",
      },
      {
        id: "vim",
        glob: "*.vim",
      },
      {
        id: "vim",
        glob: "*.viml",
      },
      {
        id: "vue",
        glob: "*.vue",
      },
      {
        id: "wat",
        glob: "*.wat",
      },
      {
        id: "wgsl",
        glob: "*.wgsl",
      },
      {
        id: "xml",
        glob: "*.ant",
      },
      {
        id: "xml",
        glob: "*.csproj",
      },
      {
        id: "xml",
        glob: "*.mjml",
      },
      {
        id: "xml",
        glob: "*.plist",
      },
      {
        id: "xml",
        glob: "*.resx",
      },
      {
        id: "xml",
        glob: "*.svg",
      },
      {
        id: "xml",
        glob: "*.ui",
      },
      {
        id: "xml",
        glob: "*.vbproj",
      },
      {
        id: "xml",
        glob: "*.xaml",
      },
      {
        id: "xml",
        glob: "*.xml",
      },
      {
        id: "xml",
        glob: "*.xsd",
      },
      {
        id: "xml",
        glob: "*.xsl",
      },
      {
        id: "xml",
        glob: "*.xslt",
      },
      {
        id: "xml",
        glob: "*.zcml",
      },
      {
        id: "xml",
        glob: "*.rng",
      },
      {
        id: "xml",
        glob: "app.config",
      },
      {
        id: "xml",
        glob: "nuget.config",
      },
      {
        id: "xml",
        glob: "packages.config",
      },
      {
        id: "xml",
        glob: ".classpath",
      },
      {
        id: "xml",
        glob: ".cproject",
      },
      {
        id: "xml",
        glob: ".project",
      },
      {
        id: "yaml",
        glob: "*.yaml",
      },
      {
        id: "yaml",
        glob: "*.yml",
      },
      {
        id: "zig",
        glob: "*.zig",
      },
      {
        id: "zsh",
        glob: "*.zsh",
      },
      {
        id: "zsh",
        glob: ".zshrc",
      },
      {
        id: "zsh",
        glob: ".zshenv",
      },
      {
        id: "zsh",
        glob: ".zprofile",
      },
      {
        id: "zsh",
        glob: ".zlogin",
      },
      {
        id: "zsh",
        glob: ".zlogout",
      },
      {
        id: "zsh",
        glob: "zshrc",
      },
      {
        id: "zsh",
        glob: "zshenv",
      },
      {
        id: "zsh",
        glob: "zprofile",
      },
      {
        id: "zsh",
        glob: "zlogin",
      },
      {
        id: "zsh",
        glob: "zlogout",
      },
    ];
    PLAINTEXT_LANG_ID = "plaintext";
    DEFAULT_MATCH_LIMIT = 8192;
    MAX_MATCH_LIMIT = 65536;
    DEFAULT_TIME_LIMIT = 5e3;
    GLOB_REGEXES = GLOB_MATCHERS.map(({ id, glob }) => ({
      id,
      regex: globToRegExp(glob),
    }));
    LANGUAGES = [
      {
        id: "angular",
        name: "Angular",
        parser: "angular",
        packageName: "@lumis-sh/wasm-angular",
        aliases: [],
        extensions: ["*.angular"],
        globs: ["*.angular", "component.html"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "arduino",
        name: "Arduino",
        parser: "arduino",
        packageName: "@lumis-sh/wasm-arduino",
        aliases: [],
        extensions: ["*.ino", "*.pde"],
        globs: ["*.ino", "*.pde"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "asm",
        name: "Assembly",
        parser: "asm",
        packageName: "@lumis-sh/wasm-asm",
        aliases: ["assembly"],
        extensions: ["*.s", "*.asm", "*.assembly"],
        globs: ["*.s", "*.asm", "*.assembly"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "astro",
        name: "Astro",
        parser: "astro",
        packageName: "@lumis-sh/wasm-astro",
        aliases: [],
        extensions: ["*.astro"],
        globs: ["*.astro"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "bash",
        name: "Bash",
        parser: "bash",
        packageName: "@lumis-sh/wasm-bash",
        aliases: ["console", "sh", "sh-session", "shell", "shell-session", "terminal"],
        extensions: [
          "*.bash",
          "*.bats",
          "*.cgi",
          "*.command",
          "*.env",
          "*.fcgi",
          "*.ksh",
          "*.sh",
          "*.sh.in",
          "*.tool",
        ],
        globs: [
          "*.bash",
          "*.bats",
          "*.cgi",
          "*.command",
          "*.env",
          "*.fcgi",
          "*.ksh",
          "*.sh",
          "*.sh.in",
          "*.tool",
          ".bash_aliases",
          ".bash_history",
          ".bash_logout",
          ".bash_profile",
          ".bashrc",
          ".cshrc",
          ".env",
          ".env.example",
          ".flaskenv",
          ".kshrc",
          ".login",
          ".profile",
          "9fs",
          "PKGBUILD",
          "bash_aliases",
          "bash_logout",
          "bash_profile",
          "bashrc",
          "cshrc",
          "ebuild",
          "eclass",
          "gradlew",
          "kshrc",
          "login",
          "man",
          "profile",
        ],
        emacsModes: ["sh"],
        shebangs: ["ash", "bash", "dash", "ksh", "mksh", "pdksh", "rc", "sh"],
      },
      {
        id: "bend",
        name: "Bend",
        parser: "bend",
        packageName: "@lumis-sh/wasm-bend",
        aliases: [],
        extensions: ["*.bend"],
        globs: ["*.bend"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "bicep",
        name: "Bicep",
        parser: "bicep",
        packageName: "@lumis-sh/wasm-bicep",
        aliases: [],
        extensions: ["*.bicep", "*.bicepparam"],
        globs: ["*.bicep", "*.bicepparam"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "c",
        name: "C",
        parser: "c",
        packageName: "@lumis-sh/wasm-c",
        aliases: [],
        extensions: ["*.c"],
        globs: ["*.c"],
        emacsModes: ["c"],
        shebangs: ["tcc"],
      },
      {
        id: "caddy",
        name: "Caddy",
        parser: "caddy",
        packageName: "@lumis-sh/wasm-caddy",
        aliases: [],
        extensions: [],
        globs: ["Caddyfile", "caddyfile"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "carve",
        name: "Carve",
        parser: "carve",
        packageName: "@lumis-sh/wasm-carve",
        aliases: [],
        extensions: ["*.crv"],
        globs: ["*.crv"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "clojure",
        name: "Clojure",
        parser: "clojure",
        packageName: "@lumis-sh/wasm-clojure",
        aliases: [],
        extensions: [
          "*.bb",
          "*.boot",
          "*.clj",
          "*.cljc",
          "*.clje",
          "*.cljs",
          "*.cljx",
          "*.edn",
          "*.joke",
          "*.joker",
        ],
        globs: [
          "*.bb",
          "*.boot",
          "*.clj",
          "*.cljc",
          "*.clje",
          "*.cljs",
          "*.cljx",
          "*.edn",
          "*.joke",
          "*.joker",
        ],
        emacsModes: ["clojure"],
        shebangs: [],
      },
      {
        id: "cmake",
        name: "CMake",
        parser: "cmake",
        packageName: "@lumis-sh/wasm-cmake",
        aliases: [],
        extensions: ["*.cmake", "*.cmake.in"],
        globs: ["*.cmake", "*.cmake.in", "CMakeLists.txt"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "comment",
        name: "Comment",
        parser: "comment",
        packageName: "@lumis-sh/wasm-comment",
        aliases: [],
        extensions: [],
        globs: [],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "commonlisp",
        name: "Common Lisp",
        parser: "commonlisp",
        packageName: "@lumis-sh/wasm-commonlisp",
        aliases: ["cl"],
        extensions: ["*.lisp", "*.lsp", "*.asd"],
        globs: ["*.lisp", "*.lsp", "*.asd"],
        emacsModes: ["lisp"],
        shebangs: ["lisp", "sbcl", "ccl", "clisp", "ecl"],
      },
      {
        id: "cpp",
        name: "C++",
        parser: "cpp",
        packageName: "@lumis-sh/wasm-cpp",
        aliases: ["c++"],
        extensions: ["*.cc", "*.cpp", "*.h", "*.hh", "*.hpp", "*.cxx", "*.cu", "*.hxx"],
        globs: ["*.cc", "*.cpp", "*.h", "*.hh", "*.hpp", "*.cxx", "*.cu", "*.hxx"],
        emacsModes: ["c++"],
        shebangs: [],
      },
      {
        id: "csharp",
        name: "C#",
        parser: "csharp",
        packageName: "@lumis-sh/wasm-csharp",
        aliases: ["c#"],
        extensions: ["*.cs"],
        globs: ["*.cs"],
        emacsModes: ["csharp"],
        shebangs: [],
      },
      {
        id: "css",
        name: "CSS",
        parser: "css",
        packageName: "@lumis-sh/wasm-css",
        aliases: [],
        extensions: ["*.css"],
        globs: ["*.css"],
        emacsModes: ["css"],
        shebangs: [],
      },
      {
        id: "csv",
        name: "CSV",
        parser: "csv",
        packageName: "@lumis-sh/wasm-csv",
        aliases: [],
        extensions: ["*.csv"],
        globs: ["*.csv"],
        emacsModes: ["csv"],
        shebangs: [],
      },
      {
        id: "d",
        name: "D",
        parser: "d",
        packageName: "@lumis-sh/wasm-d",
        aliases: [],
        extensions: ["*.d"],
        globs: ["*.d"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "dart",
        name: "Dart",
        parser: "dart",
        packageName: "@lumis-sh/wasm-dart",
        aliases: ["flutter"],
        extensions: ["*.dart"],
        globs: ["*.dart"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "diff",
        name: "Diff",
        parser: "diff",
        packageName: "@lumis-sh/wasm-diff",
        aliases: [],
        extensions: ["*.diff"],
        globs: ["*.diff"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "dockerfile",
        name: "Dockerfile",
        parser: "dockerfile",
        packageName: "@lumis-sh/wasm-dockerfile",
        aliases: ["docker"],
        extensions: ["*.dockerfile", "*.docker", "*.container"],
        globs: [
          "Dockerfile",
          "dockerfile",
          "docker",
          "Containerfile",
          "container",
          "*.dockerfile",
          "*.docker",
          "*.container",
        ],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "dot",
        name: "Dot",
        parser: "dot",
        packageName: "@lumis-sh/wasm-dot",
        aliases: [],
        extensions: ["*.dot", "*.gv"],
        globs: ["*.dot", "*.gv"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "editorconfig",
        name: "Editorconfig",
        parser: "editorconfig",
        packageName: "@lumis-sh/wasm-editorconfig",
        aliases: [],
        extensions: [],
        globs: [".editorconfig"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "eex",
        name: "Eex",
        parser: "eex",
        packageName: "@lumis-sh/wasm-eex",
        aliases: ["leex"],
        extensions: ["*.eex"],
        globs: ["*.eex"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "ejs",
        name: "EJS",
        parser: "embedded-template",
        packageName: "@lumis-sh/wasm-embedded-template",
        aliases: [],
        extensions: ["*.ejs"],
        globs: ["*.ejs"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "elixir",
        name: "Elixir",
        parser: "elixir",
        packageName: "@lumis-sh/wasm-elixir",
        aliases: [],
        extensions: ["*.ex", "*.exs"],
        globs: ["*.ex", "*.exs"],
        emacsModes: ["elixir"],
        shebangs: ["elixir"],
      },
      {
        id: "elm",
        name: "Elm",
        parser: "elm",
        packageName: "@lumis-sh/wasm-elm",
        aliases: [],
        extensions: ["*.elm"],
        globs: ["*.elm"],
        emacsModes: ["elm"],
        shebangs: [],
      },
      {
        id: "erb",
        name: "ERB",
        parser: "embedded-template",
        packageName: "@lumis-sh/wasm-embedded-template",
        aliases: [],
        extensions: ["*.erb"],
        globs: ["*.erb"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "erlang",
        name: "Erlang",
        parser: "erlang",
        packageName: "@lumis-sh/wasm-erlang",
        aliases: ["erl-sh", "erlang-repl"],
        extensions: ["*.erl", "*.app", "*.app.src", "*.es", "*.escript", "*.hrl", "*.xrl", "*.yrl"],
        globs: [
          "*.erl",
          "*.app",
          "*.app.src",
          "*.es",
          "*.escript",
          "*.hrl",
          "*.xrl",
          "*.yrl",
          "Emakefile",
          "rebar.config",
        ],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "fish",
        name: "Fish",
        parser: "fish",
        packageName: "@lumis-sh/wasm-fish",
        aliases: [],
        extensions: ["*.fish"],
        globs: ["*.fish"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "fortran",
        name: "Fortran",
        parser: "fortran",
        packageName: "@lumis-sh/wasm-fortran",
        aliases: [],
        extensions: ["*.f", "*.f03", "*.f08", "*.f90", "*.f95", "*.for", "*.ftn"],
        globs: ["*.f", "*.f03", "*.f08", "*.f90", "*.f95", "*.for", "*.ftn"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "fsharp",
        name: "F#",
        parser: "fsharp",
        packageName: "@lumis-sh/wasm-fsharp",
        aliases: ["f#"],
        extensions: ["*.fs", "*.fsx", "*.fsi"],
        globs: ["*.fs", "*.fsx", "*.fsi"],
        emacsModes: ["fsharp"],
        shebangs: [],
      },
      {
        id: "gitattributes",
        name: "Git Attributes",
        parser: "gitattributes",
        packageName: "@lumis-sh/wasm-gitattributes",
        aliases: [],
        extensions: [],
        globs: [".gitattributes", "gitattributes"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "gitignore",
        name: "Git Ignore",
        parser: "gitignore",
        packageName: "@lumis-sh/wasm-gitignore",
        aliases: [],
        extensions: [],
        globs: [".gitignore", ".ignore", ".fdignore", ".rgignore"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "gleam",
        name: "Gleam",
        parser: "gleam",
        packageName: "@lumis-sh/wasm-gleam",
        aliases: [],
        extensions: ["*.gleam"],
        globs: ["*.gleam"],
        emacsModes: ["gleam"],
        shebangs: [],
      },
      {
        id: "glimmer",
        name: "Glimmer",
        parser: "glimmer",
        packageName: "@lumis-sh/wasm-glimmer",
        aliases: ["ember", "handlebars"],
        extensions: ["*.hbs", "*.handlebars", "*.html.handlebars", "*.glimmer"],
        globs: ["*.hbs", "*.handlebars", "*.html.handlebars", "*.glimmer"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "glsl",
        name: "GLSL",
        parser: "glsl",
        packageName: "@lumis-sh/wasm-glsl",
        aliases: [],
        extensions: ["*.comp", "*.frag", "*.geom", "*.glsl", "*.tesc", "*.tese", "*.vert"],
        globs: ["*.comp", "*.frag", "*.geom", "*.glsl", "*.tesc", "*.tese", "*.vert"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "go",
        name: "Go",
        parser: "go",
        packageName: "@lumis-sh/wasm-go",
        aliases: ["golang"],
        extensions: ["*.go"],
        globs: ["*.go"],
        emacsModes: ["go"],
        shebangs: [],
      },
      {
        id: "graphql",
        name: "GraphQL",
        parser: "graphql",
        packageName: "@lumis-sh/wasm-graphql",
        aliases: ["gql"],
        extensions: ["*.graphql", "*.gql", "*.graphqls"],
        globs: ["*.graphql", "*.gql", "*.graphqls"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "groovy",
        name: "Groovy",
        parser: "groovy",
        packageName: "@lumis-sh/wasm-groovy",
        aliases: [],
        extensions: ["*.gradle", "*.groovy"],
        globs: ["*.gradle", "*.groovy", "Jenkinsfile"],
        emacsModes: ["groovy"],
        shebangs: ["groovy"],
      },
      {
        id: "haskell",
        name: "Haskell",
        parser: "haskell",
        packageName: "@lumis-sh/wasm-haskell",
        aliases: [],
        extensions: ["*.hs", "*.hs-boot"],
        globs: ["*.hs", "*.hs-boot"],
        emacsModes: ["haskell"],
        shebangs: ["runghc", "runhaskell", "runhugs"],
      },
      {
        id: "hcl",
        name: "HCL",
        parser: "hcl",
        packageName: "@lumis-sh/wasm-hcl",
        aliases: [],
        extensions: ["*.hcl", "*.nomad", "*.workflow"],
        globs: ["*.hcl", "*.nomad", "*.workflow"],
        emacsModes: ["hcl"],
        shebangs: [],
      },
      {
        id: "heex",
        name: "HEEx",
        parser: "heex",
        packageName: "@lumis-sh/wasm-heex",
        aliases: [],
        extensions: ["*.heex", "*.neex"],
        globs: ["*.heex", "*.neex"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "html",
        name: "HTML",
        parser: "html",
        packageName: "@lumis-sh/wasm-html",
        aliases: [],
        extensions: ["*.html", "*.htm", "*.xhtml"],
        globs: ["*.html", "*.htm", "*.xhtml"],
        emacsModes: ["html"],
        shebangs: [],
      },
      {
        id: "htmldjango",
        name: "Django HTML",
        parser: "htmldjango",
        packageName: "@lumis-sh/wasm-htmldjango",
        aliases: ["django"],
        extensions: ["*.djhtml", "*.html.django"],
        globs: ["*.djhtml", "*.html.django"],
        emacsModes: ["django"],
        shebangs: [],
      },
      {
        id: "http",
        name: "HTTP",
        parser: "http",
        packageName: "@lumis-sh/wasm-http",
        aliases: [],
        extensions: ["*.http", "*.rest"],
        globs: ["*.http", "*.rest"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "hurl",
        name: "Hurl",
        parser: "hurl",
        packageName: "@lumis-sh/wasm-hurl",
        aliases: [],
        extensions: ["*.hurl"],
        globs: ["*.hurl"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "iex",
        name: "IEx",
        parser: "iex",
        packageName: "@lumis-sh/wasm-iex",
        aliases: [],
        extensions: ["*.iex"],
        globs: ["*.iex"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "ini",
        name: "INI",
        parser: "ini",
        packageName: "@lumis-sh/wasm-ini",
        aliases: [],
        extensions: ["*.ini", "*.cfg", "*.cnf"],
        globs: ["*.ini", "*.cfg", "*.cnf", ".gitmodules", ".npmrc"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "java",
        name: "Java",
        parser: "java",
        packageName: "@lumis-sh/wasm-java",
        aliases: [],
        extensions: ["*.java"],
        globs: ["*.java"],
        emacsModes: ["java"],
        shebangs: [],
      },
      {
        id: "javadoc",
        name: "Javadoc",
        parser: "javadoc",
        packageName: "@lumis-sh/wasm-javadoc",
        aliases: [],
        extensions: [],
        globs: [],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "javascript",
        name: "JavaScript",
        parser: "javascript",
        packageName: "@lumis-sh/wasm-javascript",
        aliases: ["js", "jsx"],
        extensions: ["*.cjs", "*.js", "*.mjs", "*.snap", "*.jsx"],
        globs: ["*.cjs", "*.js", "*.mjs", "*.snap", "*.jsx"],
        emacsModes: ["js", "js2"],
        shebangs: ["node", "bun"],
      },
      {
        id: "jinja",
        name: "Jinja",
        parser: "jinja",
        packageName: "@lumis-sh/wasm-jinja",
        aliases: ["jinja2"],
        extensions: ["*.j2", "*.jinja", "*.jinja2"],
        globs: ["*.j2", "*.jinja", "*.jinja2"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "jinja_inline",
        name: "Jinja Inline",
        parser: "jinja_inline",
        packageName: "@lumis-sh/wasm-jinja_inline",
        aliases: [],
        extensions: [],
        globs: [],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "jq",
        name: "jq",
        parser: "jq",
        packageName: "@lumis-sh/wasm-jq",
        aliases: [],
        extensions: ["*.jq"],
        globs: ["*.jq"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "json",
        name: "JSON",
        parser: "json",
        packageName: "@lumis-sh/wasm-json",
        aliases: ["jsonc", "jsonld"],
        extensions: [
          "*.json",
          "*.jsonc",
          "*.avsc",
          "*.geojson",
          "*.gltf",
          "*.har",
          "*.ice",
          "*.JSON-tmLanguage",
          "*.jsonl",
          "*.mcmeta",
          "*.tfstate",
          "*.tfstate.backup",
          "*.topojson",
          "*.webapp",
          "*.webmanifest",
        ],
        globs: [
          "*.json",
          "*.jsonc",
          "*.avsc",
          "*.geojson",
          "*.gltf",
          "*.har",
          "*.ice",
          "*.JSON-tmLanguage",
          "*.jsonl",
          "*.mcmeta",
          "*.tfstate",
          "*.tfstate.backup",
          "*.topojson",
          "*.webapp",
          "*.webmanifest",
          ".arcconfig",
          ".auto-changelog",
          ".c8rc",
          ".htmlhintrc",
          ".imgbotconfig",
          ".nycrc",
          ".tern-config",
          ".tern-project",
          ".watchmanconfig",
          "Pipfile.lock",
          "composer.lock",
          "mcmod.info",
          "flake.lock",
        ],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "json5",
        name: "JSON5",
        parser: "json5",
        packageName: "@lumis-sh/wasm-json5",
        aliases: [],
        extensions: ["*.json5"],
        globs: ["*.json5"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "julia",
        name: "Julia",
        parser: "julia",
        packageName: "@lumis-sh/wasm-julia",
        aliases: [],
        extensions: ["*.jl"],
        globs: ["*.jl"],
        emacsModes: ["julia"],
        shebangs: [],
      },
      {
        id: "just",
        name: "Just",
        parser: "just",
        packageName: "@lumis-sh/wasm-just",
        aliases: [],
        extensions: ["*.just"],
        globs: [
          "*.just",
          ".just",
          ".justfile",
          ".JUSTFILE",
          ".Justfile",
          "justfile",
          "JUSTFILE",
          "Justfile",
        ],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "kdl",
        name: "KDL",
        parser: "kdl",
        packageName: "@lumis-sh/wasm-kdl",
        aliases: [],
        extensions: ["*.kdl"],
        globs: ["*.kdl"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "kotlin",
        name: "Kotlin",
        parser: "kotlin",
        packageName: "@lumis-sh/wasm-kotlin",
        aliases: [],
        extensions: ["*.kt", "*.ktm", "*.kts"],
        globs: ["*.kt", "*.ktm", "*.kts"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "latex",
        name: "LaTeX",
        parser: "latex",
        packageName: "@lumis-sh/wasm-latex",
        aliases: ["tex"],
        extensions: ["*.aux", "*.cls", "*.sty", "*.tex"],
        globs: ["*.aux", "*.cls", "*.sty", "*.tex"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "lean",
        name: "Lean",
        parser: "lean",
        packageName: "@lumis-sh/wasm-lean",
        aliases: ["lean4"],
        extensions: ["*.lean"],
        globs: ["*.lean"],
        emacsModes: ["lean", "lean4"],
        shebangs: [],
      },
      {
        id: "liquid",
        name: "Liquid",
        parser: "liquid",
        packageName: "@lumis-sh/wasm-liquid",
        aliases: [],
        extensions: [],
        globs: ["*liquid"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "llvm",
        name: "LLVM",
        parser: "llvm",
        packageName: "@lumis-sh/wasm-llvm",
        aliases: [],
        extensions: ["*.llvm", "*.ll"],
        globs: ["*.llvm", "*.ll"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "lua",
        name: "Lua",
        parser: "lua",
        packageName: "@lumis-sh/wasm-lua",
        aliases: [],
        extensions: ["*.lua"],
        globs: ["*.lua"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "luadoc",
        name: "LuaDoc",
        parser: "luadoc",
        packageName: "@lumis-sh/wasm-luadoc",
        aliases: [],
        extensions: [],
        globs: [],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "make",
        name: "Make",
        parser: "make",
        packageName: "@lumis-sh/wasm-make",
        aliases: [],
        extensions: ["*.mak", "*.d", "*.make", "*.makefile", "*.mk", "*.mkfile", "*.dsp"],
        globs: [
          "*.mak",
          "*.d",
          "*.make",
          "*.makefile",
          "*.mk",
          "*.mkfile",
          "*.dsp",
          "BSDmakefile",
          "GNUmakefile",
          "Kbuild",
          "Makefile",
          "MAKEFILE",
          "Makefile.am",
          "Makefile.boot",
          "Makefile.frag",
          "Makefile*.in",
          "Makefile.inc",
          "Makefile.wat",
          "makefile",
          "makefile.sco",
          "mkfile",
        ],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "man",
        name: "Man page",
        parser: "man",
        packageName: "@lumis-sh/wasm-man",
        aliases: ["manpage"],
        extensions: [],
        globs: [],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "markdown",
        name: "Markdown",
        parser: "markdown",
        packageName: "@lumis-sh/wasm-markdown",
        aliases: [],
        extensions: ["*.md", "*.markdown", "*.mdown", "*.mkd"],
        globs: ["*.md", "*.markdown", "*.mdown", "*.mkd", ".MD", "README", "LICENSE"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "markdown_inline",
        name: "Markdown Inline",
        parser: "markdown_inline",
        packageName: "@lumis-sh/wasm-markdown_inline",
        aliases: [],
        extensions: [],
        globs: [],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "matlab",
        name: "MATLAB",
        parser: "matlab",
        packageName: "@lumis-sh/wasm-matlab",
        aliases: [],
        extensions: ["*.m"],
        globs: ["*.m"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "mdx",
        name: "MDX",
        parser: "markdown",
        packageName: "@lumis-sh/wasm-markdown",
        aliases: [],
        extensions: ["*.mdx"],
        globs: ["*.mdx"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "mermaid",
        name: "Mermaid",
        parser: "mermaid",
        packageName: "@lumis-sh/wasm-mermaid",
        aliases: [],
        extensions: ["*.mmd", "*.mermaid"],
        globs: ["*.mmd", "*.mermaid"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "nginx",
        name: "Nginx",
        parser: "nginx",
        packageName: "@lumis-sh/wasm-nginx",
        aliases: [],
        extensions: ["*.nginx"],
        globs: ["*.nginx", "nginx.conf"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "nim",
        name: "Nim",
        parser: "nim",
        packageName: "@lumis-sh/wasm-nim",
        aliases: [],
        extensions: ["*.nim", "*.nims", "*.nimble"],
        globs: ["*.nim", "*.nims", "*.nimble"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "nix",
        name: "Nix",
        parser: "nix",
        packageName: "@lumis-sh/wasm-nix",
        aliases: [],
        extensions: ["*.nix"],
        globs: ["*.nix"],
        emacsModes: ["nix"],
        shebangs: [],
      },
      {
        id: "nushell",
        name: "Nushell",
        parser: "nushell",
        packageName: "@lumis-sh/wasm-nushell",
        aliases: ["nu"],
        extensions: ["*.nu"],
        globs: ["*.nu"],
        emacsModes: [],
        shebangs: ["nu"],
      },
      {
        id: "objc",
        name: "Objective-C",
        parser: "objc",
        packageName: "@lumis-sh/wasm-objc",
        aliases: ["objective-c"],
        extensions: ["*.m", "*.objc"],
        globs: ["*.m", "*.objc"],
        emacsModes: ["objc"],
        shebangs: [],
      },
      {
        id: "ocaml",
        name: "OCaml",
        parser: "ocaml",
        packageName: "@lumis-sh/wasm-ocaml",
        aliases: [],
        extensions: ["*.ml"],
        globs: ["*.ml"],
        emacsModes: ["tuareg"],
        shebangs: ["ocaml", "ocamlrun", "ocamlscript"],
      },
      {
        id: "ocaml_interface",
        name: "OCaml Interface",
        parser: "ocaml_interface",
        packageName: "@lumis-sh/wasm-ocaml_interface",
        aliases: [],
        extensions: ["*.mli"],
        globs: ["*.mli"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "pascal",
        name: "Pascal",
        parser: "pascal",
        packageName: "@lumis-sh/wasm-pascal",
        aliases: [],
        extensions: ["*.pas", "*.pp", "*.lpr", "*.dpr"],
        globs: ["*.pas", "*.pp", "*.lpr", "*.dpr"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "perl",
        name: "Perl",
        parser: "perl",
        packageName: "@lumis-sh/wasm-perl",
        aliases: [],
        extensions: ["*.pm", "*.pl", "*.t"],
        globs: ["*.pm", "*.pl", "*.t"],
        emacsModes: ["perl"],
        shebangs: ["perl"],
      },
      {
        id: "php",
        name: "PHP",
        parser: "php",
        packageName: "@lumis-sh/wasm-php",
        aliases: [],
        extensions: ["*.php", "*.phtml", "*.php3", "*.php4", "*.php5", "*.php7", "*.phps"],
        globs: ["*.php", "*.phtml", "*.php3", "*.php4", "*.php5", "*.php7", "*.phps"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "plaintext",
        name: "Plain Text",
        aliases: ["text", "txt", "plain"],
        extensions: [],
        globs: [],
        emacsModes: ["fundamental", "text"],
        shebangs: [],
      },
      {
        id: "powershell",
        name: "PowerShell",
        parser: "powershell",
        packageName: "@lumis-sh/wasm-powershell",
        aliases: ["pwsh"],
        extensions: ["*.ps1", "*.psm1"],
        globs: ["*.ps1", "*.psm1"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "prisma",
        name: "Prisma",
        parser: "prisma",
        packageName: "@lumis-sh/wasm-prisma",
        aliases: [],
        extensions: ["*.prisma"],
        globs: ["*.prisma"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "protobuf",
        name: "Protocol Buffer",
        parser: "protobuf",
        packageName: "@lumis-sh/wasm-protobuf",
        aliases: [],
        extensions: ["*.proto", "*.protobuf", "*.proto2", "*.proto3"],
        globs: ["*.proto", "*.protobuf", "*.proto2", "*.proto3"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "puppet",
        name: "Puppet",
        parser: "puppet",
        packageName: "@lumis-sh/wasm-puppet",
        aliases: [],
        extensions: ["*.pp"],
        globs: ["*.pp", "Puppetfile"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "python",
        name: "Python",
        parser: "python",
        packageName: "@lumis-sh/wasm-python",
        aliases: ["python3"],
        extensions: ["*.py", "*.py3", "*.pyi", "*.bzl"],
        globs: ["*.py", "*.py3", "*.pyi", "*.bzl", "TARGETS", "BUCK", "DEPS"],
        emacsModes: ["python"],
        shebangs: ["python", "python2", "python3"],
      },
      {
        id: "qmljs",
        name: "QML/JS",
        parser: "qmljs",
        packageName: "@lumis-sh/wasm-qmljs",
        aliases: ["qml"],
        extensions: ["*.qml", "*.qmljs", "*.qmltypes"],
        globs: ["*.qml", "*.qmljs", "*.qmltypes"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "r",
        name: "R",
        parser: "r",
        packageName: "@lumis-sh/wasm-r",
        aliases: [],
        extensions: ["*.R", "*.r", "*.rd", "*.rsx"],
        globs: ["*.R", "*.r", "*.rd", "*.rsx", ".Rprofile", "expr-dist"],
        emacsModes: [],
        shebangs: ["Rscript"],
      },
      {
        id: "racket",
        name: "Racket",
        parser: "racket",
        packageName: "@lumis-sh/wasm-racket",
        aliases: [],
        extensions: ["*.rkt", "*.rktd", "*.rktl"],
        globs: ["*.rkt", "*.rktd", "*.rktl"],
        emacsModes: [],
        shebangs: ["racket"],
      },
      {
        id: "regex",
        name: "Regex",
        parser: "regex",
        packageName: "@lumis-sh/wasm-regex",
        aliases: [],
        extensions: ["*.regex"],
        globs: ["*.regex"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "rst",
        name: "reStructuredText",
        parser: "rst",
        packageName: "@lumis-sh/wasm-rst",
        aliases: ["restructuredtext"],
        extensions: ["*.rst"],
        globs: ["*.rst"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "ruby",
        name: "Ruby",
        parser: "ruby",
        packageName: "@lumis-sh/wasm-ruby",
        aliases: [],
        extensions: ["*.rb", "*.builder", "*.spec", "*.rake"],
        globs: ["*.rb", "*.builder", "*.spec", "*.rake", "Gemfile", "Rakefile"],
        emacsModes: ["ruby"],
        shebangs: ["ruby", "macruby", "rake", "jruby", "rbx"],
      },
      {
        id: "rust",
        name: "Rust",
        parser: "rust",
        packageName: "@lumis-sh/wasm-rust",
        aliases: [],
        extensions: ["*.rs"],
        globs: ["*.rs"],
        emacsModes: ["rust"],
        shebangs: [],
      },
      {
        id: "scala",
        name: "Scala",
        parser: "scala",
        packageName: "@lumis-sh/wasm-scala",
        aliases: [],
        extensions: ["*.scala", "*.sbt", "*.sc"],
        globs: ["*.scala", "*.sbt", "*.sc"],
        emacsModes: ["scala"],
        shebangs: [],
      },
      {
        id: "scheme",
        name: "Scheme",
        parser: "scheme",
        packageName: "@lumis-sh/wasm-scheme",
        aliases: [],
        extensions: ["*.scm", "*.sld", "*.ss"],
        globs: ["*.scm", "*.sld", "*.ss"],
        emacsModes: [],
        shebangs: ["guile", "scheme"],
      },
      {
        id: "scss",
        name: "SCSS",
        parser: "scss",
        packageName: "@lumis-sh/wasm-scss",
        aliases: [],
        extensions: ["*.scss"],
        globs: ["*.scss"],
        emacsModes: ["scss"],
        shebangs: [],
      },
      {
        id: "slim",
        name: "Slim",
        parser: "slim",
        packageName: "@lumis-sh/wasm-slim",
        aliases: [],
        extensions: ["*.slim"],
        globs: ["*.slim"],
        emacsModes: ["slim"],
        shebangs: [],
      },
      {
        id: "solidity",
        name: "Solidity",
        parser: "solidity",
        packageName: "@lumis-sh/wasm-solidity",
        aliases: [],
        extensions: ["*.sol"],
        globs: ["*.sol"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "sql",
        name: "SQL",
        parser: "sql",
        packageName: "@lumis-sh/wasm-sql",
        aliases: ["psql"],
        extensions: ["*.sql", "*.pgsql"],
        globs: ["*.sql", "*.pgsql"],
        emacsModes: ["sql"],
        shebangs: [],
      },
      {
        id: "surface",
        name: "Surface",
        parser: "surface",
        packageName: "@lumis-sh/wasm-surface",
        aliases: [],
        extensions: ["*.surface", "*.sface"],
        globs: ["*.surface", "*.sface"],
        emacsModes: ["surface"],
        shebangs: [],
      },
      {
        id: "svelte",
        name: "Svelte",
        parser: "svelte",
        packageName: "@lumis-sh/wasm-svelte",
        aliases: [],
        extensions: ["*.svelte"],
        globs: ["*.svelte"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "swift",
        name: "Swift",
        parser: "swift",
        packageName: "@lumis-sh/wasm-swift",
        aliases: [],
        extensions: ["*.swift"],
        globs: ["*.swift"],
        emacsModes: ["swift"],
        shebangs: ["swift"],
      },
      {
        id: "systemverilog",
        name: "SystemVerilog",
        parser: "systemverilog",
        packageName: "@lumis-sh/wasm-systemverilog",
        aliases: ["verilog"],
        extensions: ["*.sv", "*.svh"],
        globs: ["*.sv", "*.svh"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "tcl",
        name: "Tcl",
        parser: "tcl",
        packageName: "@lumis-sh/wasm-tcl",
        aliases: [],
        extensions: ["*.itcl", "*.tcl", "*.tk"],
        globs: ["*.itcl", "*.tcl", "*.tk"],
        emacsModes: [],
        shebangs: ["tclsh", "wish"],
      },
      {
        id: "terraform",
        name: "Terraform",
        parser: "terraform",
        packageName: "@lumis-sh/wasm-terraform",
        aliases: [],
        extensions: ["*.tf", "*.tfvars", "*.tfvars.json"],
        globs: ["*.tf", "*.tfvars", "*.tfvars.json"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "tlaplus",
        name: "TLA+",
        parser: "tlaplus",
        packageName: "@lumis-sh/wasm-tlaplus",
        aliases: ["tla", "tla+", "pluscal"],
        extensions: ["*.tla"],
        globs: ["*.tla"],
        emacsModes: ["tla", "tla+"],
        shebangs: [],
      },
      {
        id: "toml",
        name: "TOML",
        parser: "toml",
        packageName: "@lumis-sh/wasm-toml",
        aliases: [],
        extensions: ["*.toml"],
        globs: [
          "*.toml",
          "Cargo.lock",
          "Gopkg.lock",
          "Pipfile",
          "pdm.lock",
          "poetry.lock",
          "uv.lock",
        ],
        emacsModes: ["toml"],
        shebangs: [],
      },
      {
        id: "toon",
        name: "TOON",
        parser: "toon",
        packageName: "@lumis-sh/wasm-toon",
        aliases: [],
        extensions: ["*.toon"],
        globs: ["*.toon"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "tsx",
        name: "TSX",
        parser: "tsx",
        packageName: "@lumis-sh/wasm-tsx",
        aliases: [],
        extensions: ["*.tsx"],
        globs: ["*.tsx"],
        emacsModes: ["tsx"],
        shebangs: [],
      },
      {
        id: "typescript",
        name: "TypeScript",
        parser: "typescript",
        packageName: "@lumis-sh/wasm-typescript",
        aliases: ["ts"],
        extensions: ["*.ts", "*.mts", "*.cts"],
        globs: ["*.ts", "*.mts", "*.cts"],
        emacsModes: ["typescript"],
        shebangs: ["deno", "ts-node"],
      },
      {
        id: "typst",
        name: "Typst",
        parser: "typst",
        packageName: "@lumis-sh/wasm-typst",
        aliases: [],
        extensions: ["*.typ", "*.typst"],
        globs: ["*.typ", "*.typst"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "vhdl",
        name: "VHDL",
        parser: "vhdl",
        packageName: "@lumis-sh/wasm-vhdl",
        aliases: [],
        extensions: ["*.vhd", "*.vhdl"],
        globs: ["*.vhd", "*.vhdl"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "vim",
        name: "Vim",
        parser: "vim",
        packageName: "@lumis-sh/wasm-vim",
        aliases: ["viml", "vimscript"],
        extensions: ["*.vim", "*.viml"],
        globs: ["*.vim", "*.viml"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "vue",
        name: "Vue",
        parser: "vue",
        packageName: "@lumis-sh/wasm-vue",
        aliases: [],
        extensions: ["*.vue"],
        globs: ["*.vue"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "wat",
        name: "WAT",
        parser: "wat",
        packageName: "@lumis-sh/wasm-wat",
        aliases: ["wasm", "webassembly"],
        extensions: ["*.wat"],
        globs: ["*.wat"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "wgsl",
        name: "WGSL",
        parser: "wgsl",
        packageName: "@lumis-sh/wasm-wgsl",
        aliases: [],
        extensions: ["*.wgsl"],
        globs: ["*.wgsl"],
        emacsModes: [],
        shebangs: [],
      },
      {
        id: "xml",
        name: "XML",
        parser: "xml",
        packageName: "@lumis-sh/wasm-xml",
        aliases: [],
        extensions: [
          "*.ant",
          "*.csproj",
          "*.mjml",
          "*.plist",
          "*.resx",
          "*.svg",
          "*.ui",
          "*.vbproj",
          "*.xaml",
          "*.xml",
          "*.xsd",
          "*.xsl",
          "*.xslt",
          "*.zcml",
          "*.rng",
        ],
        globs: [
          "*.ant",
          "*.csproj",
          "*.mjml",
          "*.plist",
          "*.resx",
          "*.svg",
          "*.ui",
          "*.vbproj",
          "*.xaml",
          "*.xml",
          "*.xsd",
          "*.xsl",
          "*.xslt",
          "*.zcml",
          "*.rng",
          "App.config",
          "nuget.config",
          "packages.config",
          ".classpath",
          ".cproject",
          ".project",
        ],
        emacsModes: ["nxml"],
        shebangs: [],
      },
      {
        id: "yaml",
        name: "YAML",
        parser: "yaml",
        packageName: "@lumis-sh/wasm-yaml",
        aliases: [],
        extensions: ["*.yaml", "*.yml"],
        globs: ["*.yaml", "*.yml"],
        emacsModes: ["yaml"],
        shebangs: [],
      },
      {
        id: "zig",
        name: "Zig",
        parser: "zig",
        packageName: "@lumis-sh/wasm-zig",
        aliases: [],
        extensions: ["*.zig"],
        globs: ["*.zig"],
        emacsModes: ["zig"],
        shebangs: [],
      },
      {
        id: "zsh",
        name: "Zsh",
        parser: "zsh",
        packageName: "@lumis-sh/wasm-zsh",
        aliases: [],
        extensions: ["*.zsh"],
        globs: [
          "*.zsh",
          ".zshrc",
          ".zshenv",
          ".zprofile",
          ".zlogin",
          ".zlogout",
          "zshrc",
          "zshenv",
          "zprofile",
          "zlogin",
          "zlogout",
        ],
        emacsModes: [],
        shebangs: ["zsh"],
      },
    ];
  }))();
}

// node_modules/semver/internal/lrucache.js
var require_lrucache = /* @__PURE__ */ __commonJSMin((exports, module) => {
  var LRUCache = class {
    constructor() {
      this.max = 1e3;
      this.map = /* @__PURE__ */ new Map();
    }
    get(key) {
      const value = this.map.get(key);
      if (value === void 0) return;
      else {
        this.map.delete(key);
        this.map.set(key, value);
        return value;
      }
    }
    delete(key) {
      return this.map.delete(key);
    }
    set(key, value) {
      if (!this.delete(key) && value !== void 0) {
        if (this.map.size >= this.max) {
          const firstKey = this.map.keys().next().value;
          this.delete(firstKey);
        }
        this.map.set(key, value);
      }
      return this;
    }
  };
  module.exports = LRUCache;
});

// node_modules/semver/internal/parse-options.js
var require_parse_options = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const looseOption = Object.freeze({ loose: true });
  const emptyOpts = Object.freeze({});
  const parseOptions = (options) => {
    if (!options) return emptyOpts;
    if (typeof options !== "object") return looseOption;
    return options;
  };
  module.exports = parseOptions;
});

// node_modules/semver/internal/constants.js
var require_constants = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const SEMVER_SPEC_VERSION = "2.0.0";
  const MAX_LENGTH = 256;
  const MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */ 9007199254740991;
  const MAX_SAFE_COMPONENT_LENGTH = 16;
  const MAX_SAFE_BUILD_LENGTH = 250;
  const WHITESPACE_CHARACTERS = [
    "	",
    "\n",
    "\v",
    "\f",
    "\r",
    " ",
    "\xA0",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    " ",
    "\u2028",
    "\u2029",
    " ",
    " ",
    "　",
    "﻿",
  ];
  const RELEASE_TYPES = [
    "major",
    "premajor",
    "minor",
    "preminor",
    "patch",
    "prepatch",
    "prerelease",
  ];
  module.exports = {
    MAX_LENGTH,
    MAX_SAFE_COMPONENT_LENGTH,
    MAX_SAFE_BUILD_LENGTH,
    MAX_SAFE_INTEGER,
    WHITESPACE_CHARACTERS,
    RELEASE_TYPES,
    SEMVER_SPEC_VERSION,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2,
  };
});

// node_modules/semver/internal/debug.js
var require_debug = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const debug =
    typeof process === "object" &&
    process.env &&
    process.env.NODE_DEBUG &&
    /\bsemver\b/i.test(process.env.NODE_DEBUG)
      ? (...args) => console.error("SEMVER", ...args)
      : () => {};
  module.exports = debug;
});

// node_modules/semver/internal/re.js
var require_re = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const { MAX_SAFE_COMPONENT_LENGTH, MAX_SAFE_BUILD_LENGTH, MAX_LENGTH } = require_constants();
  const debug = require_debug();
  exports = module.exports = {};
  const re = (exports.re = []);
  const safeRe = (exports.safeRe = []);
  const src = (exports.src = []);
  const safeSrc = (exports.safeSrc = []);
  const t = (exports.t = {});
  let R = 0;
  const LETTERDASHNUMBER = "[a-zA-Z0-9-]";
  const safeRegexReplacements = [
    ["\\s", 1],
    ["\\d", MAX_LENGTH],
    [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH],
  ];
  const makeSafeRegex = (value) => {
    for (const [token, max] of safeRegexReplacements)
      value = value
        .split(`${token}*`)
        .join(`${token}{0,${max}}`)
        .split(`${token}+`)
        .join(`${token}{1,${max}}`);
    return value;
  };
  const createToken = (name, value, isGlobal) => {
    const safe = makeSafeRegex(value);
    const index = R++;
    debug(name, index, value);
    t[name] = index;
    src[index] = value;
    safeSrc[index] = safe;
    re[index] = new RegExp(value, isGlobal ? "g" : void 0);
    safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
  };
  createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
  createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
  createToken(
    "MAINVERSION",
    `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`,
  );
  createToken(
    "MAINVERSIONLOOSE",
    `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`,
  );
  createToken(
    "PRERELEASEIDENTIFIER",
    `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`,
  );
  createToken(
    "PRERELEASEIDENTIFIERLOOSE",
    `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`,
  );
  createToken(
    "PRERELEASE",
    `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`,
  );
  createToken(
    "PRERELEASELOOSE",
    `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`,
  );
  createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
  createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
  createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
  createToken("FULL", `^${src[t.FULLPLAIN]}$`);
  createToken(
    "LOOSEPLAIN",
    `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`,
  );
  createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
  createToken("GTLT", "((?:<|>)?=?)");
  createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
  createToken(
    "XRANGEPLAIN",
    `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`,
  );
  createToken(
    "XRANGEPLAINLOOSE",
    `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`,
  );
  createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
  createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
  createToken(
    "COERCEPLAIN",
    `(^|[^\\d])(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`,
  );
  createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
  createToken(
    "COERCEFULL",
    src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`,
  );
  createToken("COERCERTL", src[t.COERCE], true);
  createToken("COERCERTLFULL", src[t.COERCEFULL], true);
  createToken("LONETILDE", "(?:~>?)");
  createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
  exports.tildeTrimReplace = "$1~";
  createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
  createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
  createToken("LONECARET", "(?:\\^)");
  createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
  exports.caretTrimReplace = "$1^";
  createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
  createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
  createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
  createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
  createToken(
    "COMPARATORTRIM",
    `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`,
    true,
  );
  exports.comparatorTrimReplace = "$1$2$3";
  createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
  createToken(
    "HYPHENRANGELOOSE",
    `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`,
  );
  createToken("STAR", "(<|>)?=?\\s*\\*");
  createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});

// node_modules/semver/internal/identifiers.js
var require_identifiers = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const numeric = /^[0-9]+$/;
  const compareIdentifiers = (a, b) => {
    if (typeof a === "number" && typeof b === "number") return a === b ? 0 : a < b ? -1 : 1;
    const anum = numeric.test(a);
    const bnum = numeric.test(b);
    if (anum && bnum) {
      a = +a;
      b = +b;
    }
    return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
  };
  const rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
  module.exports = {
    compareIdentifiers,
    rcompareIdentifiers,
  };
});

// node_modules/semver/classes/semver.js
var require_semver = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const debug = require_debug();
  const { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
  const { safeRe: re, t } = require_re();
  const parseOptions = require_parse_options();
  const { compareIdentifiers } = require_identifiers();
  const isPrereleaseIdentifier = (prerelease, identifier) => {
    const identifiers = identifier.split(".");
    if (identifiers.length > prerelease.length) return false;
    for (let i = 0; i < identifiers.length; i++)
      if (compareIdentifiers(prerelease[i], identifiers[i]) !== 0) return false;
    return true;
  };
  var SemVer = class SemVer {
    constructor(version, options) {
      options = parseOptions(options);
      if (version instanceof SemVer) {
        if (
          version.loose === !!options.loose &&
          version.includePrerelease === !!options.includePrerelease
        )
          return version;
        else version = version.version;
      } else if (typeof version !== "string")
        throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
      if (version.length > MAX_LENGTH)
        throw new TypeError(`version is longer than ${MAX_LENGTH} characters`);
      debug("SemVer", version, options);
      this.options = options;
      this.loose = !!options.loose;
      this.includePrerelease = !!options.includePrerelease;
      const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
      if (!m) throw new TypeError(`Invalid Version: ${version}`);
      this.raw = version;
      this.major = +m[1];
      this.minor = +m[2];
      this.patch = +m[3];
      if (this.major > MAX_SAFE_INTEGER || this.major < 0)
        throw new TypeError("Invalid major version");
      if (this.minor > MAX_SAFE_INTEGER || this.minor < 0)
        throw new TypeError("Invalid minor version");
      if (this.patch > MAX_SAFE_INTEGER || this.patch < 0)
        throw new TypeError("Invalid patch version");
      if (!m[4]) this.prerelease = [];
      else
        this.prerelease = m[4].split(".").map((id) => {
          if (/^[0-9]+$/.test(id)) {
            const num = +id;
            if (num >= 0 && num < MAX_SAFE_INTEGER) return num;
          }
          return id;
        });
      this.build = m[5] ? m[5].split(".") : [];
      this.format();
    }
    format() {
      this.version = `${this.major}.${this.minor}.${this.patch}`;
      if (this.prerelease.length) this.version += `-${this.prerelease.join(".")}`;
      return this.version;
    }
    toString() {
      return this.version;
    }
    compare(other) {
      debug("SemVer.compare", this.version, this.options, other);
      if (!(other instanceof SemVer)) {
        if (typeof other === "string" && other === this.version) return 0;
        other = new SemVer(other, this.options);
      }
      if (other.version === this.version) return 0;
      return this.compareMain(other) || this.comparePre(other);
    }
    compareMain(other) {
      if (!(other instanceof SemVer)) other = new SemVer(other, this.options);
      if (this.major < other.major) return -1;
      if (this.major > other.major) return 1;
      if (this.minor < other.minor) return -1;
      if (this.minor > other.minor) return 1;
      if (this.patch < other.patch) return -1;
      if (this.patch > other.patch) return 1;
      return 0;
    }
    comparePre(other) {
      if (!(other instanceof SemVer)) other = new SemVer(other, this.options);
      if (this.prerelease.length && !other.prerelease.length) return -1;
      else if (!this.prerelease.length && other.prerelease.length) return 1;
      else if (!this.prerelease.length && !other.prerelease.length) return 0;
      let i = 0;
      do {
        const a = this.prerelease[i];
        const b = other.prerelease[i];
        debug("prerelease compare", i, a, b);
        if (a === void 0 && b === void 0) return 0;
        else if (b === void 0) return 1;
        else if (a === void 0) return -1;
        else if (a === b) continue;
        else return compareIdentifiers(a, b);
      } while (++i);
    }
    compareBuild(other) {
      if (!(other instanceof SemVer)) other = new SemVer(other, this.options);
      let i = 0;
      do {
        const a = this.build[i];
        const b = other.build[i];
        debug("build compare", i, a, b);
        if (a === void 0 && b === void 0) return 0;
        else if (b === void 0) return 1;
        else if (a === void 0) return -1;
        else if (a === b) continue;
        else return compareIdentifiers(a, b);
      } while (++i);
    }
    inc(release, identifier, identifierBase) {
      if (release.startsWith("pre")) {
        if (!identifier && identifierBase === false)
          throw new Error("invalid increment argument: identifier is empty");
        if (identifier) {
          const match = `-${identifier}`.match(
            this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE],
          );
          if (!match || match[1] !== identifier)
            throw new Error(`invalid identifier: ${identifier}`);
        }
      }
      switch (release) {
        case "premajor":
          this.prerelease.length = 0;
          this.patch = 0;
          this.minor = 0;
          this.major++;
          this.inc("pre", identifier, identifierBase);
          break;
        case "preminor":
          this.prerelease.length = 0;
          this.patch = 0;
          this.minor++;
          this.inc("pre", identifier, identifierBase);
          break;
        case "prepatch":
          this.prerelease.length = 0;
          this.inc("patch", identifier, identifierBase);
          this.inc("pre", identifier, identifierBase);
          break;
        case "prerelease":
          if (this.prerelease.length === 0) this.inc("patch", identifier, identifierBase);
          this.inc("pre", identifier, identifierBase);
          break;
        case "release":
          if (this.prerelease.length === 0)
            throw new Error(`version ${this.raw} is not a prerelease`);
          this.prerelease.length = 0;
          break;
        case "major":
          if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) this.major++;
          this.minor = 0;
          this.patch = 0;
          this.prerelease = [];
          break;
        case "minor":
          if (this.patch !== 0 || this.prerelease.length === 0) this.minor++;
          this.patch = 0;
          this.prerelease = [];
          break;
        case "patch":
          if (this.prerelease.length === 0) this.patch++;
          this.prerelease = [];
          break;
        case "pre": {
          const base = Number(identifierBase) ? 1 : 0;
          if (this.prerelease.length === 0) this.prerelease = [base];
          else {
            let i = this.prerelease.length;
            while (--i >= 0)
              if (typeof this.prerelease[i] === "number") {
                this.prerelease[i]++;
                i = -2;
              }
            if (i === -1) {
              if (identifier === this.prerelease.join(".") && identifierBase === false)
                throw new Error("invalid increment argument: identifier already exists");
              this.prerelease.push(base);
            }
          }
          if (identifier) {
            let prerelease = [identifier, base];
            if (identifierBase === false) prerelease = [identifier];
            if (isPrereleaseIdentifier(this.prerelease, identifier)) {
              const prereleaseBase = this.prerelease[identifier.split(".").length];
              if (isNaN(prereleaseBase)) this.prerelease = prerelease;
            } else this.prerelease = prerelease;
          }
          break;
        }
        default:
          throw new Error(`invalid increment argument: ${release}`);
      }
      this.raw = this.format();
      if (this.build.length) this.raw += `+${this.build.join(".")}`;
      return this;
    }
  };
  module.exports = SemVer;
});

// node_modules/semver/functions/compare.js
var require_compare = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const SemVer = require_semver();
  const compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
  module.exports = compare;
});

// node_modules/semver/functions/eq.js
var require_eq = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const compare = require_compare();
  const eq = (a, b, loose) => compare(a, b, loose) === 0;
  module.exports = eq;
});

// node_modules/semver/functions/neq.js
var require_neq = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const compare = require_compare();
  const neq = (a, b, loose) => compare(a, b, loose) !== 0;
  module.exports = neq;
});

// node_modules/semver/functions/gt.js
var require_gt = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const compare = require_compare();
  const gt = (a, b, loose) => compare(a, b, loose) > 0;
  module.exports = gt;
});

// node_modules/semver/functions/gte.js
var require_gte = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const compare = require_compare();
  const gte = (a, b, loose) => compare(a, b, loose) >= 0;
  module.exports = gte;
});

// node_modules/semver/functions/lt.js
var require_lt = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const compare = require_compare();
  const lt = (a, b, loose) => compare(a, b, loose) < 0;
  module.exports = lt;
});

// node_modules/semver/functions/lte.js
var require_lte = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const compare = require_compare();
  const lte = (a, b, loose) => compare(a, b, loose) <= 0;
  module.exports = lte;
});

// node_modules/semver/functions/cmp.js
var require_cmp = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const eq = require_eq();
  const neq = require_neq();
  const gt = require_gt();
  const gte = require_gte();
  const lt = require_lt();
  const lte = require_lte();
  const cmp = (a, op, b, loose) => {
    switch (op) {
      case "===":
        if (typeof a === "object") a = a.version;
        if (typeof b === "object") b = b.version;
        return a === b;
      case "!==":
        if (typeof a === "object") a = a.version;
        if (typeof b === "object") b = b.version;
        return a !== b;
      case "":
      case "=":
      case "==":
        return eq(a, b, loose);
      case "!=":
        return neq(a, b, loose);
      case ">":
        return gt(a, b, loose);
      case ">=":
        return gte(a, b, loose);
      case "<":
        return lt(a, b, loose);
      case "<=":
        return lte(a, b, loose);
      default:
        throw new TypeError(`Invalid operator: ${op}`);
    }
  };
  module.exports = cmp;
});

// node_modules/semver/classes/comparator.js
var require_comparator = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const ANY = Symbol("SemVer ANY");
  var Comparator = class Comparator {
    static get ANY() {
      return ANY;
    }
    constructor(comp, options) {
      options = parseOptions(options);
      if (comp instanceof Comparator) {
        if (comp.loose === !!options.loose) return comp;
        else comp = comp.value;
      }
      comp = comp.trim().split(/\s+/).join(" ");
      debug("comparator", comp, options);
      this.options = options;
      this.loose = !!options.loose;
      this.parse(comp);
      if (this.semver === ANY) this.value = "";
      else this.value = this.operator + this.semver.version;
      debug("comp", this);
    }
    parse(comp) {
      const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
      const m = comp.match(r);
      if (!m) throw new TypeError(`Invalid comparator: ${comp}`);
      this.operator = m[1] !== void 0 ? m[1] : "";
      if (this.operator === "=") this.operator = "";
      if (!m[2]) this.semver = ANY;
      else this.semver = new SemVer(m[2], this.options.loose);
    }
    toString() {
      return this.value;
    }
    test(version) {
      debug("Comparator.test", version, this.options.loose);
      if (this.semver === ANY || version === ANY) return true;
      if (typeof version === "string")
        try {
          version = new SemVer(version, this.options);
        } catch (er) {
          return false;
        }
      return cmp(version, this.operator, this.semver, this.options);
    }
    intersects(comp, options) {
      if (!(comp instanceof Comparator)) throw new TypeError("a Comparator is required");
      if (this.operator === "") {
        if (this.value === "") return true;
        return new Range(comp.value, options).test(this.value);
      } else if (comp.operator === "") {
        if (comp.value === "") return true;
        return new Range(this.value, options).test(comp.semver);
      }
      options = parseOptions(options);
      if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0"))
        return false;
      if (
        !options.includePrerelease &&
        (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))
      )
        return false;
      if (this.operator.startsWith(">") && comp.operator.startsWith(">")) return true;
      if (this.operator.startsWith("<") && comp.operator.startsWith("<")) return true;
      if (
        this.semver.version === comp.semver.version &&
        this.operator.includes("=") &&
        comp.operator.includes("=")
      )
        return true;
      if (
        cmp(this.semver, "<", comp.semver, options) &&
        this.operator.startsWith(">") &&
        comp.operator.startsWith("<")
      )
        return true;
      if (
        cmp(this.semver, ">", comp.semver, options) &&
        this.operator.startsWith("<") &&
        comp.operator.startsWith(">")
      )
        return true;
      return false;
    }
  };
  module.exports = Comparator;
  const parseOptions = require_parse_options();
  const { safeRe: re, t } = require_re();
  const cmp = require_cmp();
  const debug = require_debug();
  const SemVer = require_semver();
  const Range = require_range();
});

// node_modules/semver/internal/trim-comparator-whitespace.js
var require_trim_comparator_whitespace = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const { MAX_LENGTH, MAX_SAFE_BUILD_LENGTH, WHITESPACE_CHARACTERS } = require_constants();
  /**
   * Remembers the last two rows of digits so their characters need not be reread.
   * Positions start at -1 until a row has been found.
   *
   * @typedef {object} DigitRunCache
   * @property {number} start The first character of the most recently found row.
   * @property {number} end The position after that row's last character.
   * @property {number} previousStart The first character of the previous row.
   * @property {number} previousEnd The position after the previous row.
   */
  const whitespace = /* @__PURE__ */ new Uint8Array(65536);
  for (const char of WHITESPACE_CHARACTERS) whitespace[char.charCodeAt(0)] = 1;
  /**
   * Checks whether a character is whitespace, like a space, tab, or newline.
   * Looking past the end of the string returns false.
   *
   * @param {string|undefined} char One character, or undefined past the string's end.
   * @returns {boolean} Whether the character is whitespace.
   * @example isWhitespace(' ') // true
   * @example isWhitespace('1') // false
   */
  const isWhitespace = (char) => char !== void 0 && whitespace[char.charCodeAt(0)] === 1;
  /**
   * Checks for v, =, or whitespace before the version number.
   * These are historical version prefixes, not range operators:
   * < and > are handled separately, as are tilde and caret ranges.
   *
   * @param {string|undefined} char One character to check.
   * @returns {boolean} Whether the character can belong to a version prefix.
   * @example isVersionPrefix('=') // true
   * @example isVersionPrefix('>') // false
   */
  const isVersionPrefix = (char) => char === "v" || char === "=" || isWhitespace(char);
  /**
   * Checks whether a character is one of the digits 0 through 9.
   *
   * @param {string|undefined} char One character to check.
   * @returns {boolean} Whether the character is an ASCII digit.
   * @example isDigit('7') // true
   * @example isDigit('.') // false
   */
  const isDigit = (char) => char !== void 0 && char >= "0" && char <= "9";
  /**
   * Checks whether a character is an English letter, uppercase or lowercase.
   *
   * @param {string|undefined} char One character to check.
   * @returns {boolean} Whether the character is an ASCII letter.
   * @example isLetter('b') // true
   * @example isLetter('7') // false
   */
  const isLetter = (char) =>
    char !== void 0 && ((char >= "a" && char <= "z") || (char >= "A" && char <= "Z"));
  /**
   * Checks for a letter, digit, or hyphen: the characters allowed inside
   * prerelease and build names such as beta-1.
   *
   * @param {string|undefined} char One character to check.
   * @returns {boolean} Whether the character can be part of an identifier.
   * @example isIdentifierCharacter('-') // true
   * @example isIdentifierCharacter('.') // false; dots separate identifiers
   */
  const isIdentifierCharacter = (char) => isDigit(char) || isLetter(char) || char === "-";
  /**
   * Checks whether a version component can begin here: with a digit or
   * a wildcard such as x, X, or *.
   *
   * @param {string|undefined} char One character to check.
   * @returns {boolean} Whether a number or wildcard can start with this character.
   * @example isVersionStart('x') // true
   * @example isVersionStart('v') // false; v belongs to the prefix
   */
  const isVersionStart = (char) => isDigit(char) || char === "x" || char === "X" || char === "*";
  /**
   * Finds the end of a row of digits, but returns no more than limit digits.
   * Remembers the last two rows so looking at them again does not reread them.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position of the first character to check.
   * @param {number} limit The most digit characters the returned match can include.
   * @param {DigitRunCache} digitRuns Shared cache of digit-run positions, updated in place.
   * @returns {number} The position after the matched digits, or start if none match.
   * @example findDigitsEndIndex('123abc', 0, 10, digitRuns) // 3, pointing at a
   * @example findDigitsEndIndex('123abc', 0, 2, digitRuns) // 2, pointing at the unread 3
   */
  const findDigitsEndIndex = (range, start, limit, digitRuns) => {
    if (!isDigit(range[start])) return start;
    if (start >= digitRuns.start && start < digitRuns.end)
      return Math.min(start + limit, digitRuns.end);
    if (start >= digitRuns.previousStart && start < digitRuns.previousEnd)
      return Math.min(start + limit, digitRuns.previousEnd);
    let end = start + 1;
    while (isDigit(range[end])) end++;
    digitRuns.previousStart = digitRuns.start;
    digitRuns.previousEnd = digitRuns.end;
    digitRuns.start = start;
    digitRuns.end = end;
    return Math.min(start + limit, end);
  };
  /**
   * Reads a number using the old regex's length and leading-zero rules.
   * Strict mode reads just the first zero in 012; loose mode can read all three.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position where the number should begin.
   * @param {boolean} loose Whether to allow leading zeros.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position after the matched digits, not their numeric value.
   * @example findVersionNumberEndIndex('012', 0, false, digitRuns) // 1
   * @example findVersionNumberEndIndex('012', 0, true, digitRuns) // 3
   */
  const findVersionNumberEndIndex = (range, start, loose, digitRuns) => {
    if (!loose && range[start] === "0") return start + 1;
    return findDigitsEndIndex(range, start, loose ? MAX_LENGTH : MAX_LENGTH + 1, digitRuns);
  };
  /**
   * Reads one piece of a prerelease name, such as beta or 1 in beta.1.
   * Tries the letter-or-hyphen form first, then the number-only form.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position where the identifier should begin.
   * @param {boolean} loose Whether numeric identifiers may have leading zeros.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position after the identifier, or start if none matches.
   * @example findPrereleaseIdentifierEndIndex('beta.1', 0, false, digitRuns) // 4, at the dot
   * @example findPrereleaseIdentifierEndIndex('001beta', 0, false, digitRuns) // 7
   */
  const findPrereleaseIdentifierEndIndex = (range, start, loose, digitRuns) => {
    const digitsEnd = findDigitsEndIndex(range, start, MAX_LENGTH, digitRuns);
    if (isLetter(range[digitsEnd]) || range[digitsEnd] === "-") {
      let end = digitsEnd + 1;
      const limit = end + MAX_SAFE_BUILD_LENGTH;
      while (end < limit && isIdentifierCharacter(range[end])) end++;
      return end;
    }
    return findVersionNumberEndIndex(range, start, loose, digitRuns);
  };
  /**
   * Reads a prerelease suffix such as -beta.1, one dot-separated piece at a time.
   * Loose mode also allows the name without its opening hyphen.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position where the suffix should begin, including -.
   * @param {boolean} loose Whether the opening hyphen is optional and zeros allowed.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position after the matched suffix, or start if absent.
   * @example findPrereleaseEndIndex('-beta.1+sha', 0, false, digitRuns) // 7, at the plus
   * @example findPrereleaseEndIndex('beta', 0, false, digitRuns) // 0; no opening hyphen
   */
  const findPrereleaseEndIndex = (range, start, loose, digitRuns) => {
    const hyphen = range[start] === "-";
    if (!loose && !hyphen) return start;
    const identifierStart = start + (hyphen ? 1 : 0);
    let end = findPrereleaseIdentifierEndIndex(range, identifierStart, loose, digitRuns);
    if (end === identifierStart) {
      if (!loose || !hyphen) return start;
      end = findPrereleaseIdentifierEndIndex(range, start, loose, digitRuns);
    }
    while (range[end] === ".") {
      const next = findPrereleaseIdentifierEndIndex(range, end + 1, loose, digitRuns);
      if (next === end + 1) break;
      end = next;
    }
    return end;
  };
  /**
   * Reads one build-name piece, such as sha or 123 in +sha.123.
   * Stops at a disallowed character or the old regex's length limit.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position where the identifier should begin.
   * @returns {number} The position after the identifier, or start if none matches.
   * @example findBuildIdentifierEndIndex('sha.123', 0) // 3, at the dot
   * @example findBuildIdentifierEndIndex('001', 0) // 3; leading zeros are allowed
   */
  const findBuildIdentifierEndIndex = (range, start) => {
    let end = start;
    while (end - start < MAX_SAFE_BUILD_LENGTH && isIdentifierCharacter(range[end])) end++;
    return end;
  };
  /**
   * Reads optional build metadata such as +sha.123.
   * Leaves the position unchanged if there is no plus sign followed by a name.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position where the opening + should be.
   * @returns {number} The position after the matched metadata, or start if absent.
   * @example findBuildEndIndex('+sha.123 <2', 0) // 8, at the space
   * @example findBuildEndIndex('+', 0) // 0; a plus sign alone is not a match
   */
  const findBuildEndIndex = (range, start) => {
    if (range[start] !== "+") return start;
    let end = findBuildIdentifierEndIndex(range, start + 1);
    if (end === start + 1) return start;
    while (range[end] === ".") {
      const next = findBuildIdentifierEndIndex(range, end + 1);
      if (next === end + 1) break;
      end = next;
    }
    return end;
  };
  /**
   * Reads three numbers separated by dots, then any prerelease and build suffixes.
   * Uses loose rules, so forms such as 01.02.03beta can match here.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position of the first number, after any prefix.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position after the version match, or start if none matches.
   * @example findLooseFullVersionEndIndex('1.2.3-beta+sha <2', 0, digitRuns) // 14
   * @example findLooseFullVersionEndIndex('1.2', 0, digitRuns) // 0; needs three numbers
   */
  const findLooseFullVersionEndIndex = (range, start, digitRuns) => {
    let end = start;
    for (let component = 0; component < 3; component++) {
      const next = findVersionNumberEndIndex(range, end, true, digitRuns);
      if (next === end) return start;
      end = next;
      if (component < 2) {
        if (range[end] !== ".") return start;
        end++;
      }
    }
    const prereleaseEnd = findPrereleaseEndIndex(range, end, true, digitRuns);
    return findBuildEndIndex(range, prereleaseEnd);
  };
  /**
   * Reads one component of a partial or wildcard version, such as 2 or x in 2.x.
   * Numbers use strict leading-zero rules; wildcards take up one character.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position where the component should begin.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position after the component, or start if none matches.
   * @example findPartialVersionComponentEndIndex('2.x', 0, digitRuns) // 1, at the dot
   * @example findPartialVersionComponentEndIndex('2.x', 2, digitRuns) // 3, after x
   */
  const findPartialVersionComponentEndIndex = (range, start, digitRuns) => {
    if (isDigit(range[start])) return findVersionNumberEndIndex(range, start, false, digitRuns);
    return isVersionStart(range[start]) ? start + 1 : start;
  };
  /**
   * Reads up to three components, allowing forms such as 1, 1.2, or 1.x.
   * After the third component, also reads any strict prerelease and build suffixes.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position of a number or wildcard, after any prefix.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position after the matched version text.
   * @example findPartialVersionEndIndex('1.x <2', 0, digitRuns) // 3, at the space
   * @example findPartialVersionEndIndex('1.', 0, digitRuns) // 1; the trailing dot is unread
   */
  const findPartialVersionEndIndex = (range, start, digitRuns) => {
    let end = findPartialVersionComponentEndIndex(range, start, digitRuns);
    for (let component = 0; component < 2; component++) {
      if (range[end] !== ".") return end;
      const next = findPartialVersionComponentEndIndex(range, end + 1, digitRuns);
      if (next === end + 1) return end;
      end = next;
    }
    const prereleaseEnd = findPrereleaseEndIndex(range, end, false, digitRuns);
    return findBuildEndIndex(range, prereleaseEnd);
  };
  /**
   * Finds where a version match ends, without deciding whether the range is valid.
   * Tries a loose full version first, then a partial or wildcard version, just
   * like the old regex's LOOSEPLAIN and XRANGEPLAIN alternatives.
   *
   * @param {string} range The text to read; it is not changed.
   * @param {number} start The position of a number or wildcard, after any prefix.
   * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
   * @returns {number} The position where scanning the next candidate can resume.
   * @example findVersionEndIndex('1.2.3 <2', 0, digitRuns) // 5, at the space
   * @example findVersionEndIndex('1.x <2', 0, digitRuns) // 3, at the space
   */
  const findVersionEndIndex = (range, start, digitRuns) => {
    const fullVersionEnd = findLooseFullVersionEndIndex(range, start, digitRuns);
    return fullVersionEnd !== start
      ? fullVersionEnd
      : findPartialVersionEndIndex(range, start, digitRuns);
  };
  /**
   * Finds the one whitespace character the old replacement would remove.
   * Keeps leading whitespace, skips an optional operator, and checks immediately
   * after it. Returns -1 if there is nothing to remove.
   *
   * @param {string} range The text containing a candidate already found by the caller.
   * @param {number} matchStart The candidate's position, including leading whitespace.
   * @returns {number} The position of the removable whitespace, or -1 if absent.
   * @example findRemovableWhitespaceIndex(' > 1', 0) // 2; keep the space at position 0
   * @example findRemovableWhitespaceIndex('>1', 0) // -1
   */
  const findRemovableWhitespaceIndex = (range, matchStart) => {
    let position = matchStart;
    if (isWhitespace(range[position])) position++;
    if (range[position] === "<" || range[position] === ">") position++;
    if (range[position] === "=") position++;
    return isWhitespace(range[position]) ? position : -1;
  };
  /**
   * Joins an operator to its version, turning > 1.2.3 into >1.2.3.
   * Copies everything else according to the old regex's matching rules.
   * Moves forward through prefixes and whole versions to avoid repeatedly
   * searching the same characters on long inputs.
   *
   * @param {string} range The range text to process; the original string is unchanged.
   * @returns {string} The range with matched operator whitespace removed.
   * @example trimComparatorWhitespace('> 1.2.3 < 2') // '>1.2.3 <2'
   * @example trimComparatorWhitespace('> invalid') // '> invalid'
   */
  const trimComparatorWhitespace = (range) => {
    let result = "";
    let copyFrom = 0;
    let cursor = 0;
    const digitRuns = {
      start: -1,
      end: -1,
      previousStart: -1,
      previousEnd: -1,
    };
    while (cursor < range.length) {
      const matchStart = cursor;
      if (range[cursor] === "<" || range[cursor] === ">") cursor++;
      else if (!isVersionPrefix(range[cursor]) && !isVersionStart(range[cursor])) {
        cursor++;
        continue;
      }
      while (cursor < range.length && isVersionPrefix(range[cursor])) cursor++;
      if (!isVersionStart(range[cursor])) continue;
      const whitespacePosition = findRemovableWhitespaceIndex(range, matchStart);
      if (whitespacePosition !== -1) {
        result += range.slice(copyFrom, whitespacePosition);
        copyFrom = whitespacePosition + 1;
      }
      cursor = findVersionEndIndex(range, cursor, digitRuns);
    }
    return result + range.slice(copyFrom);
  };
  module.exports = trimComparatorWhitespace;
});

// node_modules/semver/classes/range.js
var require_range = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const SPACE_CHARACTERS = /\s+/g;
  var Range = class Range {
    constructor(range, options) {
      options = parseOptions(options);
      if (range instanceof Range) {
        if (
          range.loose === !!options.loose &&
          range.includePrerelease === !!options.includePrerelease
        )
          return range;
        else return new Range(range.raw, options);
      }
      if (range instanceof Comparator) {
        this.raw = range.value;
        this.set = [[range]];
        this.formatted = void 0;
        return this;
      }
      this.options = options;
      this.loose = !!options.loose;
      this.includePrerelease = !!options.includePrerelease;
      this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
      this.set = this.raw
        .split("||")
        .map((r) => this.parseRange(r.trim()))
        .filter((c) => c.length);
      if (!this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const first = this.set[0];
        this.set = this.set.filter((c) => !isNullSet(c[0]));
        if (this.set.length === 0) this.set = [first];
        else if (this.set.length > 1) {
          for (const c of this.set)
            if (c.length === 1 && isAny(c[0])) {
              this.set = [c];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let i = 0; i < this.set.length; i++) {
          if (i > 0) this.formatted += "||";
          const comps = this.set[i];
          for (let k = 0; k < comps.length; k++) {
            if (k > 0) this.formatted += " ";
            this.formatted += comps[k].toString().trim();
          }
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(range) {
      range = range.replace(BUILDSTRIPRE, "");
      const memoKey =
        ((this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) |
          (this.options.loose && FLAG_LOOSE)) +
        ":" +
        range;
      const cached = cache.get(memoKey);
      if (cached) return cached;
      const loose = this.options.loose;
      const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
      range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
      debug("hyphen replace", range);
      range = trimComparatorWhitespace(range);
      debug("comparator trim", range);
      range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
      debug("tilde trim", range);
      range = range.replace(re[t.CARETTRIM], caretTrimReplace);
      debug("caret trim", range);
      let rangeList = range
        .split(" ")
        .map((comp) => parseComparator(comp, this.options))
        .join(" ")
        .split(/\s+/)
        .map((comp) => replaceGTE0(comp, this.options));
      if (loose)
        rangeList = rangeList.filter((comp) => {
          debug("loose invalid filter", comp, this.options);
          return !!comp.match(re[t.COMPARATORLOOSE]);
        });
      debug("range list", rangeList);
      const rangeMap = /* @__PURE__ */ new Map();
      const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
      for (const comp of comparators) {
        if (isNullSet(comp)) return [comp];
        rangeMap.set(comp.value, comp);
      }
      if (rangeMap.size > 1 && rangeMap.has("")) rangeMap.delete("");
      const result = [...rangeMap.values()];
      cache.set(memoKey, result);
      return result;
    }
    intersects(range, options) {
      if (!(range instanceof Range)) throw new TypeError("a Range is required");
      return this.set.some((thisComparators) => {
        return (
          isSatisfiable(thisComparators, options) &&
          range.set.some((rangeComparators) => {
            return (
              isSatisfiable(rangeComparators, options) &&
              thisComparators.every((thisComparator) => {
                return rangeComparators.every((rangeComparator) => {
                  return thisComparator.intersects(rangeComparator, options);
                });
              })
            );
          })
        );
      });
    }
    test(version) {
      if (!version) return false;
      if (typeof version === "string")
        try {
          version = new SemVer(version, this.options);
        } catch (er) {
          return false;
        }
      for (let i = 0; i < this.set.length; i++)
        if (testSet(this.set[i], version, this.options)) return true;
      return false;
    }
  };
  module.exports = Range;
  const cache = new (require_lrucache())();
  const parseOptions = require_parse_options();
  const Comparator = require_comparator();
  const debug = require_debug();
  const SemVer = require_semver();
  const trimComparatorWhitespace = require_trim_comparator_whitespace();
  const { safeRe: re, src, t, tildeTrimReplace, caretTrimReplace } = require_re();
  const { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
  const BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
  const isNullSet = (c) => c.value === "<0.0.0-0";
  const isAny = (c) => c.value === "";
  const isSatisfiable = (comparators, options) => {
    let result = true;
    const remainingComparators = comparators.slice();
    let testComparator = remainingComparators.pop();
    while (result && remainingComparators.length) {
      result = remainingComparators.every((otherComparator) => {
        return testComparator.intersects(otherComparator, options);
      });
      testComparator = remainingComparators.pop();
    }
    return result;
  };
  const parseComparator = (comp, options) => {
    comp = comp.replace(re[t.BUILD], "");
    debug("comp", comp, options);
    comp = replaceCarets(comp, options);
    debug("caret", comp);
    comp = replaceTildes(comp, options);
    debug("tildes", comp);
    comp = replaceXRanges(comp, options);
    debug("xrange", comp);
    comp = replaceStars(comp, options);
    debug("stars", comp);
    return comp;
  };
  const isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
  const invalidXRangeOrder = (M, m, p) => (isX(M) && !isX(m)) || (isX(m) && p && !isX(p));
  const replaceTildes = (comp, options) => {
    return comp
      .trim()
      .split(/\s+/)
      .map((c) => replaceTilde(c, options))
      .join(" ");
  };
  const replaceTilde = (comp, options) => {
    const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
    const z = options.includePrerelease ? "-0" : "";
    return comp.replace(r, (_, M, m, p, pr) => {
      debug("tilde", comp, _, M, m, p, pr);
      let ret;
      if (isX(M)) ret = "";
      else if (isX(m)) ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
      else if (isX(p)) ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
      else if (pr) {
        debug("replaceTilde pr", pr);
        ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
      } else ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
      debug("tilde return", ret);
      return ret;
    });
  };
  const replaceCarets = (comp, options) => {
    return comp
      .trim()
      .split(/\s+/)
      .map((c) => replaceCaret(c, options))
      .join(" ");
  };
  const replaceCaret = (comp, options) => {
    debug("caret", comp, options);
    const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
    const z = options.includePrerelease ? "-0" : "";
    return comp.replace(r, (_, M, m, p, pr) => {
      debug("caret", comp, _, M, m, p, pr);
      let ret;
      if (isX(M)) ret = "";
      else if (isX(m)) ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
      else if (isX(p)) {
        if (M === "0") ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
        else ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
      } else if (pr) {
        debug("replaceCaret pr", pr);
        if (M === "0") {
          if (m === "0") ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
          else ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
        } else ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
      } else {
        debug("no pr");
        if (M === "0") {
          if (m === "0") ret = `>=${M}.${m}.${p} <${M}.${m}.${+p + 1}-0`;
          else ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
        } else ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
      }
      debug("caret return", ret);
      return ret;
    });
  };
  const replaceXRanges = (comp, options) => {
    debug("replaceXRanges", comp, options);
    return comp
      .split(/\s+/)
      .map((c) => replaceXRange(c, options))
      .join(" ");
  };
  const replaceXRange = (comp, options) => {
    comp = comp.trim();
    const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
    return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
      debug("xRange", comp, ret, gtlt, M, m, p, pr);
      if (invalidXRangeOrder(M, m, p)) return comp;
      const xM = isX(M);
      const xm = xM || isX(m);
      const xp = xm || isX(p);
      const anyX = xp;
      if (gtlt === "=" && anyX) gtlt = "";
      pr = options.includePrerelease ? "-0" : "";
      if (xM) {
        if (gtlt === ">" || gtlt === "<") ret = "<0.0.0-0";
        else ret = "*";
      } else if (gtlt && anyX) {
        if (xm) m = 0;
        p = 0;
        if (gtlt === ">") {
          gtlt = ">=";
          if (xm) {
            M = +M + 1;
            m = 0;
            p = 0;
          } else {
            m = +m + 1;
            p = 0;
          }
        } else if (gtlt === "<=") {
          gtlt = "<";
          if (xm) M = +M + 1;
          else m = +m + 1;
        }
        if (gtlt === "<") pr = "-0";
        ret = `${gtlt + M}.${m}.${p}${pr}`;
      } else if (xm) ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
      else if (xp) ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
      debug("xRange return", ret);
      return ret;
    });
  };
  const replaceStars = (comp, options) => {
    debug("replaceStars", comp, options);
    return comp.trim().replace(re[t.STAR], "");
  };
  const replaceGTE0 = (comp, options) => {
    debug("replaceGTE0", comp, options);
    return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
  };
  const hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
    if (isX(fM)) from = "";
    else if (isX(fm)) from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
    else if (isX(fp)) from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
    else if (fpr) from = `>=${from}`;
    else from = `>=${from}${incPr ? "-0" : ""}`;
    if (isX(tM)) to = "";
    else if (isX(tm)) to = `<${+tM + 1}.0.0-0`;
    else if (isX(tp)) to = `<${tM}.${+tm + 1}.0-0`;
    else if (tpr) to = `<=${tM}.${tm}.${tp}-${tpr}`;
    else if (incPr) to = `<${tM}.${tm}.${+tp + 1}-0`;
    else to = `<=${to}`;
    return `${from} ${to}`.trim();
  };
  const testSet = (set, version, options) => {
    for (let i = 0; i < set.length; i++) if (!set[i].test(version)) return false;
    if (version.prerelease.length && !options.includePrerelease) {
      for (let i = 0; i < set.length; i++) {
        debug(set[i].semver);
        if (set[i].semver === Comparator.ANY) continue;
        if (set[i].semver.prerelease.length > 0) {
          const allowed = set[i].semver;
          if (
            allowed.major === version.major &&
            allowed.minor === version.minor &&
            allowed.patch === version.patch
          )
            return true;
        }
      }
      return false;
    }
    return true;
  };
});

// node_modules/semver/functions/satisfies.js
var require_satisfies = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const Range = require_range();
  const satisfies = (version, range, options) => {
    try {
      range = new Range(range, options);
    } catch (er) {
      return false;
    }
    return range.test(version);
  };
  module.exports = satisfies;
});

// node_modules/semver/ranges/min-version.js
var require_min_version = /* @__PURE__ */ __commonJSMin((exports, module) => {
  const SemVer = require_semver();
  const Range = require_range();
  const gt = require_gt();
  const minVersion = (range, loose) => {
    range = new Range(range, loose);
    let minver = new SemVer("0.0.0");
    if (range.test(minver)) return minver;
    minver = new SemVer("0.0.0-0");
    if (range.test(minver)) return minver;
    minver = null;
    for (let i = 0; i < range.set.length; ++i) {
      const comparators = range.set[i];
      let setMin = null;
      comparators.forEach((comparator) => {
        const compver = new SemVer(comparator.semver.version);
        switch (comparator.operator) {
          case ">":
            if (compver.prerelease.length === 0) compver.patch++;
            else compver.prerelease.push(0);
            compver.raw = compver.format();
          case "":
          case ">=":
            if (!setMin || gt(compver, setMin)) setMin = compver;
            break;
          case "<":
          case "<=":
            break;
          /* istanbul ignore next */
          default:
            throw new Error(`Unexpected operation: ${comparator.operator}`);
        }
      });
      if (setMin && (!minver || gt(minver, setMin))) minver = setMin;
    }
    if (minver && range.test(minver)) return minver;
    return null;
  };
  module.exports = minVersion;
});

// node_modules/@noble/hashes/_u64.js
function setU64FromNum(view, byteOffset, n, isLE) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE ? l : h, isLE);
  view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}
var fromNumH, fromNumL;
function init__u64() {
  return (init__u64 = __esmMin(() => {
    fromNumH = (n) => (n / 2 ** 32) | 0;
    fromNumL = (n) => n >>> 0;
  }))();
}

// node_modules/@noble/hashes/utils.js
/**
 * Checks if something is Uint8Array. Be careful: nodejs Buffer will return true.
 * @param a - value to test
 * @returns `true` when the value is a Uint8Array-compatible view.
 * @example
 * Check whether a value is a Uint8Array-compatible view.
 * ```ts
 * isBytes(new Uint8Array([1, 2, 3]));
 * ```
 */
function isBytes(a) {
  return (
    a instanceof Uint8Array ||
    (ArrayBuffer.isView(a) &&
      a.constructor.name === "Uint8Array" &&
      "BYTES_PER_ELEMENT" in a &&
      a.BYTES_PER_ELEMENT === 1)
  );
}
/**
 * Asserts something is a non-negative integer.
 * @param n - number to validate
 * @param title - label included in thrown errors
 * @returns The validated number.
 * @throws On wrong argument types. {@link TypeError}
 * @throws On wrong argument ranges or values. {@link RangeError}
 * @example
 * Validate a non-negative integer option.
 * ```ts
 * anumber(32, 'length');
 * ```
 */
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
/**
 * Asserts something is a boolean.
 * @param value - value to validate
 * @param title - label included in thrown errors
 * @returns The validated boolean.
 * @throws On wrong argument types. {@link TypeError}
 * @example
 * Validate a boolean option.
 * ```ts
 * abool(true, 'enableXOF');
 * ```
 */
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle(title) + "expected boolean, got type=" + typeof value);
  return value;
}
/**
 * Asserts something is Uint8Array.
 * @param value - value to validate
 * @param length - optional exact length constraint
 * @param title - label included in thrown errors
 * @returns The validated byte array.
 * @throws On wrong argument types. {@link TypeError}
 * @throws On wrong argument ranges or values. {@link RangeError}
 * @example
 * Validate that a value is a byte array.
 * ```ts
 * abytes(new Uint8Array([1, 2, 3]));
 * ```
 */
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length)) return value;
  if (length !== void 0) anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes) throw new TypeError(message);
  throw new RangeError(message);
}
/**
 * Asserts a hash instance has not been destroyed or finished.
 * @param instance - hash instance to validate
 * @param checkFinished - whether to reject finalized instances
 * @throws If `checkFinished` is not a boolean. {@link TypeError}
 * @throws If the hash instance has already been destroyed or finalized. {@link Error}
 * @example
 * Validate that a hash instance is still usable.
 * ```ts
 * import { aexists } from '@noble/hashes/utils.js';
 * import { sha256 } from '@noble/hashes/sha2.js';
 * const hash = sha256.create();
 * aexists(hash);
 * ```
 */
function aexists(instance, checkFinished = true) {
  if (checkFinished !== true && checkFinished !== false)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof checkFinished);
  if (instance.destroyed) throw new Error("hash was destroyed");
  if (checkFinished && instance.finished) throw new Error("digest() was already called");
}
/**
 * Asserts output is a sufficiently-sized byte array.
 * @param out - destination buffer
 * @param instance - hash instance providing output length
 * Oversized buffers are allowed; downstream code only promises to fill the first `outputLen` bytes.
 * @throws On wrong argument types. {@link TypeError}
 * @throws On wrong argument ranges or values. {@link RangeError}
 * @example
 * Validate a caller-provided digest buffer.
 * ```ts
 * import { aoutput } from '@noble/hashes/utils.js';
 * import { sha256 } from '@noble/hashes/sha2.js';
 * const hash = sha256.create();
 * aoutput(new Uint8Array(hash.outputLen), hash);
 * ```
 */
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) throw new RangeError('"output" expected length >= ' + min);
}
/**
 * Creates a DataView for byte-level manipulation.
 * @param arr - source typed array
 * @returns DataView over the same buffer region.
 * @example
 * Create a DataView over an existing buffer.
 * ```ts
 * createView(new Uint8Array(4));
 * ```
 */
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
/**
 * Wraps a stateful hash with a bounded direct path for ordinary byte arrays.
 * Algorithm-specific padding, scratch leasing, reentry, and cleanup remain inside `direct`.
 * @param stateful - Existing createHasher-compatible fallback.
 * @param maxLen - Largest input length accepted by the direct path, inclusive.
 * @param direct - Closed short-input implementation.
 * @param onlyDefaultOpts - Whether any supplied options object must use the stateful path.
 * @returns Frozen callable hash with the stateful wrapper's public metadata.
 * @example
 * Wrap a one-block implementation whose padding accepts at most 55 input bytes.
 * ```ts
 * const hash = _wrapShortHash(stateful, 55, direct);
 * ```
 */
function _wrapShortHash(stateful, maxLen, direct, onlyDefaultOpts = false) {
  const U8_PROTOTYPE = Uint8Array.prototype;
  const GET_PROTOTYPE = Object.getPrototypeOf;
  const IS_VIEW = ArrayBuffer.isView;
  const HAS_OWN = Object.prototype.hasOwnProperty;
  const GET_TAG = Object.getOwnPropertyDescriptor(
    GET_PROTOTYPE(U8_PROTOTYPE),
    Symbol.toStringTag,
  ).get;
  const oneShot = (msg, opts) =>
    (onlyDefaultOpts && opts !== void 0) ||
    !IS_VIEW(msg) ||
    GET_PROTOTYPE(msg) !== U8_PROTOTYPE ||
    GET_TAG.call(msg) !== "Uint8Array" ||
    HAS_OWN.call(msg, "length") ||
    HAS_OWN.call(msg, "buffer") ||
    HAS_OWN.call(msg, "byteOffset") ||
    HAS_OWN.call(msg, "byteLength") ||
    msg.length > maxLen
      ? stateful(msg, opts)
      : direct(msg, msg.length);
  return Object.freeze(Object.assign(oneShot, stateful));
}
function _initHasher(hashC, hashCons, info) {
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  if (info) Object.assign(hashC, info);
  return Object.freeze(hashC);
}
/**
 * Internal factory for library-owned fixed-output hashes with static metadata and `outputLen`.
 * Avoids pulling `checkOpts` and `_checkOutputLength` into tree-shaken bundles.
 * @param hashCons - hash constructor or factory
 * @param info - library-owned metadata such as DER OID
 * @returns Frozen callable hash wrapper with `.create()`.
 * @example
 * ```ts
 * import { _createHasher } from '@noble/hashes/utils.js';
 * import { sha256 } from '@noble/hashes/sha2.js';
 * const wrapped = _createHasher(sha256.create);
 * wrapped(new Uint8Array([1]));
 * ```
 * @internal
 */
function _createHasher(hashCons, info) {
  const hashC = (msg, opts) => {
    const h = hashCons(opts);
    try {
      return h.update(msg).digest();
    } catch (error) {
      h.destroy();
      throw error;
    }
  };
  return _initHasher(hashC, hashCons, info);
}
var atitle, oidNist;
function init_utils() {
  return (init_utils = __esmMin(() => {
    atitle = (title) => (title ? `"${title}" ` : "");
    oidNist = (suffix) => ({ oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix]) });
  }))();
}

// node_modules/@noble/hashes/_md.js
/**
 * Initial SHA-2 state: fractional parts of square roots of first 16 primes 2..53.
 * Check out `test/misc/sha2-gen-iv.js` for recomputation guide.
 */
/**
 * Derives the first 32 fractional bits of `fn(p)` for the first `out.length` primes `p`, verified
 * against a 32-bit rolling checksum (`31 * h + w`) so a broken root implementation fails fast.
 * @param out - destination typed array to fill
 * @param fn - root function (`Math.sqrt` or `Math.cbrt`)
 * @param check - expected 32-bit signed polynomial checksum over the derived words
 * @returns The filled `out` array.
 * @throws If the derived words fail the integrity checksum. {@link Error}
 * @example
 * ```ts
 * import { _primeRoots } from '@noble/hashes/_md.js';
 * const iv = _primeRoots(new Uint32Array(8), Math.sqrt, -1516613119);
 * ```
 * @internal
 */
function _primeRoots(out, fn, check) {
  let h = 0;
  for (let p = 2, i = 0; i < out.length; p++) {
    let d = 2;
    while (p % d) d++;
    if (d === p) {
      const w = ((fn(p) % 1) * 2 ** 32) | 0;
      out[i++] = w;
      h = ((h << 5) - h + w) | 0;
    }
  }
  if (h !== check) throw new Error("invalid SHA2 constants");
  return out;
}
var HashMD, SHA256_IV;
function init__md() {
  return (init__md = __esmMin(() => {
    init__u64();
    init_utils();
    HashMD = class {
      blockLen;
      outputLen;
      canXOF = false;
      padOffset;
      isLE;
      buffer;
      view;
      finished = false;
      length = 0;
      pos = 0;
      destroyed = false;
      constructor(blockLen, outputLen, padOffset, isLE) {
        anumber(blockLen, "blockLen");
        anumber(outputLen, "outputLen");
        anumber(padOffset, "padOffset");
        abool(isLE, "isLE");
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE;
        this.buffer = new Uint8Array(blockLen);
        this.view = createView(this.buffer);
      }
      update(data) {
        aexists(this);
        abytes(data);
        const { view, buffer, blockLen } = this;
        const len = data.length;
        let processed = false;
        for (let pos = 0; pos < len;) {
          const take = Math.min(blockLen - this.pos, len - pos);
          if (take === blockLen) {
            if (len - pos < 2 * blockLen && data.byteLength - pos >= blockLen) {
              buffer.set(len === blockLen ? data : data.subarray(pos, pos + blockLen));
              this.process(view, 0);
              buffer.fill(0);
              pos += blockLen;
              processed = true;
              continue;
            }
            const dataView = createView(data);
            for (; blockLen <= len - pos; pos += blockLen) this.process(dataView, pos);
            processed = true;
            continue;
          }
          buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
          this.pos += take;
          pos += take;
          if (this.pos === blockLen) {
            this.process(view, 0);
            this.pos = 0;
            processed = true;
          }
        }
        this.length += data.length;
        if (processed) this.roundClean();
        return this;
      }
      digestInto(out) {
        aexists(this);
        aoutput(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE } = this;
        let { pos } = this;
        buffer[pos++] = 128;
        buffer.fill(0, pos);
        if (this.padOffset > blockLen - pos) {
          this.process(view, 0);
          buffer.fill(0);
        }
        setU64FromNum(view, blockLen - 8, this.length * 8, isLE);
        this.process(view, 0);
        this.roundClean();
        const len = this.outputLen;
        const outLen = len / 4;
        const state = this.get();
        if (len % 4 || outLen > state.length) throw new Error("invalid outputLen");
        for (let i = 0, p = 0; i < outLen; i++, p += 4) {
          const w = state[i];
          if (isLE) {
            out[p] = w;
            out[p + 1] = w >>> 8;
            out[p + 2] = w >>> 16;
            out[p + 3] = w >>> 24;
          } else {
            out[p] = w >>> 24;
            out[p + 1] = w >>> 16;
            out[p + 2] = w >>> 8;
            out[p + 3] = w;
          }
        }
      }
      digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
      }
      _cloneIntoMeta(to) {
        const { buffer, length, finished, destroyed, pos } = this;
        to.destroyed = destroyed;
        to.finished = finished;
        to.length = length;
        to.pos = pos;
        if (pos) to.buffer.set(buffer);
        return to;
      }
      clone() {
        return this._cloneInto();
      }
    };
    SHA256_IV = /* @__PURE__ */ _primeRoots(
      /* @__PURE__ */ new Uint32Array(8),
      Math.sqrt,
      -1516613119,
    );
  }))();
}

// node_modules/@noble/hashes/sha2.js
function setBig32(out, pos, word) {
  out[pos] = word >>> 24;
  out[pos + 1] = word >>> 16;
  out[pos + 2] = word >>> 8;
  out[pos + 3] = word;
}
function sha256Compress(S, W) {
  let A = S[0],
    B = S[1],
    C = S[2],
    D = S[3],
    E = S[4],
    F = S[5],
    G = S[6],
    H = S[7];
  let T1 = 0,
    T2 = 0;
  for (let i = 0; i < 64; i += 2) {
    const j = i & 15;
    let w0 = W[j];
    if (i >= 16) {
      const W15 = W[(j + 1) & 15],
        W2 = W[(j + 14) & 15];
      w0 =
        (((w0 + (((W15 >>> 7) | (W15 << 25)) ^ ((W15 >>> 18) | (W15 << 14)) ^ (W15 >>> 3))) | 0) +
          ((W[(j + 9) & 15] +
            (((W2 >>> 17) | (W2 << 15)) ^ ((W2 >>> 19) | (W2 << 13)) ^ (W2 >>> 10))) |
            0)) |
        0;
      W[j] = w0;
    }
    T1 = (((((H + SHA256_K[i]) | 0) + w0) | 0) + (G ^ (E & (F ^ G)))) | 0;
    T1 = (T1 + (((E >>> 6) | (E << 26)) ^ ((E >>> 11) | (E << 21)) ^ ((E >>> 25) | (E << 7)))) | 0;
    T2 =
      ((((A >>> 2) | (A << 30)) ^ ((A >>> 13) | (A << 19)) ^ ((A >>> 22) | (A << 10))) +
        ((A & B) ^ (C & (A ^ B)))) |
      0;
    H = G;
    G = F;
    F = E;
    E = (D + T1) | 0;
    D = C;
    C = B;
    B = A;
    A = (T1 + T2) | 0;
    const j1 = (i + 1) & 15;
    let w1 = W[j1];
    if (i >= 16) {
      const W15 = W[(j1 + 1) & 15],
        W2 = W[(j1 + 14) & 15];
      w1 =
        (((w1 + (((W15 >>> 7) | (W15 << 25)) ^ ((W15 >>> 18) | (W15 << 14)) ^ (W15 >>> 3))) | 0) +
          ((W[(j1 + 9) & 15] +
            (((W2 >>> 17) | (W2 << 15)) ^ ((W2 >>> 19) | (W2 << 13)) ^ (W2 >>> 10))) |
            0)) |
        0;
      W[j1] = w1;
    }
    T1 = (((((H + SHA256_K[i + 1]) | 0) + w1) | 0) + (G ^ (E & (F ^ G)))) | 0;
    T1 = (T1 + (((E >>> 6) | (E << 26)) ^ ((E >>> 11) | (E << 21)) ^ ((E >>> 25) | (E << 7)))) | 0;
    T2 =
      ((((A >>> 2) | (A << 30)) ^ ((A >>> 13) | (A << 19)) ^ ((A >>> 22) | (A << 10))) +
        ((A & B) ^ (C & (A ^ B)))) |
      0;
    H = G;
    G = F;
    F = E;
    E = (D + T1) | 0;
    D = C;
    C = B;
    B = A;
    A = (T1 + T2) | 0;
  }
  S[0] = (A + S[0]) | 0;
  S[1] = (B + S[1]) | 0;
  S[2] = (C + S[2]) | 0;
  S[3] = (D + S[3]) | 0;
  S[4] = (E + S[4]) | 0;
  S[5] = (F + S[5]) | 0;
  S[6] = (G + S[6]) | 0;
  S[7] = (H + S[7]) | 0;
}
function sha256OneShotCore(input, len, IV, outputLen, W, S) {
  S.set(IV);
  for (let start = 0; ; start += 64) {
    const blockLen = Math.min(64, Math.max(0, len - start));
    let pos = 0;
    for (; pos + 4 <= blockLen; pos += 4) {
      const offset = start + pos;
      W[pos >>> 2] =
        (input[offset] << 24) |
        (input[offset + 1] << 16) |
        (input[offset + 2] << 8) |
        input[offset + 3];
    }
    for (let i = pos >>> 2; i < 16; i++) W[i] = 0;
    let word = 0;
    let shift = 24;
    for (; pos < blockLen; pos++, shift -= 8) word |= input[start + pos] << shift;
    if (len >= start && blockLen < 64) W[pos >>> 2] = word | (128 << shift);
    const last = len - start < 56;
    if (last) W[15] = len * 8;
    sha256Compress(S, W);
    if (last) break;
  }
  const out = new Uint8Array(outputLen);
  for (let pos = 0; pos < outputLen; pos += 4) setBig32(out, pos, S[pos >>> 2]);
  return out;
}
function sha256HashOneShot(input, len, IV, outputLen) {
  const shared = !sha256OneShotBusy;
  const W = shared ? SHA256_W : /* @__PURE__ */ new Int32Array(16);
  const S = shared ? SHA256_S : /* @__PURE__ */ new Int32Array(8);
  if (shared) sha256OneShotBusy = true;
  try {
    return sha256OneShotCore(input, len, IV, outputLen, W, S);
  } finally {
    for (let i = 0; i < 16; i++) W[i] = 0;
    for (let i = 0; i < 8; i++) S[i] = 0;
    if (shared) sha256OneShotBusy = false;
  }
}
function sha256Wrap(stateful, IV) {
  const outputLen = stateful.outputLen;
  return _wrapShortHash(stateful, 119, (input, len) =>
    sha256HashOneShot(input, len, IV, outputLen),
  );
}
var SHA256_K, SHA256_W, sha256OneShotBusy, SHA256_S, SHA2_32B, _SHA256, sha256;
function init_sha2() {
  return (init_sha2 = __esmMin(() => {
    init__md();
    init_utils();
    SHA256_K = /* @__PURE__ */ _primeRoots(
      /* @__PURE__ */ new Int32Array(64),
      Math.cbrt,
      -366505483,
    );
    SHA256_W = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
    sha256OneShotBusy = false;
    SHA256_S = /* @__PURE__ */ new Int32Array(8);
    SHA2_32B = class extends HashMD {
      S;
      constructor(outputLen, IV) {
        super(64, outputLen, 8, false);
        const S = /* @__PURE__ */ new Int32Array(8);
        S.set(IV);
        this.S = S;
      }
      get() {
        return this.S;
      }
      _cloneInto(to) {
        (to ||= new this.constructor()).S.set(this.S);
        return this._cloneIntoMeta(to);
      }
      process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4) SHA256_W[i] = view.getInt32(offset, false);
        sha256Compress(this.S, SHA256_W);
      }
      roundClean() {
        for (let i = 0; i < 16; i++) SHA256_W[i] = 0;
      }
      destroy() {
        this.destroyed = true;
        this.buffer.fill(0);
        for (let i = 0; i < 8; i++) this.S[i] = 0;
      }
    };
    _SHA256 = class extends SHA2_32B {
      constructor() {
        super(32, SHA256_IV);
      }
    };
    sha256 = /* @__PURE__ */ sha256Wrap(
      /* @__PURE__ */ _createHasher(() => new _SHA256(), /* @__PURE__ */ oidNist(1)),
      SHA256_IV,
    );
  }))();
}

// node_modules/@lumis-sh/lumis/dist/chunk-PB6BAAIB.js
function isUtf8Boundary(bytes, offset) {
  return (
    offset === 0 ||
    offset === bytes.length ||
    (offset < bytes.length && (bytes[offset] & 192) !== 128)
  );
}
function validateByteOffset(sourceIndex, index, offset) {
  if (!Number.isSafeInteger(offset) || offset < 0)
    throw new RangeError(`annotation ${index} byte offset must be a non-negative integer`);
  if (offset > sourceIndex.sourceBytes.length)
    throw new RangeError(
      `annotation ${index} ends at byte ${offset}, beyond source length ${sourceIndex.sourceBytes.length}`,
    );
  if (!isUtf8Boundary(sourceIndex.sourceBytes, offset))
    throw new RangeError(`annotation ${index} offset ${offset} is not a UTF-8 character boundary`);
}
function validatePosition(index, position) {
  if (
    !Number.isSafeInteger(position.line) ||
    position.line < 0 ||
    !Number.isSafeInteger(position.column) ||
    position.column < 0
  )
    throw new RangeError(
      `annotation ${index} position must contain non-negative integer line and column values`,
    );
}
function lineByteRange(sourceIndex, index, line) {
  const lineStartIndex = sourceIndex.lineStarts[line];
  if (lineStartIndex === void 0)
    throw new RangeError(
      `annotation ${index} line ${line} is outside the source's ${sourceIndex.lineStarts.length} lines`,
    );
  const nextLineStartIndex = sourceIndex.lineStarts[line + 1];
  const nextLineStart =
    nextLineStartIndex === void 0 ? void 0 : sourceIndex.utf8Offsets[nextLineStartIndex];
  return {
    start: sourceIndex.utf8Offsets[lineStartIndex] ?? 0,
    end: nextLineStart === void 0 ? sourceIndex.sourceBytes.length : nextLineStart - 1,
  };
}
function resolvePosition(sourceIndex, index, position) {
  validatePosition(index, position);
  const line = lineByteRange(sourceIndex, index, position.line);
  const lineStart = line.start;
  const lineLength = line.end - lineStart;
  if (position.column > lineLength)
    throw new RangeError(
      `annotation ${index} column ${position.column} is beyond line ${position.line} byte length ${lineLength}`,
    );
  const offset = lineStart + position.column;
  validateByteOffset(sourceIndex, index, offset);
  return offset;
}
function resolveRange(sourceIndex, index, range) {
  let start;
  let end;
  if (range.type === "offset") {
    start = range.start;
    end = range.end;
    validateByteOffset(sourceIndex, index, start);
    validateByteOffset(sourceIndex, index, end);
  } else if (range.type === "position") {
    start = resolvePosition(sourceIndex, index, range.start);
    end = resolvePosition(sourceIndex, index, range.end);
  } else throw new RangeError(`annotation ${index} has an unknown range type`);
  if (start > end)
    throw new RangeError(
      `annotation ${index} range start must not be after its end: ${start}..${end}`,
    );
  return {
    start,
    end,
  };
}
function resolveAnnotations(sourceIndex, annotations) {
  return annotations.map((annotation, index) => ({
    range: resolveRange(sourceIndex, index, annotation.range),
    data: annotation.data,
  }));
}
function annotationBoundaries(annotations) {
  const boundaries = /* @__PURE__ */ new Map();
  const at = (offset) => {
    const boundary = boundaries.get(offset) ?? {
      starts: [],
      ends: [],
      points: [],
    };
    boundaries.set(offset, boundary);
    return boundary;
  };
  annotations.forEach((annotation, index) => {
    if (annotation.range.start === annotation.range.end) {
      at(annotation.range.start).points.push(index);
      return;
    }
    at(annotation.range.start).starts.push(index);
    at(annotation.range.end).ends.push(index);
  });
  return boundaries;
}
function applyBoundary(boundary, active) {
  for (const index of boundary.ends) active.delete(index);
  for (const index of boundary.starts) active.add(index);
}
function advanceBoundaries(boundaries, active, from, limit) {
  let index = from;
  while (index < boundaries.offsets.length && boundaries.offsets[index] <= limit) {
    applyBoundary(boundaries.byOffset.get(boundaries.offsets[index]), active);
    index += 1;
  }
  return index;
}
function sameLayer(left, right) {
  if (left.type === "annotation") return right.type === "annotation" && left.index === right.index;
  return right.type !== "annotation" && left.id === right.id;
}
function desiredLayers(activeAnnotations, annotations, inputLayers, placement) {
  const annotationLayers = [...activeAnnotations]
    .sort((left, right) => left - right)
    .map((index) => ({
      type: "annotation",
      index,
      annotation: annotations[index],
    }));
  return placement === "outermost"
    ? [...annotationLayers, ...inputLayers]
    : [...inputLayers, ...annotationLayers];
}
function transitionLayers(output, current, desired) {
  let common = 0;
  while (
    common < current.length &&
    common < desired.length &&
    sameLayer(current[common], desired[common])
  )
    common += 1;
  for (let index = current.length - 1; index >= common; index -= 1)
    output.push(closeLayerEvent(current[index]));
  for (const layer of desired.slice(common)) output.push(openLayerEvent(layer));
  return desired;
}
function closeLayerEvent(layer) {
  if (layer.type === "syntax") return { type: "end" };
  if (layer.type === "decoration") return { type: "decorationEnd" };
  return { type: "annotationEnd" };
}
function openLayerEvent(layer) {
  if (layer.type === "syntax")
    return {
      type: "start",
      scope: layer.scope,
      language: layer.language,
    };
  if (layer.type === "decoration")
    return {
      type: "decorationStart",
      decoration: layer.decoration,
    };
  return {
    type: "annotationStart",
    range: layer.annotation.range,
    data: layer.annotation.data,
  };
}
function emitPoints(output, boundaries, annotations, pending, offset) {
  if (!pending.delete(offset)) return;
  for (const index of boundaries.byOffset.get(offset).points) {
    const annotation = annotations[index];
    output.push(
      {
        type: "annotationStart",
        range: annotation.range,
        data: annotation.data,
      },
      { type: "annotationEnd" },
    );
  }
}
function composeSourceEvent(
  event,
  state,
  boundaries,
  activeAnnotations,
  annotations,
  inputLayers,
  placement,
  output,
) {
  state.boundaryIndex = advanceBoundaries(
    boundaries,
    activeAnnotations,
    state.boundaryIndex,
    event.start,
  );
  let cursor = event.start;
  while (cursor < event.end) {
    const boundary = boundaries.offsets[state.boundaryIndex];
    const next = boundary !== void 0 && boundary < event.end ? boundary : event.end;
    state.activeLayers = transitionLayers(
      output,
      state.activeLayers,
      desiredLayers(activeAnnotations, annotations, inputLayers, placement),
    );
    emitPoints(output, boundaries, annotations, state.pendingPoints, cursor);
    if (cursor < next)
      output.push({
        type: "source",
        start: cursor,
        end: next,
      });
    cursor = next;
    state.boundaryIndex = advanceBoundaries(
      boundaries,
      activeAnnotations,
      state.boundaryIndex,
      cursor,
    );
  }
}
function composeAnnotations(events, annotations, sourceIndex) {
  return composeAnnotationsWithPlacement(events, annotations, sourceIndex, "outermost");
}
function composeAnnotationsInnermost(events, annotations, sourceIndex) {
  return composeAnnotationsWithPlacement(events, annotations, sourceIndex, "innermost");
}
function composeAnnotationsWithPlacement(events, annotations, sourceIndex, placement) {
  if (annotations.length === 0) return [...events];
  const resolvedAnnotations = resolveAnnotations(sourceIndex, annotations);
  const byOffset = annotationBoundaries(resolvedAnnotations);
  const boundaries = {
    byOffset,
    offsets: [...byOffset.keys()].sort((left, right) => left - right),
  };
  const activeAnnotations = /* @__PURE__ */ new Set();
  const inputLayers = [];
  const output = [];
  const state = {
    boundaryIndex: 0,
    activeLayers: [],
    pendingPoints: new Set(
      [...byOffset].filter(([, boundary]) => boundary.points.length > 0).map(([offset]) => offset),
    ),
  };
  let nextInputId = 0;
  for (const event of events)
    if (event.type === "source")
      composeSourceEvent(
        event,
        state,
        boundaries,
        activeAnnotations,
        resolvedAnnotations,
        inputLayers,
        placement,
        output,
      );
    else nextInputId = applyInputEvent(event, inputLayers, nextInputId);
  transitionLayers(output, state.activeLayers, []);
  for (const offset of [...state.pendingPoints].sort((left, right) => left - right))
    emitPoints(output, boundaries, resolvedAnnotations, state.pendingPoints, offset);
  return output;
}
function applyInputEvent(event, layers, nextId) {
  switch (event.type) {
    case "start":
      layers.push({
        type: "syntax",
        id: nextId,
        scope: event.scope,
        language: event.language,
      });
      return nextId + 1;
    case "end":
      if (layers.at(-1)?.type === "syntax") layers.pop();
      return nextId;
    case "decorationStart":
      layers.push({
        type: "decoration",
        id: nextId,
        decoration: event.decoration,
      });
      return nextId + 1;
    case "decorationEnd":
      if (layers.at(-1)?.type === "decoration") layers.pop();
      return nextId;
  }
  throw new Error("Unhandled highlight event type");
}
function rainbowBracketScope$1(depth) {
  return RAINBOW_BRACKET_SCOPES$1[
    (Number.isSafeInteger(depth) && depth >= 0 ? depth : 0) % RAINBOW_BRACKET_SCOPES$1.length
  ];
}
function diffWordScope$1(kind) {
  return kind === "removed" ? "diff.minus.word" : "diff.plus.word";
}
function decorationScope$1(decoration) {
  return decoration.type === "diffWord"
    ? diffWordScope$1(decoration.kind)
    : rainbowBracketScope$1(decoration.depth);
}
function composeRainbowDecorations(events, ranges, sourceIndex) {
  return composeInnermostDecorations(
    events,
    ranges.map((range) => ({
      range: {
        type: "offset",
        start: range.startByte,
        end: range.endByte,
      },
      data: {
        type: "rainbowBracket",
        depth: range.depth,
      },
    })),
    sourceIndex,
  );
}
function composeDiffWordDecorations(events, ranges, sourceIndex) {
  return composeInnermostDecorations(
    events,
    ranges.map((range) => ({
      range: {
        type: "offset",
        start: range.startByte,
        end: range.endByte,
      },
      data: {
        type: "diffWord",
        kind: range.kind,
      },
    })),
    sourceIndex,
  );
}
function composeInnermostDecorations(events, annotations, sourceIndex) {
  if (annotations.length === 0) return [...events];
  const composed = composeAnnotationsInnermost(events, annotations, sourceIndex);
  const output = [];
  for (const event of composed)
    if (event.type === "annotationStart")
      output.push({
        type: "decorationStart",
        decoration: event.data,
      });
    else if (event.type === "annotationEnd") output.push({ type: "decorationEnd" });
    else output.push(event);
  return output;
}
function diffWordRanges(sourceBytes, lines, stop = () => false) {
  const ranges = [];
  let start = 0;
  while (start < lines.length) {
    const end = runEnd(lines, start);
    let split = start;
    while (split < end && lines[split].kind === "removed") split += 1;
    const ran = diffRun(sourceBytes, lines.slice(start, split), lines.slice(split, end), stop);
    if (!ran) return void 0;
    for (const range of ran) ranges.push(range);
    start = end;
  }
  return ranges;
}
function runEnd(lines, start) {
  let end = start + 1;
  while (end < lines.length) {
    const previous = lines[end - 1];
    const line = lines[end];
    const startsNewRun = previous.kind === "added" && line.kind === "removed";
    if (line.row !== previous.row + 1 || startsNewRun) break;
    end += 1;
  }
  return end;
}
function sideBytes(lines) {
  return lines.reduce((total, line) => total + line.endByte - line.startByte, 0);
}
function diffRun(sourceBytes, removed, added, stop) {
  if (stop()) return void 0;
  if (sideBytes(removed) > MAX_RUN_SIDE_BYTES || sideBytes(added) > MAX_RUN_SIDE_BYTES) return [];
  const decoder4 = new TextDecoder("utf-8", { ignoreBOM: true });
  const tokenizeWorded = (lines) =>
    lines.map((line) => tokenize(sourceBytes, line, decoder4)).filter((t) => nonSpace(t) > 0);
  const old = tokenizeWorded(removed);
  const neu = tokenizeWorded(added);
  if (old.length === 0 || neu.length === 0) return [];
  const removedRanges = [];
  const addedRanges = [];
  const pairs = pairLines(old, neu, stop);
  if (!pairs) return void 0;
  for (const [i, j, comparison] of pairs) {
    markLine(old[i], comparison.oldChanged, "removed", removedRanges);
    markLine(neu[j], comparison.newChanged, "added", addedRanges);
  }
  return [...removedRanges, ...addedRanges];
}
function pairLines(old, neu, stop) {
  const table = pairingTable(old, neu, stop);
  return table && walkPairs(old, neu, table);
}
function pairingTable(old, neu, stop) {
  const width = neu.length + 1;
  const newWords = neu.map((line) => nonSpace(line));
  const kept = [];
  const best = Array.from({ length: width }, () => 0);
  for (const [i, oldLine] of old.entries()) {
    if (stop()) return void 0;
    const oldWords = nonSpace(oldLine);
    const row = (i + 1) * width;
    best.push(0);
    for (const [j, newLine] of neu.entries()) {
      const shared = sharedTokens(oldLine, oldWords, newLine, newWords[j], stop);
      if (shared === void 0) return void 0;
      kept.push(shared);
      const paired = shared > 0 ? best[row - width + j] + shared : 0;
      best.push(Math.max(paired, best[row - width + j + 1], best[row + j]));
    }
  }
  return {
    kept,
    best,
  };
}
function sharedTokens(oldLine, oldWords, newLine, newWords, stop) {
  if (stop()) return void 0;
  const shared = compare(oldLine, newLine).kept;
  return shared > 0 && shared * 3 >= oldWords && shared * 3 >= newWords ? shared : 0;
}
function walkPairs(old, neu, { kept, best }) {
  const columns = neu.length;
  const at = (i2, j2) => best[i2 * (columns + 1) + j2];
  const pairs = [];
  let i = old.length;
  let j = columns;
  while (i > 0 && j > 0) {
    const shared = kept[(i - 1) * columns + j - 1];
    if (shared > 0 && at(i, j) === at(i - 1, j - 1) + shared) {
      pairs.unshift([i - 1, j - 1, compare(old[i - 1], neu[j - 1])]);
      i -= 1;
      j -= 1;
    } else if (at(i, j) === at(i - 1, j)) i -= 1;
    else j -= 1;
  }
  return pairs;
}
function nonSpace(tokens) {
  return tokens.filter((token) => token.class !== "space").length;
}
function compare(old, neu) {
  const oldChanged = Array.from({ length: old.length }, () => false);
  const newChanged = Array.from({ length: neu.length }, () => false);
  const [prefix, suffix] = commonEnds(old, neu);
  const middle = {
    old: old.slice(prefix, old.length - suffix),
    neu: neu.slice(prefix, neu.length - suffix),
  };
  const table = lcsTable(middle.old, middle.neu);
  const width = middle.old.length + 1;
  let o = 0;
  let n = 0;
  while (n < middle.neu.length && o < middle.old.length)
    if (middle.neu[n].text === middle.old[o].text) {
      o += 1;
      n += 1;
    } else if (table[n * width + o + 1] >= table[(n + 1) * width + o]) {
      oldChanged[prefix + o] = true;
      o += 1;
    } else {
      newChanged[prefix + n] = true;
      n += 1;
    }
  oldChanged.fill(true, prefix + o, prefix + middle.old.length);
  newChanged.fill(true, prefix + n, prefix + middle.neu.length);
  return {
    oldChanged,
    newChanged,
    kept: old.filter((token, index) => !oldChanged[index] && token.class !== "space").length,
  };
}
function commonEnds(old, neu) {
  const shortest = Math.min(old.length, neu.length);
  let prefix = 0;
  while (prefix < shortest && old[prefix].text === neu[prefix].text) prefix += 1;
  let suffix = 0;
  while (
    suffix < shortest - prefix &&
    old[old.length - 1 - suffix].text === neu[neu.length - 1 - suffix].text
  )
    suffix += 1;
  return [prefix, suffix];
}
function lcsTable(old, neu) {
  const width = old.length + 1;
  const table = new Uint32Array((neu.length + 1) * width);
  for (let n = neu.length - 1; n >= 0; n -= 1)
    for (let o = old.length - 1; o >= 0; o -= 1)
      table[n * width + o] =
        neu[n].text === old[o].text
          ? table[(n + 1) * width + o + 1] + 1
          : Math.max(table[(n + 1) * width + o], table[n * width + o + 1]);
  return table;
}
function tokenize(sourceBytes, line, decoder4) {
  const text = decoder4.decode(sourceBytes.subarray(line.startByte, line.endByte));
  const tokens = [];
  let offset = line.startByte;
  for (const char of text) {
    const length = utf8Length(char);
    const tokenClass = classOf(char);
    const last = tokens.at(-1);
    if (last && tokenClass !== "other" && last.class === tokenClass) {
      last.endByte = offset + length;
      last.text += char;
    } else
      tokens.push({
        startByte: offset,
        endByte: offset + length,
        text: char,
        class: tokenClass,
      });
    offset += length;
  }
  return tokens;
}
function utf8Length(char) {
  const codePoint = char.codePointAt(0);
  if (codePoint < 128) return 1;
  if (codePoint < 2048) return 2;
  return codePoint < 65536 ? 3 : 4;
}
function classOf(char) {
  if (WORD.test(char)) return "word";
  return SPACE.test(char) ? "space" : "other";
}
function markLine(tokens, changed, kind, out) {
  const segments = [];
  for (let index = 0; index < changed.length; index += 1) {
    if (!changed[index]) continue;
    const last = segments.at(-1);
    if (
      last &&
      (last[1] + 1 === index || (last[1] + 2 === index && tokens[last[1] + 1].class === "space"))
    )
      last[1] = index;
    else segments.push([index, index]);
  }
  for (const [first, last] of segments)
    out.push({
      startByte: tokens[first].startByte,
      endByte: tokens[last].endByte,
      kind,
    });
}
function utf8ByteLength(codePoint) {
  if (codePoint <= 127) return 1;
  if (codePoint <= 2047) return 2;
  if (codePoint <= 65535) return 3;
  return 4;
}
function buildUtf8OffsetMap(source) {
  const offsets = Array.from({ length: source.length + 1 });
  offsets[0] = 0;
  let codeUnitOffset = 0;
  let byteOffset = 0;
  for (const char of source) {
    offsets[codeUnitOffset] = byteOffset;
    const codePoint = char.codePointAt(0);
    const charCodeUnits = char.length;
    const charBytes = utf8ByteLength(codePoint);
    for (let i = 1; i < charCodeUnits; i += 1) offsets[codeUnitOffset + i] = byteOffset;
    codeUnitOffset += charCodeUnits;
    byteOffset += charBytes;
    offsets[codeUnitOffset] = byteOffset;
  }
  return offsets;
}
function warnUnresolvedInjection(id, advice = "Load it up front.") {
  if (!catalogNames.has(id.toLowerCase())) return;
  if (warnedUnresolved.has(id)) return;
  warnedUnresolved.add(id);
  console.warn(
    `Lumis could not load "${id}", injected inside the document being highlighted. ${advice} See https://docs.lumis.sh/languages`,
  );
}
function buildLineStartMap(source) {
  const starts = [0];
  for (let i = 0; i < source.length; i += 1) if (source[i] === "\n") starts.push(i + 1);
  return starts;
}
function buildSourceMaps(source) {
  const utf8Offsets = buildUtf8OffsetMap(source);
  const lineStarts = buildLineStartMap(source);
  const sourceUtf8ByteLength = utf8Offsets[source.length] ?? 0;
  const utf16Indices = Array.from({ length: sourceUtf8ByteLength + 1 });
  for (const [index, byte] of utf8Offsets.entries()) utf16Indices[byte] ??= index;
  return {
    utf8Offsets,
    utf16Indices,
    lineStarts,
    byteLineStarts: lineStarts.map((index) => utf8Offsets[index] ?? 0),
    sourceBytes: encoder.encode(source),
    sourceLength: source.length,
    sourceUtf8ByteLength,
  };
}
function buildSourceIndex(source) {
  return buildSourceMaps(source);
}
function nodeStartByte(node, maps) {
  return maps.utf8Offsets[node.startIndex] ?? 0;
}
function nodeEndByte(node, maps) {
  return maps.utf8Offsets[node.endIndex] ?? 0;
}
function snapshotCapturesWithMatches(
  captures,
  matches,
  maps,
  firstHighlightPattern,
  captureOffsets,
) {
  const queues = buildCaptureMatchQueues(matches, firstHighlightPattern);
  const result = [];
  let nextMatchIndex = matches.length;
  for (const capture of captures) {
    if (capture.patternIndex < firstHighlightPattern) continue;
    const queue = queues.get(capture.patternIndex)?.get(capture.node.id)?.get(capture.name);
    let matchIndex = queue?.indexes[queue.cursor];
    if (queue && matchIndex != null) queue.cursor += 1;
    else {
      matchIndex = nextMatchIndex;
      nextMatchIndex += 1;
    }
    result.push(snapshotCapture(capture, matchIndex, maps, captureOffsets));
  }
  return {
    captures: result,
    matchCount: nextMatchIndex,
  };
}
function buildCaptureMatchQueues(matches, firstHighlightPattern) {
  const queues = /* @__PURE__ */ new Map();
  for (const [matchIndex, match] of matches.entries()) {
    if (match.patternIndex < firstHighlightPattern) continue;
    for (const capture of match.captures) {
      let nodes = queues.get(capture.patternIndex);
      if (!nodes) {
        nodes = /* @__PURE__ */ new Map();
        queues.set(capture.patternIndex, nodes);
      }
      let names = nodes.get(capture.node.id);
      if (!names) {
        names = /* @__PURE__ */ new Map();
        nodes.set(capture.node.id, names);
      }
      const queue = names.get(capture.name);
      if (queue) queue.indexes.push(matchIndex);
      else
        names.set(capture.name, {
          indexes: [matchIndex],
          cursor: 0,
        });
    }
  }
  return queues;
}
function snapshotCapturesFromMatches(matches, maps, firstHighlightPattern, captureOffsets) {
  const entries = [];
  for (const [matchIndex, match] of matches.entries()) {
    if (match.patternIndex < firstHighlightPattern) continue;
    for (const [position, capture] of match.captures.entries())
      entries.push({
        capture,
        match,
        matchIndex,
        position,
        startByte: nodeStartByte(capture.node, maps),
      });
  }
  entries.sort(
    (a, b) =>
      a.startByte - b.startByte ||
      a.capture.patternIndex - b.capture.patternIndex ||
      a.matchIndex - b.matchIndex ||
      a.position - b.position,
  );
  return {
    captures: entries.map((entry) =>
      snapshotCapture(
        entry.capture,
        entry.matchIndex,
        maps,
        captureOffsets,
        entry.match.setProperties,
      ),
    ),
    matchCount: matches.length,
  };
}
function snapshotCapture(
  capture,
  matchIndex,
  maps,
  captureOffsets,
  setProperties = capture.setProperties,
) {
  const offset = captureOffsets[capture.patternIndex]?.[capture.name];
  const adjusted = offset ? applyCaptureOffset(nodeToRange(capture.node), offset, maps) : void 0;
  return {
    matchIndex,
    patternIndex: capture.patternIndex,
    name: capture.name,
    nodeId: capture.node.id,
    startByte: adjusted
      ? (maps.utf8Offsets[adjusted.startIndex] ?? nodeStartByte(capture.node, maps))
      : nodeStartByte(capture.node, maps),
    endByte: adjusted
      ? (maps.utf8Offsets[adjusted.endIndex] ?? nodeEndByte(capture.node, maps))
      : nodeEndByte(capture.node, maps),
    isMissing: capture.node.isMissing,
    setProperties,
  };
}
function resolveInjection(source, match, language, maps, parentLanguageName) {
  const offsets = language.config.captureOffsets[match.patternIndex];
  const captured = readInjectionCaptures(source, match, language, maps, offsets);
  const setProperties = match.setProperties ?? {};
  const includeChildren = "injection.include-children" in setProperties;
  const ranges = captured.contentCaptures.flatMap((capture) =>
    getCaptureRanges(capture, maps, includeChildren, offsets?.[capture.name]),
  );
  return {
    languageName: injectionLanguageName(captured, setProperties, language, parentLanguageName),
    ranges,
    combined: "injection.combined" in setProperties,
  };
}
function readInjectionCaptures(source, match, language, maps, offsets) {
  let languageName;
  let filenameLanguage;
  const contentCaptures = [];
  for (const capture of match.captures) {
    const metadata = language.config.captureMetadata[capture.name];
    if (!metadata) continue;
    if (metadata.isInjectionContent) contentCaptures.push(capture);
    else if (metadata.isInjectionLanguage) languageName ??= capture.node.text;
    else if (metadata.isInjectionFilename)
      filenameLanguage ??= filenameCaptureLanguage(source, capture, maps, offsets);
  }
  return {
    languageName,
    filenameLanguage,
    contentCaptures,
  };
}
function filenameCaptureLanguage(source, capture, maps, offsets) {
  const range = applyCaptureOffset(nodeToRange(capture.node), offsets?.[capture.name], maps);
  return languageIdForFilename(source.slice(range.startIndex, range.endIndex));
}
function injectionLanguageName(captured, setProperties, language, parentLanguageName) {
  let languageName = captured.languageName ?? captured.filenameLanguage;
  if (!languageName) languageName = setProperties["injection.language"] ?? void 0;
  if (!languageName && "injection.self" in setProperties) languageName = language.definition.id;
  if (!languageName && "injection.parent" in setProperties) languageName = parentLanguageName;
  return languageName;
}
function parseWithin(language, source, budget, includedRanges, progressCallback) {
  let tree;
  try {
    tree = language.parser.parse(source, null, {
      includedRanges,
      progressCallback,
    });
  } catch (cause) {
    if (!(cause instanceof WebAssembly.RuntimeError)) throw cause;
    throw new Error(`parser returned no tree for language '${language.definition.id}'`, { cause });
  }
  if (!tree) {
    language.parser.reset();
    if (!budget.deadline?.passed())
      throw new Error(`parser returned no tree for language '${language.definition.id}'`);
    return null;
  }
  if (budget.deadline?.passed()) {
    tree.delete();
    language.parser.reset();
    return null;
  }
  return tree;
}
function snapshotCaptures(language, rootNode, queryOptions, queryMatches, maps, budget) {
  if (language.config.replayCapturesFromMatches)
    return snapshotCapturesFromMatches(
      queryMatches,
      maps,
      language.config.injectionPatternEnd,
      language.config.captureOffsets,
    );
  const captures = language.config.query.captures(rootNode, queryOptions);
  if (language.config.query.didExceedMatchLimit?.()) budget.exceededMatchLimit = true;
  return snapshotCapturesWithMatches(
    captures,
    queryMatches,
    maps,
    language.config.injectionPatternEnd,
    language.config.captureOffsets,
  );
}
function queryWithin(language, rootNode, queryOptions, maps, budget) {
  const queryMatches = language.config.query.matches(rootNode, queryOptions);
  if (language.config.query.didExceedMatchLimit?.()) budget.exceededMatchLimit = true;
  const snapshot = snapshotCaptures(language, rootNode, queryOptions, queryMatches, maps, budget);
  if (budget.deadline?.passed()) return null;
  return {
    queryMatches,
    snapshot,
  };
}
function collectHighlightLayers(
  source,
  maps,
  runtime2,
  language,
  depth,
  matchLimit,
  budget,
  includedRanges,
  parentLanguageName,
) {
  const progressCallback = budget.deadline ? () => budget.deadline?.passed() ?? false : void 0;
  const tree = parseWithin(language, source, budget, includedRanges, progressCallback);
  if (!tree) return [];
  try {
    const queryOptions = {
      matchLimit,
      ...(progressCallback ? { progressCallback } : {}),
    };
    const queried = queryWithin(language, tree.rootNode, queryOptions, maps, budget);
    if (!queried) return [];
    const { queryMatches, snapshot } = queried;
    const localDefinitionValueEnds = collectLocalDefinitionValueEnds(
      queryMatches,
      language,
      maps,
      snapshot.matchCount,
    );
    const layers = [
      {
        depth,
        language,
        captures: snapshot.captures,
        localDefinitionValueEnds,
      },
    ];
    if (language.config.injectionPatternEnd === 0) return layers;
    layers.push(
      ...collectInjectedLayers(
        queryMatches,
        source,
        maps,
        runtime2,
        language,
        depth,
        matchLimit,
        budget,
        parentLanguageName,
      ),
    );
    return layers;
  } finally {
    tree.delete();
  }
}
function collectInjectedLayers(
  queryMatches,
  source,
  maps,
  runtime2,
  language,
  depth,
  matchLimit,
  budget,
  parentLanguageName,
) {
  const layers = [];
  const combined = /* @__PURE__ */ new Map();
  const inject = (languageName, ranges) => {
    layers.push(
      ...injectedLayers(
        languageName,
        ranges,
        source,
        maps,
        runtime2,
        language,
        depth,
        matchLimit,
        budget,
      ),
    );
  };
  for (const match of queryMatches) {
    if (match.patternIndex >= language.config.injectionPatternEnd) continue;
    const resolved = resolveInjection(source, match, language, maps, parentLanguageName);
    if (!resolved.languageName || resolved.ranges.length === 0) continue;
    if (resolved.combined)
      addCombinedInjection(combined, match.patternIndex, resolved.languageName, resolved.ranges);
    else inject(resolved.languageName, resolved.ranges);
  }
  for (const { languageName, ranges } of combined.values()) {
    ranges.sort((a, b) => a.startIndex - b.startIndex);
    inject(languageName, ranges);
  }
  return layers;
}
function injectedLayers(
  languageName,
  ranges,
  source,
  maps,
  runtime2,
  language,
  depth,
  matchLimit,
  budget,
) {
  const injectedLanguage = resolveInjectedLanguage(runtime2, languageName, budget);
  if (!injectedLanguage) {
    warnUnresolvedInjection(languageName);
    return [];
  }
  if (injectedLanguage.kind !== "wasm") return [];
  return collectHighlightLayers(
    source,
    maps,
    runtime2,
    injectedLanguage,
    depth + 1,
    matchLimit,
    budget,
    ranges,
    language.definition.id,
  );
}
function resolveInjectedLanguage(runtime2, languageName, budget) {
  const loaded = runtime2.getLoadedLanguage(languageName);
  if (loaded || !runtime2.loadInjectedLanguage) return loaded;
  const started = Date.now();
  try {
    return runtime2.loadInjectedLanguage(languageName);
  } finally {
    budget.deadline?.extend(Date.now() - started);
  }
}
function collectLocalDefinitionValueEnds(queryMatches, language, maps, matchCount) {
  const ends = new Uint32Array(matchCount);
  for (const [matchIndex, match] of queryMatches.entries()) {
    const value = match.captures.find(
      (capture) => language.config.captureMetadata[capture.name]?.isLocalDefinitionValue,
    );
    if (value) ends[matchIndex] = nodeEndByte(value.node, maps);
  }
  return ends;
}
function addCombinedInjection(combined, patternIndex, languageName, ranges) {
  const group = combined.get(patternIndex);
  if (group) group.ranges.push(...ranges);
  else
    combined.set(patternIndex, {
      languageName,
      ranges: [...ranges],
    });
}
function getCaptureRanges(capture, maps, includeChildren, offset) {
  const range = applyCaptureOffset(nodeToRange(capture.node), offset, maps);
  if (includeChildren || capture.node.childCount === 0) return [range];
  return maskNamedChildren(capture, range, maps);
}
function maskNamedChildren(capture, range, maps) {
  const ranges = [];
  let startIndex = range.startIndex;
  for (const child of capture.node.children) {
    if (!child?.isNamed) continue;
    const maskStart = Math.max(child.startIndex, range.startIndex);
    const maskEnd = Math.min(child.endIndex, range.endIndex);
    if (maskStart >= maskEnd || maskEnd <= startIndex) continue;
    if (maskStart > startIndex) ranges.push(makeRangeAt(startIndex, maskStart, maps));
    startIndex = maskEnd;
  }
  if (startIndex < range.endIndex) ranges.push(makeRangeAt(startIndex, range.endIndex, maps));
  return ranges;
}
function applyCaptureOffset(range, offset, maps) {
  if (!offset) return range;
  const start = shiftEndpoint(
    range.startIndex,
    range.startPosition.row,
    offset.startRow,
    offset.startColumn,
    maps,
  );
  const end = shiftEndpoint(
    range.endIndex,
    range.endPosition.row,
    offset.endRow,
    offset.endColumn,
    maps,
  );
  if (!start || !end || start.byte > end.byte) return range;
  return makeRange(start.index, end.index, start.position, end.position);
}
function shiftEndpoint(index, row, rowDelta, columnDelta, maps) {
  const byte = maps.utf8Offsets[index];
  const originalLineStart = maps.byteLineStarts[row];
  const targetRow = row + rowDelta;
  const targetLineStart = maps.byteLineStarts[targetRow];
  if (byte == null || originalLineStart == null || targetLineStart == null) return void 0;
  const byteColumn = byte - originalLineStart + columnDelta;
  if (!isSafeColumn(targetRow, byteColumn)) return void 0;
  const targetByte = targetLineStart + byteColumn;
  if (!Number.isSafeInteger(targetByte) || targetByte > endpointLimit(targetRow, rowDelta, maps))
    return;
  const targetIndex = maps.utf16Indices[targetByte];
  const targetUtf16LineStart = maps.lineStarts[targetRow];
  if (targetIndex == null || targetUtf16LineStart == null) return void 0;
  return {
    byte: targetByte,
    index: targetIndex,
    position: {
      row: targetRow,
      column: targetIndex - targetUtf16LineStart,
    },
  };
}
function isSafeColumn(targetRow, byteColumn) {
  return Number.isSafeInteger(targetRow) && Number.isSafeInteger(byteColumn) && byteColumn >= 0;
}
function endpointLimit(targetRow, rowDelta, maps) {
  const nextLineStart = maps.byteLineStarts[targetRow + 1];
  if (rowDelta === 0) return nextLineStart ?? maps.sourceUtf8ByteLength;
  return nextLineStart == null ? maps.sourceUtf8ByteLength : nextLineStart - 1;
}
function indexToPoint(index, lineStarts) {
  let low = 0;
  let high = lineStarts.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const lineStart = lineStarts[mid] ?? 0;
    const nextLineStart = lineStarts[mid + 1] ?? Number.POSITIVE_INFINITY;
    if (index < lineStart) high = mid - 1;
    else if (index >= nextLineStart) low = mid + 1;
    else
      return {
        row: mid,
        column: index - lineStart,
      };
  }
  throw new Error(`Invalid source index ${index}`);
}
function makeRangeAt(startIndex, endIndex, maps) {
  return makeRange(
    startIndex,
    endIndex,
    indexToPoint(startIndex, maps.lineStarts),
    indexToPoint(endIndex, maps.lineStarts),
  );
}
function nodeToRange(node) {
  return makeRange(node.startIndex, node.endIndex, node.startPosition, node.endPosition);
}
function makeRange(startIndex, endIndex, startPosition, endPosition) {
  return {
    startIndex,
    endIndex,
    startPosition,
    endPosition,
  };
}
function assertMatchLimit(matchLimit) {
  if (matchLimit === void 0) return;
  if (!Number.isInteger(matchLimit) || matchLimit < 1 || matchLimit > 65536)
    throw new Error(
      `budget.matchLimit must be an integer from 1 to ${MAX_MATCH_LIMIT}, got ${matchLimit}`,
    );
}
function deadlineIn(timeLimitMs) {
  let at = Date.now() + timeLimitMs;
  const deadline = {
    expired: false,
    extend: (ms) => {
      at += ms;
    },
    passed: () => {
      if (!deadline.expired && Date.now() >= at) deadline.expired = true;
      return deadline.expired;
    },
  };
  return deadline;
}
function assertTimeLimit(timeLimit) {
  if (timeLimit === void 0) return;
  if (!Number.isInteger(timeLimit) || timeLimit < 0)
    throw new Error(`budget.timeLimit must be a whole number of milliseconds, got ${timeLimit}`);
}
function assertBudget(budget) {
  assertMatchLimit(budget?.matchLimit);
  assertTimeLimit(budget?.timeLimit);
}
function buildHighlightEventsWithSourceIndex(source, language, runtime2, options = {}) {
  assertBudget(options.budget);
  const limits = options.budget ?? {};
  const matchLimit = limits.matchLimit ?? 8192;
  const timeLimit = limits.timeLimit ?? 5e3;
  const maps = buildSourceMaps(source);
  const budget = {
    deadline: timeLimit > 0 ? deadlineIn(timeLimit) : void 0,
    exceededMatchLimit: false,
  };
  return finishHighlight(
    source,
    language,
    maps,
    matchLimit,
    budget,
    collectHighlightLayers(source, maps, runtime2, language, 0, matchLimit, budget),
    options,
  );
}
function finishHighlight(source, language, maps, matchLimit, budget, layers, options) {
  const plain = () => ({
    events: [
      {
        type: "source",
        start: 0,
        end: maps.sourceUtf8ByteLength,
      },
    ],
    sourceIndex: maps,
    budget: "time",
  });
  if (budget.deadline?.expired) return plain();
  const events = decorate(source, buildNestedEvents(layers, maps), language, maps, {
    ...options,
    matchLimit,
    budget,
  });
  if (!events) return plain();
  return {
    events,
    sourceIndex: maps,
    budget: budget.exceededMatchLimit ? "matches" : void 0,
  };
}
function queryRainbowBracketRanges(source, language, maps, matchLimit, budget) {
  if (!language.brackets) return [];
  const progressCallback = budget.deadline ? () => budget.deadline?.passed() ?? false : void 0;
  const tree = parseWithin(language, source, budget, void 0, progressCallback);
  if (!tree) return [];
  try {
    const queryOptions = {
      matchLimit,
      ...(progressCallback ? { progressCallback } : {}),
    };
    const pairs = [];
    for (const match of language.brackets.query.matches(tree.rootNode, queryOptions)) {
      if (language.brackets.rainbowExcludePatterns[match.patternIndex]) continue;
      pairs.push(...matchBracketPairs(match, language.brackets.captureMetadata, maps));
    }
    if (language.brackets.query.didExceedMatchLimit?.()) budget.exceededMatchLimit = true;
    return colorizeBracketPairs(pairs);
  } finally {
    tree.delete();
  }
}
function matchBracketPairs(match, captureMetadata, maps) {
  const opens = [];
  const closes = [];
  for (const capture of match.captures) {
    const metadata = captureMetadata[capture.name];
    const range = {
      startByte: nodeStartByte(capture.node, maps),
      endByte: nodeEndByte(capture.node, maps),
    };
    if (metadata?.isOpen) opens.push(range);
    else if (metadata?.isClose) closes.push(range);
  }
  const pairs = [];
  for (let index = 0; index < Math.min(opens.length, closes.length); index += 1) {
    const open = opens[index];
    const close = closes[index];
    if (isBracketPair(open, close))
      pairs.push({
        open,
        close,
      });
  }
  return pairs;
}
function isBracketPair(open, close) {
  return (
    open.startByte < close.endByte &&
    (open.endByte - open.startByte === 1 || close.endByte - close.startByte === 1)
  );
}
function colorizeBracketPairs(pairs) {
  const opens = pairs
    .map((pair) => pair.open)
    .sort((a, b) => a.startByte - b.startByte || a.endByte - b.endByte)
    .filter((range, index, all) => {
      const previous = all[index - 1];
      return (
        !previous || previous.startByte !== range.startByte || previous.endByte !== range.endByte
      );
    });
  const colorPairs = pairs.slice().sort((a, b) => a.close.endByte - b.close.endByte);
  const openStack = [];
  const ranges = [];
  let openIndex = 0;
  for (const pair of colorPairs) {
    while (openIndex < opens.length && opens[openIndex].startByte < pair.close.startByte) {
      openStack.push(opens[openIndex]);
      openIndex += 1;
    }
    const lastOpen = openStack.at(-1);
    if (
      lastOpen &&
      lastOpen.startByte === pair.open.startByte &&
      lastOpen.endByte === pair.open.endByte
    ) {
      const depth = openStack.length - 1;
      ranges.push(
        {
          startByte: pair.open.startByte,
          endByte: pair.open.endByte,
          depth,
        },
        {
          startByte: pair.close.startByte,
          endByte: pair.close.endByte,
          depth,
        },
      );
      openStack.pop();
    }
  }
  return ranges.sort((a, b) => a.startByte - b.startByte || a.endByte - b.endByte);
}
function applyRainbowBrackets(source, events, language, maps, matchLimit, budget) {
  return composeRainbowDecorations(
    events,
    queryRainbowBracketRanges(source, language, maps, matchLimit, budget),
    maps,
  );
}
function decorate(source, events, language, maps, options) {
  const { budget } = options;
  let decorated = events;
  if (options.wordDiff && language.definition.id === DIFF_LANGUAGE) {
    decorated = applyDiffWords(source, decorated, language, maps, budget);
    if (budget.deadline?.passed()) return void 0;
  }
  if (options.rainbowBrackets) {
    decorated = applyRainbowBrackets(source, decorated, language, maps, options.matchLimit, budget);
    if (budget.deadline?.expired) return void 0;
  }
  return decorated;
}
function applyDiffWords(source, events, language, maps, budget) {
  const tree = parseWithin(
    language,
    source,
    budget,
    void 0,
    budget.deadline ? () => budget.deadline?.passed() ?? false : void 0,
  );
  if (!tree) return events;
  try {
    const lines = [];
    let markers = 0;
    for (const node of tree.rootNode.descendantsOfType(["deletion", "addition", "special"])) {
      if (node.type === "special") {
        markers += 1;
        continue;
      }
      lines.push({
        kind: node.type === "deletion" ? "removed" : "added",
        row: node.startPosition.row - markers,
        startByte: nodeStartByte(node, maps) + 1,
        endByte: nodeEndByte(node, maps),
      });
    }
    const stop = () => budget.deadline?.passed() ?? false;
    const ranges = diffWordRanges(maps.sourceBytes, lines, stop);
    return ranges ? composeDiffWordDecorations(events, ranges, maps) : events;
  } finally {
    tree.delete();
  }
}
function takeCapture(layer) {
  const capture = peekCapture(layer);
  if (capture) layer.captureIndex += 1;
  return capture;
}
function consumeLocalCaptures(layer, initialCapture, maps) {
  let capture = initialCapture;
  let definitionTarget;
  let referenceHighlight;
  while (capture.patternIndex < layer.language.config.localsPatternEnd) {
    const applied = applyLocalCapture(layer, capture, maps, definitionTarget != null);
    definitionTarget = applied.definitionTarget ?? definitionTarget;
    referenceHighlight = applied.referenceHighlight ?? referenceHighlight;
    const next = peekCapture(layer);
    if (!next || next.nodeId !== capture.nodeId) return void 0;
    capture = takeCapture(layer);
  }
  return {
    capture,
    definitionTarget,
    referenceHighlight,
  };
}
function applyLocalCapture(layer, capture, maps, hasDefinition) {
  const metadata = layer.language.config.captureMetadata[capture.name];
  if (metadata?.isLocalScope) pushLocalScope(layer, capture);
  else if (metadata?.isLocalDefinition)
    return { definitionTarget: pushLocalDefinition(layer, capture, maps) };
  else if (metadata?.isLocalReference && !hasDefinition)
    return { referenceHighlight: findReferenceHighlight(layer, capture, maps) };
  return {};
}
function chooseHighlightCapture(layer, initialCapture, isLocal) {
  let capture = initialCapture;
  while (true) {
    const next = peekCapture(layer);
    if (!next || next.nodeId !== capture.nodeId) break;
    const following = takeCapture(layer);
    if (isLocal && layer.language.config.nonLocalVariablePatterns[following.patternIndex]) continue;
    if (!layer.language.config.captureMetadata[following.name]?.highlightScope) continue;
    layer.removedMatches[capture.matchIndex] = 1;
    capture = following;
  }
  return capture;
}
function consumeNextHighlight(layer, lastRange, maps) {
  let capture = takeCapture(layer);
  if (!capture) return void 0;
  while (layer.scopeStack.length > 1 && capture.startByte > layer.scopeStack.at(-1).endByte)
    layer.scopeStack.pop();
  const localCaptures = consumeLocalCaptures(layer, capture, maps);
  if (!localCaptures) return void 0;
  ({ capture } = localCaptures);
  const { definitionTarget, referenceHighlight } = localCaptures;
  if (shadowedByShallowerLayer(capture, layer, lastRange)) return void 0;
  capture = chooseHighlightCapture(layer, capture, Boolean(definitionTarget ?? referenceHighlight));
  if (capture.isMissing) return void 0;
  return highlightCapture(layer, capture, definitionTarget, referenceHighlight);
}
function highlightCapture(layer, capture, definitionTarget, referenceHighlight) {
  const scope = layer.language.config.captureMetadata[capture.name]?.highlightScope;
  if (definitionTarget) definitionTarget.highlight = scope;
  const effectiveScope = referenceHighlight ?? scope;
  if (!effectiveScope) return void 0;
  return {
    startByte: capture.startByte,
    endByte: capture.endByte,
    scope: effectiveScope,
    language: layer.language.definition.id,
  };
}
function shadowedByShallowerLayer(capture, layer, lastRange) {
  return (
    lastRange != null &&
    capture.startByte === lastRange.startByte &&
    capture.endByte === lastRange.endByte &&
    layer.depth < lastRange.depth
  );
}
function pushLocalScope(layer, capture) {
  const inheritsValue = capture.setProperties?.["local.scope-inherits"];
  layer.scopeStack.push({
    inherits: inheritsValue == null || inheritsValue === "true",
    endByte: capture.endByte,
    localDefs: [],
  });
}
function pushLocalDefinition(layer, capture, maps) {
  const definition = {
    name: decoder.decode(maps.sourceBytes.subarray(capture.startByte, capture.endByte)),
    valueEndByte: layer.localDefinitionValueEnds[capture.matchIndex],
  };
  layer.scopeStack.at(-1).localDefs.push(definition);
  return definition;
}
function nextBoundary(layer) {
  const nextStart = peekCapture(layer)?.startByte;
  const nextEnd = layer.highlightEndStack.at(-1);
  if (nextStart != null && nextEnd != null)
    return nextStart < nextEnd
      ? {
          offset: nextStart,
          isStart: true,
        }
      : {
          offset: nextEnd,
          isStart: false,
        };
  if (nextStart != null)
    return {
      offset: nextStart,
      isStart: true,
    };
  if (nextEnd != null)
    return {
      offset: nextEnd,
      isStart: false,
    };
}
function findReferenceHighlight(layer, capture, maps) {
  const name = decoder.decode(maps.sourceBytes.subarray(capture.startByte, capture.endByte));
  for (let scopeIndex = layer.scopeStack.length - 1; scopeIndex >= 0; scopeIndex -= 1) {
    const scope = layer.scopeStack[scopeIndex];
    for (let defIndex = scope.localDefs.length - 1; defIndex >= 0; defIndex -= 1) {
      const definition = scope.localDefs[defIndex];
      if (definition.name === name && capture.startByte >= definition.valueEndByte)
        return definition.highlight;
    }
    if (!scope.inherits) break;
  }
}
function peekCapture(layer) {
  while (layer.captureIndex < layer.captures.length) {
    const capture = layer.captures[layer.captureIndex];
    if (layer.removedMatches[capture.matchIndex] !== 0) {
      layer.captureIndex += 1;
      continue;
    }
    return capture;
  }
}
function precedes(candidate, candidateDepth, current, currentDepth) {
  if (candidate.offset !== current.offset) return candidate.offset < current.offset;
  if (candidate.isStart !== current.isStart) return !candidate.isStart;
  return candidateDepth > currentDepth;
}
function nextLayerBoundary(layers) {
  let layer;
  let boundary;
  for (const candidate of layers) {
    const candidateBoundary = nextBoundary(candidate);
    if (
      candidateBoundary &&
      (!boundary || !layer || precedes(candidateBoundary, candidate.depth, boundary, layer.depth))
    ) {
      layer = candidate;
      boundary = candidateBoundary;
    }
  }
  return layer && boundary
    ? {
        layer,
        boundary,
      }
    : void 0;
}
function closeLayerSpan(open, layer, events) {
  let index = open.length - 1;
  for (let candidate = index; candidate >= 0; candidate -= 1)
    if (open[candidate].layer === layer) {
      index = candidate;
      break;
    }
  for (const highlight of open.slice(index))
    if (highlight.written) {
      highlight.written = false;
      events.end();
    }
  open.splice(index, 1);
}
function reopen(open, events) {
  for (const highlight of open)
    if (!highlight.written) {
      highlight.written = true;
      events.start(highlight.capture.scope, highlight.capture.language);
    }
}
function buildNestedEvents(inputLayers, maps) {
  const events = new Coalescing();
  const layers = inputLayers.map((layer) => ({
    ...layer,
    captureIndex: 0,
    removedMatches: new Uint8Array(layer.localDefinitionValueEnds.length),
    scopeStack: [
      {
        inherits: false,
        endByte: Number.POSITIVE_INFINITY,
        localDefs: [],
      },
    ],
    highlightEndStack: [],
  }));
  const open = [];
  let cursor = 0;
  let lastHighlightRange;
  function emitSource(endByte) {
    if (endByte > cursor) {
      reopen(open, events);
      events.source(cursor, endByte);
      cursor = endByte;
    }
  }
  while (true) {
    const next = nextLayerBoundary(layers);
    if (!next) break;
    const { layer, boundary } = next;
    if (!boundary.isStart) {
      layer.highlightEndStack.pop();
      emitSource(boundary.offset);
      closeLayerSpan(open, layer, events);
      continue;
    }
    const capture = consumeNextHighlight(layer, lastHighlightRange, maps);
    if (!capture) continue;
    emitSource(capture.startByte);
    reopen(open, events);
    events.start(capture.scope, capture.language);
    open.push({
      capture,
      layer,
      written: true,
    });
    layer.highlightEndStack.push(capture.endByte);
    lastHighlightRange = {
      startByte: capture.startByte,
      endByte: capture.endByte,
      depth: layer.depth,
    };
  }
  emitSource(maps.sourceUtf8ByteLength);
  return events.finish();
}
function compileBracketConfig(language, QueryCtor, bracketsQuery) {
  if (!bracketsQuery) return void 0;
  let query;
  try {
    query = new QueryCtor(language, bracketsQuery);
  } catch {
    return;
  }
  const captureMetadata = {};
  for (const captureName of query.captureNames)
    captureMetadata[captureName] = {
      isOpen: matchesSpecialCapture(captureName, "open"),
      isClose: matchesSpecialCapture(captureName, "close"),
    };
  const rainbowExcludePatterns = Array.from({ length: query.patternCount() }, (_, patternIndex) => {
    const properties = query.setProperties[patternIndex];
    return properties != null && "rainbow.exclude" in properties;
  });
  return {
    query,
    captureMetadata,
    rainbowExcludePatterns,
  };
}
function notDeclared(what, install) {
  return /* @__PURE__ */ new Error(`${what} could not be resolved from the imported packages or working directory ${(void 0).cwd()}
  install or update ${install}, or pass its language or bundle to createHighlighter()`);
}
function notImported(what, packageName) {
  return /* @__PURE__ */ new Error(`${what} was not imported
  import ${packageName} and pass the whole package to withWasm(), updating it if it has
  no \`languagePackage\` export, or configure a resolver`);
}
async function fetchFromCdns(primary, isDefault) {
  const urls = isDefault ? CDNS.map((base) => primary.replace(CDNS[0], base)) : [primary];
  const failures = [];
  for (const url of urls)
    try {
      const response = await fetch(url);
      if (response.ok) return response;
      failures.push(`HTTP ${response.status} ${response.statusText}`.trim());
    } catch (error) {
      failures.push(error instanceof Error ? error.message : String(error));
    }
  throw new Error([...new Set(failures)].join("; "));
}
function createSharedRuntimeCache() {
  return {
    wasmBytes: /* @__PURE__ */ new Map(),
    wasmLoads: /* @__PURE__ */ new Map(),
    packages: /* @__PURE__ */ new Map(),
    packageLoads: /* @__PURE__ */ new Map(),
  };
}
function cacheKey(ref) {
  return `${ref.name}-${ref.version}-${ref.sha256}`;
}
function isWasmRef(wasm) {
  return "packageName" in wasm && "name" in wasm && "version" in wasm && "sha256" in wasm;
}
function isRuntimeWasmInput(wasm) {
  return !(typeof wasm === "object" && wasm !== null && isWasmRef(wasm));
}
function parseLanguagePackage(data, expectedPackageName) {
  const value = parseLanguagePackageValue(JSON.parse(decoder2.decode(data)), expectedPackageName);
  const owners = /* @__PURE__ */ new Map();
  for (const [id, language] of Object.entries(value.languages)) {
    const owner = normalizeLanguageName(id);
    if (owners.has(owner))
      throw new Error(`Invalid Lumis language package: ${expectedPackageName}`);
    owners.set(owner, owner);
    for (const alias of language.aliases) {
      const existing = owners.get(normalizeLanguageName(alias));
      if (existing !== void 0 && existing !== owner)
        throw new Error(`Invalid Lumis language package: ${expectedPackageName}`);
      owners.set(normalizeLanguageName(alias), owner);
    }
  }
  return value;
}
function invalidLanguagePackage(expectedPackageName) {
  throw new Error(`Invalid Lumis language package: ${expectedPackageName}`);
}
function requireObject(value, expectedPackageName) {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return invalidLanguagePackage(expectedPackageName);
  return value;
}
function property(value, key) {
  return Reflect.get(value, key);
}
function requireString(value, expectedPackageName) {
  return typeof value === "string" ? value : invalidLanguagePackage(expectedPackageName);
}
function optionalString(value, expectedPackageName) {
  if (value === void 0) return void 0;
  return requireString(value, expectedPackageName);
}
function optionalNullableString(value, expectedPackageName) {
  if (value === void 0 || value === null) return void 0;
  return requireString(value, expectedPackageName);
}
function requireStringArray(value, expectedPackageName) {
  if (!Array.isArray(value)) return invalidLanguagePackage(expectedPackageName);
  return value.map((entry) => requireString(entry, expectedPackageName));
}
function parsePackagedLanguage(value, expectedPackageName) {
  const language = requireObject(value, expectedPackageName);
  return {
    aliases: requireStringArray(property(language, "aliases"), expectedPackageName),
    highlights: requireString(property(language, "highlights"), expectedPackageName),
    injections: optionalString(property(language, "injections"), expectedPackageName),
    locals: optionalString(property(language, "locals"), expectedPackageName),
    brackets: optionalString(property(language, "brackets"), expectedPackageName),
  };
}
function parseLanguagePackageValue(value, expectedPackageName) {
  const packageValue = requireObject(value, expectedPackageName);
  const packageName = requireString(property(packageValue, "packageName"), expectedPackageName);
  const version = requireString(property(packageValue, "version"), expectedPackageName);
  const parserValue = requireObject(property(packageValue, "parser"), expectedPackageName);
  const parserName = requireString(property(parserValue, "name"), expectedPackageName);
  const grammarName = requireString(property(parserValue, "grammarName"), expectedPackageName);
  const parserSha256 = requireString(property(parserValue, "sha256"), expectedPackageName);
  const languagesValue = requireObject(property(packageValue, "languages"), expectedPackageName);
  if (
    !isValidPackageManifest({
      packageName,
      expectedPackageName,
      version,
      parserName,
      grammarName,
      parserSha256,
    })
  )
    return invalidLanguagePackage(expectedPackageName);
  const entries = Object.keys(languagesValue).map((id) => [
    id,
    parsePackagedLanguage(property(languagesValue, id), expectedPackageName),
  ]);
  const languages = Object.fromEntries(entries);
  Object.setPrototypeOf(languages, null);
  if (Object.keys(languages).length === 0) return invalidLanguagePackage(expectedPackageName);
  return {
    packageName,
    version,
    parser: {
      name: parserName,
      grammarName,
      upstreamVersion: optionalNullableString(
        property(parserValue, "upstreamVersion"),
        expectedPackageName,
      ),
      revision: optionalNullableString(property(parserValue, "revision"), expectedPackageName),
      sha256: parserSha256,
    },
    languages,
  };
}
function isValidPackageManifest(fields) {
  return (
    fields.packageName === fields.expectedPackageName &&
    isValidPackageName(fields.expectedPackageName) &&
    isSafePackagePathSegment(fields.version) &&
    isSafePackagePathSegment(fields.parserName) &&
    fields.grammarName.length > 0 &&
    /^[0-9a-f]{64}$/u.test(fields.parserSha256)
  );
}
function isValidPackageName(value) {
  if (value.length === 0 || encoder2.encode(value).byteLength > 214) return false;
  let segments;
  if (value.startsWith("@")) {
    const scoped = value.slice(1);
    const slash = scoped.indexOf("/");
    if (slash < 0 || scoped.includes("/", slash + 1)) return false;
    segments = [scoped.slice(0, slash), scoped.slice(slash + 1)];
  } else {
    if (value.includes("/")) return false;
    segments = [value];
  }
  return segments.every((segment) => /^[a-z0-9][a-z0-9._-]*$/u.test(segment));
}
function isSafePackagePathSegment(value) {
  const stem = value.split(".", 1)[0].replace(/[ .]+$/u, "");
  let hasForbiddenCharacter = false;
  for (let index = 0; index < value.length; index += 1)
    if (value.charCodeAt(index) <= 31 || '<>:"/\\|?*'.includes(value[index])) {
      hasForbiddenCharacter = true;
      break;
    }
  return (
    value !== "" &&
    value !== "." &&
    value !== ".." &&
    !/[ .]$/u.test(value) &&
    !hasForbiddenCharacter &&
    !/^(?:con|prn|aux|nul|clock\$|conin\$|conout\$|com[1-9¹²³]|lpt[1-9¹²³])$/u.test(
      normalizeLanguageName(stem),
    )
  );
}
function isCompatibleLanguagePackageVersion(version) {
  return (0, import_satisfies.default)(version, LANGUAGE_PACKAGE_VERSION_RANGE);
}
function incompatiblePackageVersion(packageMetadata) {
  return /* @__PURE__ */ new Error(
    `Language package ${packageMetadata.packageName}@${packageMetadata.version} does not satisfy the supported range ${LANGUAGE_PACKAGE_VERSION_RANGE}`,
  );
}
function packagedLanguage(language, packageMetadata) {
  const requested = normalizeLanguageName(language.id);
  for (const [id, definition] of Object.entries(packageMetadata.languages))
    if (
      normalizeLanguageName(id) === requested ||
      definition.aliases.some((alias) => normalizeLanguageName(alias) === requested)
    )
      return [id, definition];
  throw new Error(
    `Language "${language.id}" is not provided by ${packageMetadata.packageName}@${packageMetadata.version}`,
  );
}
async function loadTreeSitter() {
  treeSitterPromise ??= import("./web-tree-sitter-SRDXGJEB-nwXop1t3.js").then((module) => {
    treeSitterModule = module;
    return module;
  });
  return treeSitterPromise;
}
async function trackLoad(loads, key, promise) {
  loads.set(key, promise);
  try {
    return await promise;
  } finally {
    loads.delete(key);
  }
}
function hex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function sha256Hex(data) {
  if (!globalThis.crypto?.subtle) return hex(sha256(data));
  return hex(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", ownedBuffer(data))));
}
function ownedBuffer(data) {
  return data.buffer instanceof ArrayBuffer &&
    data.byteOffset === 0 &&
    data.byteLength === data.buffer.byteLength
    ? data.buffer
    : data.slice().buffer;
}
async function handedParser(bytes) {
  return {
    bytes,
    digest: await sha256Hex(bytes),
  };
}
function isParserLocation(wasm) {
  return Object.prototype.toString.call(wasm) !== "[object WebAssembly.Module]";
}
function handedModule(module) {
  let digest = moduleKeys.get(module);
  if (digest === void 0) {
    digest = `module-${nextModuleKey++}`;
    moduleKeys.set(module, digest);
  }
  return {
    module,
    digest,
  };
}
function wasmReader(bytes) {
  let offset = 0;
  const take = (length) => {
    if (offset + length > bytes.length) throw new RangeError("truncated WebAssembly module");
    offset += length;
    return bytes.subarray(offset - length, offset);
  };
  const byte = () => take(1)[0];
  const u32 = () => {
    let value = 0;
    for (let shift = 0; shift < 35; shift += 7) {
      const next = byte();
      value += (next & 127) * 2 ** shift;
      if (next < 128) return value;
    }
    throw new RangeError("malformed WebAssembly integer");
  };
  return {
    take,
    byte,
    u32,
    done: () => offset >= bytes.length,
  };
}
function exportedFunctionNames(bytes) {
  const module = wasmReader(bytes);
  if (!WASM_MAGIC.every((expected) => module.byte() === expected))
    throw new TypeError("not a WebAssembly module");
  module.take(4);
  while (!module.done()) {
    const id = module.byte();
    const section = wasmReader(module.take(module.u32()));
    if (id === EXPORT_SECTION) return functionExports(section);
  }
  return [];
}
function functionExports(section) {
  const names = [];
  for (let count = section.u32(); count > 0; count -= 1) {
    const name = decoder2.decode(section.take(section.u32()));
    const kind = section.byte();
    section.u32();
    if (kind === FUNCTION_EXPORT) names.push(name);
  }
  return names;
}
function parserExports(parser) {
  return "module" in parser
    ? WebAssembly.Module.exports(parser.module)
        .filter(({ kind }) => kind === "function")
        .map(({ name }) => name)
    : exportedFunctionNames(parser.bytes);
}
function inspectParserGrammar(parser) {
  let exports;
  try {
    exports = parserExports(parser);
  } catch (error) {
    return {
      ok: false,
      detail: error instanceof Error ? error.message : String(error),
    };
  }
  const names = exports
    .filter((name) => name.startsWith("tree_sitter_"))
    .map((name) => name.slice(12))
    .filter((name) => !name.startsWith("external_scanner_"));
  return names.length === 1
    ? {
        ok: true,
        name: names[0],
      }
    : {
        ok: false,
        detail: `expected one grammar export, got ${names.length}`,
      };
}
async function downloadParserWasm(source, languageId2, packageName) {
  const response = await fetch(source);
  if (!response.ok)
    throw parserDownloadError(
      `could not download parser WASM for ${languageId2}: HTTP ${response.status} ${response.statusText}`,
      source,
      packageName,
    );
  const data = new Uint8Array(await response.arrayBuffer());
  if (!WASM_MAGIC.every((byte, index) => data[index] === byte)) {
    const type = response.headers.get("content-type");
    throw parserDownloadError(
      `the ${languageId2} parser at ${source} is not WebAssembly: the server sent ${data.byteLength} bytes${type ? ` of ${type}` : ""}`,
      source,
      packageName,
    );
  }
  return data;
}
function parserDownloadError(message, source, packageName) {
  return new Error(
    underViteDeps(source)
      ? `${message}
  Vite 7 and older pre-bundle ${packageName} away from its parser file: add it to optimizeDeps.exclude, or upgrade to Vite 8`
      : message,
  );
}
function underViteDeps(source) {
  try {
    return /\/deps\/[^/]+\.wasm$/u.test(new URL(source, globalThis.location?.href).pathname);
  } catch {
    return false;
  }
}
function requireParserGrammar(cached, source, parser, expected) {
  cached.grammar ??= inspectParserGrammar(source);
  if (!cached.grammar.ok)
    throw new Error(`invalid parser grammar export for '${parser.name}': ${cached.grammar.detail}`);
  if (cached.grammar.name !== expected)
    throw new Error(
      `invalid parser grammar for '${parser.name}': expected '${expected}', got '${cached.grammar.name}'`,
    );
}
async function verifyWasm(ref, data) {
  const actual = await sha256Hex(data);
  if (actual !== ref.sha256)
    throw new Error(
      `Invalid WASM integrity for ${ref.name}@${ref.version}: expected sha256-${ref.sha256}, got sha256-${actual}`,
    );
  return data;
}
function matchesSpecialCapture(name, base) {
  return name === base;
}
function isNonHighlightCapture(name) {
  return (
    name.length === 0 ||
    name.startsWith("_") ||
    NON_HIGHLIGHT_CAPTURES.some((special) => matchesSpecialCapture(name, special))
  );
}
function resolveHighlightName(captureName) {
  const name = captureName.startsWith("@") ? captureName.slice(1) : captureName;
  if (isNonHighlightCapture(name)) return void 0;
  if (HIGHLIGHT_NAMES_SET.has(name)) return name;
  const captureParts = new Set(name.split("."));
  let best;
  let bestLen = 0;
  for (const recognized of HIGHLIGHT_NAMES) {
    const recognizedParts = recognized.split(".");
    if (
      recognizedParts.length > bestLen &&
      recognizedParts.every((part) => captureParts.has(part))
    ) {
      best = recognized;
      bestLen = recognizedParts.length;
    }
  }
  return best;
}
function isLuaExponent(value) {
  if (value === void 0) return true;
  const magnitude = value.replace(/^[+-]/u, "").replace(/^0+/u, "");
  return (
    magnitude.length < MAX_LUA_EXPONENT.length ||
    (magnitude.length === MAX_LUA_EXPONENT.length && magnitude <= MAX_LUA_EXPONENT)
  );
}
function parseBinaryOffset(match) {
  let value = 0;
  for (const digit of match[2]) value = value * 2 + Number(digit);
  return match[1] === "-" ? -value : value;
}
function parseHexOffset(match) {
  const exponent = { value: Number(match[3] ?? 0) };
  const mantissa = parseHexMantissa(match[2], exponent);
  const negative = match[1] === "-";
  if (mantissa.significand === 0n) return negative ? -0 : 0;
  return hexBitsToFloat(
    roundHexSignificand(
      mantissa.inexact ? mantissa.significand | 1n : mantissa.significand,
      exponent,
    ),
    exponent,
    negative,
  );
}
function parseHexMantissa(mantissa, exponent) {
  let significand = 0n;
  let seenPoint = false;
  let inexact = false;
  for (const character of mantissa) {
    if (character === ".") {
      seenPoint = true;
      continue;
    }
    const digit = BigInt(Number.parseInt(character, 16));
    if (significand >> 124n === 0n) significand = (significand << 4n) | digit;
    else {
      exponent.value += 4;
      inexact ||= digit !== 0n;
    }
    if (seenPoint) exponent.value -= 4;
  }
  return {
    significand,
    inexact,
  };
}
function roundHexSignificand(significand, exponent) {
  let roundBits = significand.toString(2).length - 1 - SIGNIFICAND_BITS;
  if (exponent.value < MINIMUM_SUBNORMAL_EXPONENT - roundBits)
    roundBits = MINIMUM_SUBNORMAL_EXPONENT - exponent.value;
  exponent.value += roundBits;
  if (roundBits < 0) return significand << BigInt(-roundBits);
  if (roundBits === 0) return significand;
  const shifted = shiftForRounding(significand, roundBits);
  const trailing = Number(shifted & 7n);
  return (shifted >> 2n) + BigInt((200 >> trailing) & 1);
}
function shiftForRounding(significand, roundBits) {
  if (roundBits === 1) return significand << 1n;
  if (roundBits <= 2) return significand;
  const shift = roundBits - 2;
  if (shift >= 128) return 1n;
  const discarded = significand & ((1n << BigInt(shift)) - 1n);
  return (significand >> BigInt(shift)) | BigInt(discarded !== 0n);
}
function hexBitsToFloat(significand, exponent, negative = false) {
  let bits = significand + (BigInt(exponent.value - MINIMUM_SUBNORMAL_EXPONENT) << 52n);
  if (bits >= INFINITY_BITS) bits = INFINITY_BITS;
  if (negative) bits |= 1n << 63n;
  const view = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
  view.setBigUint64(0, bits);
  return view.getFloat64(0);
}
function parseOffsetDelta(input) {
  const value = input.replace(/^[\t\n\v\f\r ]+/u, "").replace(/[\t\n\v\f\r ]+$/u, "");
  if (value.length === 0) return void 0;
  const binary = BINARY_OFFSET.exec(value);
  const hexadecimal = HEX_OFFSET.exec(value);
  const decimal = DECIMAL_OFFSET.exec(value);
  let parsed = NaN;
  if (binary) parsed = parseBinaryOffset(binary);
  else if (hexadecimal && isLuaExponent(hexadecimal[3])) parsed = parseHexOffset(hexadecimal);
  else if (decimal && isLuaExponent(decimal[1])) parsed = Number(value);
  return Number.isSafeInteger(parsed) ? (parsed === 0 ? 0 : parsed) : void 0;
}
function compileHighlightConfig(
  language,
  QueryCtor,
  highlightsQuery,
  injectionsQuery = "",
  localsQuery = "",
) {
  const replayCapturesFromMatches = highlightsQuery.includes("inherits: html_tags");
  const querySource = `${injectionsQuery}${localsQuery}${highlightsQuery}`;
  const localsQueryOffset = injectionsQuery.length;
  const highlightsQueryOffset = injectionsQuery.length + localsQuery.length;
  const query = new QueryCtor(language, querySource);
  let injectionPatternEnd = 0;
  let localsPatternEnd = 0;
  for (let i = 0; i < query.patternCount(); i += 1) {
    const patternOffset = query.startIndexForPattern(i);
    if (patternOffset < highlightsQueryOffset) localsPatternEnd += 1;
    if (patternOffset < localsQueryOffset) injectionPatternEnd += 1;
  }
  const captureMetadata = {};
  for (const captureName of query.captureNames)
    captureMetadata[captureName] = {
      highlightScope: resolveHighlightName(captureName),
      isInjectionContent: matchesSpecialCapture(captureName, "injection.content"),
      isInjectionLanguage: matchesSpecialCapture(captureName, "injection.language"),
      isInjectionFilename: matchesSpecialCapture(captureName, "injection.filename"),
      isLocalScope: matchesSpecialCapture(captureName, "local.scope"),
      isLocalDefinition: matchesSpecialCapture(captureName, "local.definition"),
      isLocalDefinitionValue: matchesSpecialCapture(captureName, "local.definition-value"),
      isLocalReference: matchesSpecialCapture(captureName, "local.reference"),
    };
  const nonLocalVariablePatterns = Array.from({ length: query.patternCount() }, (_, index) => {
    const refuted = query.refutedProperties[index] ?? {};
    return Object.prototype.hasOwnProperty.call(refuted, "local");
  });
  function parseOffsetDeltas(deltas) {
    const values = [0, 0, 0, 0];
    for (const [index, delta] of deltas.slice(0, values.length).entries()) {
      let value;
      if (delta.type === "capture") {
        const captureIndex = query.captureIndexForName(delta.name);
        value = captureIndex >= 0 ? captureIndex + 1 : void 0;
      } else value = parseOffsetDelta(delta.value);
      if (value === void 0) return void 0;
      values[index] = value;
    }
    return {
      startRow: values[0],
      startColumn: values[1],
      endRow: values[2],
      endColumn: values[3],
    };
  }
  const captureOffsets = Array.from({ length: query.patternCount() }, (_, patternIndex) => {
    let offsets;
    for (const predicate of query.predicatesForPattern(patternIndex) ?? []) {
      if (predicate.operator !== "offset!") continue;
      const [captureStep, ...deltas] = predicate.operands;
      if (captureStep?.type !== "capture") continue;
      const parsed = parseOffsetDeltas(deltas);
      if (!parsed) continue;
      offsets ??= {};
      offsets[captureStep.name] = parsed;
    }
    return offsets;
  });
  return {
    query,
    injectionPatternEnd,
    localsPatternEnd,
    replayCapturesFromMatches,
    captureMetadata,
    nonLocalVariablePatterns,
    captureOffsets,
  };
}
function createLanguagesModule(runtime2) {
  let configuredDefaultResolver = DEFAULT_RESOLVER;
  let configuredLanguagePackageResolver = DEFAULT_LANGUAGE_PACKAGE_RESOLVER;
  const moduleCache = createSharedRuntimeCache();
  const parserModules = /* @__PURE__ */ new Map();
  const injectable = /* @__PURE__ */ new Map();
  function shareInjectable(prepared) {
    const { id } = prepared.definition;
    const aliases = prepared.definition.aliases.filter(
      (alias) => CATALOG_LANGUAGE_IDS.get(normalizeLanguageName(alias)) === id,
    );
    const shared = {
      ...prepared,
      definition: {
        ...prepared.definition,
        aliases,
      },
    };
    for (const name of [id, ...aliases]) injectable.set(normalizeLanguageName(name), shared);
  }
  function parserModuleFor(digest) {
    let parserModule = parserModules.get(digest);
    if (!parserModule) {
      parserModule = {};
      parserModules.set(digest, parserModule);
    }
    return parserModule;
  }
  function instantiateParserSync(Language, parserModule, module) {
    try {
      parserModule.language = Language.loadSync(module);
      return parserModule.language;
    } catch (error) {
      parserModule.failure = { error };
      throw error;
    }
  }
  async function loadParserLanguage(Language, parser, packaged) {
    const parserModule = parserModuleFor(parser.digest);
    requireParserGrammar(parserModule, parser, packaged.wasm, packaged.grammarName);
    if (parserModule.language) return parserModule.language;
    if (parserModule.failure) throw parserModule.failure.error;
    if (parserModule.loading) return parserModule.loading;
    if ("module" in parser) return instantiateParserSync(Language, parserModule, parser.module);
    if (parser.bytes.byteLength <= SYNC_INSTANTIATE_LIMIT)
      return instantiateParserSync(
        Language,
        parserModule,
        new WebAssembly.Module(ownedBuffer(parser.bytes)),
      );
    parserModule.loading = Language.load(parser.bytes).then(
      (language) => {
        parserModule.language = language;
        return language;
      },
      (error) => {
        parserModule.failure = { error };
        throw error;
      },
    );
    return parserModule.loading;
  }
  class HighlighterRuntime {
    explicitResolver;
    explicitLanguagePackageResolver;
    sharedCache;
    loadedLanguages = /* @__PURE__ */ new Map();
    aliasMap = /* @__PURE__ */ new Map();
    languageLoads = /* @__PURE__ */ new Map();
    bracketCompilers = /* @__PURE__ */ new WeakMap();
    constructor(options = {}) {
      this.explicitResolver = options.wasmResolver;
      this.explicitLanguagePackageResolver = options.languagePackageResolver;
      this.sharedCache = options.sharedCache ?? moduleCache;
      for (const alias of PLAINTEXT_ALIASES)
        this.aliasMap.set(normalizeLanguageName(alias), PLAINTEXT_LANG_ID);
    }
    get resolver() {
      return this.explicitResolver ?? configuredDefaultResolver;
    }
    get languagePackageResolver() {
      return this.explicitLanguagePackageResolver ?? configuredLanguagePackageResolver;
    }
    /** Whether the caller supplied either resolver, and so said where parsers come from. */
    get callerResolved() {
      return (
        this.resolver !== DEFAULT_RESOLVER ||
        this.languagePackageResolver !== DEFAULT_LANGUAGE_PACKAGE_RESOLVER
      );
    }
    acceptsPackage(packageMetadata) {
      return isCompatibleLanguagePackageVersion(packageMetadata.version);
    }
    /**
     * The language package an imported package carries, checked the way one
     * read from disk or a resolver is. It is the package's own, so nothing is
     * resolved.
     */
    importedPackage(languagePackage, packageName) {
      const packageMetadata = parseLanguagePackage(
        encoder2.encode(JSON.stringify(languagePackage)),
        packageName,
      );
      if (!this.acceptsPackage(packageMetadata)) throw incompatiblePackageVersion(packageMetadata);
      return packageMetadata;
    }
    /**
     * The manifest an installed `@lumis-sh/wasm-*` package ships, if one is.
     *
     * Resolved through the package's `./lumis.json` export rather than read off
     * its default export: in Node that entry point *is* the parser bytes, so
     * there was never a URL there to derive a path from. The export map is what
     * the package actually publishes the manifest under.
     */
    async loadInstalledLanguagePackage(packageName) {
      const resolved = await runtime2.resolveInstalledManifest?.(packageName);
      if (!resolved) return void 0;
      const bytes = await runtime2.readResolvedWasmFromDisk(resolved);
      if (!bytes) return void 0;
      try {
        return parseLanguagePackage(bytes, packageName);
      } catch {
        return;
      }
    }
    async fetchLanguagePackage(packageName) {
      const resolver = this.languagePackageResolver;
      const source = resolver(packageName, LANGUAGE_PACKAGE_VERSION_RANGE);
      const disk = await runtime2.readResolvedWasmFromDisk(source);
      if (disk) {
        const packageMetadata2 = parseLanguagePackage(disk, packageName);
        if (this.acceptsPackage(packageMetadata2)) return packageMetadata2;
        throw incompatiblePackageVersion(packageMetadata2);
      }
      const response = await fetchFromCdns(
        typeof source === "string" ? source : source.href,
        resolver === DEFAULT_LANGUAGE_PACKAGE_RESOLVER,
      ).catch((error) => {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`could not download language package ${packageName}: ${message}`);
      });
      const packageMetadata = parseLanguagePackage(
        new Uint8Array(await response.arrayBuffer()),
        packageName,
      );
      if (!this.acceptsPackage(packageMetadata)) throw incompatiblePackageVersion(packageMetadata);
      return packageMetadata;
    }
    async resolvePackage(packageName) {
      if (this.languagePackageResolver !== DEFAULT_LANGUAGE_PACKAGE_RESOLVER)
        return this.fetchLanguagePackage(packageName);
      const memory = this.sharedCache.packages.get(packageName);
      if (memory) return memory;
      const inFlight = this.sharedCache.packageLoads.get(packageName);
      if (inFlight) return inFlight;
      const load2 = (async () => {
        if (!runtime2.resolveInstalledManifest) throw notImported(packageName, packageName);
        const installed = await this.loadInstalledLanguagePackage(packageName);
        if (!installed) throw notDeclared(packageName, packageName);
        if (!this.acceptsPackage(installed)) throw incompatiblePackageVersion(installed);
        return installed;
      })().then((value) => {
        this.sharedCache.packages.set(packageName, value);
        return value;
      });
      return trackLoad(this.sharedCache.packageLoads, packageName, load2);
    }
    async readVerifiedCache(ref, key) {
      const fsCached = await runtime2.readFsCache(key);
      if (fsCached)
        try {
          return await verifyWasm(ref, fsCached);
        } catch {}
    }
    /**
     * The parser beside the manifest a project installed, which is what the
     * native addon reads, when that manifest names these bytes. An `import()`
     * from here would resolve from Lumis's own directory, and under pnpm that
     * is not where the project's packages are.
     */
    async readInstalledParser(ref) {
      const manifest = await runtime2.resolveInstalledManifest?.(ref.packageName);
      if (!manifest) return void 0;
      try {
        const installed = await runtime2.readResolvedWasmFromDisk(manifest);
        if (
          !installed ||
          parseLanguagePackage(installed, ref.packageName).parser.sha256 !== ref.sha256
        )
          return;
        return await runtime2.readResolvedWasmFromDisk(new URL(`${ref.name}.wasm`, manifest));
      } catch {
        return;
      }
    }
    async fetchResolvedWasm(language, ref) {
      const url = this.resolver(language, ref);
      const diskData = await runtime2.readResolvedWasmFromDisk(url);
      if (diskData) return diskData;
      if (!this.callerResolved) {
        const what = `${ref.name}@${ref.version}`;
        throw runtime2.resolveInstalledManifest
          ? notDeclared(what, ref.packageName)
          : notImported(what, ref.packageName);
      }
      const response = await fetchFromCdns(
        typeof url === "string" ? url : url.href,
        this.resolver === DEFAULT_RESOLVER,
      ).catch((error) => {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`could not download parser WASM ${ref.name}@${ref.version}: ${message}`);
      });
      return new Uint8Array(await response.arrayBuffer());
    }
    async loadWasmBytes(language, ref, key) {
      if (this.resolver === DEFAULT_RESOLVER) {
        const installed = await this.readInstalledParser(ref);
        if (installed) return installed;
      }
      const fsCached = await this.readVerifiedCache(ref, key);
      if (fsCached) return fsCached;
      return runtime2.withFsCacheLock(key, async () => {
        const lockedCache = await this.readVerifiedCache(ref, key);
        if (lockedCache) return lockedCache;
        const data = await verifyWasm(ref, await this.fetchResolvedWasm(language, ref));
        await runtime2.writeFsCache(key, data);
        return data;
      });
    }
    async readParserWasm(resolved, packaged, requestedId) {
      const { wasm } = resolved;
      if (typeof wasm === "object" && isWasmRef(wasm))
        return {
          bytes: await this.resolveParserWasm(resolved.definition.id, wasm),
          digest: wasm.sha256,
        };
      if (!isRuntimeWasmInput(wasm))
        throw new Error(`Unsupported WASM input for language "${requestedId}"`);
      if (!isParserLocation(wasm)) return handedModule(wasm);
      const source = await runtime2.resolveWasm(wasm);
      if (source instanceof Uint8Array) return handedParser(source);
      const disk = await runtime2.readResolvedWasmFromDisk(source);
      if (disk) return handedParser(disk);
      return {
        bytes: await verifyWasm(
          packaged,
          await downloadParserWasm(source, resolved.definition.id, packaged.packageName),
        ),
        digest: packaged.sha256,
      };
    }
    async resolveImportedLanguage(opts) {
      return !this.callerResolved &&
        opts.languagePackage !== void 0 &&
        opts.packageName !== void 0 &&
        LANGUAGE_PACKAGES[normalizeLanguageName(opts.definition.id)] === opts.packageName &&
        Boolean(await runtime2.resolveInstalledManifest?.(opts.packageName))
        ? {
            definition: opts.definition,
            packageName: opts.packageName,
          }
        : opts;
    }
    /**
     * Everything asynchronous about loading a language: its package resolved,
     * its parser read and instantiated. What is left, {@link finishLanguage},
     * is synchronous.
     */
    async prepareLanguage(input) {
      await this.initParser();
      const opts = await this.resolveImportedLanguage(input);
      if (!opts.packageName) throw new Error(`Language "${opts.definition.id}" has no packageName`);
      const packaged = await this.resolveLanguagePackage(
        opts.definition,
        opts.packageName,
        opts.languagePackage,
      );
      const resolved = {
        ...packaged,
        ...(opts.wasm === void 0 ? {} : { wasm: opts.wasm }),
      };
      if (!resolved.wasm || resolved.highlights === void 0)
        throw new Error(`Language package "${opts.packageName}" has no parser or highlights query`);
      const parserWasm = await this.readParserWasm(resolved, packaged.wasm, opts.definition.id);
      const { Language } = await loadTreeSitter();
      await loadParserLanguage(Language, parserWasm, packaged);
      return {
        definition: packaged.definition,
        digest: parserWasm.digest,
        resolved: packaged,
      };
    }
    /**
     * Whether a prepared language is its catalog package's own parser, reached
     * without a caller's resolver, so any runtime that also uses no resolver of
     * its own would have loaded exactly this.
     */
    isCanonicalParser({ definition, digest, resolved }) {
      return (
        !this.callerResolved &&
        digest === resolved.wasm.sha256 &&
        LANGUAGE_PACKAGES[normalizeLanguageName(definition.id)] === resolved.wasm.packageName
      );
    }
    finishLanguage(prepared, { Parser, Query }) {
      const existing = this.loadedLanguages.get(prepared.definition.id);
      if (existing) return existing;
      const language = parserModules.get(prepared.digest)?.language;
      if (!language) throw new Error(`Parser for "${prepared.definition.id}" is not instantiated`);
      const { resolved } = prepared;
      const config = compileHighlightConfig(
        language,
        Query,
        resolved.highlights,
        resolved.injections,
        resolved.locals,
      );
      let parser;
      try {
        parser = new Parser();
        parser.setLanguage(language);
      } catch (error) {
        config.query.delete();
        parser?.delete();
        throw error;
      }
      const loaded = {
        kind: "wasm",
        definition: prepared.definition,
        parser,
        language,
        config,
      };
      if (resolved.brackets)
        this.bracketCompilers.set(loaded, () =>
          compileBracketConfig(language, Query, resolved.brackets),
        );
      this.loadedLanguages.set(prepared.definition.id, loaded);
      this.registerLanguage(prepared.definition);
      return loaded;
    }
    async createLoadedLanguage(input) {
      const prepared = await this.prepareLanguage(input);
      const loaded = this.finishLanguage(prepared, await loadTreeSitter());
      if (this.isCanonicalParser(prepared)) shareInjectable(prepared);
      return loaded;
    }
    /**
     * An injected language this runtime has not loaded, made ready inside the
     * walk when another runtime in this realm already prepared its canonical
     * parser. Fetching is the only asynchronous step, so once the bytes are
     * here nothing has to wait.
     */
    loadInjectedLanguage(nameOrAlias) {
      if (this.callerResolved || !treeSitterModule) return void 0;
      const prepared = injectable.get(normalizeLanguageName(nameOrAlias));
      if (!prepared) return void 0;
      try {
        return this.finishLanguage(prepared, treeSitterModule);
      } catch {
        return;
      }
    }
    configureWasmResolver(fn) {
      this.explicitResolver = fn;
    }
    configureLanguagePackageResolver(fn) {
      this.explicitLanguagePackageResolver = fn;
    }
    async resolveLanguagePackage(language, packageName, languagePackage) {
      const packageMetadata = languagePackage
        ? this.importedPackage(languagePackage, packageName)
        : await this.resolvePackage(packageName);
      const [id, packaged] = packagedLanguage(language, packageMetadata);
      return {
        definition: {
          id,
          aliases: packaged.aliases,
        },
        wasm: {
          packageName: packageMetadata.packageName,
          name: packageMetadata.parser.name,
          version: packageMetadata.version,
          sha256: packageMetadata.parser.sha256,
        },
        grammarName: packageMetadata.parser.grammarName,
        highlights: packaged.highlights,
        injections: packaged.injections,
        locals: packaged.locals,
        brackets: packaged.brackets,
      };
    }
    registerPackageRoot(source) {
      runtime2.registerPackageRoot?.(source);
      return Promise.resolve();
    }
    async initParser() {
      this.sharedCache.parserInit ??= Promise.all([
        loadTreeSitter(),
        runtime2.parserInitOptions?.() ?? Promise.resolve(void 0),
      ]).then(([treeSitter, initOptions]) => treeSitter.Parser.init(initOptions));
      await this.sharedCache.parserInit;
    }
    registerLanguage(def) {
      this.aliasMap.set(normalizeLanguageName(def.id), def.id);
      for (const alias of def.aliases) this.aliasMap.set(normalizeLanguageName(alias), def.id);
    }
    resolveLanguageId(nameOrAlias) {
      return this.aliasMap.get(normalizeLanguageName(nameOrAlias)) ?? nameOrAlias;
    }
    getLoadedLanguage(nameOrAlias) {
      const id = this.resolveLanguageId(nameOrAlias);
      return this.loadedLanguages.get(id);
    }
    getLoadedLanguageIds() {
      return [...this.loadedLanguages.keys()];
    }
    async resolveParserWasm(language, ref) {
      const key = cacheKey(ref);
      const cached = this.sharedCache.wasmBytes.get(key);
      if (cached) return cached;
      const existingLoad = this.sharedCache.wasmLoads.get(key);
      if (existingLoad) return existingLoad;
      const load2 = this.loadWasmBytes(language, ref, key).then((data) => {
        this.sharedCache.wasmBytes.set(key, data);
        return data;
      });
      return trackLoad(this.sharedCache.wasmLoads, key, load2);
    }
    async loadLanguage(opts) {
      if (opts.definition.id === "plaintext") return this.createPlaintext(opts.definition);
      const existing = this.getLoadedLanguage(opts.definition.id);
      if (existing) return existing;
      const loadKey = normalizeLanguageName(opts.definition.id);
      const inFlight = this.languageLoads.get(loadKey);
      if (inFlight) return inFlight;
      return trackLoad(this.languageLoads, loadKey, this.createLoadedLanguage(opts));
    }
    async loadPlaintext() {
      return this.createPlaintext({
        id: PLAINTEXT_LANG_ID,
        aliases: PLAINTEXT_ALIASES,
      });
    }
    createPlaintext(definition) {
      const existing = this.loadedLanguages.get(PLAINTEXT_LANG_ID);
      if (existing) return existing;
      const loaded = {
        kind: "plaintext",
        definition,
      };
      this.loadedLanguages.set(PLAINTEXT_LANG_ID, loaded);
      this.registerLanguage(definition);
      return loaded;
    }
    highlightEvents(source, language, options = {}, report) {
      if (language.kind === "plaintext")
        return [
          {
            type: "source",
            start: 0,
            end: encoder2.encode(source).byteLength,
          },
        ];
      if (language.kind === "native")
        throw new Error("Native languages cannot be highlighted by the WebAssembly runtime");
      if (options.rainbowBrackets && !language.brackets) {
        const compile = this.bracketCompilers.get(language);
        if (compile) {
          this.bracketCompilers.delete(language);
          language.brackets = compile();
        }
      }
      const built = buildHighlightEventsWithSourceIndex(source, language, this, options);
      if (report) report.budget = built.budget;
      return built.events;
    }
  }
  const defaultRuntime = new HighlighterRuntime();
  return {
    createRuntime(options = {}) {
      return new HighlighterRuntime(options);
    },
    configureWasmResolver(fn) {
      configuredDefaultResolver = fn;
      defaultRuntime.configureWasmResolver(fn);
    },
    configureLanguagePackageResolver(fn) {
      configuredLanguagePackageResolver = fn;
      defaultRuntime.configureLanguagePackageResolver(fn);
    },
    initParser() {
      return defaultRuntime.initParser();
    },
    registerLanguage(def) {
      defaultRuntime.registerLanguage(def);
    },
    resolveLanguageId(nameOrAlias) {
      return defaultRuntime.resolveLanguageId(nameOrAlias);
    },
    loadLanguage(opts) {
      return defaultRuntime.loadLanguage(opts);
    },
    resolveLanguagePackage(language, packageName, manifest) {
      return defaultRuntime.resolveLanguagePackage(language, packageName, manifest);
    },
    resolveParserWasm(language, wasm) {
      return defaultRuntime.resolveParserWasm(language, wasm);
    },
    loadPlaintext() {
      return defaultRuntime.loadPlaintext();
    },
    getLoadedLanguage(nameOrAlias) {
      return defaultRuntime.getLoadedLanguage(nameOrAlias);
    },
    getLoadedLanguageIds() {
      return defaultRuntime.getLoadedLanguageIds();
    },
    availableLanguages() {
      return LANGUAGES.map((language) => cloneLanguageInfo(language));
    },
    getDefaultRuntime() {
      return defaultRuntime;
    },
  };
}
function languageId$1(language) {
  return typeof language === "string" ? language : language.id;
}
function getThemeStyle$1(theme, scope) {
  if (!theme) return RAINBOW_BRACKET_FALLBACKS$1[scope];
  let current = scope;
  while (current.length > 0) {
    const style = theme.highlights[current];
    if (style) return style;
    const fallback = RAINBOW_BRACKET_FALLBACKS$1[current];
    if (fallback) return fallback;
    const idx = current.lastIndexOf(".");
    if (idx === -1) break;
    current = current.slice(0, idx);
  }
}
function getScopedThemeStyle$1(theme, scope, language) {
  if (language === void 0) return getThemeStyle$1(theme, scope);
  return (
    getThemeStyle$1(theme, `${scope}.${languageId$1(language)}`) ?? getThemeStyle$1(theme, scope)
  );
}
function inheritStyle(style, parent) {
  return {
    fg: style.fg ?? parent.fg,
    bg: style.bg ?? parent.bg,
    bold: style.bold ? true : parent.bold,
    italic: style.italic ? true : parent.italic,
    underline: style.underline === false ? parent.underline : (style.underline ?? parent.underline),
    strikethrough: style.strikethrough ? true : parent.strikethrough,
  };
}
function resolveStackStyle(theme, scopes) {
  let resolved;
  for (const { scope, language } of scopes) {
    const style = getScopedThemeStyle$1(theme, scope, language);
    if (!style) continue;
    resolved = resolved ? inheritStyle(style, resolved) : style;
  }
  return resolved;
}
function getBuiltinFormatter(formatter) {
  return builtins$1.get(formatter);
}
function builtinFormatterKind(formatter) {
  return getBuiltinFormatter(formatter)?.kind;
}
function decodeSlice(sourceBytes, startByte, endByte) {
  return decoder3.decode(sourceBytes.subarray(startByte, endByte));
}
async function loadLanguageDefinition(runtime2, language) {
  if (language.languagePackage && language.wasm instanceof URL)
    await runtime2.registerPackageRoot?.(language.wasm);
  for (const required of language.requires ?? []) await loadLanguageDefinition(runtime2, required);
  await runtime2.loadLanguage({
    definition: {
      id: language.id,
      aliases: language.aliases,
    },
    packageName: language.packageName,
    wasm: language.wasm,
    languagePackage: language.languagePackage,
  });
}
function resolveRefId(ref) {
  if (!ref) return PLAINTEXT_LANG_ID;
  if (typeof ref === "string") return ref;
  return ref.id;
}
function isPlaintextRef(ref) {
  return normalizeLanguageName(resolveRefId(ref)) === PLAINTEXT_LANG_ID;
}
function detectLanguageRef(source, ref) {
  if (ref && typeof ref !== "string") {
    validateLanguageBoundary(ref);
    return ref;
  }
  return guessLanguage(ref, source);
}
async function loadBuiltinLanguageById(id) {
  const name = normalizeLanguageName(id);
  const loader = LANGUAGE_LOADERS[EXACT_LANGUAGE_MAP[name] ?? name];
  if (!loader) return;
  return requireLoadableLanguage((await loader()).default, `Built-in language "${id}"`);
}
async function ensureLanguageLoaded(runtime2, ref, lazyRegistry) {
  validateLanguageBoundary(ref);
  if (isPlaintextRef(ref)) {
    await runtime2.loadPlaintext();
    return;
  }
  if (typeof ref !== "string") {
    if (!runtime2.getLoadedLanguage(ref.id)) await loadLanguageRef(runtime2, ref);
    return;
  }
  const languageId2 = ref;
  if (runtime2.getLoadedLanguage(languageId2)) return;
  const builtin = await loadBuiltinLanguageById(languageId2);
  if (builtin) await loadLanguageDefinition(runtime2, builtin);
}
async function loadLanguageRef(runtime2, ref, lazyRegistry) {
  if (isLanguage(ref)) await loadLanguageDefinition(runtime2, ref);
  else if (isLazyLanguage(ref))
    await loadLanguageDefinition(
      runtime2,
      requireLoadableLanguage(await ref(), `Lazy language "${ref.id}"`),
    );
  else await ensureLanguageLoaded(runtime2, ref.id);
}
function resolveLoadedLanguage(runtime2, ref) {
  const languageId2 = resolveRefId(ref);
  const loaded = runtime2.getLoadedLanguage(languageId2);
  if (!loaded) {
    if (languageId2 === "plaintext")
      throw new Error(
        `Language "${languageId2}" is not loaded. Load the plaintext bundle before using omitted/plaintext sync highlighting.`,
      );
    throw new Error(
      `Language "${languageId2}" is not loaded. Pass it to createHighlighter({ languages: [...] }) or call hl.loadLanguage(bundle).`,
    );
  }
  return loaded;
}
function applyIteratorLayerEvent(event, scopeStack, decorations, language) {
  switch (event.type) {
    case "start":
      scopeStack.push({
        scope: event.scope,
        language: event.language,
      });
      break;
    case "end":
      scopeStack.pop();
      break;
    case "decorationStart":
      decorations.push(event.decoration);
      if (event.decoration.type !== "line")
        scopeStack.push({
          scope: decorationScope$1(event.decoration),
          language,
        });
      break;
    case "decorationEnd": {
      const decoration = decorations.pop();
      if (decoration !== void 0 && decoration.type !== "line") scopeStack.pop();
      break;
    }
  }
}
function runHighlightIter(runtime2, source, language, theme, onToken, options = {}) {
  const loaded = resolveLoadedLanguage(runtime2, language);
  const events = runtime2.highlightEvents(source, loaded, {
    rainbowBrackets: options.rainbowBrackets,
    wordDiff: options.wordDiff,
    budget: options.budget,
  });
  const bytes = buildSourceIndex(source).sourceBytes;
  const scopeStack = [];
  const decorations = [];
  for (const event of events)
    if (event.type === "source")
      emitToken(event, scopeStack, bytes, theme, loaded.definition.id, onToken);
    else applyIteratorLayerEvent(event, scopeStack, decorations, loaded.definition.id);
}
function emitToken(event, scopeStack, bytes, theme, documentLanguage, onToken) {
  const active = scopeStack.at(-1);
  const scope = active?.scope ?? "";
  const tokenLanguage = active?.language ?? documentLanguage;
  onToken(
    decodeSlice(bytes, event.start, event.end),
    tokenLanguage,
    {
      start: event.start,
      end: event.end,
    },
    scope,
    resolveStackStyle(theme, scopeStack),
  );
}
function runHighlightEvents(runtime2, source, language, options = {}, report) {
  const loaded = resolveLoadedLanguage(runtime2, language);
  const events = runtime2.highlightEvents(
    source,
    loaded,
    {
      rainbowBrackets: options.rainbowBrackets,
      wordDiff: options.wordDiff,
      budget: options.budget,
    },
    report,
  );
  const annotations = options.annotations ?? [];
  if (annotations.length === 0) return events;
  return composeAnnotations(events, annotations, buildSourceIndex(source));
}
function runFormatter(runtime2, source, fmt, detectedRef, options) {
  const loaded = resolveLoadedLanguage(runtime2, detectedRef);
  if (builtinFormatterKind(fmt)) {
    const nativeOutput = runtime2.format?.(source, loaded, fmt, options);
    if (nativeOutput !== void 0) return nativeOutput;
  }
  const report = {};
  const events = runHighlightEvents(runtime2, source, detectedRef, options, report);
  const prevRuntime = currentRuntime;
  const prevLanguage = fmt.language;
  currentRuntime = runtime2;
  fmt.language = detectedRef;
  try {
    return fmt.render(source, events, report.budget);
  } finally {
    fmt.language = prevLanguage;
    currentRuntime = prevRuntime;
  }
}
async function runFormatterAsync(runtime2, source, fmt, detectedRef, options) {
  const loaded = resolveLoadedLanguage(runtime2, detectedRef);
  if (builtinFormatterKind(fmt)) {
    const nativeOutput = await runtime2.formatAsync?.(source, loaded, fmt, options);
    if (nativeOutput !== void 0) return nativeOutput;
  }
  return runFormatter(runtime2, source, fmt, detectedRef, options);
}
function isObjectLike(value) {
  return (typeof value === "object" && value !== null) || typeof value === "function";
}
function isLanguageLike(value) {
  return isObjectLike(value) && LANGUAGE_SHAPE_FIELDS.some((field) => field in value);
}
function isLanguageDefinition(value) {
  if (!isObjectLike(value) || !("id" in value) || !("aliases" in value)) return false;
  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    Array.isArray(value.aliases) &&
    value.aliases.every((alias) => typeof alias === "string")
  );
}
function hasLanguageLoadFields(value) {
  return LANGUAGE_LOAD_FIELDS.some((field) => field in value);
}
function hasLoadableLanguageShape(candidate) {
  if (candidate.id === "plaintext") return !hasLanguageLoadFields(candidate);
  return (
    typeof candidate.packageName === "string" &&
    candidate.packageName.length > 0 &&
    !LANGUAGE_QUERY_FIELDS.some((field) => field in candidate)
  );
}
function malformedLanguageDefinition() {
  return /* @__PURE__ */ new Error(
    'Language definition has an invalid or missing "id" or "aliases".',
  );
}
function incompleteLanguageDefinition(id) {
  return /* @__PURE__ */ new Error(
    `Language "${id}" has an incomplete or conflicting load definition.`,
  );
}
function parserUrlGivenAsLanguage(url) {
  return /* @__PURE__ */ new Error(
    `Expected a language but got the URL ${url.href}. Older @lumis-sh/wasm-* packages export their parser's URL instead of the language; update the package it came from.`,
  );
}
function validateLanguageBoundary(value) {
  if (value instanceof URL) throw parserUrlGivenAsLanguage(value);
  if (!isLanguageLike(value)) return;
  if (!isLanguageDefinition(value)) throw malformedLanguageDefinition();
  for (const field of LANGUAGE_QUERY_FIELDS) {
    const query = Reflect.get(value, field);
    if (field in value && typeof query !== "string") throw incompleteLanguageDefinition(value.id);
  }
  if (hasLanguageLoadFields(value) && !hasLoadableLanguageShape(value))
    throw incompleteLanguageDefinition(value.id);
}
function isLanguage(value) {
  validateLanguageBoundary(value);
  return (
    typeof value === "object" &&
    value !== null &&
    isLanguageDefinition(value) &&
    hasLoadableLanguageShape(value)
  );
}
function requireLoadableLanguage(value, source) {
  validateLanguageBoundary(value);
  if (isLanguage(value)) return value;
  if (isLanguageDefinition(value)) throw incompleteLanguageDefinition(value.id);
  throw new Error(`${source} did not return a complete language definition.`);
}
function isLazyLanguage(value) {
  if (typeof value !== "function") return false;
  validateLanguageBoundary(value);
  return isLanguageDefinition(value);
}
function isLanguageBundle(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  if (LANGUAGE_SHAPE_FIELDS.some((field) => field in value) || "default" in value) return false;
  const entries = Object.entries(value);
  return entries.length > 0 && entries.every(([id, lazy]) => id.length > 0 && isLazyLanguage(lazy));
}
async function resolveInitialLanguage(input, lazyRegistry) {
  validateLanguageBoundary(input);
  if (isLanguage(input)) return input;
  if (isLazyLanguage(input))
    return requireLoadableLanguage(await input(), `Lazy language "${input.id}"`);
  if (isLanguageDefinition(input)) return resolveDefinition(input, lazyRegistry);
  if (isLanguageBundle(input)) {
    registerBundleLazily(input, lazyRegistry);
    return;
  }
  if (typeof input === "function")
    return requireLoadableLanguage((await input()).default, "Lazy language import");
  return requireLoadableLanguage((await input).default, "Language import");
}
async function resolveDefinition(input, lazyRegistry) {
  const lazy = lazyRegistry.get(normalizeLanguageName(input.id));
  if (lazy) return requireLoadableLanguage(await lazy(), `Lazy language "${lazy.id}"`);
  const builtin = await loadBuiltinLanguageById(input.id);
  if (builtin) return builtin;
  throw new Error(`Unknown language "${input.id}"`);
}
function registerBundleLazily(input, lazyRegistry) {
  for (const [id, lazy] of Object.entries(input)) {
    const key = normalizeLanguageName(id);
    if (lazyRegistry.has(key)) continue;
    lazyRegistry.set(key, lazy);
    for (const alias of lazy.aliases) lazyRegistry.set(normalizeLanguageName(alias), lazy);
  }
}
function registerLazyBundle(bundle, lazyRegistry) {
  for (const [id, lazy] of Object.entries(bundle)) {
    validateLanguageBoundary(lazy);
    const key = normalizeLanguageName(id);
    if (lazyRegistry.has(key)) continue;
    lazyRegistry.set(key, lazy);
    for (const alias of lazy.aliases) lazyRegistry.set(normalizeLanguageName(alias), lazy);
  }
}
async function loadHighlighterLanguage(input, runtime2, lazyRegistry) {
  validateLanguageBoundary(input);
  const id = typeof input === "string" ? input : input.id;
  if (runtime2.getLoadedLanguage(id)) return;
  if (isLanguage(input)) {
    await loadLanguageDefinition(runtime2, input);
    return;
  }
  if (typeof input === "string") {
    const lazy = lazyRegistry.get(normalizeLanguageName(input));
    if (lazy) {
      await loadLanguageDefinition(
        runtime2,
        requireLoadableLanguage(await lazy(), `Lazy language "${lazy.id}"`),
      );
      return;
    }
    const builtin = await loadBuiltinLanguageById(input);
    if (!builtin) throw new Error(`Unknown language "${input}"`);
    await loadLanguageDefinition(runtime2, builtin);
    return;
  }
  if (isLazyLanguage(input)) {
    await loadLanguageDefinition(
      runtime2,
      requireLoadableLanguage(await input(), `Lazy language "${input.id}"`),
    );
    return;
  }
  await loadHighlighterLanguage(input.id, runtime2, lazyRegistry);
}
function getRegisteredLanguageIds(runtime2, lazyRegistry) {
  return [.../* @__PURE__ */ new Set([...runtime2.getLoadedLanguageIds(), ...lazyRegistry.keys()])];
}
async function loadInitialLanguages(inputs, runtime2, lazyRegistry) {
  const eagerDefinitions = [];
  for (const input of inputs) {
    if (isLanguageBundle(input)) {
      const source = Reflect.get(input, /* @__PURE__ */ Symbol.for("@lumis-sh/package-url"));
      if (typeof source === "string") await runtime2.registerPackageRoot?.(new URL(source));
      registerLazyBundle(input, lazyRegistry);
      continue;
    }
    eagerDefinitions.push(resolveInitialLanguage(input, lazyRegistry));
  }
  const languages = (await Promise.all(eagerDefinitions)).filter((language) => language !== void 0);
  for (const language of languages)
    runtime2.registerLanguage({
      id: language.id,
      aliases: language.aliases,
    });
  await Promise.all([
    runtime2.loadPlaintext(),
    ...languages.map((language) => loadLanguageDefinition(runtime2, language)),
  ]);
}
async function prepareRuntimeHighlight(runtime2, source, language) {
  await runtime2.initParser();
  const detectedRef = detectLanguageRef(source, language);
  await ensureLanguageLoaded(runtime2, detectedRef);
  return detectedRef;
}
function createHighlighterModule(factory) {
  return {
    async createHighlighter(init = {}) {
      const runtime2 = factory.createRuntime({
        wasmResolver: init.wasmResolver,
        languagePackageResolver: init.languagePackageResolver,
      });
      await runtime2.initParser();
      const lazyRegistry = /* @__PURE__ */ new Map();
      await loadInitialLanguages(init.languages ?? [], runtime2, lazyRegistry);
      return {
        highlight: (source, fmt, options = {}) => {
          const detectedRef = detectLanguageRef(source, fmt.language);
          return runFormatter(runtime2, source, fmt, detectedRef, options);
        },
        highlightIter: (source, language, theme, onToken, options) => {
          runHighlightIter(
            runtime2,
            source,
            detectLanguageRef(source, language),
            theme,
            onToken,
            options,
          );
        },
        async loadLanguage(input) {
          await loadHighlighterLanguage(input, runtime2, lazyRegistry);
        },
        get languages() {
          return runtime2.getLoadedLanguageIds();
        },
        get registeredLanguages() {
          return getRegisteredLanguageIds(runtime2, lazyRegistry);
        },
      };
    },
    async highlight(source, fmt, options = {}) {
      const runtime2 = factory.getDefaultRuntime();
      return runFormatterAsync(
        runtime2,
        source,
        fmt,
        await prepareRuntimeHighlight(runtime2, source, fmt.language),
        options,
      );
    },
  };
}
function bundleMembers(name) {
  const lower = name.toLowerCase();
  if (!lower.startsWith("bundle-") && !lower.startsWith("bundle_")) return void 0;
  return BUNDLES[lower.slice(7).replaceAll("_", "-")];
}
function expandBundles(names) {
  const expanded = [];
  for (const name of names) {
    const members = bundleMembers(name);
    if (members) {
      expanded.push(...members);
      continue;
    }
    const lower = name.toLowerCase();
    if (lower.startsWith("bundle-") || lower.startsWith("bundle_"))
      throw new Error(`Unknown bundle "${name}"`);
    expanded.push(name);
  }
  return [...new Set(expanded)];
}
async function resolveLanguage(name) {
  const normalized = name.toLowerCase();
  const loader = LANGUAGE_LOADERS[EXACT_LANGUAGE_MAP[normalized] ?? normalized];
  if (!loader) throw new Error(`Unknown language "${name}"`);
  return (await loader()).default;
}
function createLoadLanguages(loadLanguage2) {
  return async function loadLanguages(names) {
    const failures = [];
    const wanted = [];
    for (const name of names)
      try {
        wanted.push(...expandBundles([name]));
      } catch (error) {
        failures.push(new Error(`could not load "${name}"`, { cause: error }));
      }
    const unique = [...new Set(wanted)];
    const settled = await Promise.allSettled(
      unique.map(async (name) => {
        const language = await resolveLanguage(name);
        await loadLanguageDefinition({ loadLanguage: loadLanguage2 }, language);
        return language.id;
      }),
    );
    const loaded = [];
    for (const [index, result] of settled.entries())
      if (result.status === "fulfilled") loaded.push(result.value);
      else failures.push(new Error(`could not load "${unique[index]}"`, { cause: result.reason }));
    if (failures.length > 0)
      throw new AggregateError(
        failures,
        `could not load ${failures.length} of ${failures.length + loaded.length} languages`,
      );
    return [...new Set(loaded)];
  };
}
function treeSitterWasmBinary() {
  const binary = atob(wasmBase64());
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}
function cacheRequest(key) {
  const origin = globalThis.location?.origin ?? "https://lumis.invalid";
  return new Request(`${origin}/.lumis-cache/${encodeURIComponent(key)}`);
}
function openWasmCache() {
  if (!("caches" in globalThis)) return Promise.resolve(void 0);
  return (wasmCache ??= globalThis.caches.open(WASM_CACHE_NAME).catch(() => void 0));
}
function prefersIndexedDb() {
  if (indexedDbPreferred !== void 0) return indexedDbPreferred;
  const userAgent = globalThis.navigator?.userAgent ?? "";
  indexedDbPreferred =
    /\bSafari\//u.test(userAgent) && !/\b(?:Chrome|Chromium|CriOS|Edg|OPR)\//u.test(userAgent);
  return indexedDbPreferred;
}
async function openWasmDatabase() {
  if (!("indexedDB" in globalThis)) return void 0;
  wasmDatabase ??= new Promise((resolve) => {
    const request = globalThis.indexedDB.open(WASM_DATABASE_NAME, 1);
    let settled = false;
    const finish = (database) => {
      if (settled) {
        database?.close();
        return;
      }
      settled = true;
      resolve(database);
    };
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(WASM_DATABASE_STORE))
        request.result.createObjectStore(WASM_DATABASE_STORE);
    };
    request.onsuccess = () => finish(request.result);
    request.onerror = () => finish(void 0);
    request.onblocked = () => finish(void 0);
  });
  return wasmDatabase;
}
function exactArrayBuffer(data) {
  return data.buffer instanceof ArrayBuffer &&
    data.byteOffset === 0 &&
    data.byteLength === data.buffer.byteLength
    ? data.buffer
    : data.slice().buffer;
}
async function readCacheStorage(key) {
  const cache = await openWasmCache();
  if (!cache) return void 0;
  try {
    const response = await cache.match(cacheRequest(key));
    return response ? new Uint8Array(await response.arrayBuffer()) : void 0;
  } catch {
    return;
  }
}
async function writeCacheStorage(key, data) {
  const cache = await openWasmCache();
  if (!cache) return false;
  try {
    await cache.put(
      cacheRequest(key),
      new Response(exactArrayBuffer(data), {
        headers: {
          "Content-Type": "application/wasm",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      }),
    );
    return true;
  } catch {
    return false;
  }
}
async function readIndexedDb(key) {
  const database = await openWasmDatabase();
  if (!database) return void 0;
  return new Promise((resolve) => {
    const request = database
      .transaction(WASM_DATABASE_STORE, "readonly")
      .objectStore(WASM_DATABASE_STORE)
      .get(key);
    request.onsuccess = () => {
      const result = request.result;
      resolve(result instanceof ArrayBuffer ? new Uint8Array(result) : void 0);
    };
    request.onerror = () => resolve(void 0);
  });
}
async function writeIndexedDb(key, data) {
  const database = await openWasmDatabase();
  if (!database) return false;
  return new Promise((resolve) => {
    const transaction = database.transaction(WASM_DATABASE_STORE, "readwrite");
    transaction.objectStore(WASM_DATABASE_STORE).put(exactArrayBuffer(data), key);
    transaction.oncomplete = () => resolve(true);
    transaction.onerror = () => resolve(false);
    transaction.onabort = () => resolve(false);
  });
}
function createRuntime(...args) {
  return runtime.createRuntime(...args);
}
function loadLanguage(...args) {
  return runtime.loadLanguage(...args);
}
function availableLanguages() {
  return runtime.availableLanguages();
}
function getDefaultRuntime(...args) {
  return runtime.getDefaultRuntime(...args);
}
function runtimeKind() {
  return "wasm";
}
var import_satisfies,
  import_min_version,
  RAINBOW_BRACKET_SCOPES$1,
  MAX_RUN_SIDE_BYTES,
  WORD,
  SPACE,
  encoder,
  decoder,
  warnedUnresolved,
  catalogNames,
  DIFF_LANGUAGE,
  Coalescing,
  LANGUAGE_PACKAGES,
  LANGUAGE_PACKAGE_VERSION_RANGE,
  HIGHLIGHT_NAMES,
  CDNS,
  DEFAULT_RESOLVER,
  DEFAULT_LANGUAGE_PACKAGE_RESOLVER,
  HIGHLIGHT_NAMES_SET,
  PLAINTEXT_ALIASES,
  CATALOG_LANGUAGE_IDS,
  encoder2,
  decoder2,
  treeSitterPromise,
  treeSitterModule,
  moduleKeys,
  nextModuleKey,
  SYNC_INSTANTIATE_LIMIT,
  WASM_MAGIC,
  EXPORT_SECTION,
  FUNCTION_EXPORT,
  NON_HIGHLIGHT_CAPTURES,
  DECIMAL_OFFSET,
  BINARY_OFFSET,
  HEX_OFFSET,
  MAX_LUA_EXPONENT,
  SIGNIFICAND_BITS,
  MINIMUM_SUBNORMAL_EXPONENT,
  INFINITY_BITS,
  RAINBOW_BRACKET_FALLBACKS$1,
  LANGUAGE_LOADERS,
  builtins$1,
  decoder3,
  LANGUAGE_QUERY_FIELDS,
  LANGUAGE_LOAD_FIELDS,
  LANGUAGE_SHAPE_FIELDS,
  currentRuntime,
  BUNDLES,
  wasmBase64,
  WASM_CACHE_NAME,
  WASM_DATABASE_NAME,
  WASM_DATABASE_STORE,
  cacheLocks,
  wasmCache,
  wasmDatabase,
  indexedDbPreferred,
  precompiledRuntime,
  runtime,
  load;
function init_chunk_PB6BAAIB() {
  return (init_chunk_PB6BAAIB = __esmMin(() => {
    init_chunk_6EZ4U4JR();
    import_satisfies = /* @__PURE__ */ __toESM(require_satisfies(), 1);
    import_min_version = require_min_version();
    init_sha2();
    RAINBOW_BRACKET_SCOPES$1 = [
      "punctuation.bracket.rainbow.1",
      "punctuation.bracket.rainbow.2",
      "punctuation.bracket.rainbow.3",
      "punctuation.bracket.rainbow.4",
      "punctuation.bracket.rainbow.5",
      "punctuation.bracket.rainbow.6",
    ];
    MAX_RUN_SIDE_BYTES = 1e3;
    WORD = /^[\p{Alphabetic}\p{N}_]$/u;
    SPACE = /^\p{White_Space}$/u;
    encoder = new TextEncoder();
    decoder = new TextDecoder();
    warnedUnresolved = /* @__PURE__ */ new Set();
    catalogNames = new Set(
      LANGUAGES.flatMap(({ id, aliases }) => aliases.concat(id)).map((name) => name.toLowerCase()),
    );
    DIFF_LANGUAGE = "diff";
    Coalescing = class {
      events = [];
      open = [];
      reopenable;
      start(scope, language) {
        const index = this.reopenable;
        this.reopenable = void 0;
        if (index !== void 0) {
          const event = this.events[index];
          if (event?.type === "start" && event.scope === scope && event.language === language) {
            this.events.pop();
            this.open.push(index);
            return;
          }
        }
        this.open.push(this.events.length);
        this.events.push({
          type: "start",
          scope,
          language,
        });
      }
      end() {
        this.reopenable = this.open.pop();
        this.events.push({ type: "end" });
      }
      source(start, end) {
        this.reopenable = void 0;
        const previous = this.events.at(-1);
        if (previous?.type === "source" && previous.end === start) {
          previous.end = end;
          return;
        }
        this.events.push({
          type: "source",
          start,
          end,
        });
      }
      finish() {
        return this.events;
      }
    };
    LANGUAGE_PACKAGES = {
      angular: "@lumis-sh/wasm-angular",
      asm: "@lumis-sh/wasm-asm",
      astro: "@lumis-sh/wasm-astro",
      bash: "@lumis-sh/wasm-bash",
      c: "@lumis-sh/wasm-c",
      caddy: "@lumis-sh/wasm-caddy",
      carve: "@lumis-sh/wasm-carve",
      clojure: "@lumis-sh/wasm-clojure",
      cmake: "@lumis-sh/wasm-cmake",
      comment: "@lumis-sh/wasm-comment",
      commonlisp: "@lumis-sh/wasm-commonlisp",
      cpp: "@lumis-sh/wasm-cpp",
      csharp: "@lumis-sh/wasm-csharp",
      css: "@lumis-sh/wasm-css",
      csv: "@lumis-sh/wasm-csv",
      dart: "@lumis-sh/wasm-dart",
      diff: "@lumis-sh/wasm-diff",
      dockerfile: "@lumis-sh/wasm-dockerfile",
      eex: "@lumis-sh/wasm-eex",
      ejs: "@lumis-sh/wasm-embedded-template",
      elixir: "@lumis-sh/wasm-elixir",
      elm: "@lumis-sh/wasm-elm",
      erb: "@lumis-sh/wasm-embedded-template",
      erlang: "@lumis-sh/wasm-erlang",
      fish: "@lumis-sh/wasm-fish",
      fsharp: "@lumis-sh/wasm-fsharp",
      gleam: "@lumis-sh/wasm-gleam",
      glimmer: "@lumis-sh/wasm-glimmer",
      go: "@lumis-sh/wasm-go",
      graphql: "@lumis-sh/wasm-graphql",
      haskell: "@lumis-sh/wasm-haskell",
      hcl: "@lumis-sh/wasm-hcl",
      heex: "@lumis-sh/wasm-heex",
      html: "@lumis-sh/wasm-html",
      htmldjango: "@lumis-sh/wasm-htmldjango",
      http: "@lumis-sh/wasm-http",
      iex: "@lumis-sh/wasm-iex",
      ini: "@lumis-sh/wasm-ini",
      java: "@lumis-sh/wasm-java",
      javascript: "@lumis-sh/wasm-javascript",
      json: "@lumis-sh/wasm-json",
      julia: "@lumis-sh/wasm-julia",
      kotlin: "@lumis-sh/wasm-kotlin",
      latex: "@lumis-sh/wasm-latex",
      lean: "@lumis-sh/wasm-lean",
      liquid: "@lumis-sh/wasm-liquid",
      llvm: "@lumis-sh/wasm-llvm",
      lua: "@lumis-sh/wasm-lua",
      make: "@lumis-sh/wasm-make",
      man: "@lumis-sh/wasm-man",
      markdown: "@lumis-sh/wasm-markdown",
      markdown_inline: "@lumis-sh/wasm-markdown_inline",
      mdx: "@lumis-sh/wasm-markdown",
      nix: "@lumis-sh/wasm-nix",
      nushell: "@lumis-sh/wasm-nushell",
      objc: "@lumis-sh/wasm-objc",
      ocaml: "@lumis-sh/wasm-ocaml",
      ocaml_interface: "@lumis-sh/wasm-ocaml_interface",
      perl: "@lumis-sh/wasm-perl",
      php: "@lumis-sh/wasm-php",
      powershell: "@lumis-sh/wasm-powershell",
      protobuf: "@lumis-sh/wasm-protobuf",
      python: "@lumis-sh/wasm-python",
      r: "@lumis-sh/wasm-r",
      regex: "@lumis-sh/wasm-regex",
      ruby: "@lumis-sh/wasm-ruby",
      rust: "@lumis-sh/wasm-rust",
      scala: "@lumis-sh/wasm-scala",
      scss: "@lumis-sh/wasm-scss",
      slim: "@lumis-sh/wasm-slim",
      sql: "@lumis-sh/wasm-sql",
      surface: "@lumis-sh/wasm-surface",
      svelte: "@lumis-sh/wasm-svelte",
      swift: "@lumis-sh/wasm-swift",
      tlaplus: "@lumis-sh/wasm-tlaplus",
      toml: "@lumis-sh/wasm-toml",
      tsx: "@lumis-sh/wasm-tsx",
      typescript: "@lumis-sh/wasm-typescript",
      typst: "@lumis-sh/wasm-typst",
      vim: "@lumis-sh/wasm-vim",
      vue: "@lumis-sh/wasm-vue",
      wat: "@lumis-sh/wasm-wat",
      xml: "@lumis-sh/wasm-xml",
      yaml: "@lumis-sh/wasm-yaml",
      zig: "@lumis-sh/wasm-zig",
      arduino: "@lumis-sh/wasm-arduino",
      bend: "@lumis-sh/wasm-bend",
      bicep: "@lumis-sh/wasm-bicep",
      dot: "@lumis-sh/wasm-dot",
      editorconfig: "@lumis-sh/wasm-editorconfig",
      gitattributes: "@lumis-sh/wasm-gitattributes",
      javadoc: "@lumis-sh/wasm-javadoc",
      jq: "@lumis-sh/wasm-jq",
      kdl: "@lumis-sh/wasm-kdl",
      luadoc: "@lumis-sh/wasm-luadoc",
      nim: "@lumis-sh/wasm-nim",
      pascal: "@lumis-sh/wasm-pascal",
      puppet: "@lumis-sh/wasm-puppet",
      terraform: "@lumis-sh/wasm-terraform",
      toon: "@lumis-sh/wasm-toon",
      wgsl: "@lumis-sh/wasm-wgsl",
      zsh: "@lumis-sh/wasm-zsh",
      d: "@lumis-sh/wasm-d",
      fortran: "@lumis-sh/wasm-fortran",
      gitignore: "@lumis-sh/wasm-gitignore",
      glsl: "@lumis-sh/wasm-glsl",
      groovy: "@lumis-sh/wasm-groovy",
      hurl: "@lumis-sh/wasm-hurl",
      jinja: "@lumis-sh/wasm-jinja",
      jinja_inline: "@lumis-sh/wasm-jinja_inline",
      json5: "@lumis-sh/wasm-json5",
      just: "@lumis-sh/wasm-just",
      matlab: "@lumis-sh/wasm-matlab",
      mermaid: "@lumis-sh/wasm-mermaid",
      nginx: "@lumis-sh/wasm-nginx",
      prisma: "@lumis-sh/wasm-prisma",
      qmljs: "@lumis-sh/wasm-qmljs",
      racket: "@lumis-sh/wasm-racket",
      rst: "@lumis-sh/wasm-rst",
      scheme: "@lumis-sh/wasm-scheme",
      solidity: "@lumis-sh/wasm-solidity",
      systemverilog: "@lumis-sh/wasm-systemverilog",
      tcl: "@lumis-sh/wasm-tcl",
      vhdl: "@lumis-sh/wasm-vhdl",
    };
    LANGUAGE_PACKAGE_VERSION_RANGE = "0.26";
    HIGHLIGHT_NAMES = [
      "attribute",
      "attribute.builtin",
      "attribute.c_sharp",
      "attribute.diff",
      "attribute.typescript",
      "attribute.zig",
      "boolean",
      "boolean.false",
      "boolean.true",
      "boolean.yaml",
      "character",
      "character.special",
      "character.special.html",
      "character.special.vim",
      "charset",
      "clicke",
      "comment",
      "comment.documentation",
      "comment.error",
      "comment.hint",
      "comment.note",
      "comment.todo",
      "comment.warning",
      "comment.warning.gitcommit",
      "constant",
      "constant.builtin",
      "constant.builtin.c",
      "constant.builtin.go",
      "constant.builtin.php",
      "constant.builtin.python",
      "constant.builtin.ruby",
      "constant.builtin.rust",
      "constant.builtin.yaml",
      "constant.c",
      "constant.cpp",
      "constant.go",
      "constant.html",
      "constant.java",
      "constant.macro",
      "constant.macro.cpp",
      "constant.regex",
      "constructor",
      "constructor.lua",
      "constructor.python",
      "constructor.tsx",
      "diff.delta",
      "diff.minus",
      "diff.minus.word",
      "diff.plus",
      "diff.plus.word",
      "error",
      "function",
      "function.builtin",
      "function.builtin.bash",
      "function.builtin.c",
      "function.builtin.go",
      "function.builtin.lua",
      "function.builtin.make",
      "function.builtin.php",
      "function.call",
      "function.call.bash",
      "function.call.yaml",
      "function.macro",
      "function.macro.vim",
      "function.method",
      "function.method.call",
      "function.scss",
      "highlighted",
      "import",
      "injection.content",
      "injection.language",
      "keyframes",
      "keyword",
      "keyword.conditional",
      "keyword.conditional.ternary",
      "keyword.coroutine",
      "keyword.cpp",
      "keyword.debug",
      "keyword.directive",
      "keyword.directive.css",
      "keyword.directive.define",
      "keyword.directive.rust",
      "keyword.dockerfile",
      "keyword.exception",
      "keyword.export",
      "keyword.function",
      "keyword.function.go",
      "keyword.function.lua",
      "keyword.function.ruby",
      "keyword.gitcommit",
      "keyword.import",
      "keyword.import.bash",
      "keyword.import.c",
      "keyword.import.cpp",
      "keyword.import.go",
      "keyword.import.javascript",
      "keyword.import.rust",
      "keyword.import.typescript",
      "keyword.modifier",
      "keyword.operator",
      "keyword.operator.lua",
      "keyword.repeat",
      "keyword.return",
      "keyword.scss",
      "keyword.type",
      "label",
      "label.c",
      "label.diff",
      "label.json",
      "label.markdown",
      "label.ruby",
      "label.yaml",
      "markup",
      "markup.environment",
      "markup.environment.name",
      "markup.heading",
      "markup.heading.1",
      "markup.heading.1.html",
      "markup.heading.1.markdown",
      "markup.heading.2",
      "markup.heading.2.html",
      "markup.heading.2.markdown",
      "markup.heading.3",
      "markup.heading.3.html",
      "markup.heading.3.markdown",
      "markup.heading.4",
      "markup.heading.4.html",
      "markup.heading.4.markdown",
      "markup.heading.5",
      "markup.heading.5.html",
      "markup.heading.5.markdown",
      "markup.heading.6",
      "markup.heading.6.html",
      "markup.heading.6.markdown",
      "markup.heading.html",
      "markup.heading.markdown",
      "markup.italic",
      "markup.italic.markdown_inline",
      "markup.link",
      "markup.link.gitcommit",
      "markup.link.label",
      "markup.link.label.html",
      "markup.link.label.markdown_inline",
      "markup.link.markdown_inline",
      "markup.link.url",
      "markup.link.url.astro",
      "markup.link.url.gitcommit",
      "markup.link.url.html",
      "markup.link.url.markdown_inline",
      "markup.link.url.svelte",
      "markup.link.url.vue",
      "markup.list",
      "markup.list.bash",
      "markup.list.checked",
      "markup.list.latex",
      "markup.list.markdown",
      "markup.list.unchecked",
      "markup.math",
      "markup.math.latex",
      "markup.quote",
      "markup.quote.markdown",
      "markup.raw",
      "markup.raw.block",
      "markup.raw.block.markdown",
      "markup.raw.markdown",
      "markup.raw.markdown_inline",
      "markup.strikethrough",
      "markup.strong",
      "markup.strong.markdown_inline",
      "markup.underline",
      "media",
      "module",
      "module.builtin",
      "module.c_sharp",
      "module.elixir",
      "module.go",
      "module.latex",
      "module.php",
      "namespace",
      "namespace.cpp",
      "namespace.go",
      "namespace.latex",
      "namespace.lua",
      "namespace.php",
      "normal",
      "number",
      "number.float",
      "operator",
      "operator.bash",
      "operator.html",
      "operator.lua",
      "operator.rust",
      "operator.toml",
      "operator.vue",
      "property",
      "property.css",
      "property.json",
      "property.lua",
      "property.scss",
      "property.toml",
      "property.yaml",
      "punctuation.bracket",
      "punctuation.bracket.lua",
      "punctuation.bracket.python",
      "punctuation.bracket.rainbow.1",
      "punctuation.bracket.rainbow.2",
      "punctuation.bracket.rainbow.3",
      "punctuation.bracket.rainbow.4",
      "punctuation.bracket.rainbow.5",
      "punctuation.bracket.rainbow.6",
      "punctuation.bracket.regex",
      "punctuation.bracket.ruby",
      "punctuation.bracket.rust",
      "punctuation.bracket.scss",
      "punctuation.bracket.tsx",
      "punctuation.bracket.typescript",
      "punctuation.bracket.yaml",
      "punctuation.delimiter",
      "punctuation.delimiter.astro",
      "punctuation.delimiter.bash",
      "punctuation.delimiter.css",
      "punctuation.delimiter.markdown_inline",
      "punctuation.delimiter.regex",
      "punctuation.delimiter.rust",
      "punctuation.delimiter.scss",
      "punctuation.delimiter.yaml",
      "punctuation.special",
      "punctuation.special.diff",
      "punctuation.special.latex",
      "punctuation.special.markdown",
      "punctuation.special.typescript",
      "punctuation.special.yaml",
      "string",
      "string.documentation",
      "string.escape",
      "string.escape.json",
      "string.escape.yaml",
      "string.json",
      "string.latex",
      "string.regex",
      "string.regexp",
      "string.scss",
      "string.special",
      "string.special.path",
      "string.special.path.diff",
      "string.special.path.gitignore",
      "string.special.path.nix",
      "string.special.symbol",
      "string.special.symbol.make",
      "string.special.uri",
      "string.special.url",
      "string.special.url.html",
      "string.toml",
      "string.yaml",
      "supports",
      "tag",
      "tag.attribute",
      "tag.attribute.html",
      "tag.attribute.tsx",
      "tag.attribute.vue",
      "tag.builtin",
      "tag.delimiter",
      "tag.delimiter.javascript",
      "tag.delimiter.tsx",
      "tag.javascript",
      "tag.jsx",
      "tag.tsx",
      "tag.typescript",
      "type",
      "type.builtin",
      "type.builtin.c",
      "type.builtin.go",
      "type.builtin.java",
      "type.builtin.python",
      "type.builtin.tsx",
      "type.builtin.typescript",
      "type.cpp",
      "type.css",
      "type.definition",
      "type.scss",
      "type.sql",
      "variable",
      "variable.builtin",
      "variable.builtin.javascript",
      "variable.builtin.lua",
      "variable.builtin.python",
      "variable.builtin.vim",
      "variable.member",
      "variable.member.python",
      "variable.member.ruby",
      "variable.member.yaml",
      "variable.parameter",
      "variable.parameter.bash",
      "variable.parameter.builtin",
      "variable.scss",
      "variable.sql",
      "variable.vim",
    ];
    CDNS = ["https://cdn.jsdelivr.net/npm", "https://unpkg.com"];
    DEFAULT_RESOLVER = (_language, wasm) =>
      `${CDNS[0]}/${wasm.packageName}@${wasm.version}/${wasm.name}.wasm`;
    DEFAULT_LANGUAGE_PACKAGE_RESOLVER = (packageName, versionRange) =>
      `${CDNS[0]}/${packageName}@${versionRange}/lumis.json`;
    HIGHLIGHT_NAMES_SET = new Set(HIGHLIGHT_NAMES);
    PLAINTEXT_ALIASES = LANGUAGES.find(({ id }) => id === "plaintext")?.aliases ?? [];
    CATALOG_LANGUAGE_IDS = new Map(
      LANGUAGES.flatMap(({ id, aliases }) =>
        [id, ...aliases].map((name) => [normalizeLanguageName(name), id]),
      ),
    );
    encoder2 = new TextEncoder();
    decoder2 = new TextDecoder("utf-8", {
      fatal: true,
      ignoreBOM: true,
    });
    moduleKeys = /* @__PURE__ */ new WeakMap();
    nextModuleKey = 0;
    SYNC_INSTANTIATE_LIMIT = 8388608;
    WASM_MAGIC = [0, 97, 115, 109];
    EXPORT_SECTION = 7;
    FUNCTION_EXPORT = 0;
    NON_HIGHLIGHT_CAPTURES = [
      "injection.content",
      "injection.language",
      "local.scope",
      "local.definition",
      "local.definition-value",
      "local.reference",
    ];
    DECIMAL_OFFSET = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE]([+-]?\d+))?$/u;
    BINARY_OFFSET = /^([+-]?)0[bB]([01]+)$/u;
    HEX_OFFSET = /^([+-]?)0[xX]([\da-fA-F]+(?:\.[\da-fA-F]*)?|\.[\da-fA-F]+)(?:[pP]([+-]?\d+))?$/u;
    MAX_LUA_EXPONENT = "1048575";
    SIGNIFICAND_BITS = 52;
    MINIMUM_SUBNORMAL_EXPONENT = -1074;
    INFINITY_BITS = 2047n << 52n;
    new TextEncoder();
    new TextDecoder();
    RAINBOW_BRACKET_FALLBACKS$1 = {
      "punctuation.bracket.rainbow.1": { fg: "#e06c75" },
      "punctuation.bracket.rainbow.2": { fg: "#e5c07b" },
      "punctuation.bracket.rainbow.3": { fg: "#61afef" },
      "punctuation.bracket.rainbow.4": { fg: "#d19a66" },
      "punctuation.bracket.rainbow.5": { fg: "#98c379" },
      "punctuation.bracket.rainbow.6": { fg: "#c678dd" },
    };
    LANGUAGE_LOADERS = {
      angular: () => import("./angular-LUMSQ3MP-uNv5lN4g.js"),
      asm: () => import("./asm-4ZY3U2C5-CIcdxIwY.js"),
      astro: () => import("./astro-TZRKYVCN-Bl25rNC3.js"),
      bash: () => import("./bash-MXJTSKDX-CF0LShUG.js"),
      c: () => import("./c-OQGCVSAJ-BcRXkuS0.js"),
      caddy: () => import("./caddy-NVMIUV2O-F5rjEfU6.js"),
      carve: () => import("./carve-FTE72PVH-Bzli80u1.js"),
      clojure: () => import("./clojure-AHIHD7HX-QPXJWVTn.js"),
      cmake: () => import("./cmake-XANSKN54-DyqxgyNh.js"),
      comment: () => import("./comment-ZAH33WUA-IIaYPPza.js"),
      commonlisp: () => import("./commonlisp-B6VY4KKS-CcQiZYP_.js"),
      cpp: () => import("./cpp-C3P76BX4-AZIcdd5V.js"),
      csharp: () => import("./csharp-5ICJU35Q-DjZRMmB-.js"),
      css: () => import("./css-XG23RJ5D-CE5VOGuV.js"),
      csv: () => import("./csv-7Q5Q5TI4-D6xDBwNn.js"),
      dart: () => import("./dart-I5OVH7RC-3LS7QPP4.js"),
      diff: () => import("./diff-DV75YMPG-Bvdra05M.js"),
      dockerfile: () => import("./dockerfile-2A2GUMDZ-CncYofbU.js"),
      eex: () => import("./eex-52YSGUYR-pgp9dQeX.js"),
      ejs: () => import("./ejs-ABKS2MMW-B-HEOXPp.js"),
      elixir: () => import("./elixir-OZOVZ7FO-BD0Oy5Iq.js"),
      elm: () => import("./elm-E2TUKFCG-Dzv7bcmU.js"),
      erb: () => import("./erb-4HKISYXT-B5ZRU9da.js"),
      erlang: () => import("./erlang-WWPB5VBS-k9pwQFj8.js"),
      fish: () => import("./fish-HP6FILVH-BeIJMOKw.js"),
      fsharp: () => import("./fsharp-Y3YQYASJ-DhuNMQ8n.js"),
      gleam: () => import("./gleam-IDV4YNN3-CQnqQzln.js"),
      glimmer: () => import("./glimmer-GQYJCVII-DKoKxzhH.js"),
      go: () => import("./go-RXN63X7Z-D3dwNCLt.js"),
      graphql: () => import("./graphql-IR4JBGRO-MtZqzpxD.js"),
      haskell: () => import("./haskell-7XV34IN6-7X9e2Vi9.js"),
      hcl: () => import("./hcl-FM2P5BB6-BPNb-AXd.js"),
      heex: () => import("./heex-GGOKOKUZ-BQVjwG9N.js"),
      html: () => import("./html-NSUTOPWF-DST4j9Gy.js"),
      htmldjango: () => import("./htmldjango-HR6C5FIW-D132R2jp.js"),
      http: () => import("./http-TUVR5P54-CLT0egkS.js"),
      iex: () => import("./iex-SQ4XU64O-Bgqs3qH5.js"),
      ini: () => import("./ini-QFCEG3BL-CwYsR6on.js"),
      java: () => import("./java-M2DGZYBP-DkakfWLj.js"),
      javascript: () => import("./javascript-QBEMEIVU-D-560JCM.js"),
      json: () => import("./json-DXHLZMFF-BBYdJrmE.js"),
      julia: () => import("./julia-ZNM5BDYM-BDvu0nv7.js"),
      kotlin: () => import("./kotlin-SZ5EHAN7-Dg-oiomH.js"),
      latex: () => import("./latex-UXHP4TRP-txDIKGOc.js"),
      lean: () => import("./lean-B2AVNWI2-CoNDhGwT.js"),
      liquid: () => import("./liquid-TJLPRR6J-q9gKprdi.js"),
      llvm: () => import("./llvm-AJUTXFFB-DybR4Hcb.js"),
      lua: () => import("./lua-4WSYPPG7-CCMm94R5.js"),
      make: () => import("./make-HCOPZBEJ-oMPteOVU.js"),
      man: () => import("./man-4QGQJHTF-I0a2n7Tx.js"),
      markdown: () => import("./markdown-CEDSJSUR-CAwFAmKI.js"),
      markdown_inline: () => import("./markdown_inline-YT3DBTCO-BNEPdvFn.js"),
      mdx: () => import("./mdx-WZA6UNXD-D8SurjAK.js"),
      nix: () => import("./nix-3DKPYBYY-B696wavu.js"),
      nushell: () => import("./nushell-FLB5DEEL-DIl4wZPX.js"),
      objc: () => import("./objc-4BPC6PJP-Cosc1apZ.js"),
      ocaml: () => import("./ocaml-GXHGAZ2R-Cw5XIR3L.js"),
      ocaml_interface: () => import("./ocaml_interface-3BTQZMAB-Me-63BCG.js"),
      perl: () => import("./perl-XXPABN67-BKf4tqmV.js"),
      php: () => import("./php-HMEWI7OR-o-vNwoZY.js"),
      powershell: () => import("./powershell-ZMPRQ3KH-C505rMgV.js"),
      protobuf: () => import("./protobuf-GRMDWBN7-B_Iw4V5U.js"),
      python: () => import("./python-KCVI6EZQ-CHnUgzge.js"),
      r: () => import("./r-INRY3XUU-BgOMDgEe.js"),
      regex: () => import("./regex-Q5RK3CLH-DbkKNtL7.js"),
      ruby: () => import("./ruby-PQOIAG57-BFrA3yy2.js"),
      rust: () => import("./rust-EWEGF65E-CEsVtS-V.js"),
      scala: () => import("./scala-V2ZSTSHB-CSh6P2G1.js"),
      scss: () => import("./scss-7R64WPAZ-CcKlRwW5.js"),
      slim: () => import("./slim-JRL5IUTY-CyiYV311.js"),
      sql: () => import("./sql-NL7CLREW-DfY-4vR2.js"),
      surface: () => import("./surface-MV53BK3I-QoxmkGaY.js"),
      svelte: () => import("./svelte-KMKOPXIZ-BjqiTH99.js"),
      swift: () => import("./swift-O24VLIYD-B3awhsak.js"),
      tlaplus: () => import("./tlaplus-BHHJFPLB-CTyCulBx.js"),
      toml: () => import("./toml-3OLZAB4F-BIHSmKLi.js"),
      tsx: () => import("./tsx-UHZS34ZN-Bv3BmdKC.js"),
      typescript: () => import("./typescript-HZQXLETP-B_6MKFzm.js"),
      typst: () => import("./typst-XYGPU5VF-CskPeg9q.js"),
      vim: () => import("./vim-BUV5GTKR-BZ9zTXYQ.js"),
      vue: () => import("./vue-3MP5VBJJ-BJvMcRTT.js"),
      wat: () => import("./wat-OFKFALAW-DgDwj25Q.js"),
      xml: () => import("./xml-6P2JJ7PD-CXIVVn5e.js"),
      yaml: () => import("./yaml-CY2IEJKR-TIWvPWDb.js"),
      zig: () => import("./zig-4QSSGHFQ-B8BymKUK.js"),
      arduino: () => import("./arduino-XNTBODQF-BV0ilT7Y.js"),
      bend: () => import("./bend-NQZQDA72-1-xNMUyE.js"),
      bicep: () => import("./bicep-XDY2JSS5-BSiBFaqB.js"),
      dot: () => import("./dot-SWRPHU4H-i8AWGyv9.js"),
      editorconfig: () => import("./editorconfig-VSEMCKQ6-DcGmAZMr.js"),
      gitattributes: () => import("./gitattributes-G2IIBENZ-BIcuIRzc.js"),
      javadoc: () => import("./javadoc-7NZOVAXF-0SK7QWp3.js"),
      jq: () => import("./jq-LI774W2S-E0jN9f2T.js"),
      kdl: () => import("./kdl-TVPD2Y2H-CphCTsCq.js"),
      luadoc: () => import("./luadoc-6YOBHN7P-0b6wWdCk.js"),
      nim: () => import("./nim-3GU5PWOM-CfNB5La-.js"),
      pascal: () => import("./pascal-M5PG74UA-BH32YR4Z.js"),
      puppet: () => import("./puppet-SFMTBZ26-DwOG5NMb.js"),
      terraform: () => import("./terraform-QSPIGI7Z-BBK3OB_m.js"),
      toon: () => import("./toon-QFBLR6B6-amwVxgCi.js"),
      wgsl: () => import("./wgsl-TIK6KIBL-86AYtCHe.js"),
      zsh: () => import("./zsh-6ENJLMAV-BRXBiJSg.js"),
      d: () => import("./d-ZQCL6WDS-O0UYPTum.js"),
      fortran: () => import("./fortran-CXP5RCIK-D9CnYPqD.js"),
      gitignore: () => import("./gitignore-RRBBOH2M-DvWyCQxG.js"),
      glsl: () => import("./glsl-YATJWGSY-BdypCymr.js"),
      groovy: () => import("./groovy-EP6GZWDC-CpH4lLjX.js"),
      hurl: () => import("./hurl-ARERYAQ7-CbZK55Y6.js"),
      jinja: () => import("./jinja-LCDT35OF-CVlVjbEr.js"),
      jinja_inline: () => import("./jinja_inline-NFYKTI2M-CWaCOn9r.js"),
      json5: () => import("./json5-ZQTI6G5K-DyD3d0DF.js"),
      just: () => import("./just-BKAICT3M-a0Rgvopx.js"),
      matlab: () => import("./matlab-IOADLZRD-CWrtp3t9.js"),
      mermaid: () => import("./mermaid-O6TWWJVZ-BOk1-zqY.js"),
      nginx: () => import("./nginx-6LSQOG3S-i7DebD4p.js"),
      prisma: () => import("./prisma-OSKNOQXB-D9qOEn-M.js"),
      qmljs: () => import("./qmljs-KRFMVBRO-BVi0v82M.js"),
      racket: () => import("./racket-P276I24P-BtAVOBWh.js"),
      rst: () => import("./rst-AADP6SQZ-lBDpXhNV.js"),
      scheme: () => import("./scheme-C5MTXVS4-B-uA-N0M.js"),
      solidity: () => import("./solidity-E6NA6ZLU-vg93a3cB.js"),
      systemverilog: () => import("./systemverilog-ULWGOVCC-D0dSoVru.js"),
      tcl: () => import("./tcl-K4LJMBTZ-BrsNIB6y.js"),
      vhdl: () => import("./vhdl-EYFNS6BU-CnfxOu2d.js"),
      plaintext: () => import("./plaintext-2RILKE2U-CLobo7Mo.js"),
    };
    builtins$1 = /* @__PURE__ */ new WeakMap();
    decoder3 = new TextDecoder();
    LANGUAGE_QUERY_FIELDS = ["highlights", "injections", "locals", "brackets"];
    LANGUAGE_LOAD_FIELDS = ["packageName", ...LANGUAGE_QUERY_FIELDS, "wasm"];
    LANGUAGE_SHAPE_FIELDS = ["id", "aliases", ...LANGUAGE_LOAD_FIELDS];
    BUNDLES = {
      web: ["css", "html", "javascript", "json", "tsx", "typescript"],
      "web-extra": [
        "angular",
        "astro",
        "dart",
        "eex",
        "ejs",
        "elm",
        "erb",
        "glimmer",
        "graphql",
        "heex",
        "htmldjango",
        "markdown",
        "markdown_inline",
        "mdx",
        "php",
        "prisma",
        "scss",
        "slim",
        "surface",
        "svelte",
        "vue",
        "xml",
      ],
      system: [
        "asm",
        "bash",
        "c",
        "cmake",
        "cpp",
        "go",
        "llvm",
        "make",
        "rust",
        "wat",
        "zig",
        "zsh",
      ],
      backend: [
        "csharp",
        "elixir",
        "erlang",
        "go",
        "java",
        "javadoc",
        "javascript",
        "kotlin",
        "php",
        "protobuf",
        "python",
        "ruby",
        "rust",
        "scala",
        "sql",
        "typescript",
      ],
      full: [
        "angular",
        "asm",
        "astro",
        "bash",
        "c",
        "caddy",
        "clojure",
        "cmake",
        "comment",
        "commonlisp",
        "cpp",
        "csharp",
        "css",
        "csv",
        "dart",
        "diff",
        "dockerfile",
        "eex",
        "ejs",
        "elixir",
        "elm",
        "erb",
        "erlang",
        "fish",
        "gleam",
        "glimmer",
        "go",
        "graphql",
        "haskell",
        "hcl",
        "heex",
        "html",
        "htmldjango",
        "http",
        "iex",
        "ini",
        "java",
        "javascript",
        "json",
        "kotlin",
        "latex",
        "liquid",
        "llvm",
        "lua",
        "make",
        "man",
        "markdown",
        "markdown_inline",
        "mdx",
        "nix",
        "nushell",
        "objc",
        "ocaml",
        "perl",
        "php",
        "powershell",
        "protobuf",
        "python",
        "r",
        "regex",
        "ruby",
        "rust",
        "scala",
        "scss",
        "slim",
        "sql",
        "surface",
        "svelte",
        "swift",
        "toml",
        "tsx",
        "typescript",
        "typst",
        "vim",
        "vue",
        "wat",
        "xml",
        "yaml",
        "zig",
        "bend",
        "bicep",
        "dot",
        "editorconfig",
        "gitattributes",
        "javadoc",
        "jq",
        "kdl",
        "luadoc",
        "pascal",
        "puppet",
        "terraform",
        "toon",
        "wgsl",
        "zsh",
        "gitignore",
        "glsl",
        "groovy",
        "hurl",
        "jinja",
        "jinja_inline",
        "json5",
        "just",
        "matlab",
        "mermaid",
        "nginx",
        "prisma",
        "qmljs",
        "racket",
        "rst",
        "scheme",
        "solidity",
        "tcl",
        "vhdl",
      ],
    };
    wasmBase64 = () =>
      "AGFzbQEAAAAAEAhkeWxpbmsuMAEFjHsEHgABxwEZYAF/AX9gAn9/AX9gAX8AYAN/f38AYAN/f38Bf2ACf38AYAR/f39/AX9gBH9/f38AYAV/f39/fwBgAABgAAF/YAV/f39/fwF/YAd/f39/f39/AGAGf3x/f39/AX9gEH9/f39/f39/f39/f39/f38AYAZ/f39/f38AYAZ/f39/f38Bf2ACfn8Bf2AIf39/f39/f38Bf2AGfn9/f39/AX9gB39/f39/f38Bf2ACfH8BfGAEf39/fwF+YAR/fn9/AX9gA39+fwF+AtsDERZ3YXNpX3NuYXBzaG90X3ByZXZpZXcxCGZkX3dyaXRlAAYDZW52FmVtc2NyaXB0ZW5fcmVzaXplX2hlYXAAABZ3YXNpX3NuYXBzaG90X3ByZXZpZXcxB2ZkX3NlZWsAFwNlbnYJX2Fib3J0X2pzAAkWd2FzaV9zbmFwc2hvdF9wcmV2aWV3MQhmZF9jbG9zZQAAA2VudiN0cmVlX3NpdHRlcl9xdWVyeV9wcm9ncmVzc19jYWxsYmFjawAAA2Vudh10cmVlX3NpdHRlcl9wcm9ncmVzc19jYWxsYmFjawABA2Vudhp0cmVlX3NpdHRlcl9wYXJzZV9jYWxsYmFjawAIA2Vudhh0cmVlX3NpdHRlcl9sb2dfY2FsbGJhY2sABQNlbnYPX19zdGFja19wb2ludGVyA38BA2Vudg1fX21lbW9yeV9iYXNlA38AA2VudgxfX3RhYmxlX2Jhc2UDfwAHR09ULm1lbQtfX3N0YWNrX2xvdwN/AQdHT1QubWVtDF9fc3RhY2tfaGlnaAN/AQdHT1QubWVtC19faGVhcF9iYXNlA38BA2VudgZtZW1vcnkCAYAEgIACA2VudhlfX2luZGlyZWN0X2Z1bmN0aW9uX3RhYmxlAXAAHgOcApoCBQUGAAIDCAUFBAUABQgCAw8DBAADBhADAAARBAQDAgICAQQABQQBAQEHBQECAAQABQYDCAQCAQMHAAAFAAkBAwQBAAICBxIDBQQIDAgHAwMAEwAFBQEBBgcAFBUEAAAEBQQEBAQAFgAFBQQLBAMHAQUCAQEDAwcKAQEBAQQEBAQAAAAACwEBAgMBAQQEBAIAAAAAAQADBAQAAAQAAAoAAgAAAAAFAAQFDQQBBAIYAA4ADgAAAAAAAQAAAAwCAgAAAAICAgICAgICAAICAQkCAgUFBQAAAAICBQEBAAIAAAAAAAICAAAAAAAABQABAAAAAAAFAgICAgUCAgICBQICAQEAAgAGCwMFCQoAAgAEAAEBAQEABQMBAAkJBj4JfwFBAAt/AUG48wALfwFBsPMAC38BQbzzAAt/AUG08wALfwFB6PQAC38BQYD1AAt/AUGE+wALfwFBiPsACweoIZoBEV9fd2FzbV9jYWxsX2N0b3JzAKICBm1hbGxvYwAiBmNhbGxvYwAqB3JlYWxsb2MAXgRmcmVlADUNdHNfcmFuZ2VfZWRpdABRBm1lbWNtcAASGHRzX2xhbmd1YWdlX3N5bWJvbF9jb3VudACgAhd0c19sYW5ndWFnZV9zdGF0ZV9jb3VudACcAhd0c19sYW5ndWFnZV9hYmlfdmVyc2lvbgCXAhB0c19sYW5ndWFnZV9uYW1lAJMCF3RzX2xhbmd1YWdlX2ZpZWxkX2NvdW50AIoCFnRzX2xhbmd1YWdlX25leHRfc3RhdGUAKxd0c19sYW5ndWFnZV9zeW1ib2xfbmFtZQD1ARt0c19sYW5ndWFnZV9zeW1ib2xfZm9yX25hbWUAHgdzdHJuY21wABsGc3RybGVuADYXdHNfbGFuZ3VhZ2Vfc3ltYm9sX3R5cGUARx10c19sYW5ndWFnZV9maWVsZF9uYW1lX2Zvcl9pZADVARl0c19sb29rYWhlYWRfaXRlcmF0b3JfbmV3AMABHHRzX2xvb2thaGVhZF9pdGVyYXRvcl9kZWxldGUAtQEhdHNfbG9va2FoZWFkX2l0ZXJhdG9yX3Jlc2V0X3N0YXRlALMBG3RzX2xvb2thaGVhZF9pdGVyYXRvcl9yZXNldACyARp0c19sb29rYWhlYWRfaXRlcmF0b3JfbmV4dACuASR0c19sb29rYWhlYWRfaXRlcmF0b3JfY3VycmVudF9zeW1ib2wAqQENdHNfcG9pbnRfZWRpdACRARB0c19wYXJzZXJfZGVsZXRlAJABD3RzX3BhcnNlcl9yZXNldAAoFnRzX3BhcnNlcl9zZXRfbGFuZ3VhZ2UAjwEddHNfcGFyc2VyX3NldF9pbmNsdWRlZF9yYW5nZXMAPQx0c19xdWVyeV9uZXcAjQEPdHNfcXVlcnlfZGVsZXRlAE0IaXN3c3BhY2UAZghpc3dhbG51bQAUDXRzX3F1ZXJ5X2NvcHkAjAEWdHNfcXVlcnlfcGF0dGVybl9jb3VudACLARZ0c19xdWVyeV9jYXB0dXJlX2NvdW50AIoBFXRzX3F1ZXJ5X3N0cmluZ19jb3VudACJARx0c19xdWVyeV9jYXB0dXJlX25hbWVfZm9yX2lkAIgBInRzX3F1ZXJ5X2NhcHR1cmVfcXVhbnRpZmllcl9mb3JfaWQAhwEcdHNfcXVlcnlfc3RyaW5nX3ZhbHVlX2Zvcl9pZACGAR90c19xdWVyeV9wcmVkaWNhdGVzX2Zvcl9wYXR0ZXJuAIUBH3RzX3F1ZXJ5X3N0YXJ0X2J5dGVfZm9yX3BhdHRlcm4AhAEddHNfcXVlcnlfZW5kX2J5dGVfZm9yX3BhdHRlcm4AgwEadHNfcXVlcnlfaXNfcGF0dGVybl9yb290ZWQAggEddHNfcXVlcnlfaXNfcGF0dGVybl9ub25fbG9jYWwAgQEmdHNfcXVlcnlfaXNfcGF0dGVybl9ndWFyYW50ZWVkX2F0X3N0ZXAAnwIYdHNfcXVlcnlfZGlzYWJsZV9jYXB0dXJlAJ4CGHRzX3F1ZXJ5X2Rpc2FibGVfcGF0dGVybgCdAgx0c190cmVlX2NvcHkAlQIOdHNfdHJlZV9kZWxldGUAlAIHdHNfaW5pdACSAhJ0c19wYXJzZXJfbmV3X3dhc20AkQIcdHNfcGFyc2VyX2VuYWJsZV9sb2dnZXJfd2FzbQCQAhR0c19wYXJzZXJfcGFyc2Vfd2FzbQCOAh50c19wYXJzZXJfaW5jbHVkZWRfcmFuZ2VzX3dhc20AiwIedHNfbGFuZ3VhZ2VfdHlwZV9pc19uYW1lZF93YXNtAIkCIHRzX2xhbmd1YWdlX3R5cGVfaXNfdmlzaWJsZV93YXNtAIgCGXRzX2xhbmd1YWdlX21ldGFkYXRhX3dhc20AhwIbdHNfbGFuZ3VhZ2Vfc3VwZXJ0eXBlc193YXNtAIYCGXRzX2xhbmd1YWdlX3N1YnR5cGVzX3dhc20AhQIWdHNfdHJlZV9yb290X25vZGVfd2FzbQCEAiJ0c190cmVlX3Jvb3Rfbm9kZV93aXRoX29mZnNldF93YXNtAIMCEXRzX3RyZWVfZWRpdF93YXNtAIICHHRzX3RyZWVfaW5jbHVkZWRfcmFuZ2VzX3dhc20AgQIfdHNfdHJlZV9nZXRfY2hhbmdlZF9yYW5nZXNfd2FzbQCAAhd0c190cmVlX2N1cnNvcl9uZXdfd2FzbQD/ARh0c190cmVlX2N1cnNvcl9jb3B5X3dhc20A/gEadHNfdHJlZV9jdXJzb3JfZGVsZXRlX3dhc20A/QEZdHNfdHJlZV9jdXJzb3JfcmVzZXRfd2FzbQD8ARx0c190cmVlX2N1cnNvcl9yZXNldF90b193YXNtAPsBJHRzX3RyZWVfY3Vyc29yX2dvdG9fZmlyc3RfY2hpbGRfd2FzbQD6ASN0c190cmVlX2N1cnNvcl9nb3RvX2xhc3RfY2hpbGRfd2FzbQD5AS50c190cmVlX2N1cnNvcl9nb3RvX2ZpcnN0X2NoaWxkX2Zvcl9pbmRleF93YXNtAPgBMXRzX3RyZWVfY3Vyc29yX2dvdG9fZmlyc3RfY2hpbGRfZm9yX3Bvc2l0aW9uX3dhc20A9wEldHNfdHJlZV9jdXJzb3JfZ290b19uZXh0X3NpYmxpbmdfd2FzbQD2ASl0c190cmVlX2N1cnNvcl9nb3RvX3ByZXZpb3VzX3NpYmxpbmdfd2FzbQD0ASN0c190cmVlX2N1cnNvcl9nb3RvX2Rlc2NlbmRhbnRfd2FzbQDzAR90c190cmVlX2N1cnNvcl9nb3RvX3BhcmVudF93YXNtAPIBKHRzX3RyZWVfY3Vyc29yX2N1cnJlbnRfbm9kZV90eXBlX2lkX3dhc20A8QEpdHNfdHJlZV9jdXJzb3JfY3VycmVudF9ub2RlX3N0YXRlX2lkX3dhc20A8AEpdHNfdHJlZV9jdXJzb3JfY3VycmVudF9ub2RlX2lzX25hbWVkX3dhc20A7wErdHNfdHJlZV9jdXJzb3JfY3VycmVudF9ub2RlX2lzX21pc3Npbmdfd2FzbQDuASN0c190cmVlX2N1cnNvcl9jdXJyZW50X25vZGVfaWRfd2FzbQDtASJ0c190cmVlX2N1cnNvcl9zdGFydF9wb3NpdGlvbl93YXNtAOwBIHRzX3RyZWVfY3Vyc29yX2VuZF9wb3NpdGlvbl93YXNtAOsBH3RzX3RyZWVfY3Vyc29yX3N0YXJ0X2luZGV4X3dhc20A6gEddHNfdHJlZV9jdXJzb3JfZW5kX2luZGV4X3dhc20A6QEkdHNfdHJlZV9jdXJzb3JfY3VycmVudF9maWVsZF9pZF93YXNtAOgBIXRzX3RyZWVfY3Vyc29yX2N1cnJlbnRfZGVwdGhfd2FzbQDnASx0c190cmVlX2N1cnNvcl9jdXJyZW50X2Rlc2NlbmRhbnRfaW5kZXhfd2FzbQDmASB0c190cmVlX2N1cnNvcl9jdXJyZW50X25vZGVfd2FzbQDlARN0c19ub2RlX3N5bWJvbF93YXNtAOQBIXRzX25vZGVfZmllbGRfbmFtZV9mb3JfY2hpbGRfd2FzbQDjASd0c19ub2RlX2ZpZWxkX25hbWVfZm9yX25hbWVkX2NoaWxkX3dhc20A4gEhdHNfbm9kZV9jaGlsZHJlbl9ieV9maWVsZF9pZF93YXNtAOEBIXRzX25vZGVfZmlyc3RfY2hpbGRfZm9yX2J5dGVfd2FzbQDgASd0c19ub2RlX2ZpcnN0X25hbWVkX2NoaWxkX2Zvcl9ieXRlX3dhc20A3wEbdHNfbm9kZV9ncmFtbWFyX3N5bWJvbF93YXNtAN4BGHRzX25vZGVfY2hpbGRfY291bnRfd2FzbQDdAR50c19ub2RlX25hbWVkX2NoaWxkX2NvdW50X3dhc20A3AESdHNfbm9kZV9jaGlsZF93YXNtANsBGHRzX25vZGVfbmFtZWRfY2hpbGRfd2FzbQDaAR50c19ub2RlX2NoaWxkX2J5X2ZpZWxkX2lkX3dhc20A2QEZdHNfbm9kZV9uZXh0X3NpYmxpbmdfd2FzbQDYARl0c19ub2RlX3ByZXZfc2libGluZ193YXNtANcBH3RzX25vZGVfbmV4dF9uYW1lZF9zaWJsaW5nX3dhc20A1AEfdHNfbm9kZV9wcmV2X25hbWVkX3NpYmxpbmdfd2FzbQDTAR10c19ub2RlX2Rlc2NlbmRhbnRfY291bnRfd2FzbQDSARN0c19ub2RlX3BhcmVudF93YXNtANEBInRzX25vZGVfY2hpbGRfd2l0aF9kZXNjZW5kYW50X3dhc20A0AEhdHNfbm9kZV9kZXNjZW5kYW50X2Zvcl9pbmRleF93YXNtAM8BJ3RzX25vZGVfbmFtZWRfZGVzY2VuZGFudF9mb3JfaW5kZXhfd2FzbQDOASR0c19ub2RlX2Rlc2NlbmRhbnRfZm9yX3Bvc2l0aW9uX3dhc20AzQEqdHNfbm9kZV9uYW1lZF9kZXNjZW5kYW50X2Zvcl9wb3NpdGlvbl93YXNtAMwBGHRzX25vZGVfc3RhcnRfcG9pbnRfd2FzbQDLARZ0c19ub2RlX2VuZF9wb2ludF93YXNtAMoBGHRzX25vZGVfc3RhcnRfaW5kZXhfd2FzbQDJARZ0c19ub2RlX2VuZF9pbmRleF93YXNtAMgBFnRzX25vZGVfdG9fc3RyaW5nX3dhc20AxwEVdHNfbm9kZV9jaGlsZHJlbl93YXNtAMYBG3RzX25vZGVfbmFtZWRfY2hpbGRyZW5fd2FzbQDFASB0c19ub2RlX2Rlc2NlbmRhbnRzX29mX3R5cGVfd2FzbQDEARV0c19ub2RlX2lzX25hbWVkX3dhc20AwwEYdHNfbm9kZV9oYXNfY2hhbmdlc193YXNtAMIBFnRzX25vZGVfaGFzX2Vycm9yX3dhc20AwQEVdHNfbm9kZV9pc19lcnJvcl93YXNtAL8BF3RzX25vZGVfaXNfbWlzc2luZ193YXNtAL4BFXRzX25vZGVfaXNfZXh0cmFfd2FzbQC9ARh0c19ub2RlX3BhcnNlX3N0YXRlX3dhc20AvAEddHNfbm9kZV9uZXh0X3BhcnNlX3N0YXRlX3dhc20AuwEVdHNfcXVlcnlfbWF0Y2hlc193YXNtALoBFnRzX3F1ZXJ5X2NhcHR1cmVzX3dhc20AuAEGbWVtc2V0ADcGbWVtY3B5ACQHbWVtbW92ZQCgAQhpc3dhbHBoYQBnCGlzd2JsYW5rAKQBCGlzd2RpZ2l0AKoBCGlzd2xvd2VyAKUBCGlzd3B1bmN0AKIBCGlzd3VwcGVyAKEBCWlzd3hkaWdpdACdAQZtZW1jaHIAZQZzdHJjbXAAnAEHc3RybmNhdACjAQdzdHJuY3B5AJ8BCHRvd2xvd2VyAKwBCHRvd3VwcGVyAKsBCHNldFRocmV3AK0BGV9lbXNjcmlwdGVuX3N0YWNrX3Jlc3RvcmUAqAEXX2Vtc2NyaXB0ZW5fc3RhY2tfYWxsb2MApwEcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudACmARhfX3dhc21fYXBwbHlfZGF0YV9yZWxvY3MAoQIIAtYBCT8BACMCCx6WAZUBlAGeAZsBmQGYAZcBM44BmwKZApoCmAIllgKaAZMBkgE1jwKNAowCuQG3AbQBtgGxAbABrwEMAQEK1t4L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KAIERgRAIAAoAgAgBSgCAGogASACEBtFDQELIANBAWoiAyAERw0BDAILCyADQQBODQELIAAoAgAhAyAAKAIEIQYgAkEBaiIFBEAgBSAGaiIEIAAoAggiB00EfyAGBUEIIAdBAXQiByAEIAQgB0kbIgQgBEEITRshBAJ/IAMEQCADIAQjBygCABEBAAwBCyAEIwgoAgARAAALIQMgACAENgIIIAAoAgQLIQQgACADNgIAIAUEQCADIARqQQAgBfwLAAsgACAAKAIEIAVqNgIEIAAoAgAhAwsgAgRAIAMgBmogASAC/AoAAAsgACgCACAAKAIEakEBa0EAOgAAIAAoAgwhAyAAIAAoAhAiBEEBaiIBIAAoAhQiBUsEf0EIIAVBAXQiBCABIAEgBEkbIgEgAUEITRsiBEEDdCEBAn8gAwRAIAMgASMHKAIAEQEADAELIAEjCCgCABEAAAshAyAAIAQ2AhQgACgCECIEQQFqBSABCzYCECAAIAM2AgwgAyAEQQN0aiIBIAI2AgQgASAGNgIAIAAvARBBAWshAwsgA0H//wNxC7QKAQh/QQEhAiABKAIMQSJGBEAgASgCACEIIAEQDBogASgCACEEIABBADYCiAECfwNAAkAgASgCDCECAn8CQAJAIANBAXEEQCAAKAKIASEEIAAoAoQBIQMCQAJAAkACQAJAIAJB7gBrDgcABAQEAQQCAwsgACAEQQFqIgIgACgCjAEiBUsEf0EIIAVBAXQiBCACIAIgBEkbIgIgAkEITRshAgJ/IAMEQCADIAIjBygCABEBAAwBCyACIwgoAgARAAALIQMgACACNgKMASAAKAKIASIEQQFqBSACCzYCiAEgACADNgKEASADIARqQQo6AAAMBgsgACAEQQFqIgIgACgCjAEiBUsEf0EIIAVBAXQiBCACIAIgBEkbIgIgAkEITRshAgJ/IAMEQCADIAIjBygCABEBAAwBCyACIwgoAgARAAALIQMgACACNgKMASAAKAKIASIEQQFqBSACCzYCiAEgACADNgKEASADIARqQQ06AAAMBQsgACAEQQFqIgIgACgCjAEiBUsEf0EIIAVBAXQiBCACIAIgBEkbIgIgAkEITRshAgJ/IAMEQCADIAIjBygCABEBAAwBCyACIwgoAgARAAALIQMgACACNgKMASAAKAKIASIEQQFqBSACCzYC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IAYoAjBFDQFBAQshAyABIAEpAlQ3AxAgASABKQJMNwMIIAEgASkCRDcDACACIQQLIAFBGGogAUFAayABQd8AahAlDQALIARFBEBBACEDDAELIAAgBUEBaiICIAAoAgwiBksEf0EIIAZBAXQiBSACIAIgBUkbIgIgAkEITRsiBUEcbCECAn8gBwRAIAcgAiMHKAIAEQEADAELIAIjCCgCABEAAAshByAAIAU2AgwgACgCCCIFQQFqBSACCzYCCCAAIAc2AgQgByAFQRxsaiIAIAQ2AgAgACABKQMANwIEIAAgASkDCDcCDCAAIAEpAxA3AhQLIAFB4ABqJAAgAwuLAQEGfyABKAIUIQIgASgCDCEDIAEoAhAhBCABKAIAIQUgASgCBCEGIAEoAgghB0HgASMIKAIAEQAAIgFBADYCGCABQgA3AhAgASAHNgIMIAEgBjYCCCABIAU2AgQgASAENgIAIABBADsBEiAAIAM7ARAgAEKBgICAgAE3AgggACABNgIEIAAgAjYCAAuHBAIGfwF+IAFBADYCBAJAIAAoAgQiAkUNAANAAn8gACgCACACQQN0aiIEQQhrKAIAIgZBAXEEQCAGQQN2QQFxDAELIAYvASxBAnZBAXELBEAgBEEEaygCACEFIAAgAkEBazYCBCABKAIAIQIgASABKAIEIgRBAWoiAyABKAIIIgdLBH9BCCAHQQF0IgQgAyADIARJGyIDIANBCE0bIgRBA3QhAwJ/IAIEQCACIAMjBygCABEBAAwBCyADIwgoAgARAAALIQIgASAENgIIIAEoAgQiBEEBagUgAws2AgQgASACNgIAIAIgBEEDdGoiAiAFNgIEIAIgBjYCACAAKAIEIgINAQsLIAEoAgQiAEECSQ0AQQAhAiAAQQF2IgNBAUcEQCADQf7///8HcSEGQQAhAwNAIAEoAgAiBCACQQN0IgVqIgcpAgAhCCAHIAQgASgCBCACQX9zakEDdCIHaikCADcCACABKAIAIAdqIAg3AgAgASgCACIEIAVqIgUpAgghCCAFIAQgASgCBCACQf7///8Bc2pBA3QiBWopAgA3AgggASgCACAFaiAINwIAIAJBAmohAiADQQJqIgMgBkcNAAsLIABBAnFFDQAgASgCACIAIAJBA3RqIgMpAgAhCCADIAAgASgCBCACQX9zakEDdCICaikCADcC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IAgvARAiBEcEQCADIARJDQEMAgsgBygCCCAIKAIITw0BCyAGIQULIAEgBUcEQCALIAAoAgAiBiABQRhsaiIBQRBqKQIANwMYIAsgASkCCDcDECALIAEpAgA3AwggASAGIAVBGGwiA2oiBikCADcCACABIAYpAgg3AgggASAGKQIQNwIQIAAoAgAgA2oiASALKQMINwIAIAEgCykDGDcCECABIAspAxA3AgggBSEBDAELCwv9BAIEfwJ+AkACQCABLQATQcAAcQ0AIAAgAUF/EGsiAEUNASACLwEGIgZB//8DRg0AIAAoAgAhASAAIAAoAgQiBUEBaiIEIAAoAggiB0sEf0EIIAdBAXQiBSAEIAQgBUkbIgQgBEEITRsiBUEcbCEEAn8gAQRAIAEgBCMHKAIAEQEADAELIAQjCCgCABEAAAshASAAIAU2AgggACgCBCIFQQFqBSAECzYCBCAAIAE2AgAgAykCCCEIIAMpAhAhCSABIAVBHGxqIgEgAykCADcCACABIAY2AhggASAJNwIQIAEgCDcCCCACLwEIIgZB//8DRg0AIAAoAgAhASAAIAAoAgQiBUEBaiIEIAAoAggiB0sEf0EIIAdBAXQiBSAEIAQgBUkbIgQgBEEITRsiBUEcbCEEAn8gAQRAIAEgBCMHKAIAEQEADAELIAQjCCgCABEAAAshASAAIAU2AgggACgCBCIFQQFqBSAECzYCBCAAIAE2AgAgAykCCCEIIAMpAhAhCSABIAVBHGxqIgEgAykCADcCACABIAY2AhggASAJNwIQIAEgCDcCCCACLwEKIgVB//8DRg0AIAAoAgAhASAAIAAoAgQiBEEBaiICIAAoAggiBksEf0EIIAZBAXQiBCACIAIgBEkbIgIgAkEITRsiBEEcbCECAn8gAQRAIAEgAiMHKAIAEQEADAELIAIjCCgCABEAAAshASAAIAQ2AgggACgCBCIEQQFqBSACCzYCBCAAIAE2AgAgAykCCCEIIAMpAhAhCSABIARBHGxqIgAgAykCADcCACAAIAU2AhggACAJNwIQIAAgCDcCCAsPCyABIAEoARJBgIABcjYBEgu3BAEKfyMAQSBrIgYkACAAKAIYIQMgBiABKAIAIgIpAhA3AxggBiACKQIINwMQIAYgAikCADcDCCACIANrIglBGG0hCiAGQX82AgwCfyACKAIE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QCAVIAhBA3RqIgotAAAOAgEAAgsgBigCnAEiAigCTCAKLwECIgFBAXRqIg1BAmohB0EAIQACQCACKAJQIgIvAQAiCUEBa0H//wNxIAFPDQADQAJAIABBAmohGCACIABBAXRqLwECIQAgCUH//wNxIAFGDQAgASACIAAgGGoiAEEBdGovAQAiCUEBa0H//wNxSw0BDAILCyACIBhBAXRqIg0gDSAAQQF0aiIHTw0CCyALRQ0BA0AgDS8BACECQQAhACALIgFBAk8EQANAIAAgAUEBdiIJIABqIgAgDiAAQRxsai8BACACSxshACABIAlrIgFBAUsNAAsLAkAgDiAAQRxsaiIALwEAIAJHDQAgACgCECEBIAAoAhQiAgRAIBIgASACQQZsakEGay8BAEYNAQsgACACQQFqIgkgACgCGCIYSwR/QQggGEEBdCICIAkgAiAJSxsiAiACQQhNGyIJQQZsIQICfyABBEAgASACIwcoAgARAQAMAQsgAiMIKAIAEQAACyEBIAAgCTYCGCAAKAIUIgJBAWoFIAkLNgIUIAAgATYCECAKLQABIQkgCi8BBiEYIAEgAkEGbGoiAEEAOgAFIAAgGDsBAiAAIBI7AQAgACAJQYABcjoABAsgDUECaiINIAdJDQALDAELIAotAAQNACAdIAovAQJBggRsaiIALwEAIgEEQCABQf8BSw0BIBIgACABQQF0ai8BAEYNAQsgACABQQFqIgE7AQAgACABQf//A3FBAXRqIBI7AQALIAhBAWoiCCAMRw0AC0EAIQkgDyEHDAILQQAhCUEAIQxBACEQIAhB//8DcSIARQ0BAkAgACASRg0AIB0gAEGCBGxqIgAvAQAiAQRAIAFB/wFLDQEgEiAAIAFBAXRqLwEARg0BCyAAIAFBAWoiATsBACAAIAFB//8DcUEBdGogEjsBAAsgBigCnAEiASgCAEEOTwRAIAghECASIAEoAoQBIBJBAXRqLwEARw0CCyABKAJMIBFB//8DcSICQQF0aiINQQJqIQ9BACEAAkAgASgCUCIBLwEAIglBAWtB//8DcSACTw0AA0ACQCAAQQJqIQogASAAQQF0ai8BAiEAIAlB//8DcSACRg0AIAIgASAAIApqIgBBAXRqLwEAIglBAWtB//8DcUsNAQwCCwtBACEJIAghECABIApBAXRqIg0gDSAAQQF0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IAIoAmggAkcNACACIAIoAqgBIgNBAWs2AqgBIANBAUcNACACIwkoAgARAgALQQAhAiAAQQA2AqAJAkAgAQRAIAEoAgBBEGtBfUkNASABKAJcRQ0BCyAAIAE2AqAJQQEhAgsgAguxCAEJfyMAQSBrIgMkACAABEAgABAoAkAgACgCoAkiAUUNACABKAJcDQAgASgCaCABRw0AIAEgASgCqAEiAkEBazYCqAEgAkEBRw0AIAEjCSgCABECAAsgAEEANgKgCSAAKAKECSEBIwBBEGsiBiQAIAEoAgwiAgRAIAIjCSgCABECACABQQA2AhQgAUIANwIMCyABKAIYIgIEQCACIwkoAgARAgAgAUEANgIgIAFCADcCGAsgASgCMCABQSRqIgggASgCNBAaIAEoAgQiAgRAA0AgASgCACAFQQV0aiIEKAIABEAgASgCNCEHIAQoAgwEQCAGIAQpAgw3AwggByAGQQhqEAoLIAQoAhQEQCAGIAQpAhQ3AwAgByAGEAoLIAQoAgQiAgRAIAIoAgAiCQRAIAkjCSgCABECACAEKAIEIQILIAJBADYCCCACQgA3AgAgAiMJKAIAEQIACyAEKAIAIAggBxAaIAEoAgQhAgsgBUEBaiIFIAJJDQALC0EAIQIgAUEANgIEIAEoAiQiBQRAAkAgASgCKARAA0AgASgCJCACQQJ0aigCACMJKAIAEQIAIAJBAWoiAiABKAIoSQ0ACyAIKAIAIgVFDQELIAUjCSgCABECAAsgAUEANgIsIAFCADcCJAsgASgCACICBEAgAiMJKAIAEQIACyABQQA2AgggAUIANwIAIAEjCSgCABECACAGQRBqJAAgACgCqAkiAQRAIAEjCSgCABECACAAQQA2ArAJIABCADcCqAkLIAAoAqAKIgEEQCABIwkoAgARAgAgAEEANgKoCiAAQgA3AqAKCyAAKAKYCgRAIAMgAEGYCmopAgA3AxggAEGICWogA0EYahAKIABCADcCmAoLIAAoAkQjCSgCABECACAAQeAJaiEBIAAoAuAJBEAgAyABKQIANwMQIABBiAlqIANBEGoQCgsgACgC6AkEQCADIABB6AlqKQIANwMIIABBiAlqIANBCGoQCgsgAUIANwIAQQAhAiABQQA2AhAgAUIANwIIIAAoAogJIgEEQAJAIAAoAowJBEADQCAAKAKICSACQQN0aigCACMJKAIAEQIAIAJBAWoiAiAAKAKMCUkNAAsgACgCiAkiAUUNAQsgASMJKAIAEQIACyAAQQA2ApAJIABCADcCiAkLIAAoApQJIgEEQCABIwkoAgARAgAgAEEANgKcCSAAQgA3ApQJCyAAKAL0CSIBBEAgASMJKAIAEQIACyAAQQA2AvwJIABCADcC9AkgACgCvAkiAQRAIAEjCSgCABECAAsgAEEANgLECSAAQgA3ArwJIAAoAsgJIgEEQCABIwkoAgARAgALIABBADYC0AkgAEIANwLICSAAKALUCSIBBEAgASMJKAIAEQIACyAAQQA2AtwJIABCADcC1AkgACMJKAIAEQIACyADQSBqJAALswECBX8BfiAAKQIAIghCIIinIQMgCKchBAJAIAEoAgAiBSACKAIEIgdPBEAgAyACKAIgIAMgAigCGGsiBkEAIAMgBk8baiAEIAIoAhQiBksbIQMgAigCHCAEIAZrIgZBACAEIAZPG2ohBCACKAIIIAUgB2tqIQUMAQsgBSACKAIATQ0AIAIpAhwiCEIgiKchAyACKAIIIQUgCKchBAsgACAErSADrUIghoQ3AgAgASAFNgIACxsAIAAgARBeIQACQCABRQ0AIAANABBGAAsgAAsbACAAIAEQKiEBAkAgAEUNACABDQAQRgALIAELkAEBA39BAiEEQX8hAwJAIAFBAkkEfyABBSACIAAvAQAiA0EIdCADQQh2ciIDQf//A3EiBTYCACABQX5xQQJGDQEgA0GA+ANxQYCwA0cNASAALwECIgBBCHQgAEEIdnIiAEGA+ANxQYC4A0cNASAAQf//A3EgBUEKdGpBgLj/GmshA0EECyEEIAIgAzYCAAsgBAvNAgEEfyACIAAsAAAiA0H/AXEiBDYCAEEBIQUCQCADQQBIBEACQCABQQFGDQACQCADQWBPBEACQCADQW9NBEAgAiAEQQ9xIgQ2AgAjAUGyC2ogBGotAAAgAC0AASIDQQV2dkEBcUUNBCADQT9xIQZBAiEDDAELIAIgBEHwAWsiBDYCACADQXRLDQMjAUGEDWogAC0AASIDQQR2aiwAACAEdkEBcUUNAyACIANBP3EgBEEGdHIiBDYCAEECIQUgAUECRg0DQQMhAyAALQACQYB/cyIGQf8BcUE/Sw0DCyACIAZB/wFxIARBBnRyIgQ2AgAgAyABIgVHDQEMAgsgA0FCSQ0BIAIgBEEfcSIENgIAQQEhAwsgACADai0AAEGAf3NB/wFxIgBBP00NAiADIQULIAJBfzYCAAsgBQ8LIAIgBEEGdCAAcjYCACADQQFqC24BAn9BAiEEQX8hAwJAIAFBAkkEfyABBSACIAAvAQAiAzYCACABQX5xQQJGDQEgA0GA+ANxQYCwA0cNASAALwECIgBBgPgDcUGAuANHDQEgA0EKdCAAakGAuP8aayEDQQQLIQQgAiADNgIACyAEC2kBAn8CQCAAKAJoIgEgACgCZEYNACABRQ0AIAAoAiAgACgCRCABQRhsaiIBKAIQRw0AIAFBBGsoAgAhAiAAIAFBEGspAgA3AjwgACACNgI4DwsgACAAKQIgNwI4IABBQGsgACgCKDYCAAuGBAIJfwF+IwBBEGsiBSQAIABBAToAeAJAIAAtAIABDQAgACgCICIJIAAoAigiBGshASAAKAIkIQIgBARAIABBADYCfCAAQQA6AIABCyAAQQA2AiggACACNgIkIAAgATYCICAAKAJEIQcCQAJ/IAAoAmQiBgRAA0ACQCAHIANBGGxqIggoAhQiBCABTQ0AIAQgCCgCECICTQ0AIAEgAk0EQCAAIAgpAgA3AiQgACACNgIgIAIhAQsgACADNgJoQQAhAyAAKAJIRQ0EIAAoAmwiAiABTQRAIAEgACgCcCACakkNBQsgAEEANgJIQQAMAwsgA0EBaiIDIAZHDQALCyAAIAY2AmggByAGQRhsaiICQQRrKAIAIQEgAkEQaykCACEKIABBADYCSCAAIAo3AiQgACABNgIgQQELIQMgAEEANgJwCyAAQQE6AIABIABBADYCACAAIAM2AnQgAEEANgJ8IAAgATYCbCAAKAJQIQQgACgCTCECIAUgACkCJDcDCCAAIAIgASAFQQhqIABB8ABqIAQRBgA2AkggACgCcEUEQCAAQQA2AkggACAAKAJkNgJoDAELIAAoAmggACgCZEYNACAAECkDQCAAKAIgIAlPDQEgACgCaCAAKAJkRg0BIAAoAkhFDQEgAEEAEFwgACgCaCAAKAJkRw0ACwsgACgCfCAFQRBqJAALKwECfyAAKAJoIgIgACgCZEkEfyAAKAIgIAAoAkQgAkEYbGooAhBGBUEACwsbAQF/IAAQIiEBAkAgAEUNACABDQAQRgALIAELDQAgACgCaCAAKAJkRgtNAQJ/IAEtAAAhAgJAIAAtAAAiA0UNACACIANHDQADQCABLQABIQIgAC0AASIDRQ0BIAFBAWohASAAQQFqIQAgAiADRg0ACwsgAyACawsXACAAQTBrQQpJIABBIHJB4QBrQQZJcgtJAQF/IwBBEGsiAyQAIAMgAjYCDCAAKAJgBEAgAEGEAWoiAkGACCABIAMoAgwQYBogACgCXEEBIAIgACgCYBEDAAsgA0EQaiQAC4ICAQJ/AkACQAJAAkAgASAAIgNzQQNxDQAgAkEARyEEAkAgAUEDcUUNACACRQ0AA0AgAyABLQAAIgQ6AAAgBEUNBSADQQFqIQMgAkEBayICQQBHIQQgAUEBaiIBQQNxRQ0BIAINAAsLIARFDQIgAS0AAEUNAyACQQRJDQADQEGAgoQIIAEoAgAiBGsgBHJBgIGChHhxQYCBgoR4Rw0CIAMgBDYCACADQQRqIQMgAUEEaiEBIAJBBGsiAkEDSw0ACwsgAkUNAQsDQCADIAEtAAAiBDoAACAERQ0CIANBAWohAyABQQFqIQEgAkEBayICDQALC0EAIQILIANBACACEDcaIAAL6AIBAn8CQCAAIAFGDQAgASAAIAJqIgRrQQAgAkEBdGtNBEAgACABIAIQJA8LIAAgAXNBA3EhAwJAAkAgACABSQRAIAMEQCAAIQMMAwsgAEEDcUUEQCAAIQMMAgsgACEDA0AgAkUNBCADIAEtAAA6AAAgAUEBaiEBIAJBAWshAiADQQFqIgNBA3ENAAsMAQsCQCADDQAgBEEDcQRAA0AgAkUNBSAAIAJBAWsiAmoiAyABIAJqLQAAOgAAIANBA3ENAAsLIAJBA00NAANAIAAgAkEEayICaiABIAJqKAIANgIAIAJBA0sNAAsLIAJFDQIDQCAAIAJBAWsiAmogASACai0AADoAACACDQALDAILIAJBA00NAANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIAJBBGsiAkEDSw0ACwsgAkUNAANAIAMgAS0AADoAACADQQFqIQMgAUEBaiEBIAJBAWsiAg0ACwsgAAsLACAAQQAQNCAARws+AQF/IABB//8HTQR/IwFBkNQAaiIBIAEgAEEIdmotAABBBXRqIABBA3ZBH3FqLQAAIABBB3F2QQFxBUEACwtJAQJ/IAAQNiAAaiEDAkAgAkUNAANAIAEtAAAiBEUNASADIAQ6AAAgA0EBaiEDIAFBAWohASACQQFrIgINAAsLIANBADoAACAACw0AIABBIEYgAEEJRnILCwAgAEEBEDQgAEcLBAAjAAsQACMAIABrQXBxIgAkACAACwYAIAAkAAsHACAALwEcCwoAIABBMGtBCkkLCAAgAEEBEDQLCAAgAEEAEDQLGQAjDSgCAEUEQCMOIAE2AgAjDSAANgIACwvyAgEFfyAAKAIUIgFBAkcEQCAAKAIEIQMCfwJAAkAgAC0AEEEBRgRAQQIhASAAIANBAmoiAjYCBCAAKAIIIAJGBEBBACAALwEOIgJFDQQaIAAgAkEBazsBDiADLwECIQEgACADQQZqIgI2AgQgACABOwEMIAAgAiADLwEEQQF0ajYCCCAAIAMvAQYiAjsBHCAAKAIAIQQMAgsgACACLwEAOwEcDAILAkAgACgCACIEKAIEIgUgAQR/IAAvARxBAWoFQQALIgJB//8DcSIBTQ0AA0AgAyABQQF0ai8BAA0BIAUgAkEBaiICQf//A3EiAUsNAAsLIAEgBU8EQEECIQFBAAwDCyAAIAI7ARwgACADIAFBAXRqLwEAIgE7AQwLQQAhAyAAIAQoAgwgAkH//wNxSwR/IAQoAjQgAUEDdGoiAS0AACEDIAAgAUEIajYCGEEABSABCzsBHiAAIAM7ASALQQEhAUEBCyECIAAgATYCFAsgAguoAQEFfyAAKAJUIgMoAgAhBSADKAIEIgQgACgCFCAAKAIcIgdrIgYgBCAGSRsiBgRAIAUgByAGECQaIAMgAygCACAGaiIFNgIAIAMgAygCBCAGayIENgIECyAEIAIgAiAESxsiBARAIAUgASAEECQaIAMgAygCACAEaiIFNgIAIAMgAygCBCAEazYCBAsgBUEAOgAAIAAgACgCLCIBNgIcIAAgATYCFCACC7IFAgZ+BH8gASABKAIAQQdqQXhxIgFBEGo2AgAgACABKQMAIQMgASkDCCEGIwBBIGsiACQAIAZC////////P4MhAgJ+IAZCMIhC//8BgyIEpyIIQYH4AGtB/Q9NBEAgAkIEhiADQjyIhCECIAhBgPgAa60hBAJAIANC//////////8PgyIDQoGAgICAgICACFoEQCACQgF8IQIMAQsgA0KAgICAgICAgAhSDQAgAkIBgyACfCECC0IAIAIgAkL/////////B1YiARshAiABrSAEfAwBCwJAIAIgA4RQDQAgBEL//wFSDQAgAkIEhiADQjyIhEKAgICAgICABIQhAkL/DwwBCyAIQf6HAUsEQEIAIQJC/w8MAQtBgPgAQYH4ACAEUCIJGyIKIAhrIgFB8ABKBEBCACECQgAMAQsgAiACQoCAgICAgMAAhCAJGyECQQAhCSAIIApHBEAgAyEEIAIhBQJAQYABIAFrIghBwABxBEAgAyAIQUBqrYYhBUIAIQQMAQsgCEUNACAFIAitIgeGIARBwAAgCGutiIQhBSAEIAeGIQQLIAAgBDcDECAAIAU3AxggACkDECAAKQMYhEIAUiEJCwJAIAFBwABxBEAgAiABQUBqrYghA0IAIQIMAQsgAUUNACACQcAAIAFrrYYgAyABrSIEiIQhAyACIASIIQILIAAgAzcDACAAIAI3AwggACkDCEIEhiAAKQMAIgNCPIiEIQICQCAJrSADQv//////////D4OEIgNCgYCAgICAgIAIWgRAIAJCAXwhAgwBCyADQoCAgICAgICACFINACACQgGDIAJ8IQILIAJCgICAgICAgAiFIAIgAkL/////////B1YiARshAiABrQshAyAAQSBqJAAgBkKAgICAgICAgIB/gyADQjSGhCAChL85AwAL3BcDEn8BfAN+IwBBsARrIgskACALQQA2AiwCQCABvSIZQgBTBEAjAUEKaiEUQQEhECABmiIBvSEZDAELIARBgBBxBEAjAUENaiEUQQEhEAwBCyMBQQpqIgZBBmogBkEBaiAEQQFxIhAbIRQgEEUhFwsCQCAZQoCAgICAgID4/wCDQoCAgICAgID4/wBRBEAgAEEgIAIgEEEDaiIHIARB//97cRAPIAAgFCAQEA4gACMBIgZB2whqIAZBhQtqIAVBIHEiAxsgBkGICWogBkGRC2ogAxsgASABYhtBAxAOIABBICACIAcgBEGAwABzEA8gAiAHIAIgB0obIQ0MAQsgC0EQaiERAkACQAJAIAEgC0EsahBkIgEgAaAiAUQAAAAAAAAAAGIEQCALIAsoAiwiBkEBazYCLCAFQSByIhVB4QBHDQEMAwsgBUEgciIVQeEARg0CIAsoAiwhDAwBCyALIAZBHWsiDDYCLCABRAAAAAAAALBBoiEBC0EGIAMgA0EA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9QBqKAIALQCvATYCCCAAIAc2AgQgACAGNgIAIBBBkAFqJAAL2QEBA38jAEEwayIBJAAgASMMIgIoAgA2AiggASACKAIMQQF0NgIgIAEgADYCLCABIAEpAig3AxAgASACKAIQNgIkIAEgASkCIDcDCCABIAIoAgg2AhwgASACKAIEQQF0NgIYIAEgASkCGDcDACABKAIUKAIIIQMCfwJ/IAEoAhAoAgAiAEEBcQRAQf//AyAAQRB2IgJB//8DRg0CGiAAQYD+A3FBCHYMAQtB//8DIAAvASoiAkH//wNGDQEaIAAvASgLIQAgAyACIABB//8DcRArCyABQTBqJAALdwECfyMAQTBrIgEkACABIwwiAigCADYCKCABIAIoAgxBAXQ2AiAgASAANgIsIAEgASkCKDcDECABIAIoAhA2AiQgASABKQIgNwMIIAEgAigCCDYCHCABIAIoAgRBAXQ2AhggASABKQIYNwMAIAEQWSABQTBqJAALmwEBAn8jAEEwayIBJAAgASMMIgIoAgA2AiggASACKAIMQQF0NgIgIAEgADYCLCABIAEpAig3AxAgASACKAIQNgIkIAEgASkCIDcDCCABIAIoAgg2AhwgASACKAIEQQF0NgIYIAEgASkCGDcDAAJ/IAEoAhAoAgAiAEEBcQRAIABBA3ZBAXEMAQsgAC8BLEECdkEBcQsgAUEwaiQAC5sBAQJ/IwBBMGsiASQAIAEjDCICKAIANgIoIAEgAigCDEEBdDYCICABIAA2AiwgASABKQIoNwMQIAEgAigCEDYCJCABIAEpAiA3AwggASACKAIINgIcIAEgAigCBEEBdDYCGCABIAEpAhg3AwACfyABKAIQKAIAIgBBAXEEQCAAQQV2QQFxDAELIAAvASxBCXZBAXELIAFBMGokAAveAQECfyMAQTBrIgEkACABIwwiAigCADYCKCABIAIoAgxBAXQ2AiAgASAANgIsIAEgASkCKDcDECABIAIoAhA2AiQgASABKQIgNwMIIAEgAigCCDYCHCABIAIoAgRBAXQ2AhggASABKQIYNwMAAn8CQCABKAIMIgBB//8DcUUEQCABKAIQKAIAIgBBAXEEQCAAQYD+A3FBCHYhAAwCCyAALwEoIQALIABB//8DcUH//wNHDQBBAQwBCyABKAIUKAIIKAJMIABB//8DcUEBdGovAQBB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IQIMAQtBBCADQQVsECohAiABIAEpAng3AzAgASABKQJwNwMoIAEgASkCaDcDICMBQbD1AGoiACABQSBqEC0gABAsGiACIQADQCABQdAAaiMBQbD1AGoQECABIAEpAmA3AxggASABKQJYNwMQIAEgASkCUDcDCCABQQhqEEIEQCABKAJQIQQgASgCWCEFIAEoAmAhBiABKAJUIQcgACABKAJcNgIQIAAgBzYCCCAAIAY2AgAgACAFQQF2NgIMIAAgBEEBdjYCBCAIQQFqIgggA0YNAiAAQRRqIQALIwFBsPUAahAcDQALCyMMIgAgAjYCBCAAIAM2AgAgAUGAAWokAAvNAwEIfyMAQYABayIBJAAgASMMIgIoAgA2AnggASACKAIMQQF0NgJwIAEgADYCfCABIAEpAng3AzAgASACKAIQNgJ0IAEgASkCcDcDKCABIAIoAgg2AmwgASACKAIEQQF0NgJoIAEgASkCaDcDIEEAIQACQCABKAIwKAIAIgJBAXENACACKAIkRQ0AIAIoAjAhAAsCQCAAIgRFBEBBACEADAELQQQgBEEFbBAqIQAgASABKQJ4NwMYIAEgASkCcDcDECABIAEpAmg3AwgjAUGw9QBqIgIgAUEIahAtIAIQLBogAUHQAGogAhAQIAEoAlAhAiABKAJYIQUgASgCYCEDIAEoAlQhBiAAIAEoAlw2AhAgACAGNgIIIAAgAzYCACAAIAVBAXY2AgwgACACQQF2NgIEIARBAUYNAEEBIQUgACECA0AjAUGw9QBqIgMQHBogAUE4aiADEBAgASgCOCEDIAEoAkAhBiABKAJIIQcgASgCPCEIIAIgASgCRDYCJCACIAg2AhwgAiAHNgIUIAIgBkEBdjYCICACIANBAXY2AhggAkEUaiECIAVBAWoiBSAERw0ACwsjDCICIAA2AgQgAiAENgIAIAFBgAFqJAALgQICBn8BfiMAQTBrIgEkACABIwwiAigCADYCKCABIAIoAgxBAXQ2AiAgASAANgIsIAEgASkCKDcDECABIAIoAhA2AiQgASABKQIgNwMIIAEgAigCCDYCHCABIAIoAgRBAXQ2AhggASABKQIYNwMAIwBBEGsiBCQAIAEoAhQoAgghACABKAIQKQIAIQdBASECAkACQAJAIAEvAQwiA0H+/wNrDgIAAgELQQAhAgwBCyAAKAJIIANBA2xqLQAAIQILIAcgByAEQQ9qQQEgACADIAJBAXEiAhBaQQFqIgUjCCgCABEAACIGIAUgACADIAIQWhogBEEQaiQAIAFBMGokACAGC3oBAn8jAEEwayIBJAAgASMMIgIoAgA2AiggASACKAIMQQF0NgIgIAEgADYCLCABIAEpAig3AxAgASACKAIQNgIkIAEgASkCIDcDCCABIAIoAgg2AhwgASACKAIEQQF0NgIYIAEgASkCGDcDACABEFsgAUEwaiQAQQF2C3sBAn8jAEEwayIBJAAgASMMIgIoAgA2AiggASACKAIMQQF0NgIgIAEgADYCLCABIAEpAig3AxAgASACKAIQNgIkIAEgASkCIDcDCCABIAIoAgg2AhwgASACKAIEQQF0NgIYIAEgASkCGDcDACABKAIAIAFBMGokAEEBdguWAQECfyMAQUBqIgEkACABIwwiAigCADYCOCABIAIoAgxBAXQ2AjAgASAANgI8IAEgASkCODcDGCABIAIoAhA2AjQgASABKQIwNwMQIAEgAigCCDYCLCABIAIoAgRBAXQ2AiggASABKQIoNwMIIAFBIGogAUEIahBEIAIgASgCIDYCACACIAEoAiRBAXY2AgQgAUFAayQAC54BAQJ/IwBBQGoiASQAIAEjDCICKAIANgI4IAEgAigCDEEBdDYCMCABIAA2AjwgASABKQI4NwMYIAEgAigCEDYCNCABIAEpAjA3AxAgASACKAIINgIsIAEgAigCBEEBdDYCKCABIAEpAig3AwggASABKAIMNgIgIAEgASgCEDYCJCACIAEoAiA2AgAgAiABKAIkQQF2NgIEIAFBQGskAAvXAgEGfyMAQfAAayIBJAAgASMMIgIoAgA2AmggASACKAIMQQF0NgJgIAEgADYCbCABIAIoAgg2AlwgASACKAIQNgJkIAEgAigCBEEBdDYCWCABIAIoAhhBAXQ2AlQgASACKAIUNgJQIAIoAiAhACACKAIcIQMgASABKQJoNwMoIAEgASkCYDcDICABIAM2AkggASABKQJYNwMYIAEgAEEBdDYCTCABIAEpAlA3AxAgASABKQJINwMIIwBBIGsiACQAIAEoAgwhAyABKAIIIQQgASgCFCEFIAEoAhAhBiAAIAEpAig3AxggACABKQIgNwMQIAAgASkCGDcDCCABQTBqIABBCGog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IAMgASgCJDYCCCADIAEoAjA2AgAgAyABKAIoQQF2NgIMIAMgASgCIEEBdjYCBCABQdAAaiQAC50BAQJ/IwBBMGsiASQAIAEjDCICKAIANgIoIAEgAigCDEEBdDYCICABIAA2AiwgASABKQIoNwMQIAEgAigCEDYCJCABIAEpAiA3AwggASACKAIINgIcIAEgAigCBEEBdDYCGCABIAEpAhg3AwBBASEAAkAgASgCECgCACICQQFxDQAgAigCJEUNACACKAI4QQFqIQALIAFBMGokACAAC+4BAQN/IwBB0ABrIgEkACABIwwiAigCADYCSCABQUBrIgMgAigCDEEBdDYCACABIAA2AkwgASABKQJINwMYIAEgAigCEDYCRCABIAMpAgA3AxAgASACKAIINgI8IAEgAigCBEEBdDYCOCABIAEpAjg3AwgjAEEgayIAJAAgACABKQIYNwMYIAAgASkCEDcDECAAIAEpAgg3AwggAUEgaiAAQQhqQQAQVyAAQSBqJAAgAiABKAIsNgIQIAIgASgCJDYCCCACIAEoAjA2AgAgAiABKAIoQQF2NgIMIAIgASgCIEEBdjYCBCABQdAAaiQAC+4BAQN/IwBB0ABrIgEkACABIwwiAigCADYCSCABQUBrIgMgAigCDEEBdDYCACABIAA2AkwgASABKQJINwMYIAEgAigCEDYCRCABIAMpAgA3AxAgASACKAIINgI8IAEgAigCBEEBdDYCOCABIAEpAjg3AwgjAEEgayIAJAAgACABKQIYNwMYIAAgASkCEDcDECAAIAEpAgg3AwggAUEgaiAAQQhqQQAQWCAAQSBqJAAgAiABKAIsNgIQIAIgASgCJDYCCCACIAEoAjA2AgAgAiABKAIoQQF2NgIMIAIgASgCIEEBdjYCBCABQdAAaiQACyoBAn8CQCAAKAIgIgNFDQAgASADSw0AIAAoAjwgAUECdGooAgAhAgsgAgtZACMBQbjzAGokByMBQbDzAGokCCMBQbzzAGokCSMBQbTzAGokCiMBQej0AGokCyMBQYD1AGokDCMBQYT7AGokDSMBQYj7AGokDiMBQfD0AGpBAEGcBvwLAAvuAQEDfyMAQdAAayIBJAAgASMMIgIoAgA2AkggAUFAayIDIAIoAgxBAXQ2AgAgASAANgJMIAEgASkCSDcDGCABIAIoAhA2AkQgASADKQIANwMQIAEgAigCCDYCPCABIAIoAgRBAXQ2AjggASABKQI4NwMIIwBBIGsiACQAIAAgASkCGDcDGCAAIAEpAhA3AxAgACABKQIINwMIIAFBIGogAEEIakEBEFcgAEEgaiQAIAIgASgCLDYCECACIAEoAiQ2AgggAiABKAIwNgIAIAIgASgCKEEBdjYCDCACIAEoAiBBAXY2AgQgAUHQAGokAAvuAQEDfyMAQdAAayIBJAAgASMMIgIoAgA2AkggAUFAayIDIAIoAgxBAXQ2AgAgASAANgJMIAEgASkCSDcDGCABIAIoAhA2AkQgASADKQIANwMQIAEgAigCCDYCPCABIAIoAgRBAXQ2AjggASABKQI4NwMIIwBBIGsiACQAIAAgASkCGDcDGCAAIAEpAhA3AxAgACABKQIINwMIIAFBIGogAEEIakEBEFggAEEgaiQAIAIgASgCLDYCECACIAEoAiQ2AgggAiABKAIwNgIAIAIgASgCKEEBdjYCDCACIAEoAiBBAXY2AgQgAUHQAGokAAvFAQEDfyMAQdAAayICJAAgAiMMIgMoAgA2AkggAkFAayIEIAMoAgxBAXQ2AgAgAiAANgJMIAIgAikCSDcDGCACIAMoAhA2AkQgAiAEKQIANwMQIAIgAygCCDYCPCACIAMoAgRBAXQ2AjggAiACKQI4NwMIIAJBIGogAkEIaiABQf//A3EQQCADIAIoAiw2AhAgAyACKAIkNgIIIAMgAigCMDYCACADIAIoAihBAXY2AgwgAyACKAIgQQF2NgIEIAJB0ABqJAAL8AEBA38jAEHQAGsiAiQAIAIjDCIDKAIANgJIIAJBQGsiBCADKAIMQQF0NgIAIAIgADYCTCACIAIpAkg3AxggAiADKAIQNgJEIAIgBCkCADcDECACIAMoAgg2AjwgAiADKAIEQQF0NgI4IAIgAikCODcDCCMAQSBrIgAkACAAIAIpAhg3AxggACACKQIQNwMQIAAgAikCCDcDCCACQSBqIABBCGogAUEAEEEgAEEgaiQAIAMgAigCLDYCECADIAIoAiQ2AgggAyACKAIwNgIAIAMgAigCKEEBdjYCDCADIAIoAiBBAXY2AgQgAkHQAGokAAvwAQEDfyMAQdAAayICJAAgAiMMIgMoAgA2AkggAkFAayIEIAMoAgxBAXQ2AgAgAiAANgJMIAIgAikCSDcDGCACIAMoAhA2AkQgAiAEKQIANwMQIAIgAygCCDYCPCACIAMoAgRBAXQ2AjggAiACKQI4NwMIIwBBIGsiACQAIAAgAikCGDcDGCAAIAIpAhA3AxAgACACKQIINwMIIAJBIGogAEEIaiABQQEQQSAAQSBqJAAgAyACKAIsNgIQIAMgAigCJDYCCCADIAIoAjA2AgAgAyACKAIoQQF2NgIMIAMgAigCIEEBdjYCBCACQdAAaiQAC5oBAQJ/IwBBMGsiASQAIAEjDCICKAIANgIoIAEgAigCDEEBdDYCICABIAA2AiwgASABKQIoNwMQIAEgAigCEDYCJCABIAEpAiA3AwggASACKAIINgIcIAEgAigCBEEBdDYCGCABIAEpAhg3AwBBACEAAkAgASgCECgCACICQQFxDQAgAigCJEUNACACKAI0IQALIAFBMGokACAAC5oBAQJ/IwBBMGsiASQAIAEjDCICKAIANgIoIAEgAigCDEEBdDYCICABIAA2AiwgASABKQIoNwMQIAEgAigCEDYCJCABIAEpAiA3AwggASACKAIINgIcIAEgAigCBEEBdDYCGCABIAEpAhg3AwBBACEAAkAgASgCECgCACICQQFxDQAgAigCJEUNACACKAIwIQALIAFBMGokACAAC5wBAQJ/IwBBMGsiASQAIAEjDCICKAIANgIoIAEgAigCDEEBdDYCICABIAA2AiwgASABKQIoNwMQIAEgAigCEDYCJCABIAEpAiA3AwggASACKAIINgIcIAEgAigCBEEBdDYCGCABIAEpAhg3AwACfyABKAIQKAIAIgBBAXEEQCAAQYD+A3FBCHYMAQsgAC8BKAtB//8DcSABQTBqJAAL+gEBA38jAEHQAGsiASQAIAEjDCICKAIANgJIIAFBQGsiAyACKAIMQQF0NgIAIAEgADYCTCABIAEpAkg3AxggASACKAIQNgJEIAEgAykCADcDECABIAIoAgg2AjwgASACKAIEQQF0NgI4IAEgASkCODcDCCACKAIUQQF0IQMjAEEgayIAJAAgACABKQIYNwMYIAAgASkCEDcDECAAIAEpAgg3AwggAUEgaiAAQQhqIANBABBWIABBIGokACACIAEoAiw2AhAgAiABKAIkNgIIIAIgASgCMDYCACACIAEoAihBAXY2AgwgAiABKAIgQQF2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RCABLwEAQQJ0aiICIARBAnRqIQEDQAJAIAItAAMNACAFIAItAAJHDQAgACgCPCACLwEAQQJ0aigCACIAIAwgABsMBAsgAkEEaiICIAFHDQALCyAMDAELQQALIANBMGokAAt3AQJ/IwBBMGsiASQAIAEjDCICKAIANgIoIAEgAigCDEEBdDYCICABIAA2AiwgASABKQIoNwMQIAEgAigCEDYCJCABIAEpAiA3AwggASACKAIINgIcIAEgAigCBEEBdDYCGCABIAEpAhg3AwAgARBDIAFBMGokAAt1AQF/IwBBMGsiASQAIAEgADYCHCABIwwiACkDADcCICABIAApAwg3AiggAUEEaiABQRxqEBAgACABKAIQNgIQIAAgASgCCDYCCCAAIAEoAhQ2AgAgACABKAIMQQF2NgIMIAAgASgCBEEBdjYCBCABQTBqJAALRQEBfyMAQSBrIgEkACABIAA2AgwgASMMIgApAwA3AhAgASAAKQMINwIYIAEoAhAgASgCFEEcbGpBBGsoAgAgAUEgaiQAC/MBAQd/IwBBIGsiASQAIAEgADYCDCABIwwiACkDADcCECABIAApAwg3AhhBACEAIAEoAhQiBUECTwRAIAEoAhAhBkEBIQMDQAJAAn8CQAJAIAYgA0EcbGoiBCgCACgCACICQQFxBEAgAkECcQ0BIAJBA3ZBAXEMAwsgAi8BLCICQQFxRQ0BCyAAQQFqIQAMAgsgAkECdkEBcQsNACAEQRxrKAIAKAIALwFEIgJFDQAgACABKAIMKAIIIgcoAlQgBy8BJCACbEEBdGogBCgCFEEBdGovAQBBAEdqIQALIANBAWoiAyAFRw0ACwsgAUEgaiQAIAALOAEBfyMAQSBrIgEkACABIAA2AgwgASMMIgApAwA3AhAgASAAKQMINwIYIAFBDGoQbiABQSBqJAALZwEBfyMAQdAAayIBJAAgASAANgI8IAEjDCIAKQMANwJAIAEgACkDCDcCSCABQSRqIAFBPGoQECABIAEpAjQ3AxggASABKQIsNwMQIAEgASkCJDcDCCABQQhqEFsgAUHQAGokAEEBdgtlAQF/IwBB0ABrIgEkACABIAA2AjwgASMMIgApAwA3AkAgASAAKQMINwJIIAFBJGogAUE8ahAQIAEgASkCNDcDGCABIAEpAiw3AxAgASABKQIkNwMIIAEoAgggAUHQAGokAEEBdgt9AQF/IwBB0ABrIgEkACABIAA2AjwgASMMIgApAwA3AkAgASAAKQMINwJIIAFBJGogAUE8ahAQIAEgASkCNDcDECABIAEpAiw3AwggASABKQIkNwMAIAFBHGogARBEIAAgASgCHDYCACAAIAEoAiBBAXY2AgQgAUHQAGokAAuIAQEBfyMAQdAAayIBJAAgASAANgI8IAEjDCIAKQMANwJAIAEgACkDCDcCSCABQSRqIAFBPGoQECABIAEpAjQ3AxAgASABKQIsNwMIIAEgASkCJDcDACABIAEoAgQ2AhwgASABKAIINgIgIAAgASgCHDYCACAAIAEoAiBBAXY2AgQgAUHQAGokAAtCAQF/IwBBMGsiASQAIAEgADYCHCABIwwiACkDADcCICABIAApAwg3AiggAUEEaiABQRxqEBAgASgCFCABQTBqJAALhQEBAX8jAEHQAGsiASQAIAEgADYCPCABIwwiACkDADcCQCABIAApAwg3AkggAUEkaiABQTxqEBAgASABKQI0NwMYIAEgASkCLDcDECABIAEpAiQ3AwgCfyABKAIYKAIAIgBBAXEEQCAAQQV2QQFxDAELIAAvASxBCXZBAXELIAFB0ABqJAALZAEBfyMAQdAAayIBJAAgASAANgI8IAEjDCIAKQMANwJAIAEgACkDCDcCSCABQSRqIAFBPGoQECABIAEpAjQ3AxggASABKQIsNwMQIAEgASkCJDcDCCABQQhqEEIgAUHQAGokAAtkAQF/IwBB0ABrIgEkACABIAA2AjwgASMMIgApAwA3AkAgASAAKQMINwJIIAFBJGogAUE8ahAQIAEgASkCNDcDGCABIAEpAiw3AxAgASABKQIkNwMIIAFBCGoQWSABQdAAaiQAC2QBAX8jAEHQAGsiASQAIAEgADYCPCABIwwiACkDADcCQCABIAApAwg3AkggAUEkaiABQTxqEBAgASABKQI0NwMYIAEgASkCLDcDECABIAEpAiQ3AwggAUEIahBDIAFB0ABqJAALTAECfyMAQSBrIgEkACABIAA2AgwgASMMIgApAwA3AhAgASAAKQMINwIYIAFBDGoQOCAAIAEpAhA3AwAgACABKQIYNwMIIAFBIGokAAvKBwIMfwF+IwBBIGsiAyQAIAMgADYCDCADIwwiDSkDADcCECADIA0pAwg3AhggASEJIwBB0ABrIgIkACADKAIUIQAgAygCECEHA0AgByAAQQFrIgFBHGxqIggoAhghCyAIKAIAKAIAIQYCQAJAIAFFBEBBASEFIAZBAXFFDQFBACEEDAILAkACfyAGQQFxIgwEQCAGQQJxBEBBACEEQQEhBQwFCyAGQQN2QQFxDAELQQEhBSAGLwEsIgRBAXENAiAEQQJ2QQFxCw0AIAhBHGsoAgAoAgAvAUQiBUUNAEEAIQQgAygCDCgCCCIKKAJUIAovASQgBWxBAXRqIAgoAhRBAXRqLwEAQQBHIQUgDEUNAQwCC0EAIQVBACEEIAwNAQsgBigCJEUEQEEAIQQMAQsgBigCOCEECwJAAkAgCSALSQ0AIAUgC2ogBGogCU0NAANAAkACQAJAIAcgAEEcbGoiCEEcaygCACILKAIAIgVBAXEEQCADKAIMIQEMAQsgAygCDCEBIAUoAiQNAQsgAiABNgIQIAJCADcDCCACQQA2AiwgAkIANwIkIAJCADcCHCACQgA3AhQMAQsgASgCCCEGIAUvAUQiBAR/IAYoAlQgBi8BJCAEbEEBdGoFQQALIQwgCEEEaygCACEEAkACQCAAQQFrIgpFDQAgBS8BLCIFQQFxDQAgBUEEcQ0BIAcgCkEcbGoiBUEcaygCACgCAC8BRCIKRQ0BIAQgBigCVCAGLwEkIApsQQF0aiAFKAIUQQF0ai8BAEEAR2ohBAwBCyAEQQFqIQQLIAspAgAhDiACIAE2AhAgAiAONwMIIAIgCEEYayIBKAIINgIcIAIgASkCADcCFCACIAw2AiwgAkIANwMgIAIgBDYCKCAEIAlLDQMLA0AgAkEIaiACQTBqIAJBzwBqECVFDQMgAigCKCAJTQ0ACyADIABBAWoiASADKAIYIgRLBH9BCCAEQQF0IgAgASAAIAFLGyIAIABBCE0bIgFBHGwhAAJ/IAcEQCAHIAAjBygCABEBAAwBCyAAIwgoAgARAAALIQcgAyABNgIYIAMoAhQiAEEBagUgAQs2AhQgAyAHNgIQIAcgAEEcbGoiACACKQIwNwIAIAAgAigCSDYCGCAAIAJBQGspAgA3AhAgACACKQI4NwIIIAItAE9BAUYEQCACKAJIIAlGDQMLIAMoAhAhByADKAIUIQAMAAsACyAAQQJJDQAgAyABNgIUIAEhAAwBCwsgAkHQAGokACANIAMpAhA3AwAgDSADKQIYNwMIIANBIGokAAvzBAINfwF+IwBBIGsiBiQAIAYgADYCDCAGIwwiCSkDADcCECAGIAkpAwg3AhhBASELAkAgBkEMaiIKIwJBD2oQSiINRQ0AIAooAgQgCigCCEEcbGoiAEEYayICKAIADQAgAEEQaygCAEUNACAAQQxrKAIAIQcgAEE4aygCACIBLQAAQQFxRQRAIAEoAgAiASABKAIkQQN0ayEDCyAAQTBrKQIAIQ4gAEE0aygCACEBIAIgBwR/An8gAygCACICQQFxBEAgASADLQAHIgJqIQggDkIgiKchBCAOpwwBC0EAIA5CIIinIAIoAhQiBRshBCACKAIQIAFqIQggAigCGCECIAUgDqdqC60gAiAEaq1CIIaEIQ5BASECIAdBAUcEQANAAkAgAyACQQN0aiIEKAIAIgFBAXEEQCAELQAHIgEgBC0ABmohDCAELQAFQQ9xIQUgBC0ABCEEDAELQQAgASgCDCABKAIUIgUbIQQgASgCECABKAIEaiEMIAUgASgCCGohBSABKAIYIQELIAUgDqdqrSABIARqQQAgDkIgiKcgBRtqrUIghoQhDiAIIAxqIQggAkEBaiICIAdHDQALCwJ/IAMgB0EDdGoiAigCACIDQQFxBEAgAi0ABUEPcSEBIAItAAQhBSACLQAGDAELIAMoAgwhBSADKAIIIQEgAygCBAsgASAOp2qtQQAgDkIgiKcgARsgBWqtQiCGhCEOIAhqBSABCzYCACAAQRRrIA43AgALAkACQAJAIA1BAWsOAgACAQsDQCAKEHBBAUYNAAsMAQtBACELCyAJIAYpAhA3AwAgCSAGKQIYNwMIIAZBIGokACALC04BAX8jAUH/CmohAgJAAkACQCABQf7/A2sOAgACAQsjAUH+CmoPC0EAIQIgACgCCCAAKAIEaiABTQ0AIAAoAjggAUECdGooAgAhAgsgAgtMAQJ/IwBBIGsiASQAIAEgADYCDCABIwwiACkDADcCECABIAApAwg3AhggAUEMahAcIAAgASkCEDcDACAAIAEpAhg3AwggAUEgaiQAC34CAX8BfiMAQTBrIgEkACABIAA2AhwgASMMIgApAwA3AiAgASAAKQMINwIoIAEgACgCFEEBdDYCGCABIAAoAhA2AhQgASABKQIUNwMIIAFBHGpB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BAsgESAWRgRAIAMhAAwECyAGIA5NDQAgAyEADAMLQgAhJEEAIQpBACEEQgAhIyABIAlJBEAgCSABayEEIBwgBmsiAEEAIAAgHE0brSAbIBsgFWsiAEEAIAAgG00bIAYgHEkbrUIghoQhIwsgASAMSQRAIAwgAWshCiAOIAZrIgBBACAAIA5NG60gESARIBVrIgBBACAAIBFNGyAGIA5JG61CIIaEISQLAn8gASAQTwRAQgAhJ0EADAELICVCIIinIgAgACAVayIFQQAgACAFTxsgJaciACAGSxutQiCGIAAgBmsiBUEAIAAgBU8brYQhJyAQIAFrCyEFAn8gByAJSwRAICghJiAJDAELICghJiAJIAcgCUYgCSAMRnENABogJSEmIAQiCiEFICMiJCEnIBALIRACQCADQQFqIgAgGU0NAEEIIBlBAXQiASAAIAAgAUkbIgEgAUEITRsiGUEobCEBIAgEQCAIIAEjBygCABEBACEIDAELIAEjCCgCABEAACEICyAIIANBKGxqIgMgJzcCICADIAU2AhwgAyAkNwIUIAMgCjYCECADICM3AgggAyAENgIEIAMgFDYCACAAIQMgJiElCyAGIA9qrSAgICFqQQAgFSAPG2qtQiCGhCEjIAchASACQQFqIgIgIkcNAAsLIAANAAsgCARAIAgjCSgCABECAAsgCyALKQIINwIQIA1BMGokACAXIAspAxA3AgAgCygCGCIABEACQCALKAIcIgJFDQBBACEDIAJBBE8EQCACQXxxIQUDQCAAIANBA3RqIgEoAgAjCSIEKAIAEQIAIAEoAgggBCgCABECACABKAIQIAQoAgARAgAgASgCGCAEKAIAEQIAIANBBGohAyAdQQRqIh0gBUcNAAsLIAJBA3EiAkUNAANAIAAgA0EDdGooAgAjCSgCABECACADQQFqIQMgHkEBaiIeIAJHDQALCyAAIwkoAgARAgALIAsoAiQiAARAIAAjCSgCABECAAsgC0EwaiQAIBJBMGokAAv8AQIGfwF+IwBBMGsiASQAIwwiAigCFCABIAIoAhxBAXQ2AiwgASACKAIYNgIoIAEgASkCKDcDCEEBdCEGIAEpAgghBwJ/IAAoAgAiA0EBcQRAIAAtAAVBD3EhBCAALQAEIQUgAC0ABgwBCyADKAIMIQUgAygCCCEEIAMoAgQLIQMgASAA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An8gBSgCjAkiAARAIAUgAEEBayIANgKMCSAFKAKICSAAQQN0aigCAAwBC0HMACMIKAIAEQAACyESIApBADYC+AEgCkIANwPAASAKQgA3A8gBIApBADYC0AEgCkEBNgKMAiAKIAg2AogCIAogPTcDgAIgCkIANwPwASAKIAM2AuwBIApBADYC6AEgCkEANgLkASAKIAY7AeABIAogIDsB3gEgCkEAOwHaASAKQgA3A7gBIAogASACakHnAXFBmARyOwHcASASIAooAowCNgIAIBIgCigCiAI2AgQgEiAKKQOAAjcCCCASIAooAvgBNgIYIBIgCikD8AE3AhAgEiAKKALsATYCHCASIAooAugBNgIgIBIgCigC5AE2AiQgEiAKLwHgATsBKCASIAovAd4BOwEqIBIgCi8B3AE7ASwgEiAKLwHaATsBLiASIAooAtABNgJIIBJBQGsgCikDyAE3AgAgEiAKKQPAATcCOCASIAopA7gBNwIwIBNBBXQiDCAFKAKECSIBKAIAaiIDKAIAIQgCfyABKAIoIgAEQCABIABBAWsiADYCKCABKAIkIABBAnRqKAIADAELQaQBIwgoAgARAAALIhAgGTsBACAQQQJqQQBBkgH8CwAgEEIANwKYASAQQQE2ApQBIBBBADYCoAECQCAQAn8CQCAIBEAgECASrTcCFCAQIAg2AhAgEEEBOwGQASAQIAgpAgQ3AgQgECAIKAIMNgIMIBAgCCgCmAEiADYCmAEgECAIKAKgASICNgKgASAQIAgoApwBIg02ApwBIBJBAXEiAQ0BIBAgEi0ALUECcQR/QeIEBSASKAIgCyAAajYCmAEgEigCGEEAIBIoAgwgEigCFCIAG2ohCEEAIBAoAgwgACASKAIIaiIAGyEbIBAoAgggAGohHiAQKAIEIBIoAhAgEigCBGpqDAILIBBCADcCBCAQQQA2AgwMAgsgECAAIBJBGnRBH3VB4gRxajYCmAEgECgCDCEbIBAoAgghHkEAIQggECgCBAs2AgQgECAerSAIIBtqrUIghoQ3AgggEAJ/AkACQCABRQRAIBIoAiRFDQEgECASKAI4IA1qIBIvASxBAXFqIBIvAShB/v8DRmo2ApwBIBIoAjwMAwsgECANIBJBAXZBAXFqNgKcAQwBCyAQIA0gEi8BLEEBcWogEi8BKEH+/wNGajYCnAEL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ASACKQIANwIAIABBATYCZAJAAkAgACgCRCIDKAIUIgQgACgCICIBTQ0AIAQgAygCECICTQ0AIAEgAk0EQCAAIAMpAgA3AiQgACACNgIgIAIhAQtBACECIABBADYCaCAAKAJIRQ0BIAAoAmwiAyABTQRAIAEgACgCcCADakkNAgsgAEEANgJIIABCADcCbAwBC0EBIQIgAEEBNgJoIAMpAgghByAAQQA2AkggACAHNwIkIAAgBDYCICAAQgA3AmwLIABBADYCsAkgAEEANgIAIAAgAjYCdCAAQgA3AqgJIABBwAAjCCIBKAIAEQAANgKoCSAAQQQ2ArAJQYACIAEoAgARAAAhASAAQgA3ApQJIABCgICAgIAENwKMCSAAIAE2AogJIABBnAlqQQA2AgBBAUE4IwooAgARAQAiAUIANwIAIAFCADcCKCABQgA3AiAgAUIANwIYIAFCADcCECABQgA3AgggAUGAASMIKAIAEQAANgIAIAFBBDYCCCABKAIMIQIgASgCFEEDTQRAAn8gAgRAIAJBwAAjBygCABEBAAwBC0HAACMIKAIAEQAACyECIAFBBDYCFAsgASACNgIMIAEoAhghAiABKAIgQQNNBEACfyACBEAgAkHgACMHKAIAEQEADAELQeAAIwgoAgARAAALIQIgAUEENgIgCyABIAI2AhggASgCJCECIAEoAixBMU0EQAJ/IAIEQCACQcgBIwcoAgARAQAMAQtByAEjCCgCABEAAAshAiABQTI2AiwLIAEgAEGICWoiAzYCNCABIAI2AiQCfyABKAIoIgQEQCABIARBAWsiBDYCKCACIARBAnRqKAIADAELQaQBIwgoAgARAAALIgJBATsBACACQQJqQQBBkgH8CwAgAkIANwIEIAJBATYClAEgAkEANgIMIAJCADcCmAEgAkEANgKgASABIAI2AjAgARA+IABCADcC9AkgAEIANwK0CSAAIAE2AoQJIABB/AlqQgA3AgAgAEGECmpBADYCACAAQgA3ApQKIABCADcCiAogAEEANgKgCSAAQZwKakIANwIAIABBpApqQgA3AgAgAEEANgLACiAAQcMKakEANgAAIABB4AlqIQEgACgC4AkEQCAFIAEpAgA3AwggAyAFQQhqEAoLIAAoAugJBEAgBSAAQegJaikCADcDACADIAUQCgsgAUIANwIAIAFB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cmVjb3Zlcl90b19wcmV2aW91cyBzdGF0ZToldSwgZGVwdGg6JXUALCBzaXplOiV1AHNoaWZ0IHN0YXRlOiV1AHJlY292ZXJfd2l0aF9taXNzaW5nIHN5bWJvbDolcywgc3RhdGU6JXUAZGlmZmVyZW50X2luY2x1ZGVkX3JhbmdlICV1IC0gJXUAYWNjZXB0AHBhcnNlX2FmdGVyX2VkaXQAXHQAYWJvcnRpbmcgcmVkdWNlIHdpdGggdG9vIG1hbnkgdmVyc2lvbnMAaGFzX2NoYW5nZXMAc3dpdGNoIGZyb21fa2V5d29yZDolcywgdG9fd29yZF90b2tlbjolcwBzdGF0ZV9taXNtYXRjaCBzeW06JXMAc2VsZWN0X3NtYWxsZXJfZXJyb3Igc3ltYm9sOiVzLCBvdmVyX3N5bWJvbDolcwBzZWxlY3RfbmV3X2VhcmxpZXIgc3ltYm9sOiVzLCBvdmVyX3N5bWJvbDolcwBzZWxlY3RfZXhpc3RpbmdfZWFybGllciBzeW1ib2w6JXMsIG92ZXJfc3ltYm9sOiVzAHNlbGVjdF9leGlzdGluZyBzeW1ib2w6JXMsIG92ZXJfc3ltYm9sOiVzAGNhbnRfcmV1c2Vfbm9kZSBzeW1ib2w6JXMsIGZpcnN0X2xlYWZfc3ltYm9sOiVzAHNraXBfdG9rZW4gc3ltYm9sOiVzAGlnbm9yZV9lbXB0eV9leHRlcm5hbF90b2tlbiBzeW1ib2w6JXMAcmV1c2FibGVfbm9kZV9oYXNfZGlmZmVyZW50X2V4dGVybmFsX3NjYW5uZXJfc3RhdGUgc3ltYm9sOiVzAHJldXNlX25vZGUgc3ltYm9sOiVzAHBhc3RfcmV1c2FibGVfbm9kZSBzeW1ib2w6JXMAYmVmb3JlX3JldXNhYmxlX25vZGUgc3ltYm9sOiVzAGNhbnRfcmV1c2Vfbm9kZV8lcyB0cmVlOiVzAGJyZWFrZG93bl90b3Bfb2Zfc3RhY2sgdHJlZTolcwBjYW50X3JldXNlX2VtcHR5X25vZGUgdHJlZTolcwBkZXRlY3RfZXJyb3IgbG9va2FoZWFkOiVzACglcwBpc19lcnJvcgBza2lwX3VucmVjb2duaXplZF9jaGFyYWN0ZXIAbmFuAFxuAGlzX21pc3NpbmcAcmVzdW1lX3BhcnNpbmcAcmVjb3Zlcl9lb2YAaW5mAG5ld19wYXJzZQBjb25kZW5zZQBkb25lAGlzX2ZyYWdpbGUAY29udGFpbnNfZGlmZmVyZW50X2luY2x1ZGVkX3JhbmdlAHNraXAgY2hhcmFjdGVyOiVkAGNvbnN1bWUgY2hhcmFjdGVyOiVkAHNlbGVjdF9oaWdoZXJfcHJlY2VkZW5jZSBzeW1ib2w6JXMsIHByZWM6JWQsIG92ZXJfc3ltYm9sOiVzLCBvdGhlcl9wcmVjOiVkAHNoaWZ0X2V4dHJhAG5vX2xvb2thaGVhZF9hZnRlcl9ub25fdGVybWluYWxfZXh0cmEAX19ST09UX18AX0VSUk9SAE5BTgBNSVNTSU5HAElORgBJTlZBTElEAGxleGVkX2xvb2thaGVhZCBzeW06ACAwMDAwMDAwMDAwMDAQMDAALgAoJXMpAChudWxsKQAoTlVMTCkAKCIlcyIpACdcdCcAJ1xyJwAnXG4nAHNraXAgY2hhcmFjdGVyOiclYycAY29uc3VtZSBjaGFyYWN0ZXI6JyVjJwAnXDAnACIlcyIAKE1JU1NJTkcgAChVTkVYUEVDVEVEIAAlczogAAoKAAAAAAAAAAAAAAABAAAAAAAAAAAAAAD//////////wAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHg8PDwAAAAAAAAAAAQAAAAEAAAACAAAAAQAAAAIAAAABAAAAAgAAAAEAAAACAAAAAAAAABIRExQVFhcYGRobHB0eHyAhESIjJBElJicoKSorLBEtLi8QEDAQEBAQEBAQMTIzEDQ1EBARERERERERERERERERERERERERERERERERNhERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERETcREREROBE5Ojs8PT4RERERERERERERERERERERERERERERERERERERERERERERERERERERERERPxAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBFAQRFCQ0RFRkdISUoRS0xNTk9QURBSU1RVVldYWVpbXF0QXl9gEBEREWFiYxAQEBAQEBAQEBARERERZBAQEBAQEBAQEBAQEBAQEBERZRAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBERZmcQEGhpERERERERERERERERERERERERERERERFqERFrEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBFsbRAQEBAQEBAQEG4QEBAQEBAQEBAQEBAQEBAQEBAQEBAQEG9wcXIQEBAQEBAQEHN0dRAQEBAQdncQEBAQeBAQeRAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////////////////////wAAAAAAAAAA/v//B/7//wcAAAAAAAQgBP//f////3//////////////////////////////////w/8DAB9QAAAAAAAAAAAAACAAAAAAAN+8QNf///v///////////+///////////////////////8D/P///////////////////////////v///38C//////8BAAAAAP+/tgD///+HBwAAAP8H//////////7/w////////////////+8f/uH/nwAA////////AOD///////////////8DAP//////BzAE/////P8fAAD///8B/wcAAAAAAAD//98/AADw//gD////////////7//f4f/P//7/75/5///9xeOfWYCwz/8DEO6H+f///W3DhxkCXsD/PwDuv/v///3t478bAQDP/wAe7p/5///97eOfGcCwz/8CAOzHPdYYx//Dxx2BAMD/AADv3/3///3/498dYAfP/wAA79/9///97+PfHWBAz/8GAO/f/f/////n313wgM//APzs/3/8///7L3+AX//A/wwA/v////9//wc/IP8DAAAAANb3//+v//87XyD/8wAAAAABAAAA/wMAAP/+////H/7/A////v///x8AAAAAAAAAAP///////3/5/wP///////////8//////78g///////3////////////PX89//////89/////z1/Pf9//////////z3//////////wcAAAAA//8AAP////////////8/P/7//////////////////////////////////////////////////////////5////7//wf////////////H/wH/3w8A//8PAP//DwD/3w0A////////z///AYAQ/wMAAAAA/wP//////////////wH//////wf//////////z8A////f/8P/wHA/////z8fAP//////D////wP/AwAAAAD///8P/////////3/+/x8A/wP/A4AAAAAAAAAAAAAAAP///////+//7w//AwAAAAD///////P///////+//wMA////////fwD/4///////P/8B///////nAAAAAADebwT///////////////////////////////8AAAAAgP8fAP//Pz//////Pz//qv///z/////////fX9wfzw//H9wfAAAAAAAAAAAAAAAAAAACgAAA/x8AAAAAAAAAAAAAAACE/C8+UL3/8+BDAAD//////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////////AwAA//////9///////9//////////////////////x94DAD/////vyD/////////gAAA//9/AH9/f39/f39//////wAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAP4DPh/+////////////f+D+//////////////fg///////+/////////////38AAP///wcAAAAAAAD///////////////////////////////8/AAAAAAAAAAAA////////////////////////////////////////AAD//////////////////////x8AAAAAAAAAAP//////P/8f////DwAA//////9/8I///////////////////wAAAACA//z////////////////5////////fAAAAAAAgP+//////wAAAP///////w8A//////////8vAP8DAAD86P//////B/////8HAP///x/////////3/wCA/wP///9/////////fwD/P/8D//9//P////////9/BQAAOP//PAB+fn4Af3////////f/AP///////////////////wf/A///////////////////////////DwD//3/4//////8P/////////////////z//////////////////AwAAAAB/APjg//1/X9v/////////////////AwAAAPj///////////////8/AAD///////////z///////8AAAAAAP8PAAAAAAAAAAAAAAAAAADf/////////////////////x8AAP8D/v//B/7//wfA/////////////3/8/PwcAAAAAP/v//9///+3/z//PwAAAAD///////////////////8HAAAAAAAAAAD///////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////H////////wEAAAAAAP////8A4P///wf//////wf///8//////w//PgAAAAAA/////////////////////////z//A/////8P/////w///////wD///////8PAAAAAAAAAAAAAAAAAAAAAAAAAP///////38A//8/AP8AAAAAAAAAAAAAAAAAAAAAAAAAP/3/////v5H//z8A//9/AP///38AAAAAAAAAAP//NwD//z8A////AwAAAAAAAAAA/////////8AAAAAAAAAAAG/w7/7//z8AAAAAAP///x////8fAAAAAP/+//8fAAAA////////PwD//z8A//8HAP//AwAAAAAAAAAAAAAAAAD///////////8BAAAAAAAA////////BwD///////8HAP//////AP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////H4AA//8/AAAAAAAAAAAAAAAAAAAAAAAAAP//fwD//////////z8AAADA/wAA/P///////wEAAP///wH/A////////8f/cAD/////RwD//////////x4A/xcAAAAA///7////n0AAAAAAAAAAAH+9/7//Af////////8B/wPvn/n///3t458ZgeAPAAAAAAAAAAAAAAAAAAAAAAAAAP//////////uwf/gwAAAAD//////////7MA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAP///////z9/AAAAPwAAAAD/////////fxEA/wMAAAAA////////PwH/AwAAAAAAAP///+f/B/8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////wEAAAAAAAAAAAAAAAD///////////8DAIAAAAAAAAAAAAAAAAAAAAAAAAAAAP/8///////8GgAAAP///////+d/AAD///////////8gAAAAAP////////8B//3/////f38BAP8DAAD8/////P///n8AAAAAAAAAAAB/+/////9/tMsA/wO//f///397Af8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//38A/////////////////////////wMAAAAAAAAAAAAAAAD/////////////////fwAA////////////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8B////f/8DAAAAAAAAAAAAAAAA////PwAA////////AAAPAP8D+P//4P//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////AAAAAAAAAAAAAAAAAAAAAP///////////4f/////////gP//AAAAAAAAAAALAAAA/////////////////////////////////////////wD///////////////////////////////////////8HAP///38AAAAAAAAHAPAA/////////////////////////////////////////////////////////////////w//////////////////B/8f/wH/QwAAAAAAAAAAAAAAAP/////////////f///////////fZN7/6+//////////v+ff3////3tf/P3//////////////////////////////////////////////////////z/////9///3////9///3////9///3////9//////f////3///fP////////f///+dsHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////x+AP/9DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////D/8D////////////////////////////////HwAAAAAAAAD//////////48I/wMAAAAAAAAAAAAAAAAAAAAAAAAAAO////+W/vcKhOqWqpb3917/+/8P7vv/DwAAAAAAAAAAAAAAAAAA////A////wP///8DAAAAAAAAAAAAAAAAAAAgAAAACQAAAAoAAAANAAAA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ADgAAAAAEAAAAHAAAAAAAAAAAAAAAAAAAAAwAAD+fy8AAP8D/38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADjEAAAAAAAAAAAAAAAAAAAAAAADE/////wAAAMAAAAAAAAAAAAEA4J8AAAAAfz//fwAAAAAAAAAAAAAAAAAAEAAQAAD8////HwAAAAAADAAAAAAAAEAADPAAAAAAAACA+AAAAAAAAADAAAAAAAAAAAD/AP///yGQAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////9/AOD7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgA+AA4ADgAGCA+P////z//////3/f//F//38AAP////8AAP////8BAHsD0MGvQgAMH7z//wAAAAAADv///////////////////////38AAAD/BwAA/////////////z8AAAAAAAD8/////////////////////8////8//////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADghwP+AAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAD//////3//////AAAAAAAA////+/////////////8PAP//////////////////////////////////PwAAAP8PHv///wH8weAAAAAAAAAAAAAAAB4BAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAD/////DwAAAP///3//////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////8AAAAAAAAAAAAAAAAAAAAAAAD///////9/AAAAAAAAwADgAAAAAAAAAAAAAACAD3AAAAAAAAAAAAAAAAAAAP8A//9/AAMAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAABAAAAAAA//AwAAAAAAAPAAAAAAAAAAAAAQwAAA//8DFwAAAAAA+AAAAAAIgAAAAAAAAAAAAAAIAP8/AMAAAAAAAAAAAAAAAAAAAADwAACAAwAAAAAAAACAAgAAwAAAQwAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAADgAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAIAAAAAAAAAAAAAAAAAAAAA/P8DAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw////A/////////f/fw8AAAAAAAAAAAAAAAAAAAAAAID+/wD8AQAA+AEAAPg/AAAAAAAAAAAAAAAAAAAAf38AMIf//////4//AAAAAAAA4P//f/8PAQAAAAAA//////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///w8AAAAADwAAAAAAAAAAAAAAAAAAgAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/AACA/wAAAACA/wAAAAAAAAAAAPgAAMCPAAAAgAAAAAAAAAAAAAAAAAAAADD///z//////wAAAAAAAACH/wH/AQAAAOAAAADgAAAAAAABAABg+H8AAAAAAAAAAP4AAAD/AAAA/wAAAB4A/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAP///38AAAAAAAAAAAAAAAAAAAAAAAAA4H8AAADA//8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMA//P8/AACAAwAAAAAAAP4DIAAAAAAAAAAAAAAAABgADwAAAAAAOAAAAAAAAAAAAOE/AOj+/x8AAAAAAAAAYD8AAAAAAAAAAAAAAAAAAgAAAAAAAAAGAAAAAAAAAAAAGAAgAADAHx8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARPgAaAAAAAAAAAAAAAAAAEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////AAAAAAAAAAAAAAAAgA4AAAD/HwAAAAAAAAAAwAAAAAAAAAAAAAAAAAAACAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAD8BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAABiA/wAAAAAAAAAAAADfBwAAAAAAAAAAAAAAAAAAAAAAAIA+AAD8/x8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////A4AAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAD//zAAAPgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsA8AAAAAAAAAAAAAAP///////////////////////////////////////z8A/////3/+//////////////////////////////8BAAD//////////z8AAAAAAAAAAAAAAAAAAAAAAAAA//8PAP////////////9/AP///wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAACAAAAAgAACAAAAAgAACAAAAAgAAAAAIAAAACAAAIAAAAAAAAAP//////////////////////DwD4/v8AAAAAAAAAAAAAAAAAAAAAfwAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/fwAAAAAAAAAAAAAAAABwBwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////HwAAAAAAAAAAAP7///////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwD//////w////////////////8PAP9//v/+//7///8/AP8f/////wAAAPwAAAAcAAAA/P///x8AAAAAAADA////BwD//////w//AQMAPwAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////////////z8A/x//B///////////////////DwD//////////////wH/DwAA/w//////////AP8D//////8A////PwAAAAAAAAAAAAD/7////////////////3v8/////+fH////5/////////////////////8PAP8/DwcHAD8AAAAAAAAAAAAAAAAAEAAAABEAAAASAAAAEwAAAAAAAAAWAAAAAAAAABcAAAAAIAAAAAAAAAUAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABkAAAAaAAAAlDsAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANg5AAAAAAAAACoQc291cmNlTWFwcGluZ1VSTBh3ZWItdHJlZS1zaXR0ZXIud2FzbS5tYXA=";
    WASM_CACHE_NAME = "lumis-wasm-v1";
    WASM_DATABASE_NAME = "lumis-wasm-v1";
    WASM_DATABASE_STORE = "parsers";
    cacheLocks = /* @__PURE__ */ new Map();
    runtime = createLanguagesModule({
      async resolveWasm(wasm) {
        if (wasm instanceof URL) return wasm.href;
        if (wasm instanceof Response) return new Uint8Array(await wasm.arrayBuffer());
        if (wasm instanceof ArrayBuffer) return new Uint8Array(wasm);
        return wasm;
      },
      async readFsCache(key) {
        return prefersIndexedDb()
          ? ((await readIndexedDb(key)) ?? readCacheStorage(key))
          : ((await readCacheStorage(key)) ?? readIndexedDb(key));
      },
      async writeFsCache(key, data) {
        if (prefersIndexedDb()) {
          if (!(await writeIndexedDb(key, data))) await writeCacheStorage(key, data);
        } else if (!(await writeCacheStorage(key, data))) await writeIndexedDb(key, data);
      },
      async withFsCacheLock(key, operation) {
        const pending = (cacheLocks.get(key) ?? Promise.resolve())
          .catch(() => void 0)
          .then(operation);
        const lock = pending.then(
          () => void 0,
          () => void 0,
        );
        cacheLocks.set(key, lock);
        try {
          return await pending;
        } finally {
          if (cacheLocks.get(key) === lock) cacheLocks.delete(key);
        }
      },
      async readResolvedWasmFromDisk() {},
      async parserInitOptions() {
        const module = precompiledRuntime;
        if (!module) return { wasmBinary: treeSitterWasmBinary() };
        return {
          instantiateWasm(imports, receiveInstance) {
            const instance = new WebAssembly.Instance(module, imports);
            receiveInstance(instance, module);
            return instance.exports;
          },
        };
      },
    });
    load = createLoadLanguages(loadLanguage);
  }))();
}

// node_modules/@lumis-sh/lumis/dist/chunk-OZKMMIRD.js
function createHighlighter(...args) {
  return highlighter.createHighlighter(...args);
}
var highlighter, guessLanguage2, availableLanguages2;
function init_chunk_OZKMMIRD() {
  return (init_chunk_OZKMMIRD = __esmMin(() => {
    init_chunk_PB6BAAIB();
    init_chunk_6EZ4U4JR();
    highlighter = createHighlighterModule({
      createRuntime,
      getDefaultRuntime,
    });
    guessLanguage2 = guessLanguage;
    availableLanguages2 = availableLanguages;
  }))();
}

// node_modules/@lumis-sh/lumis/dist/chunk-WRKZORBJ.js
function rainbowBracketScope(depth) {
  return RAINBOW_BRACKET_SCOPES[
    (Number.isSafeInteger(depth) && depth >= 0 ? depth : 0) % RAINBOW_BRACKET_SCOPES.length
  ];
}
function diffWordScope(kind) {
  return kind === "removed" ? "diff.minus.word" : "diff.plus.word";
}
function decorationScope(decoration) {
  return decoration.type === "diffWord"
    ? diffWordScope(decoration.kind)
    : rainbowBracketScope(decoration.depth);
}
function lineInterval(line) {
  if (typeof line === "number") return Number.isInteger(line) && line >= 1 ? [line, line] : void 0;
  const start = Math.max(1, Math.ceil(line[0]));
  const end = Math.floor(line[1]);
  return start <= end ? [start, end] : void 0;
}
function composeLineDecorations(sourceBytes, events, selection) {
  const output = [];
  const layers = [];
  const line = {
    number: 1,
    pending: false,
  };
  output.push(lineStart(line.number, selection));
  for (const event of events) applyEvent(output, sourceBytes, event, layers, line, selection);
  if (!line.pending) closeLayers(output, layers);
  output.push({ type: "decorationEnd" });
  return output;
}
function applyEvent(output, sourceBytes, event, layers, line, selection) {
  switch (event.type) {
    case "start":
      reopenPendingLayers(output, layers, line);
      output.push(event);
      layers.push({
        type: "syntax",
        event,
      });
      return;
    case "end":
      closeLayer(output, layers, "syntax", event, line.pending);
      return;
    case "annotationStart":
      reopenPendingLayers(output, layers, line);
      output.push(event);
      layers.push({
        type: "annotation",
        event,
      });
      return;
    case "annotationEnd":
      closeLayer(output, layers, "annotation", event, line.pending);
      return;
    case "source":
      reopenPendingLayers(output, layers, line);
      splitSource(output, sourceBytes, event, layers, line, selection);
      return;
    case "decorationStart":
      if (event.decoration.type === "line") return;
      reopenPendingLayers(output, layers, line);
      output.push(event);
      layers.push({
        type: "decoration",
        event,
      });
      return;
    case "decorationEnd":
      closeLayer(output, layers, "decoration", event, line.pending);
  }
}
function closeLayer(output, layers, kind, event, pending) {
  if (layers.at(-1)?.type === kind) {
    layers.pop();
    if (!pending) output.push(event);
  }
}
function lineStart(line, selection) {
  return {
    type: "decorationStart",
    decoration: {
      type: "line",
      number: line,
      highlighted: selection.contains(line),
    },
  };
}
function closeLayers(output, layers) {
  for (let index = layers.length - 1; index >= 0; index -= 1) {
    const layer = layers[index];
    output.push(
      layer.type === "syntax"
        ? { type: "end" }
        : layer.type === "decoration"
          ? { type: "decorationEnd" }
          : { type: "annotationEnd" },
    );
  }
}
function reopenLayers(output, layers) {
  for (const layer of layers) output.push(layer.event);
}
function reopenPendingLayers(output, layers, line) {
  if (line.pending) {
    reopenLayers(output, layers);
    line.pending = false;
  }
}
function splitSource(output, sourceBytes, event, layers, line, selection) {
  let cursor = Math.min(event.start, sourceBytes.length);
  const end = Math.max(Math.min(event.end, sourceBytes.length), cursor);
  while (cursor < end) {
    const newline = sourceBytes.indexOf(NEWLINE, cursor);
    if (newline === -1 || newline >= end) break;
    output.push({
      type: "source",
      start: cursor,
      end: newline + 1,
    });
    closeLayers(output, layers);
    output.push({ type: "decorationEnd" });
    line.number += 1;
    output.push(lineStart(line.number, selection));
    cursor = newline + 1;
    if (cursor === end) {
      line.pending = true;
      return;
    }
    reopenLayers(output, layers);
  }
  if (cursor < end)
    output.push({
      type: "source",
      start: cursor,
      end,
    });
}
function mergeClasses(generated, authored) {
  return [generated, authored]
    .flatMap((value) =>
      typeof value === "string" || typeof value === "number"
        ? String(value)
            .split(/[\t\n\f\r ]+/u)
            .filter(Boolean)
        : [],
    )
    .filter((value, index, all) => all.indexOf(value) === index)
    .join(" ");
}
function appendStyles(generated, authored) {
  const generatedStyle =
    typeof generated === "string" || typeof generated === "number" ? String(generated).trim() : "";
  const authoredStyle =
    typeof authored === "string" || typeof authored === "number" ? String(authored).trim() : "";
  if (generatedStyle.length === 0) return authoredStyle;
  if (authoredStyle.length === 0) return generatedStyle;
  return `${generatedStyle.replace(/;?$/u, ";")} ${authoredStyle}`;
}
function matchingAttrName(attrs, name) {
  return Object.keys(attrs).find((candidate) => candidate.toLowerCase() === name.toLowerCase());
}
function replaceMergedAttr(merged, existingName, targetName, value, removal) {
  if (value == null || value === false) {
    if (existingName) delete merged[existingName];
    if (removal === "keep") merged[targetName] = false;
    return;
  }
  merged[targetName] = value;
}
function mergeAuthoredAttr(merged, authoredName, value, removal) {
  const existingName = matchingAttrName(merged, authoredName);
  const targetName = existingName ?? authoredName;
  switch (authoredName.toLowerCase()) {
    case "class": {
      const className = mergeClasses(merged[targetName], value);
      if (className.length > 0) merged[targetName] = className;
      return;
    }
    case "style": {
      const style = appendStyles(merged[targetName], value);
      if (style.length > 0) merged[targetName] = style;
      return;
    }
    default:
      replaceMergedAttr(merged, existingName, targetName, value, removal);
  }
}
function mergeAttrs(generated, authored) {
  const merged = { ...generated };
  if (!authored) return merged;
  for (const [authoredName, value] of Object.entries(authored))
    mergeAuthoredAttr(merged, authoredName, value, "drop");
  return merged;
}
function encodeSource(source) {
  return utf8Encoder.encode(source);
}
function decodeSourceSlice(sourceBytes, startByte, endByte) {
  let start = Math.min(Math.max(startByte, 0), sourceBytes.length);
  while (start < sourceBytes.length && isUtf8Continuation(sourceBytes[start])) start += 1;
  let end = Math.min(Math.max(endByte, 0), sourceBytes.length);
  while (end > 0 && isUtf8Continuation(sourceBytes[end])) end -= 1;
  return utf8Decoder.decode(sourceBytes.subarray(start, Math.max(start, end)));
}
function isUtf8Continuation(byte) {
  return byte !== void 0 && (byte & 192) === 128;
}
function languageId(language) {
  return typeof language === "string" ? language : language.id;
}
function emptySpan(scope, language) {
  return {
    startByte: 0,
    endByte: 0,
    scope,
    language,
  };
}
function getSpanStyle(theme, scope, language) {
  if (scope.length === 0) return;
  return getScopedThemeStyle(theme, scope, language);
}
function getUnderlineDecoration(style) {
  if (style.underline == null || style.underline === false || style.underline === "none") return;
  if (style.underline === true || style.underline === "solid") return "underline";
  if (style.underline === "undercurl") return "underline wavy";
  return `underline ${style.underline}`;
}
function getThemeStyle(theme, scope) {
  if (!theme) return RAINBOW_BRACKET_FALLBACKS[scope];
  let current = scope;
  while (current.length > 0) {
    const style = theme.highlights[current];
    if (style) return style;
    const fallback = RAINBOW_BRACKET_FALLBACKS[current];
    if (fallback) return fallback;
    const idx = current.lastIndexOf(".");
    if (idx === -1) break;
    current = current.slice(0, idx);
  }
}
function getScopedThemeStyle(theme, scope, language) {
  if (language === void 0) return getThemeStyle(theme, scope);
  return getThemeStyle(theme, `${scope}.${languageId(language)}`) ?? getThemeStyle(theme, scope);
}
function textDecoration(style) {
  const underline = getUnderlineDecoration(style);
  if (underline && style.strikethrough) return `${underline} line-through`;
  if (underline) return underline;
  if (style.strikethrough) return "line-through";
  return "none";
}
function styleToCss(style, options = {}) {
  if (!style) return "";
  const separator = options.separator ?? " ";
  const compact = options.compact ?? false;
  return styleDeclarations(style, options.italic ?? true)
    .map(([property, value]) => (compact ? `${property}:${value};` : `${property}: ${value};`))
    .join(separator);
}
function styleDeclarations(style, italic) {
  const declarations = [];
  if (style.fg) declarations.push(["color", style.fg]);
  if (style.bg) declarations.push(["background-color", style.bg]);
  if (style.bold) declarations.push(["font-weight", "bold"]);
  if (italic && style.italic) declarations.push(["font-style", "italic"]);
  const decoration = textDecoration(style);
  if (decoration !== "none") declarations.push(["text-decoration", decoration]);
  return declarations;
}
function escape(text) {
  let result = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    switch (ch) {
      case "&":
        result += "&amp;";
        break;
      case "<":
        result += "&lt;";
        break;
      case ">":
        result += "&gt;";
        break;
      case '"':
        result += "&quot;";
        break;
      case "'":
        result += "&#39;";
        break;
      default:
        result += ch;
    }
  }
  return result;
}
function escapeAttr(value) {
  let result = "";
  for (let i = 0; i < value.length; i += 1) {
    const ch = value[i];
    switch (ch) {
      case "&":
        result += "&amp;";
        break;
      case "<":
        result += "&lt;";
        break;
      case ">":
        result += "&gt;";
        break;
      case '"':
        result += "&quot;";
        break;
      case "'":
        result += "&#39;";
        break;
      default:
        result += ch;
    }
  }
  return result;
}
function classList(...classes) {
  const value = classes.filter((className) => !!className && className.length > 0);
  return value.length > 0 ? value.join(" ") : void 0;
}
function isValidAttrName(name) {
  return name.length > 0 && !/[\s"'>/=\u0000-\u001F\u007F-\u009F]/u.test(name);
}
function renderAttrs(attrs) {
  const parts = [];
  for (const [name, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (!isValidAttrName(name))
      throw new TypeError(`invalid HTML attribute name: ${JSON.stringify(name)}`);
    if (value === true) {
      parts.push(name);
      continue;
    }
    parts.push(`${name}="${escapeAttr(String(value))}"`);
  }
  return parts.join(" ");
}
function tag(name, attrs = {}) {
  const renderedAttrs = renderAttrs(attrs);
  return renderedAttrs.length > 0 ? `<${name} ${renderedAttrs}>` : `<${name}>`;
}
function openSpanTag(attrs = {}) {
  return openSpan(renderAttrs(attrs));
}
function openSpan(attrs) {
  return attrs.length > 0 ? `<span ${attrs}>` : "<span>";
}
function preAttrs(options = {}) {
  const className = options.preClass ? `lumis ${options.preClass}` : "lumis";
  const normal = getThemeStyle(options.theme, "normal");
  const style = styleToCss({
    fg: normal?.fg,
    bg: normal?.bg,
  });
  return mergeAttrs(
    {
      class: className,
      style: style.length > 0 ? style : void 0,
    },
    options.attrs,
  );
}
function budgetAttrs(attrs, budget) {
  if (!budget) return attrs;
  return {
    ...attrs,
    "data-lumis-budget": budget,
  };
}
function openPreTag(options = {}) {
  return tag("pre", preAttrs(options));
}
function codeAttrs(language, attrs = {}) {
  return mergeAttrs(
    {
      class: `language-${language ? languageId(language) : "plaintext"}`,
      translate: "no",
      tabindex: 0,
    },
    attrs,
  );
}
function openCodeTag(language, attrs = {}) {
  return tag("code", codeAttrs(language, attrs));
}
function closePreTag() {
  return "</pre>";
}
function closeCodeTag() {
  return "</code>";
}
function closingTags() {
  return `${closeCodeTag()}${closePreTag()}`;
}
function wrapWithHeader(content, header) {
  if (!header) return content;
  return `${header.openTag}${content}${header.closeTag}`;
}
function wrapLine(lineNumber, content, options = {}) {
  return `${tag("span", {
    class: classList("l-line", options.className),
    style: options.style,
    "data-line": lineNumber,
  })}${content}</span>`;
}
function lineNumberGutter(lineNumber, highlighted, attrs) {
  return `${openSpanTag({
    class: classList(LINE_NUMBER_CLASS, highlighted && HIGHLIGHTED_LINE_NUMBER_CLASS),
    ...attrs,
    "aria-hidden": "true",
  })}${lineNumber}</span>`;
}
function openSpanEvent(state, context, event) {
  const key = `${event.language} ${event.scope}`;
  let tags = state.tags.get(key);
  if (tags === void 0) {
    const span = emptySpan(event.scope, event.language);
    const style = getSpanStyle(context.theme, event.scope, event.language);
    const open = context.openSpan(span, style);
    tags = {
      open,
      close: open.length > 0 ? context.closeSpan(span, style) : "",
    };
    state.tags.set(key, tags);
  }
  state.line += tags.open;
  state.openScopes.push({
    close: tags.close,
    language: event.language,
  });
}
function sourceLineEnding(text, followedByLf) {
  if (text.endsWith("\n")) return text.endsWith("\r\n") ? "\r\n" : "\n";
  return followedByLf && text.endsWith("\r") ? "\r" : "";
}
function sourceEvent(state, context, event) {
  if (context.inferLanguage && (!state.language || state.language === "plaintext"))
    state.language = state.openScopes.at(-1)?.language ?? state.language;
  const text = decodeSourceSlice(context.sourceBytes, event.start, event.end);
  const ending = sourceLineEnding(text, context.sourceBytes[event.end] === 10);
  state.ending += ending;
  state.line += context.formatText(ending ? text.slice(0, -ending.length) : text);
}
function startLineDecoration(state, context, decoration) {
  state.decorations.push(decoration);
  if (decoration.type === "line") {
    state.decoration = decoration;
    state.line = "";
    state.ending = "";
    return;
  }
  openSpanEvent(state, context, {
    scope: decorationScope(decoration),
    language: state.language,
  });
}
function endLineDecoration(state, context) {
  const decoration = state.decorations.pop();
  if (decoration?.type === "line") context.onLine(state.line, state.decoration, state.ending);
  else if (decoration !== void 0) state.line += state.openScopes.pop()?.close ?? "";
}
function isCallerAnnotation(event) {
  return event.type === "annotationStart" || event.type === "annotationEnd";
}
function applyLineEvent(state, context, event) {
  if (isCallerAnnotation(event)) return;
  switch (event.type) {
    case "decorationStart":
      startLineDecoration(state, context, event.decoration);
      break;
    case "decorationEnd":
      endLineDecoration(state, context);
      break;
    case "start":
      openSpanEvent(state, context, event);
      break;
    case "end":
      state.line += state.openScopes.pop()?.close ?? "";
      break;
    case "source":
      sourceEvent(state, context, event);
  }
}
function renderDecoratedLines(sourceBytes, composed, theme, language, options, onLine) {
  const context = {
    sourceBytes,
    theme,
    formatText: options.formatText ?? escape,
    openSpan: options.openSpan,
    closeSpan: options.closeSpan ?? (() => "</span>"),
    inferLanguage: options.inferLanguage ?? false,
    onLine,
  };
  const state = {
    line: "",
    ending: "",
    decoration: {
      type: "line",
      number: 1,
      highlighted: false,
    },
    decorations: [],
    language,
    openScopes: [],
    tags: /* @__PURE__ */ new Map(),
  };
  for (const event of composed) applyLineEvent(state, context, event);
  return state.language;
}
function formatHtmlLines(source, events, formatter) {
  const sourceBytes = encodeSource(source);
  const wrapped = formatter.structure !== "inline";
  const numbered = formatter.lineNumbers === true;
  const composed = composeLineDecorations(sourceBytes, events, new LineSelection(formatter.lines));
  const sourceLines = source.split(/\r?\n/u);
  const lineCount = sourceLines.length - Number(source.endsWith("\n"));
  const parts = [];
  renderDecoratedLines(
    sourceBytes,
    composed,
    formatter.theme,
    formatter.language ? languageId(formatter.language) : "plaintext",
    { openSpan: formatter.openSpan },
    (content, decoration) => {
      if (decoration.number > lineCount) return;
      if (!wrapped) {
        parts.push(content);
        return;
      }
      parts.push(
        wrapLine(
          decoration.number,
          numbered
            ? `${lineNumberGutter(decoration.number, decoration.highlighted, decoration.highlighted ? formatter.lineNumberAttrs.highlighted : formatter.lineNumberAttrs.regular)}${content}`
            : content,
          decoration.highlighted
            ? formatter.highlightedAttrs
            : { style: sourceLines[decoration.number - 1] === "" ? formatter.emptyStyle : void 0 },
        ),
      );
    },
  );
  return parts.join("\n");
}
var RAINBOW_BRACKET_SCOPES,
  LineSelection,
  NEWLINE,
  utf8Encoder,
  utf8Decoder,
  RAINBOW_BRACKET_FALLBACKS,
  LINE_NUMBER_CLASS,
  HIGHLIGHTED_LINE_NUMBER_CLASS;
function init_chunk_WRKZORBJ() {
  return (init_chunk_WRKZORBJ = __esmMin(() => {
    RAINBOW_BRACKET_SCOPES = [
      "punctuation.bracket.rainbow.1",
      "punctuation.bracket.rainbow.2",
      "punctuation.bracket.rainbow.3",
      "punctuation.bracket.rainbow.4",
      "punctuation.bracket.rainbow.5",
      "punctuation.bracket.rainbow.6",
    ];
    LineSelection = class {
      /** Merged, disjoint, ascending, 1-based and inclusive at both ends. */
      spans;
      index = 0;
      constructor(lines) {
        const intervals = (lines ?? [])
          .map((line) => lineInterval(line))
          .filter((interval) => interval !== void 0)
          .sort((left, right) => left[0] - right[0] || left[1] - right[1]);
        this.spans = [];
        for (const [start, end] of intervals) {
          const last = this.spans.at(-1);
          if (last && start <= last[1] + 1) last[1] = Math.max(last[1], end);
          else this.spans.push([start, end]);
        }
      }
      get isEmpty() {
        return this.spans.length === 0;
      }
      /**
       * Whether `line` is selected.
       *
       * `line` must not go backwards between calls, which is how the composer
       * visits lines.
       */
      contains(line) {
        while (this.index < this.spans.length && this.spans[this.index][1] < line) this.index += 1;
        const span = this.spans[this.index];
        return span !== void 0 && span[0] <= line && line <= span[1];
      }
    };
    NEWLINE = 10;
    utf8Encoder = new TextEncoder();
    utf8Decoder = new TextDecoder();
    RAINBOW_BRACKET_FALLBACKS = {
      "punctuation.bracket.rainbow.1": { fg: "#e06c75" },
      "punctuation.bracket.rainbow.2": { fg: "#e5c07b" },
      "punctuation.bracket.rainbow.3": { fg: "#61afef" },
      "punctuation.bracket.rainbow.4": { fg: "#d19a66" },
      "punctuation.bracket.rainbow.5": { fg: "#98c379" },
      "punctuation.bracket.rainbow.6": { fg: "#c678dd" },
    };
    LINE_NUMBER_CLASS = "l-line-number";
    HIGHLIGHTED_LINE_NUMBER_CLASS = "l-line-number-highlighted";
  }))();
}

// node_modules/@lumis-sh/lumis/dist/chunk-Q7FDJF4D.js
function markBuiltinFormatter(entry) {
  builtins.set(entry.formatter, entry);
  return entry.formatter;
}
function isInlineStructure(structure) {
  switch (structure) {
    case void 0:
    case "block":
      return false;
    case "inline":
      return true;
    default:
      throw new TypeError(
        `structure must be "block" or "inline", got ${JSON.stringify(structure)}`,
      );
  }
}
function formatHtmlSpans(source, events, formatter) {
  return formatHtmlLines(source, events, {
    ...formatter,
    structure: "inline",
    lines: void 0,
    lineNumbers: false,
    lineNumberAttrs: {
      regular: {},
      highlighted: {},
    },
    highlightedAttrs: {},
  });
}
var builtins;
function init_chunk_Q7FDJF4D() {
  return (init_chunk_Q7FDJF4D = __esmMin(() => {
    init_chunk_WRKZORBJ();
    builtins = /* @__PURE__ */ new WeakMap();
  }))();
}

// node_modules/@lumis-sh/lumis/dist/formatters.js
function spanAttrs(span, formatter) {
  const attrs = {};
  if (formatter.includeHighlights) attrs["data-highlight"] = span.scope;
  const css = styleToCss(getScopedThemeStyle(formatter.theme, span.scope, span.language), {
    italic: formatter.italic,
  });
  if (css) attrs.style = css;
  return attrs;
}
function highlightLineStyle(formatter) {
  const highlightLines = formatter.highlightLines;
  if (highlightLines?.style === null) return;
  if (highlightLines?.style && highlightLines.style !== "theme") return highlightLines.style;
  const style = getThemeStyle(formatter.theme, "highlighted");
  return styleToCss(style, { italic: formatter.italic }) || void 0;
}
function lineNumberAttrs(formatter, highlighted) {
  const scope = highlighted ? "line_number.highlighted" : "line_number";
  const style = styleToCss(getThemeStyle(formatter.theme, scope), { italic: formatter.italic });
  return { style: `-webkit-user-select: none; user-select: none;${style ? ` ${style}` : ""}` };
}
function formatHtmlInline(source, events, formatter, budget) {
  const openSpan2 = (span) => openSpanTag(spanAttrs(span, formatter));
  if (isInlineStructure(formatter.structure))
    return formatHtmlSpans(source, events, {
      language: formatter.language,
      theme: formatter.theme,
      openSpan: openSpan2,
    });
  const lineLayout = "display: inline-block; width: 100%; min-height: 1lh; vertical-align: top;";
  const highlightStyle = highlightLineStyle(formatter);
  const body = formatHtmlLines(source, events, {
    language: formatter.language,
    theme: formatter.theme,
    lines: formatter.highlightLines?.lines,
    lineNumbers: formatter.lineNumbers,
    lineNumberAttrs: {
      regular: lineNumberAttrs(formatter, false),
      highlighted: lineNumberAttrs(formatter, true),
    },
    highlightedAttrs: {
      className: formatter.highlightLines?.class,
      style: `${lineLayout}${highlightStyle ? ` ${highlightStyle}` : ""}`,
    },
    emptyStyle: lineLayout,
    openSpan: openSpan2,
  });
  const pre = openPreTag({
    preClass: formatter.preClass,
    theme: formatter.theme,
    attrs: budgetAttrs(formatter.preAttrs, budget),
  });
  const attrs = formatter.highlightLines
    ? mergeAttrs(
        { style: "display: block; width: fit-content; min-width: 100%; overflow-wrap: anywhere;" },
        formatter.codeAttrs,
      )
    : formatter.codeAttrs;
  const code = openCodeTag(formatter.language, attrs);
  return wrapWithHeader(`${pre}${code}${body}${closingTags()}`, formatter.header);
}
function htmlInline(options = {}) {
  const formatter = {
    ...options,
    render(source, events, budget) {
      return formatHtmlInline(source, events, formatter, budget);
    },
  };
  return markBuiltinFormatter({
    kind: "html-inline",
    formatter,
  });
}
function init_formatters() {
  return (init_formatters = __esmMin(() => {
    init_chunk_Q7FDJF4D();
    init_chunk_WRKZORBJ();
  }))();
}

// \0m0-lumis-browser
function init__m0_lumis_browser() {
  return (init__m0_lumis_browser = __esmMin(() => {
    (init_chunk_OZKMMIRD(), init_chunk_PB6BAAIB());
    init_formatters();
    init_chunk_WRKZORBJ();
  }))();
}

init__m0_lumis_browser();
export {
  availableLanguages2 as availableLanguages,
  createHighlighter,
  escape,
  getScopedThemeStyle,
  guessLanguage2 as guessLanguage,
  htmlInline,
  runtimeKind,
  textDecoration,
};
