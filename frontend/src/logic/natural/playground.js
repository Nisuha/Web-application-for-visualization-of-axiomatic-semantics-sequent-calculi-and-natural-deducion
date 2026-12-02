import { printFormula, printTerm } from "../deduction/printer.js";
import { nodesOf, nodeWithId, withNode } from "../deduction/proofTree.js";
import { applyRule } from "./rules.js";

function makeNode(id, formula, hypotheses) {
    return {
        id,
        formula,
        text: printFormula(formula),
        hypotheses,
        rule: null,
        given: null,
        letters: [],
        closedBy: null,
        renamed: [],
        premises: [],
    };
}

export function letterName(index) {
    let letter = String.fromCharCode("a".charCodeAt(0) + (index % 26));
    let round = Math.floor(index / 26);
    return round === 0 ? letter : letter + round;
}

function freeLetters(tree, count) {
    let used = [...tree.root.hypotheses.map((one) => one.letter), ...nodesOf(tree).flatMap((node) => node.letters)];
    let letters = [];
    for (let index = 0; letters.length < count; index++) {
        if (!used.includes(letterName(index))) {
            letters.push(letterName(index));
        }
    }
    return letters;
}

export function startTree(input) {
    let hypotheses = input.premises.map((formula, index) => ({ formula, letter: letterName(index) }));
    return { root: makeNode(1, input.goal, hypotheses), lastId: 1 };
}

export function applyAt(tree, nodeId, rule, extra = {}) {
    let node = nodeWithId(tree, nodeId);
    let renamed = [];
    let result = applyRule(node.formula, node.hypotheses, rule, { ...extra, renamed });

    let count = result.premises.reduce((sum, premise) => sum + premise.introduces.length, 0);
    let letters = freeLetters(tree, count);
    let next = 0;
    let lastId = tree.lastId;
    let premises = result.premises.map((premise) => {
        let introduced = premise.introduces.map((formula) => ({ formula, letter: letters[next++] }));
        return makeNode(++lastId, premise.formula, [...node.hypotheses, ...introduced]);
    });

    let given = [];
    if (extra.formula) {
        given.push(printFormula(extra.formula));
    }
    if (extra.term) {
        given.push(printTerm(extra.term));
    }
    return withNode(tree, nodeId, (old) => ({
        ...old,
        rule,
        given: given.length === 0 ? null : given.join(", "),
        letters,
        closedBy: result.hypothesis ? result.hypothesis.letter : null,
        renamed,
        premises,
    }), lastId);
}

export function removeRule(tree, nodeId) {
    return withNode(tree, nodeId, (old) => ({ ...old, rule: null, given: null, letters: [], closedBy: null, renamed: [], premises: [] }));
}

export function hypothesesOf(tree) {
    let found = tree.root.hypotheses
        .filter((one) => one.letter !== null)
        .map((one) => ({ letter: one.letter, text: printFormula(one.formula) }));
    for (let node of nodesOf(tree)) {
        for (let premise of node.premises) {
            for (let one of premise.hypotheses) {
                if (node.letters.includes(one.letter) && !found.some((seen) => seen.letter === one.letter)) {
                    found.push({ letter: one.letter, text: printFormula(one.formula) });
                }
            }
        }
    }
    const order = (letter) => {
        let round = letter.length > 1 ? Number(letter.slice(1)) : 0;
        return round * 26 + letter.charCodeAt(0);
    };
    return found.sort((first, second) => order(first.letter) - order(second.letter));
}
