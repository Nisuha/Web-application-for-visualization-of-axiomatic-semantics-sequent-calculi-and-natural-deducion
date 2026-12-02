import antlr4 from "antlr4";
import GrammarLexer from "../../grammar/hoare/generated/GrammarLexer.js";
import { wordOf } from "../../grammar/hoare/visitors/words.js";

const PIECES = {
    "and": ["∧", "operator"],
    "or": ["∨", "operator"],
    "not": ["¬", "negation"],
    "+": ["+", "operator"],
    "*": ["∗", "operator"],
    "-": ["−", "minus"],
    "=": ["=", "relation"],
    "<": ["<", "relation"],
    ">": [">", "relation"],
    "<=": ["≤", "relation"],
    ">=": ["≥", "relation"],
    ":=": [":=", "relation"],
    "(": ["(", "bracket"],
    ")": [")", "bracket"],
    "{": ["{", "bracket"],
    "}": ["}", "bracket"],
    ";": [";", "punctuation"],
    ",": [",", "punctuation"],
};

const KEYWORDS = ["while", "do", "if", "then", "else", "skip", "true", "false"];

function endsAnOperand(piece) {
    return piece !== undefined
        && (piece.kind === "number" || piece.kind === "variable" || piece.text === ")" || piece.text === "true" || piece.text === "false");
}

export function tokenize(text) {
    let lexer = new GrammarLexer(new antlr4.InputStream(text));
    lexer.removeErrorListeners();

    let pieces = [];
    for (let token of lexer.getAllTokens()) {
        let word = wordOf(token);
        let piece;
        if (word in PIECES) {
            piece = { text: PIECES[word][0], kind: PIECES[word][1] };
        } else if (KEYWORDS.includes(word)) {
            piece = { text: word, kind: "keyword" };
        } else if (token.type === GrammarLexer.NUMBER) {
            piece = { text: word, kind: "number" };
        } else {
            piece = { text: word, kind: "variable" };
        }
        if (piece.kind === "minus" && !endsAnOperand(pieces[pieces.length - 1])) {
            piece.kind = "sign";
        }
        pieces.push(piece);
    }
    return pieces;
}
