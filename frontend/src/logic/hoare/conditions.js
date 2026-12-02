import { parseConditionText } from "./parser.js";
import { printExpression, removeDoubleSpaces } from "./printer.js";

export function normalizeCondition(text) {
    return removeDoubleSpaces(printExpression(parseConditionText(text))).trim();
}

function isAllLetters(variable) {
    if (typeof variable !== 'string') {
        return false;
    }
    return !!variable.match(/^[a-zA-Z]+$/);
}

function needsParentheses(inserted, parentOperator, isRightSide) {
    if (typeof inserted !== 'object' || inserted.type !== 'ArithmeticExpression') {
        return false;
    }
    let lowPriority = inserted.operator === '+' || inserted.operator === '-';
    if (parentOperator === '*') {
        return lowPriority;
    }
    if (parentOperator === '-') {
        return lowPriority && isRightSide;
    }
    return false;
}

function substitute(assignment, postcondition) {
    if (postcondition === true) {
        return " true "
    }
    if (postcondition === false) {
        return " false "
    }
    if (postcondition.type === 'UnaryExpression') {
        let not = postcondition.operator;
        let notExpr = substitute(assignment, postcondition.operand);
        return not + " " + notExpr;
    }

    if (postcondition.type === 'Parentheses') {
        return "( " + substitute(assignment, postcondition.expression) + " ) ";
    }

    let expr = printExpression(assignment.expression);
    let exprL, exprR, postVar1, postVar2;

    if (typeof postcondition.left == "object") {
        exprL = substitute(assignment, postcondition.left);
    }
    if (typeof postcondition.right == "object") {
        exprR = substitute(assignment, postcondition.right);
    }

    if (isAllLetters(postcondition.left)) {
        postVar1 = postcondition.left;
    }
    if (isAllLetters(postcondition.right)) {
        postVar2 = postcondition.right;
    }

    if (postVar1 === assignment.variable) {
        exprL = needsParentheses(assignment.expression, postcondition.operator, false) ? "( " + expr + ") " : expr;
        if (typeof exprR !== 'string') {
            exprR = postcondition.right;
        }
    } else if (typeof exprL !== "string") {
        exprL = postcondition.left;
    }

    if (postVar2 === assignment.variable) {
        if (typeof exprL !== 'string') {
            exprL = postcondition.left;
        }
        exprR = needsParentheses(assignment.expression, postcondition.operator, true) ? "( " + expr + ") " : expr;
    } else if (typeof exprR !== "string") {
        exprR = postcondition.right;
    }

    return exprL + " " + postcondition.operator + " " + exprR + " ";
}

export function wrapCondition(text, joinedWith) {
    let tree = parseConditionText(text);
    let isOr = typeof tree === 'object' && tree.type === 'OrExpression';
    let isAnd = typeof tree === 'object' && tree.type === 'AndExpression';
    if (isOr || (joinedWith === 'not' && isAnd)) {
        return "( " + text + " ) ";
    }
    return text;
}

export function joinAnd(first, second) {
    return wrapCondition(first, 'and') + " and " + wrapCondition(second, 'and');
}

export function joinAndNot(first, second) {
    return wrapCondition(first, 'and') + " and not " + wrapCondition(second, 'not');
}

export function weakestPrecondition(statement, postcondition, invariant) {
    switch (statement.type) {
        case 'Parentheses':
            return weakestPrecondition(statement.expression, postcondition, invariant);
        case 'WhileStatement':
            return invariant + " ";
        case 'SkipStatement':
            return printExpression(postcondition);
        case 'SequenceStatement': {
            let middle = weakestPrecondition(statement.secondStatement, postcondition, invariant);
            return weakestPrecondition(statement.firstStatement, parseConditionText(middle), invariant);
        }
        case 'IfStatement': {
            let condition = printExpression(statement.condition);
            let thenCondition = weakestPrecondition(statement.thenStatement, postcondition, invariant);
            let elseCondition = weakestPrecondition(statement.elseStatement, postcondition, invariant);
            return joinAnd(condition, thenCondition) + " or not " + wrapCondition(condition, 'not') + " and " + wrapCondition(elseCondition, 'and');
        }
        default:
            return substitute(statement, postcondition);
    }
}
