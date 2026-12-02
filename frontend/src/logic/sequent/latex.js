import { formulaToLatex, labelToLatex } from "../deduction/latex.js";
import { ruleNamed } from "./rules.js";

function sequentLatex(node) {
    let side = (formulas) => formulas.map(formulaToLatex).join(", ");
    return "$" + [side(node.left), "\\vdash", side(node.right)].filter((part) => part !== "").join(" ") + "$";
}

function nodeLines(node) {
    if (node.rule === null) {
        return ["\\AxiomC{" + sequentLatex(node) + "}"];
    }
    let lines = node.premises.length === 0 ? ["\\AxiomC{}"] : node.premises.flatMap(nodeLines);
    lines.push("\\RightLabel{$" + labelToLatex(ruleNamed(node.rule).label) + "$}");
    lines.push((node.premises.length === 2 ? "\\BinaryInfC{" : "\\UnaryInfC{") + sequentLatex(node) + "}");
    return lines;
}

export function proofToLatex(root) {
    return ["\\begin{prooftree}", ...(root ? nodeLines(root) : []), "\\end{prooftree}"].join("\n");
}
