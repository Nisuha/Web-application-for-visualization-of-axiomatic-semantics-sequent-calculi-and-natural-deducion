import { firstSyntaxError } from "./parser.js";

const UNKNOWN = "token recognition error at: '";

function codeOf(error, text, triple) {
    const message = error.msg;
    if (message.startsWith(UNKNOWN)) {
        return { code: "unknownCharacter", character: message.slice(UNKNOWN.length).charAt(0) };
    }
    if (/missing '\)'|expecting '\)'/.test(message)) {
        return { code: "missingParenthesis" };
    }
    if (!triple) {
        return { code: "other" };
    }
    if (message.startsWith("mismatched input '='") && message.endsWith("expecting ':='")) {
        return { code: "assignmentSign" };
    }
    if (/expecting ELSE/.test(message)) {
        return { code: "missingElse" };
    }
    if (/missing DO/.test(message)) {
        return { code: "missingDo" };
    }
    if (message === "mismatched input '<EOF>' expecting '{'") {
        return { code: "missingPostcondition" };
    }
    if (message.startsWith("missing '{' at")) {
        const atStart = text.slice(0, error.start).trim() === "";
        return { code: atStart ? "missingPrecondition" : "missingSemicolon" };
    }
    if (message.includes("expecting {WHILE, IF, SSKIP, '(', VAR}") && text.slice(0, error.start).trimEnd().endsWith(";")) {
        return { code: "afterSemicolon" };
    }
    return { code: "other" };
}

function errorOf(text, entry) {
    if (text.trim() === "") {
        return { code: "empty", line: null };
    }
    const error = firstSyntaxError(text, entry);
    if (error === null) {
        return null;
    }
    const line = text.split("\n").length > 1 ? error.line : null;
    return { ...codeOf(error, text, entry === "program"), line };
}

export function tripleError(text) {
    return errorOf(text, "program");
}

export function conditionError(text) {
    return errorOf(text, "standaloneCondition");
}
