import { formulaToLatex, labelToLatex } from "../deduction/latex.js";
import { ruleNamed } from "./rules.js";

const INFERENCE = ["\\UnaryInfC{", "\\BinaryInfC{", "\\TrinaryInfC{"];

const letters = (list) => (list.length === 0 ? "" : "^{" + list.join(", ") + "}");

function nodeLines(node) {
    if (node.rule === null) {
        return ["\\AxiomC{$" + formulaToLatex(node.text) + "$}"];
    }
    if (node.rule === "hypothesis") {
        return ["\\AxiomC{$[" + formulaToLatex(node.text) + "]" + letters(node.closedBy === null ? [] : [node.closedBy]) + "$}"];
    }
    let lines = node.premises.length === 0 ? ["\\AxiomC{}"] : node.premises.flatMap(nodeLines);
    lines.push("\\RightLabel{$" + labelToLatex(ruleNamed(node.rule).label) + letters(node.letters) + "$}");
    lines.push(INFERENCE[Math.max(node.premises.length, 1) - 1] + "$" + formulaToLatex(node.text) + "$}");
    return lines;
}

export function proofToLatex(root) {
    return ["\\begin{prooftree}", ...(root ? nodeLines(root) : []), "\\end{prooftree}"].join("\n");
}
