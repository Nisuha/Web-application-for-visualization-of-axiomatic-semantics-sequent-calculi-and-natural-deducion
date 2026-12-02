import { makeSequentView } from "./sequentView.jsx";
import { startTree, applyAt, removeRule, checkOpen } from "../../logic/sequent/playground.js";
import { proofToLatex } from "../../logic/sequent/latex.js";
import { RULES, formulasOf } from "../../logic/sequent/rules.js";

const GROUPS = ["logical", "structural", "identityCut"];

export const sequentCalculus = {
    start: (sequent) => startTree(sequent),
    apply: (tree, nodeId, target, rule, extra) => applyAt(tree, nodeId, rule, target, extra),
    remove: removeRule,
    latex: proofToLatex,
    makeView: makeSequentView,
    menu: (node, target, texts) => ({
        rules: RULES,
        groups: GROUPS,
        formula: node.sequent[target.side][target.index],
        formulas: formulasOf(node.sequent),
        ruleError: texts.sequentRuleError,
    }),
    check: checkOpen,
};
