import antlr4 from "antlr4";
import GrammarLexer from "../../grammar/hoare/generated/GrammarLexer.js";
import GrammarParser from "../../grammar/hoare/generated/GrammarParser.js";
import TreeVisitor from "../../grammar/hoare/visitors/MyVisitor.js";
import StringVisitor from "../../grammar/hoare/visitors/StringVisitor.js";
import BackendVisitor from "../../grammar/hoare/visitors/BackendVisitor.js";

function throwOnSyntaxError(lexer, parser) {
    const listener = {
        syntaxError: (recognizer, offendingSymbol, line, column, msg, err) => {
            throw { msg }
        },
    };
    lexer.removeErrorListeners();
    lexer.addErrorListener(listener);
    parser.removeErrorListeners();
    parser.addErrorListener(listener);
}

export class TripleParser {

    constructor(input) {
        this.lexer = new GrammarLexer(new antlr4.InputStream(input));
        this.parser = new GrammarParser(new antlr4.CommonTokenStream(this.lexer));
        this.parser.buildParseTrees = true;
        this.treeVisitor = new TreeVisitor();
        this.stringVisitor = new StringVisitor();
    }

    check() {
        throwOnSyntaxError(this.lexer, this.parser);
        this.parser.program()
        this.reset()
    }

    reset() {
        this.lexer.reset();
        const newTokens = new antlr4.CommonTokenStream(this.lexer);
        this.parser.setInputStream(newTokens);
    }

    parseCondition() {
        let tree = this.parser.condition();
        let result = this.treeVisitor.visit(tree);
        return result[1];
    }

    parseStatement() {
        let tree = this.parser.statement()
        return this.treeVisitor.visit(tree);
    }

    readTexts() {
        let tree = this.parser.program();
        let triple = this.stringVisitor.visit(tree);
        this.reset();
        tree = this.parser.condition();
        let precondition = this.stringVisitor.visit(tree);
        let preconditionOnly = this.stringVisitor.visit(tree.boolExpr());
        tree = this.parser.statement()
        let program = this.stringVisitor.visit(tree)
        tree = this.parser.condition();
        let postconditionOnly = this.stringVisitor.visit(tree.boolExpr());
        this.reset();
        return { triple, precondition, program, preconditionOnly, postconditionOnly };
    }
}

export function parseConditionText(text) {
    let lexer = new GrammarLexer(new antlr4.InputStream(text));
    let parser = new GrammarParser(new antlr4.CommonTokenStream(lexer));
    return new TreeVisitor().visit(parser.boolExpr());
}

function standaloneConditionParser(text) {
    let lexer = new GrammarLexer(new antlr4.InputStream(text));
    let parser = new GrammarParser(new antlr4.CommonTokenStream(lexer));
    parser.buildParseTrees = true;
    return { lexer, parser };
}

export function firstSyntaxError(text, entry) {
    let lexer = new GrammarLexer(new antlr4.InputStream(text));
    let parser = new GrammarParser(new antlr4.CommonTokenStream(lexer));
    let found = null;
    const listener = {
        syntaxError: (recognizer, offendingSymbol, line, column, msg) => {
            if (found === null) {
                let start = offendingSymbol && offendingSymbol.start >= 0 ? offendingSymbol.start : null;
                if (start === null) {
                    start = text.split("\n").slice(0, line - 1).reduce((sum, one) => sum + one.length + 1, 0) + column;
                }
                found = { msg, line, start };
            }
            throw found;
        },
    };
    lexer.removeErrorListeners();
    lexer.addErrorListener(listener);
    parser.removeErrorListeners();
    parser.addErrorListener(listener);
    try {
        parser[entry]();
    } catch (error) {
        if (error !== found) {
            throw error;
        }
    }
    return found;
}

export function checkConditionText(text) {
    let { lexer, parser } = standaloneConditionParser(text);
    throwOnSyntaxError(lexer, parser);
    parser.standaloneCondition()
}

export function conditionToProverSyntax(text) {
    let { parser } = standaloneConditionParser(text);
    return new BackendVisitor().visit(parser.standaloneCondition());
}

export function countWhile(obj) {
    let count = 0;
    if (typeof obj === 'object' && obj !== null) {
        for (const key in obj) {
            if (key === "type" && obj.type === "WhileStatement") {
                count++;
            }
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                if (countWhile(obj[key])) {
                    count++;
                }
            }
        }
    }
    return count;
}

export function loopPlaces(text) {
    let lexer = new GrammarLexer(new antlr4.InputStream(text));
    let parser = new GrammarParser(new antlr4.CommonTokenStream(lexer));
    parser.buildParseTrees = true;
    let tree;
    try {
        throwOnSyntaxError(lexer, parser);
        tree = parser.program();
    } catch (error) {
        return [];
    }
    let places = [];
    const walk = (node) => {
        if (node instanceof GrammarParser.WhileStatmContext) {
            places.push({
                startLineNumber: node.start.line,
                startColumn: node.start.column + 1,
                endLineNumber: node.stop.line,
                endColumn: node.stop.column + 1 + node.stop.text.length,
            });
        }
        (node.children || []).forEach(walk);
    };
    walk(tree);
    return places;
}
