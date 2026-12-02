import { printFormula } from "../deduction/printer.js";
import { sameFormula, substitute, whereFree } from "../deduction/formulas.js";

export const RULES = [
    { name: "notL", label: "(¬l)", group: "logical", side: "left", needs: null },
    { name: "notR", label: "(¬r)", group: "logical", side: "right", needs: null },
    { name: "andL1", label: "(∧l1)", group: "logical", side: "left", needs: null },
    { name: "andL2", label: "(∧l2)", group: "logical", side: "left", needs: null },
    { name: "andR", label: "(∧r)", group: "logical", side: "right", needs: null },
    { name: "orL", label: "(∨l)", group: "logical", side: "left", needs: null },
    { name: "orR1", label: "(∨r1)", group: "logical", side: "right", needs: null },
    { name: "orR2", label: "(∨r2)", group: "logical", side: "right", needs: null },
    { name: "impliesL", label: "(⇒l)", group: "logical", side: "left", needs: null },
    { name: "impliesR", label: "(⇒r)", group: "logical", side: "right", needs: null },
    { name: "topL", label: "(⊤l)", group: "logical", side: "left", needs: null },
    { name: "topR", label: "(⊤r)", group: "logical", side: "right", needs: null },
    { name: "bottomL", label: "(⊥l)", group: "logical", side: "left", needs: null },
    { name: "bottomR", label: "(⊥r)", group: "logical", side: "right", needs: null },
    { name: "forallL", label: "(∀l)", group: "logical", side: "left", needs: "term" },
    { name: "forallR", label: "(∀r)", group: "logical", side: "right", needs: "variable" },
    { name: "existsL", label: "(∃l)", group: "logical", side: "left", needs: "variable" },
    { name: "existsR", label: "(∃r)", group: "logical", side: "right", needs: "term" },
    { name: "wl", label: "(wl)", group: "structural", side: "left", needs: null },
    { name: "wr", label: "(wr)", group: "structural", side: "right", needs: null },
    { name: "cl", label: "(cl)", group: "structural", side: "left", needs: null },
    { name: "cr", label: "(cr)", group: "structural", side: "right", needs: null },
    { name: "id", label: "(id)", group: "identityCut", side: null, needs: null },
    { name: "cut", label: "(cut)", group: "identityCut", side: null, needs: "formula" },
];

export function ruleNamed(name) {
    return RULES.find((rule) => rule.name === name);
}

export function formulasOf(sequent) {
    return [...sequent.left, ...sequent.right];
}

const SHAPE = {
    notL: "not", notR: "not",
    andL1: "and", andL2: "and", andR: "and",
    orL: "or", orR1: "or", orR2: "or",
    impliesL: "implies", impliesR: "implies",
    topL: "top", topR: "top",
    bottomL: "bottom", bottomR: "bottom",
    forallL: "forall", forallR: "forall",
    existsL: "exists", existsR: "exists",
};

function refuse(reason) {
    throw { code: "notApplicable", reason };
}

function replaceAt(list, index, ...items) {
    return [...list.slice(0, index), ...items, ...list.slice(index + 1)];
}

function other(side) {
    return side === "left" ? "right" : "left";
}

function changed(sequent, target, inPlace, moved = []) {
    return {
        [target.side]: replaceAt(sequent[target.side], target.index, ...inPlace),
        [other(target.side)]: [...sequent[other(target.side)], ...moved],
    };
}

function withNewVariable(sequent, formula, term, renamed) {
    if (term.args.length > 0) {
        throw { code: "notVariable", term: term.name };
    }
    let where = whereFree(formulasOf(sequent), term.name);
    if (where !== null) {
        throw { code: "variableNotFresh", variable: term.name, where: printFormula(where) };
    }
    return substitute(formula.body, formula.variable, term, renamed);
}

export function applyRule(sequent, name, target, extra = {}) {
    let rule = ruleNamed(name);

    if (name === "cut") {
        if (!extra.formula) {
            throw { code: "missingInput", needs: "formula" };
        }
        return [
            { left: sequent.left, right: [...sequent.right, extra.formula] },
            { left: [...sequent.left, extra.formula], right: sequent.right },
        ];
    }

    let formula = sequent[target.side][target.index];
    if (rule.side !== null && rule.side !== target.side) {
        refuse("side");
    }
    if (SHAPE[name] !== undefined && SHAPE[name] !== formula.type) {
        refuse("shape");
    }
    if ((rule.needs === "term" || rule.needs === "variable") && !extra.term) {
        throw { code: "missingInput", needs: rule.needs };
    }

    switch (name) {
        case "id":
            if (!sequent[other(target.side)].some((one) => sameFormula(one, formula))) {
                refuse("noSameFormula");
            }
            return [];
        case "topR":
        case "bottomL":
            return [];

        case "notL":
        case "notR":
            return [changed(sequent, target, [], [formula.body])];

        case "andL1":
        case "orR1":
            return [changed(sequent, target, [formula.left])];
        case "andL2":
        case "orR2":
            return [changed(sequent, target, [formula.right])];
        case "andR":
        case "orL":
            return [changed(sequent, target, [formula.left]), changed(sequent, target, [formula.right])];

        case "impliesR":
            return [changed(sequent, target, [formula.right], [formula.left])];
        case "impliesL":
            return [changed(sequent, target, [], [formula.left]), changed(sequent, target, [formula.right])];

        case "topL":
        case "bottomR":
        case "wl":
        case "wr":
            return [changed(sequent, target, [])];
        case "cl":
        case "cr":
            return [changed(sequent, target, [formula, formula])];

        case "forallL":
        case "existsR":
            return [changed(sequent, target, [substitute(formula.body, formula.variable, extra.term, extra.renamed)])];
        case "forallR":
        case "existsL":
            return [changed(sequent, target, [withNewVariable(sequent, formula, extra.term, extra.renamed)])];

        default:
            throw new Error("unknown rule: " + name);
    }
}
