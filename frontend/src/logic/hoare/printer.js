export function removeDoubleSpaces(str) {
    return str.replace(/\s+/g, " ");
}

export function printExpression(expression) {

    if (expression === "true") {
        return " true "
    }
    if (expression === "false") {
        return " false "
    }

    if (typeof expression !== 'object') {
        return expression + " ";
    }

    if (expression.type === 'Parentheses') {
        return "( " + printExpression(expression.expression) + " ) ";
    }

    if (expression.type === 'UnaryExpression') {
        let not = expression.operator;
        let notExpr = printExpression(expression.operand);
        return not + " " + notExpr;
    }

    let leftExp = expression.left;
    let rightExp = expression.right;

    if (typeof leftExp === "object") {
        leftExp = printExpression(expression.left);
    }

    if (typeof rightExp === "object") {
        rightExp = printExpression(expression.right);
    }

    return leftExp + " " + expression.operator + " " + rightExp + " ";
}

export function printStatement(statement) {
    let result = "";

    if (statement.type === 'Parentheses') {
        let expr = "( " + printStatement(statement.expression) + " ) ";
        result = result.concat(expr);
    }

    if (statement.type === 'WhileStatement') {
        let expr = " while " + printExpression(statement.condition) + " do "
        result = expr.concat(printStatement(statement.loopStatement))
    }

    if (statement.type === 'SequenceStatement') {
        result = result.concat(printStatement(statement.firstStatement)) + "; ";
        result = result.concat(printStatement(statement.secondStatement));
    }

    if (statement.type === "AssignStatement") {
        result = statement.variable + " := " + printExpression(statement.expression);
    }

    if (statement.type === 'SkipStatement') {
        result = "skip ";
    }

    if (statement.type === 'IfStatement') {
        result = " if " + printExpression(statement.condition)
            + " then " + printStatement(statement.thenStatement)
            + " else " + printStatement(statement.elseStatement);
    }
    return result
}
