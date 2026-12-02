import GrammarVisitor from '../generated/GrammarVisitor';
import { wordOf } from "./words";

export default class BackendVisitor extends GrammarVisitor {

    visitStandaloneCondition(ctx) {
        let ret = this.visitChildren(ctx)
        return ret.join(' ');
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
        return this.visit(ctx.arithmeticExpr(0)) + ' == ' + this.visit(ctx.arithmeticExpr(1)) + " ";
    }

    visitCompareBExpr(ctx) {
        return this.visit(ctx.arithmeticExpr(0)) + " " + wordOf(ctx.op) + " " + this.visit(ctx.arithmeticExpr(1)) + " ";
    }

    visitBooleanExpr(ctx) {
        return (ctx.TRUE() ? "True" : "False") + " ";
    }

    visitConjuctionBExpr(ctx) {
        return "And ( " + this.visit(ctx.boolExpr(0)) + ' , ' + this.visit(ctx.boolExpr(1)) + " ) ";
    }

    visitDisjuctionBExpr(ctx) {
        return " Or ( " + this.visit(ctx.boolExpr(0)) + ' , ' + this.visit(ctx.boolExpr(1)) + " ) ";
    }

    visitNotBExpr(ctx) {
        return ' Not( ' + this.visit(ctx.boolExpr()) + " ) ";
    }

    visitParenthesesBExpr(ctx) {
        return '( ' + this.visit(ctx.boolExpr()) + ') ';
    }

}