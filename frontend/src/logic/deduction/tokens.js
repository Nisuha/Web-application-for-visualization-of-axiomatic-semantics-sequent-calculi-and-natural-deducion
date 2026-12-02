import antlr4 from "antlr4";
import DeductionLexer from "../../grammar/deduction/generated/DeductionLexer.js";

const PIECES = {
    [DeductionLexer.AND]: ["∧", "operator"],
    [DeductionLexer.OR]: ["∨", "operator"],
    [DeductionLexer.NOT]: ["¬", "negation"],
    [DeductionLexer.IMPLIES]: ["⇒", "relation"],
    [DeductionLexer.TURNSTILE]: ["⊢", "relation"],
    [DeductionLexer.TOP]: ["⊤", "constant"],
    [DeductionLexer.BOTTOM]: ["⊥", "constant"],
    [DeductionLexer.FORALL]: ["∀", "quantifier"],
    [DeductionLexer.EXISTS]: ["∃", "quantifier"],
    [DeductionLexer.LPAREN]: ["(", "bracket"],
    [DeductionLexer.RPAREN]: [")", "bracket"],
    [DeductionLexer.COMMA]: [",", "punctuation"],
};

export function tokenize(text) {
    let lexer = new DeductionLexer(new antlr4.InputStream(text));
    lexer.removeErrorListeners();

    return lexer.getAllTokens().map((token) => {
        if (token.type in PIECES) {
            return { text: PIECES[token.type][0], kind: PIECES[token.type][1] };
        }
        return { text: token.text, kind: "variable" };
    });
}
