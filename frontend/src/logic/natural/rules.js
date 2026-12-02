import { printFormula, printTerm } from "../deduction/printer.js";
import { sameFormula, substitute, whereFree, freeVariables } from "../deduction/formulas.js";

export const RULES = [
    { name: "andI", label: "(∧I)", group: "introduction", side: null, needs: null },
    { name: "orI1", label: "(∨I1)", group: "introduction", side: null, needs: null },
    { name: "orI2", label: "(∨I2)", group: "introduction", side: null, needs: null },
    { name: "impliesI", label: "(⇒I)", group: "introduction", side: null, needs: null },
    { name: "notI", label: "(¬I)", group: "introduction", side: null, needs: null },
    { name: "topI", label: "(⊤I)", group: "introduction", side: null, needs: null },
    { name: "forallI", label: "(∀I)", group: "introduction", side: null, needs: "variable" },
    { name: "existsI", label: "(∃I)", group: "introduction", side: null, needs: "term" },
    { name: "andE1", label: "(∧E1)", group: "elimination", side: null, needs: "formula" },
    { name: "andE2", label: "(∧E2)", group: "elimination", side: null, needs: "formula" },
    { name: "orE", label: "(∨E)", group: "elimination", side: null, needs: "formula" },
    { name: "impliesE", label: "(⇒E)", group: "elimination", side: null, needs: "formula" },
    { name: "notE", label: "(¬E)", group: "elimination", side: null, needs: "formula" },
    { name: "forallE", label: "(∀E)", group: "elimination", side: null, needs: "formula" },
    { name: "existsE", label: "(∃E)", group: "elimination", side: null, needs: "formula" },
    { name: "bottomE1", label: "(⊥E1)", group: "contradiction", side: null, needs: null },
    { name: "bottomE2", label: "(⊥E2)", group: "contradiction", side: null, needs: null },
    { name: "hypothesis", label: null, group: "hypothesis", side: null, needs: null },
];

export function ruleNamed(name) {
    return RULES.find((rule) => rule.name === name);
}

const GOAL = {
    andI: "and", orI1: "or", orI2: "or", impliesI: "implies", notI: "not", topI: "top",
    forallI: "forall", existsI: "exists", notE: "bottom",
};

const GIVEN = { orE: "or", forallE: "forall", existsE: "exists" };

const BOTTOM = { type: "bottom" };

function refuse(reason, expected) {
    throw { code: "notApplicable", reason, expected };
}

const premise = (formula, introduces = []) => ({ formula, introduces });

function withNewVariable(quantified, term, checked, renamed) {
    if (term.args.length > 0) {
        throw { code: "notVariable", term: term.name };
    }
    let where = whereFree(checked, term.name);
    if (where !== null) {
        throw { code: "variableNotFresh", variable: term.name, where: printFormula(where) };
    }
    return substitute(quantified.body, quantified.variable, term, renamed);
}

function matchTerm(pattern, variable, actual, found) {
    if (pattern.args.length === 0 && pattern.name === variable) {
        if (found.term === null) {
            found.term = actual;
            return true;
        }
        return printTerm(found.term) === printTerm(actual);
    }
    return pattern.name === actual.name && pattern.args.length === actual.args.length
        && pattern.args.every((arg, index) => matchTerm(arg, variable, actual.args[index], found));
}

function matchFormula(pattern, variable, actual, found) {
    if (pattern.type !== actual.type) {
        return false;
    }
    switch (pattern.type) {
        case "atom":
            return pattern.name === actual.name && pattern.args.length === actual.args.length
                && pattern.args.every((arg, index) => matchTerm(arg, variable, actual.args[index], found));
        case "not":
            return matchFormula(pattern.body, variable, actual.body, found);
        case "and":
        case "or":
        case "implies":
            return matchFormula(pattern.left, variable, actual.left, found)
                && matchFormula(pattern.right, variable, actual.right, found);
        case "forall":
        case "exists":
            if (pattern.variable === variable) {
                return sameFormula(pattern, actual);
            }
            if (pattern.variable !== actual.variable) {
                let name = { type: "term", name: actual.variable, args: [] };
                return matchFormula(substitute(pattern.body, pattern.variable, name), variable, actual.body, found);
            }
            return matchFormula(pattern.body, variable, actual.body, found);
        default:
            return true;
    }
}

