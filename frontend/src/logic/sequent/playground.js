import { printFormula, printTerm } from "../deduction/printer.js";
import { nodeWithId, openNodes, withNode } from "../deduction/proofTree.js";
import { applyRule } from "./rules.js";
import { findProof } from "./search.js";

function makeNode(id, sequent) {
    return {
        id,
        left: sequent.left.map(printFormula),
        right: sequent.right.map(printFormula),
        sequent,
        rule: null,
        target: null,
        term: null,
        renamed: [],
        premises: [],
    };
}

export function startTree(sequent) {
    return { root: makeNode(1, sequent), lastId: 1 };
}

export function applyAt(tree, nodeId, rule, target, extra = {}) {
    let node = nodeWithId(tree, nodeId);
    let renamed = [];
    let premises = applyRule(node.sequent, rule, target, { ...extra, renamed });

    let lastId = tree.lastId;
    let given = null;
    if (extra.term) {
        given = printTerm(extra.term);
    } else if (extra.formula) {
        given = printFormula(extra.formula);
    }
    return withNode(tree, nodeId, (old) => ({
        ...old,
        rule,
        target: rule === "cut" ? null : target,
        term: given,
        renamed,
        premises: premises.map((premise) => makeNode(++lastId, premise)),
    }), lastId + premises.length);
}

export function removeRule(tree, nodeId) {
    return withNode(tree, nodeId, (old) => ({ ...old, rule: null, target: null, term: null, renamed: [], premises: [] }));
}

export function checkOpen(tree) {
    let outcomes = {};
    for (let node of openNodes(tree)) {
        outcomes[node.id] = findProof(node.sequent).outcome;
    }
    return outcomes;
}
