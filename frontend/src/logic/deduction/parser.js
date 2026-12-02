import antlr4 from "antlr4";
import DeductionLexer from "../../grammar/deduction/generated/DeductionLexer.js";
import DeductionParser from "../../grammar/deduction/generated/DeductionParser.js";
import FormulaVisitor from "../../grammar/deduction/visitors/FormulaVisitor.js";

export const ERROR_CODES = [
    "missingTurnstile",
    "tooManyTurnstiles",
    "emptySequent",
    "missingConclusion",
    "tooManyConclusions",
    "unknownCharacter",
    "smallPredicate",
    "expectedTerm",
    "expectedVariable",
    "quantifierParentheses",
    "missingFormula",
    "missingClosingParenthesis",
    "unexpected",
];

const T = DeductionParser;
const END = antlr4.Token.EOF;

function isQuantifier(token) {
    return token !== undefined && (token.type === T.FORALL || token.type === T.EXISTS);
}

function fail(code, token) {
    if (token === undefined) {
        throw { code, line: null, column: null, found: null };
    }
    throw { code, line: token.line, column: token.column + 1, found: token.type === END ? null : token.text };
}

function readTokens(text) {
    let lexer = new DeductionLexer(new antlr4.InputStream(text));
    lexer.removeErrorListeners();
    lexer.addErrorListener({
        syntaxError: (recognizer, offendingSymbol, line, column) => {
            let found = text.split("\n")[line - 1].charAt(column);
            throw { code: "unknownCharacter", line, column: column + 1, found };
        },
    });
    let stream = new antlr4.CommonTokenStream(lexer);
    stream.fill();
    return stream;
}

function throwOnSyntaxError(parser, stream) {
    parser.removeErrorListeners();
    parser.addErrorListener({
        syntaxError: (recognizer, token) => {
            let expected = recognizer.getExpectedTokens();
            let before = stream.tokens[token.tokenIndex - 1];
            let twoBefore = stream.tokens[token.tokenIndex - 2];

            if (isQuantifier(token) && (before === undefined || before.type !== T.LPAREN)) {
                fail("quantifierParentheses", token);
            }
            if (isQuantifier(before)) {
                fail("expectedVariable", token);
            }
            if (isQuantifier(twoBefore) && before.type === T.NAME) {
                fail("quantifierParentheses", token);
            }
            if (token.type === T.LPAREN && before !== undefined && before.type === T.NAME) {
                fail("smallPredicate", before);
            }
            if (expected.contains(T.PREDICATE)) {
                fail("missingFormula", token);
            }
            if (expected.contains(T.NAME)) {
                fail("expectedTerm", token);
            }
            if (expected.contains(T.RPAREN) && (token.type === END || token.type === T.TURNSTILE)) {
                fail("missingClosingParenthesis", token);
            }
            fail("unexpected", token);
        },
    });
}

function parserFor(text) {
    let stream = readTokens(text);
    let parser = new DeductionParser(stream);
    parser.buildParseTrees = true;
    throwOnSyntaxError(parser, stream);
    return { parser, stream };
}

export function parseSequent(text) {
    let { parser, stream } = parserFor(text);

    let turnstiles = stream.tokens.filter((token) => token.type === T.TURNSTILE);
    if (turnstiles.length === 0) {
        fail("missingTurnstile");
    }
    if (turnstiles.length > 1) {
        fail("tooManyTurnstiles", turnstiles[1]);
    }
    if (stream.tokens.length === 2) {
        fail("emptySequent");
    }
    return new FormulaVisitor().visit(parser.sequent());
}

export function parseConsequence(text) {
    let { parser, stream } = parserFor(text);

    let turnstiles = stream.tokens.filter((token) => token.type === T.TURNSTILE);
    if (turnstiles.length > 1) {
        fail("tooManyTurnstiles", turnstiles[1]);
    }
    let tree = parser.consequence();
    let { premises, goals } = new FormulaVisitor().visit(tree);
    if (goals.length === 0) {
        fail("missingConclusion");
    }
    if (goals.length > 1) {
        fail("tooManyConclusions", tree.goals.formula(1).start);
    }
    return { premises, goal: goals[0] };
}

export function parseFormula(text) {
    let { parser } = parserFor(text);
    return new FormulaVisitor().visit(parser.standaloneFormula());
}

export function parseTerm(text) {
    let { parser } = parserFor(text);
    return new FormulaVisitor().visit(parser.standaloneTerm());
}
