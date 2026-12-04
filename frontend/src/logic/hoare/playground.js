import ProofBuilder from "./proof.js";
import { TripleParser, parseConditionText, countWhile } from "./parser.js";
import { conditionError } from "./inputErrors.js";
import { removeDoubleSpaces, printExpression } from "./printer.js";
import { normalizeCondition, joinAndNot } from "./conditions.js";
import { verify, counterexample, implicationForProver } from "./prover.js";
import { RULES, tripleText, correctChoice, hasFalseImplication } from "./proofTree.js";
import { nodeWithId, nodesOf, withNode, isComplete } from "../deduction/proofTree.js";

const tidy = (text) => removeDoubleSpaces(text).trim();

function openNode(id, precondition, program, postcondition, written = false) {
    return {
        id, precondition, program, postcondition, written,
        rule: null,
        leftImplication: null,
        rightImplication: null,
        premises: [],
    };
}

export function startTree(input) {
    let texts = new TripleParser(input).readTexts();
    return {
        root: openNode(1, tidy(texts.preconditionOnly), tidy(texts.program), tidy(texts.postconditionOnly)),
        lastId: 1,
    };
}

export function nodeOnTurn(tree) {
    const firstOpen = (node) => {
        if (node.rule === null) {
            return node;
        }
        for (let index = node.premises.length - 1; index >= 0; index--) {
            let found = firstOpen(node.premises[index]);
            if (found !== null) {
                return found;
            }
        }
        return null;
    };
    return firstOpen(tree.root);
}

const isConsequence = (choice) => choice.startsWith("consequence");

function refusalOf(choice, correct, statement) {
    if (!isConsequence(correct)) {
        return isConsequence(choice) ? { reason: "noConsequence" } : { reason: "statementRule", statement };
    }
    if (choice === statement) {
        return { reason: "needsConsequence", statement };
    }
    return isConsequence(choice) ? { reason: "otherConsequence" } : { reason: "statementRule", statement };
}

function writtenCondition(formulas, field) {
    let text = (formulas[field] || "").trim();
    if (text === "") {
        throw { reason: "missingFormula", field };
    }
    let error = conditionError(text);
    if (error !== null) {
        throw { reason: "syntax", field, error };
    }
    return normalizeCondition(text);
}

function statementOf(node) {
    let parser = new TripleParser(tripleText(node));
    parser.parseCondition();
    let statement = parser.parseStatement();
    while (statement.type === "Parentheses") {
        statement = statement.expression;
    }
    return statement;
}

function shapeOf(text) {
    const strip = (part) => {
        if (Array.isArray(part)) {
            return part.map(strip);
        }
        if (part === null || typeof part !== "object") {
            return part;
        }
        if (part.type === "Parentheses") {
            return strip(part.expression);
        }
        return Object.fromEntries(Object.entries(part).map(([key, value]) => [key, strip(value)]));
    };
    return JSON.stringify(strip(parseConditionText(text)));
}

function loopFormOf(node) {
    let statement = statementOf(node);
    if (statement.type !== "WhileStatement") {
        return node;
    }
    let expected = removeDoubleSpaces(joinAndNot(node.precondition, printExpression(statement.condition))).trim();
    if (expected !== node.postcondition && shapeOf(expected) === shapeOf(node.postcondition)) {
        return { ...node, postcondition: expected };
    }
    return node;
}

async function implication(from, to) {
    let answer = await verify(implicationForProver(removeDoubleSpaces("( " + from + " ) => ( " + to + " ) ")));
    let found = { from: tidy(from), to: tidy(to), holds: answer === "unsat" };
    return found.holds ? found : { ...found, values: await counterexample(from, to) };
}

async function writtenConsequence(tree, node, choice, formulas) {
    let changesPrecondition = choice !== "consequence-right";
    let changesPostcondition = choice !== "consequence-left";
    let precondition = changesPrecondition ? writtenCondition(formulas, "precondition") : node.precondition;
    let postcondition = changesPostcondition ? writtenCondition(formulas, "postcondition") : node.postcondition;
    let leftImplication = changesPrecondition ? await implication(node.precondition, precondition) : null;
    let rightImplication = changesPostcondition ? await implication(postcondition, node.postcondition) : null;
    return withNode(tree, node.id, (old) => ({
        ...old,
        rule: RULES.consequence,
        leftImplication,
        rightImplication,
        premises: [openNode(tree.lastId + 1, precondition, node.program, postcondition, changesPrecondition || node.written)],
    }), tree.lastId + 1);
}

export async function applyAt(tree, nodeId, choice, { invariant = "", formulas = null } = {}) {
    let node = nodeWithId(tree, nodeId);
    if (formulas !== null && isConsequence(choice)) {
        return await writtenConsequence(tree, node, choice, formulas);
    }
    let triple = tripleText(choice === RULES.loop ? loopFormOf(node) : node);
    let statement = statementOf(node);
    let stepInvariant = node.written && statement.type === "WhileStatement" ? node.precondition : invariant;
    if (stepInvariant.trim() === "" && countWhile(statement) > 0) {
        stepInvariant = statement.type === "WhileStatement" ? node.precondition : "true";
    }
    let { root: step, statement: statementName } = await new ProofBuilder(triple).calculateStep(triple, stepInvariant);
    let correct = correctChoice(step);
    if (choice !== correct) {
        throw refusalOf(choice, correct, statementName);
    }
    let writtenIds = [];
    if (formulas !== null && choice === RULES.sequence) {
        let middle = writtenCondition(formulas, "middle");
        let [left, right] = step.premises;
        step = { ...step, premises: [{ ...left, postcondition: middle }, { ...right, precondition: middle }] };
        writtenIds = [1];
    }

    let lastId = tree.lastId;
    return withNode(tree, nodeId, (old) => ({
        ...old,
        rule: step.rule,
        leftImplication: step.leftImplication,
        rightImplication: step.rightImplication,
        postcondition: old.postcondition,
        premises: step.premises.map((premise, index) => openNode(++lastId, premise.precondition, premise.program, premise.postcondition,
            writtenIds.includes(index) || (old.written && premise.precondition === old.precondition))),
    }), lastId + step.premises.length);
}

export function removeRule(tree, nodeId) {
    return withNode(tree, nodeId, (old) => ({ ...old, rule: null, leftImplication: null, rightImplication: null, premises: [] }));
}

export function isSolved(tree) {
    return isComplete(tree) && !nodesOf(tree).some(hasFalseImplication);
}

