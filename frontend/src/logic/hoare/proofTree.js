import { allNodes } from "../shared/proofTree.js";

export { allNodes, findNode, revealedAt } from "../shared/proofTree.js";

export const RULES = {
    assignment: "assignment",
    skip: "skip",
    sequence: "sequence",
    condition: "condition",
    loop: "loop",
    consequence: "consequence",
};

export const RULE_NUMBERS = {
    [RULES.assignment]: 1,
    [RULES.skip]: 2,
    [RULES.sequence]: 3,
    [RULES.condition]: 4,
    [RULES.loop]: 5,
    [RULES.consequence]: 6,
};

export function tripleText(node) {
    return "{ " + node.precondition + " } " + node.program + " { " + node.postcondition + " }";
}

export function implicationText(implication) {
    return "( " + implication.from + " ) => ( " + implication.to + " )";
}

export function hasFalseImplication(node) {
    return (node.leftImplication !== null && !node.leftImplication.holds)
        || (node.rightImplication !== null && !node.rightImplication.holds);
}

export function showsFalseImplication(proof, revealedIds) {
    let revealed = new Set(revealedIds);
    return allNodes(proof).some((node) => revealed.has(node.id) && hasFalseImplication(node));
}

export function falseImplicationsOf(proof, revealedIds) {
    let revealed = revealedIds === undefined ? null : new Set(revealedIds);
    let found = [];
    let collect = (node) => {
        if (revealed === null || revealed.has(node.id)) {
            [node.leftImplication, node.rightImplication]
                .filter((implication) => implication !== null && !implication.holds)
                .forEach(({ from, to, values }) => found.push({ from, to, values }));
        }
        node.premises.forEach(collect);
    };
    if (proof && proof.root) {
        collect(proof.root);
    }
    return found;
}

export function correctChoice(node) {
    if (node.rule !== RULES.consequence) {
        return node.rule;
    }
    if (node.leftImplication !== null && node.rightImplication !== null) {
        return "consequence-both";
    }
    return node.leftImplication !== null ? "consequence-left" : "consequence-right";
}