function withGoalNames(formula, goal, names) {
    if (formula.type !== goal.type) {
        return formula;
    }
    switch (formula.type) {
        case "not":
            return { ...formula, body: withGoalNames(formula.body, goal.body, names) };
        case "and":
        case "or":
        case "implies":
            return {
                ...formula,
                left: withGoalNames(formula.left, goal.left, names),
                right: withGoalNames(formula.right, goal.right, names),
            };
        case "forall":
        case "exists": {
            let variable = formula.variable;
            let body = formula.body;
            if (names.includes(variable) && goal.variable !== variable
                && !freeVariables(body).includes(goal.variable)) {
                variable = goal.variable;
                body = substitute(body, formula.variable, { type: "term", name: variable, args: [] });
            }
            return { ...formula, variable, body: withGoalNames(body, goal.body, names) };
        }
        default:
            return formula;
    }
}

function isInstance(universal, goal) {
    let found = { term: null };
    if (!matchFormula(universal.body, universal.variable, goal, found)) {
        return false;
    }
    let term = found.term || { type: "term", name: universal.variable, args: [] };
    let renamed = [];
    let instance = substitute(universal.body, universal.variable, term, renamed);
    return sameFormula(withGoalNames(instance, goal, renamed.map((one) => one.to)), goal);
}

export function applyRule(goal, hypotheses, name, extra = {}) {
    let rule = ruleNamed(name);
    if (GOAL[name] !== undefined && GOAL[name] !== goal.type) {
        refuse("shape", GOAL[name]);
    }
    if (rule.needs === "formula" && !extra.formula) {
        throw { code: "missingInput", needs: "formula" };
    }
    if ((rule.needs === "term" || rule.needs === "variable") && !extra.term) {
        throw { code: "missingInput", needs: rule.needs };
    }
    if (GIVEN[name] !== undefined && GIVEN[name] !== extra.formula.type) {
        refuse("givenShape", GIVEN[name]);
    }
    const open = hypotheses.map((one) => one.formula);
    const given = extra.formula;
    const result = (...premises) => ({ premises });

    switch (name) {
        case "hypothesis": {
            let fitting = hypotheses.filter((one) => sameFormula(one.formula, goal));
            if (fitting.length === 0) {
                throw { code: "noHypothesis" };
            }
            return { premises: [], hypothesis: fitting[fitting.length - 1] };
        }

        case "andI":
            return result(premise(goal.left), premise(goal.right));
        case "orI1":
            return result(premise(goal.left));
        case "orI2":
            return result(premise(goal.right));
        case "impliesI":
            return result(premise(goal.right, [goal.left]));
        case "notI":
            return result(premise(BOTTOM, [goal.body]));
        case "topI":
            return result();
        case "forallI":
            return result(premise(withNewVariable(goal, extra.term, [goal, ...open], extra.renamed)));
        case "existsI":
            return result(premise(substitute(goal.body, goal.variable, extra.term, extra.renamed)));

        case "andE1":
            return result(premise({ type: "and", left: goal, right: given }));
        case "andE2":
            return result(premise({ type: "and", left: given, right: goal }));
        case "orE":
            return result(premise(given), premise(goal, [given.left]), premise(goal, [given.right]));
        case "impliesE":
            return result(premise(given), premise({ type: "implies", left: given, right: goal }));
        case "notE":
            return result(premise(given), premise({ type: "not", body: given }));
        case "forallE":
            if (!isInstance(given, goal)) {
                throw { code: "notInstance" };
            }
            return result(premise(given));
        case "existsE": {
            if (!extra.term) {
                throw { code: "missingInput", needs: "variable" };
            }
            let instance = withNewVariable(given, extra.term, [goal, given, ...open], extra.renamed);
            return result(premise(given), premise(goal, [instance]));
        }

        case "bottomE1":
            return result(premise(BOTTOM));
        case "bottomE2":
            return result(premise(BOTTOM, [{ type: "not", body: goal }]));

        default:
            throw new Error("unknown rule: " + name);
    }
}

export function usableRules(goal, hypotheses) {
    return RULES.filter((rule) => {
        if (rule.name === "hypothesis") {
            return hypotheses.some((one) => sameFormula(one.formula, goal));
        }
        return GOAL[rule.name] === undefined || GOAL[rule.name] === goal.type;
    }).map((rule) => rule.name);
}
