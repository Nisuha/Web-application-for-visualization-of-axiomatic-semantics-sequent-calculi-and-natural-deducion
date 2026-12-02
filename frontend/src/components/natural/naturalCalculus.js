import React from "react";
import { makeNaturalView } from "./naturalView.jsx";
import { startTree, applyAt, removeRule, hypothesesOf } from "../../logic/natural/playground.js";
import { proofToLatex } from "../../logic/natural/latex.js";
import { RULES, usableRules } from "../../logic/natural/rules.js";
import { math } from "../proof/mathText.jsx";

const GROUPS = ["introduction", "elimination", "contradiction", "hypothesis"];

function noteList(className, title, lines) {
    return (
        <div className={className}>
            <p className="natural-note-title">{title}</p>
            {lines.map((line, index) => <p key={index} className="natural-note-formula">{math(line)}</p>)}
        </div>
    );
}

function notes(tree, texts) {
    const lines = hypothesesOf(tree).map((one) => `${one.letter} = [ ${one.text} ]`);
    if (lines.length === 0) {
        return null;
    }
    return (
        <div className="natural-notes">
            {noteList("natural-hypotheses", texts.naturalHypotheses, lines)}
        </div>
    );
}

export const naturalCalculus = {
    className: "natural-playground",
    start: startTree,
    apply: (tree, nodeId, target, rule, extra) => applyAt(tree, nodeId, rule, extra),
    remove: removeRule,
    latex: proofToLatex,
    makeView: makeNaturalView,
    assisted: true,
    notes,
    menu: (node, target, texts, { assisted } = {}) => {
        const usable = assisted ? usableRules(node.formula, node.hypotheses) : null;
        return {
            rules: RULES
                .filter((rule) => usable === null || usable.includes(rule.name))
                .map((rule) => (rule.label === null ? { ...rule, label: texts.ruleHypothesis } : rule)),
            groups: GROUPS,
            formula: node.formula,
            formulas: [node.formula, ...node.hypotheses.map((one) => one.formula)],
            ruleError: texts.naturalRuleError,
            ruleQuestion: (rule, needs, quantified) => texts.naturalQuestion(rule.name, needs, quantified.variable),
            termTexts: { showTerms: texts.naturalShowTerms, noTerms: texts.naturalNoTerms },
        };
    },
};
