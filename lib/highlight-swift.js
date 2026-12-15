// A tiny build-time Swift highlighter for blog posts, so the page needs no script and no dependency.
// Used as markdown-it's `highlight` for ```swift blocks; other languages are left plain.
const KEYWORDS = new Set(("import class struct enum protocol extension func let var if else guard return for in while switch case default " +
  "do try catch throw throws async await static private public internal final init self super as is where defer break continue").split(" "));
const LITERALS = new Set(["nil", "true", "false"]);
const TOKEN = /(\/\/[^\n]*)|("(?:\\.|[^"\\\n])*")|\b(\d[\d_]*(?:\.\d+)?)\b|([A-Za-z_]\w*)|([\s\S])/g;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const span = (cls, s) => `<span class="tok-${cls}">${esc(s)}</span>`;

export function highlightSwift(code) {
  let out = "";
  let afterFunc = false;
  for (const m of code.matchAll(TOKEN)) {
    const [, comment, string, number, word, other] = m;
    if (comment) out += span("comment", comment);
    else if (string) out += span("string", string);
    else if (number) out += span("number", number);
    else if (word) {
      if (afterFunc) { out += span("func", word); afterFunc = false; }
      else if (KEYWORDS.has(word)) { out += span("keyword", word); afterFunc = word === "func"; }
      else if (LITERALS.has(word)) out += span("number", word);
      else if (/^[A-Z]/.test(word)) out += span("type", word);
      else out += esc(word);
    } else out += esc(other);
  }
  return out;
}

export const highlight = (code, lang) => (lang === "swift" ? highlightSwift(code) : "");
