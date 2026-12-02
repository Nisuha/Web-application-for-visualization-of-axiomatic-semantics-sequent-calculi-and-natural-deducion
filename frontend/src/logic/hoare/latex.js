import { RULES, RULE_NUMBERS, tripleText, implicationText, revealedAt, showsFalseImplication } from "./proofTree.js";
import { removeDoubleSpaces } from "./printer.js";

function textToLatex(str) {
    str = str.replaceAll('==', '=')
    str = str.replaceAll('{', ' \\{ ')
    str = str.replaceAll('}', ' \\} ')
    str = str.replaceAll(' and ', ' \\wedge ')
    str = str.replaceAll(' => ', ' \\Rightarrow ')
    str = str.replaceAll(' or ', ' \\lor ')
    str = str.replace(/\bnot\b/g, '\\neg')
    str = str.replaceAll(' >= ', ' \\geq ')
    str = str.replaceAll(' <= ', ' \\leq ')
    str = str.replaceAll(' - ', ' {-} ')
    str = removeDoubleSpaces(str)
    str = str.replaceAll(' ', ' \\; ')
    return str
}

function coloured(color, text) {
    return "$\\color{" + color + "}{" + textToLatex(text) + "}$"
}

function tripleLatex(node) {
    return coloured("black", tripleText(node) + " ")
}

function implicationLatex(implication, node) {
    let ofLoop = /^[(\s]*while\b/.test(node.premises[0].program)
    let color = implication.holds ? "black" : "red"
    return "\\AxiomC{" + coloured(color, implicationText(implication) + (ofLoop ? " " : "")) + "}"
}

function ruleLatex(node) {
    let label = (name) => "\\RL{$\\color{black}{" + name + "}$}"
    switch (node.rule) {
        case RULES.assignment:
        case RULES.skip:
            return "\\AxiomC{}" + label(RULE_NUMBERS[node.rule] + "_{AS}") + "\\UIC{"
        case RULES.sequence:
        case RULES.condition:
            return label(RULE_NUMBERS[node.rule] + "_{AS}") + "\\BIC{"
        case RULES.loop:
            return label(RULE_NUMBERS[node.rule] + "_{AS}") + "\\UIC{"
        default:
            if (node.leftImplication !== null && node.rightImplication !== null) {
                return label("CONSEQ") + "\\TIC{"
            }
            if (node.leftImplication !== null) {
                return label("L\\;CONSEQ") + "\\BIC{"
            }
            return label("R\\;CONSEQ") + "\\BIC{"
    }
}

function nodeLatex(node, isRevealed) {
    if (!isRevealed(node)) {
        return "\\AxiomC{" + tripleLatex(node) + "}"
    }
    let latex = ""
    if (node.leftImplication !== null) {
        latex += implicationLatex(node.leftImplication, node)
    }
    for (let premise of node.premises) {
        latex += nodeLatex(premise, isRevealed)
    }
    if (node.rightImplication !== null) {
        latex += implicationLatex(node.rightImplication, node)
    }
    return latex + ruleLatex(node) + tripleLatex(node) + "}"
}

export function proofToLatex(proof, isRevealed = () => true) {
    if (!proof || !proof.root) {
        return "\\begin{prooftree}\\end{prooftree}"
    }
    return "\\begin{prooftree}" + nodeLatex(proof.root, isRevealed) + "\\end{prooftree}"
}

export default function drawTree(proof, step, stepCount, setZ3) {
    if (!proof || !proof.root) {
        return proofToLatex(null)
    }
    let revealedIds = revealedAt(proof, step)
    let revealed = new Set(revealedIds)
    let isRevealed = (node) => revealed.has(node.id)

    if (showsFalseImplication(proof, revealedIds)) {
        setZ3(true)
    }
    return proofToLatex(proof, isRevealed)
}
