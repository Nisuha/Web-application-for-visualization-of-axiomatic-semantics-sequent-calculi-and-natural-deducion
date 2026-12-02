import DeductionVisitor from "../generated/DeductionVisitor";
import DeductionParser from "../generated/DeductionParser";

export default class FormulaVisitor extends DeductionVisitor {

    visitSequent(ctx) {
        let left = ctx.left ? this.visit(ctx.left) : [];
        let right = ctx.right ? this.visit(ctx.right) : [];
        return { left, right };
    }

    visitConsequence(ctx) {
        let premises = ctx.premises ? this.visit(ctx.premises) : [];
        let goals = ctx.goals ? this.visit(ctx.goals) : [];
        return { premises, goals };
    }

    visitStandaloneFormula(ctx) {
        return this.visit(ctx.formula());
    }

    visitStandaloneTerm(ctx) {
        return this.visit(ctx.term());
    }

    visitFormulaList(ctx) {
        return ctx.formula().map((formula) => this.visit(formula));
    }

    visitTopFormula(ctx) {
        return { type: "top" };
    }

    visitBottomFormula(ctx) {
        return { type: "bottom" };
    }

    visitAtomFormula(ctx) {
        let name = ctx.PREDICATE().getText();
        let args = ctx.termList() ? this.visit(ctx.termList()) : [];
        return { type: "atom", name, args };
    }

    visitPropositionFormula(ctx) {
        return { type: "atom", name: ctx.NAME().getText(), args: [] };
    }

    visitNotFormula(ctx) {
        return { type: "not", body: this.visit(ctx.formula()) };
    }

    visitQuantifiedFormula(ctx) {
        let type = ctx.quantifier.type === DeductionParser.FORALL ? "forall" : "exists";
        let variable = ctx.NAME().getText();
        return { type, variable, body: this.visit(ctx.formula()) };
    }

    visitAndFormula(ctx) {
        return { type: "and", left: this.visit(ctx.formula(0)), right: this.visit(ctx.formula(1)) };
    }

    visitOrFormula(ctx) {
        return { type: "or", left: this.visit(ctx.formula(0)), right: this.visit(ctx.formula(1)) };
    }

    visitImpliesFormula(ctx) {
        return { type: "implies", left: this.visit(ctx.formula(0)), right: this.visit(ctx.formula(1)) };
    }

    visitParenthesesFormula(ctx) {
        return this.visit(ctx.formula());
    }

    visitTermList(ctx) {
        return ctx.term().map((term) => this.visit(term));
    }

    visitTerm(ctx) {
        let name = ctx.NAME().getText();
        let args = ctx.termList() ? this.visit(ctx.termList()) : [];
        return { type: "term", name, args };
    }
}
