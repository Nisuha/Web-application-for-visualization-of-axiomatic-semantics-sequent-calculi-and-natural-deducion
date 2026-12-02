import { tokenize } from "./tokens.js";

const COMMANDS = {
    "∧": "\\wedge",
    "∨": "\\vee",
    "¬": "\\neg",
    "⇒": "\\Rightarrow",
    "⊢": "\\vdash",
    "⊤": "\\top",
    "⊥": "\\bot",
    "∀": "\\forall",
    "∃": "\\exists",
};

function italic(name) {
    return "\\mathit{" + name.replaceAll("_", "\\_") + "}";
}

export function formulaToLatex(text) {
    let latex = "";
    for (let piece of tokenize(text)) {
        switch (piece.kind) {
            case "operator":
            case "relation":
                latex += " " + COMMANDS[piece.text] + " ";
                break;
            case "negation":
            case "quantifier":
                latex += COMMANDS[piece.text] + " ";
                break;
            case "constant":
                latex += COMMANDS[piece.text];
                break;
            case "punctuation":
                latex += ", ";
                break;
            case "bracket":
                latex += piece.text;
                break;
            default:
                latex += piece.text.length === 1 ? piece.text : italic(piece.text);
        }
    }
    return latex;
}

export function labelToLatex(label) {
    let name = label.slice(1, -1);
    if (name[0] in COMMANDS) {
        return "(" + COMMANDS[name[0]] + " " + italic(name.slice(1)) + ")";
    }
    return "(" + italic(name) + ")";
}
