const PRIORITY = { implies: 1, or: 2, and: 3 };
const UNIT = 4;
const SYMBOL = { implies: "⇒", or: "∨", and: "∧", forall: "∀", exists: "∃" };

function priorityOf(formula) {
    return PRIORITY[formula.type] || UNIT;
}

function inParentheses(formula, needed) {
    let text = printFormula(formula);
    return needed ? "(" + text + ")" : text;
}

export function printTerm(term) {
    if (term.args.length === 0) {
        return term.name;
    }
    return term.name + "(" + term.args.map(printTerm).join(", ") + ")";
}

export function printFormula(formula) {
    switch (formula.type) {
        case "top":
            return "⊤";
        case "bottom":
            return "⊥";
        case "atom":
            return printTerm(formula);
        case "not":
            return "¬" + inParentheses(formula.body, priorityOf(formula.body) < UNIT);
        case "forall":
        case "exists":
            return "(" + SYMBOL[formula.type] + formula.variable + ") "
                + inParentheses(formula.body, priorityOf(formula.body) < UNIT);
        default: {
            let own = priorityOf(formula);
            let fromRight = formula.type === "implies";
            let left = priorityOf(formula.left);
            let right = priorityOf(formula.right);
            return inParentheses(formula.left, fromRight ? left <= own : left < own)
                + " " + SYMBOL[formula.type] + " "
                + inParentheses(formula.right, fromRight ? right < own : right <= own);
        }
    }
}

export function printSequent(sequent) {
    let left = sequent.left.map(printFormula).join(", ");
    let right = sequent.right.map(printFormula).join(", ");
    return (left + " ⊢ " + right).trim();
}
