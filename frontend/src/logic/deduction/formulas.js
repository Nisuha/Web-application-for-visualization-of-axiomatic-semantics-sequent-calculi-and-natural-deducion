import { printFormula, printTerm } from "./printer.js";

const QUANTIFIERS = ["forall", "exists"];
const TWO_SIDED = ["and", "or", "implies"];

export function sameFormula(first, second) {
    return printFormula(first) === printFormula(second);
}

export function variablesOfTerm(term, found = []) {
    if (term.args.length === 0) {
        if (!found.includes(term.name)) {
            found.push(term.name);
        }
    } else {
        term.args.forEach((arg) => variablesOfTerm(arg, found));
    }
    return found;
}

export function freeVariables(formula, bound = [], found = []) {
    if (formula.type === "atom") {
        for (let arg of formula.args) {
            for (let name of variablesOfTerm(arg)) {
                if (!bound.includes(name) && !found.includes(name)) {
                    found.push(name);
                }
            }
        }
    } else if (formula.type === "not") {
        freeVariables(formula.body, bound, found);
    } else if (TWO_SIDED.includes(formula.type)) {
        freeVariables(formula.left, bound, found);
        freeVariables(formula.right, bound, found);
    } else if (QUANTIFIERS.includes(formula.type)) {
        freeVariables(formula.body, [...bound, formula.variable], found);
    }
    return found;
}

function allVariables(formula, found = []) {
    const add = (name) => {
        if (!found.includes(name)) {
            found.push(name);
        }
    };
    if (formula.type === "atom") {
        formula.args.forEach((arg) => variablesOfTerm(arg).forEach(add));
    } else if (formula.type === "not") {
        allVariables(formula.body, found);
    } else if (TWO_SIDED.includes(formula.type)) {
        allVariables(formula.left, found);
        allVariables(formula.right, found);
    } else if (QUANTIFIERS.includes(formula.type)) {
        add(formula.variable);
        allVariables(formula.body, found);
    }
    return found;
}

function substituteInTerm(term, variable, replacement) {
    if (term.args.length === 0) {
        return term.name === variable ? replacement : term;
    }
    return { ...term, args: term.args.map((arg) => substituteInTerm(arg, variable, replacement)) };
}

function unusedName(old, used) {
    let stem = old.replace(/[0-9]+$/, "");
    let number = 1;
    while (used.includes(stem + number)) {
        number++;
    }
    return stem + number;
}

function replace(formula, variable, term, used = [], renamed = null) {
    switch (formula.type) {
        case "atom":
            return { ...formula, args: formula.args.map((arg) => substituteInTerm(arg, variable, term)) };
        case "not":
            return { ...formula, body: replace(formula.body, variable, term, used, renamed) };
        case "and":
        case "or":
        case "implies":
            return {
                ...formula,
                left: replace(formula.left, variable, term, used, renamed),
                right: replace(formula.right, variable, term, used, renamed),
            };
        case "forall":
        case "exists": {
            if (formula.variable === variable || !freeVariables(formula.body).includes(variable)) {
                return formula;
            }
            let bound = formula.variable;
            let body = formula.body;
            if (variablesOfTerm(term).includes(bound)) {
                let name = unusedName(bound, used);
                used.push(name);
                if (renamed !== null) {
                    renamed.push({ from: bound, to: name });
                }
                body = replace(body, bound, { type: "term", name, args: [] });
                bound = name;
            }
            return { ...formula, variable: bound, body: replace(body, variable, term, used, renamed) };
        }
        default:
            return formula;
    }
}

export function substitute(formula, variable, term, renamed = null) {
    let used = [variable];
    allVariables(formula, used);
    variablesOfTerm(term, used);
    return replace(formula, variable, term, used, renamed);
}

export function whereFree(formulas, variable) {
    let formula = formulas.find((one) => freeVariables(one).includes(variable));
    return formula === undefined ? null : formula;
}

export function freshVariable(formulas, quantified) {
    if (whereFree(formulas, quantified.variable) === null) {
        return quantified.variable;
    }
    let used = [];
    formulas.forEach((formula) => allVariables(formula, used));
    for (let name of ["y", "z", "u", "v", "w"]) {
        if (!used.includes(name)) {
            return name;
        }
    }
    let number = 1;
    while (used.includes("y" + number)) {
        number++;
    }
    return "y" + number;
}

export function unusedVariable(formulas) {
    let used = [];
    formulas.forEach((formula) => allVariables(formula, used));
    for (let name of ["y", "z", "u", "v", "w"]) {
        if (!used.includes(name)) {
            return name;
        }
    }
    let number = 1;
    while (used.includes("y" + number)) {
        number++;
    }
    return "y" + number;
}

function collectTerms(term, bound, found) {
    if (!variablesOfTerm(term).some((name) => bound.includes(name))) {
        if (!found.some((one) => printTerm(one) === printTerm(term))) {
            found.push(term);
        }
    }
    term.args.forEach((arg) => collectTerms(arg, bound, found));
}

function collectTermsOfFormula(formula, bound, found) {
    if (formula.type === "atom") {
        formula.args.forEach((arg) => collectTerms(arg, bound, found));
    } else if (formula.type === "not") {
        collectTermsOfFormula(formula.body, bound, found);
    } else if (TWO_SIDED.includes(formula.type)) {
        collectTermsOfFormula(formula.left, bound, found);
        collectTermsOfFormula(formula.right, bound, found);
    } else if (QUANTIFIERS.includes(formula.type)) {
        collectTermsOfFormula(formula.body, [...bound, formula.variable], found);
    }
}

export function termsOf(formulas) {
    let found = [];
    formulas.forEach((formula) => collectTermsOfFormula(formula, [], found));
    return found;
}
