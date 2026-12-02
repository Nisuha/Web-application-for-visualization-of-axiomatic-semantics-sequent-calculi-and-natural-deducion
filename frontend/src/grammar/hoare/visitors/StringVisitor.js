import GrammarVisitor from "../generated/GrammarVisitor";
import { wordOf } from "./words";

export default class StringVisitor extends GrammarVisitor {

    visitTerminal(ctx) {
        var result = ctx.getText();

        if (result == "<EOF>") {
            return;
        }

        return wordOf(ctx.symbol) + " ";
    }

    visitProgram(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitCondition(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitWhileStatm(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitAssignStatm(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitIfStatm(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitParenthesesStatm(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitSequenceStatm(ctx) {
        return this.visitChildren(ctx).join(' ');
    }

    visitSkipStatm(ctx) {
        return "skip ";
    }

    visitVarExpr(ctx) {
        return ctx.getText() + " ";
    }

    visitNumberExpr(ctx) {
        return ctx.getText() + " ";
    }

    visitPlusMinusExpr(ctx) {
        return this.visit(ctx.arithmeticExpr(0)) + " " + ctx.op.text + " " + this.visit(ctx.arithmeticExpr(1)) + " ";
    }

    visitMultExpr(ctx) {
        return this.visit(ctx.arithmeticExpr(0)) + " * " + this.visit(ctx.arithmeticExpr(1)) + " ";
    }

    visitParenthesesExpr(ctx) {
        return '( ' + this.visit(ctx.arithmeticExpr()) + " " + ') ';
    }

    visitEqualBExpr(ctx) {
        return this.visit(ctx.arithmeticExpr(0)) + " " + '= ' + this.visit(ctx.arithmeticExpr(1)) + " ";
    }

    visitCompareBExpr(ctx) {
        return this.visit(ctx.arithmeticExpr(0)) + " " + wordOf(ctx.op) + " " + this.visit(ctx.arithmeticExpr(1)) + " ";
    }

    visitBooleanExpr(ctx) {
        return (ctx.TRUE() ? "true" : "false") + " ";
    }

    visitConjuctionBExpr(ctx) {
        return this.visit(ctx.boolExpr(0)) + ' and ' + this.visit(ctx.boolExpr(1));
    }

    visitDisjuctionBExpr(ctx) {
        return this.visit(ctx.boolExpr(0)) + ' or ' + this.visit(ctx.boolExpr(1));
    }

    visitNotBExpr(ctx) {
        return ' not ' + this.visit(ctx.boolExpr()) + " ";
    }

    visitParenthesesBExpr(ctx) {
        return '( ' + this.visit(ctx.boolExpr()) + ') ';
    }
}
