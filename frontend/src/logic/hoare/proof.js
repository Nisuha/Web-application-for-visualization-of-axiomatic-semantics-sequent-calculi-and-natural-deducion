import { TripleParser, countWhile } from "./parser.js";
import { removeDoubleSpaces, printExpression, printStatement } from "./printer.js";
import { weakestPrecondition, joinAnd, joinAndNot, normalizeCondition } from "./conditions.js";
import { implicationForProver, verify, counterexample } from "./prover.js";
import { RULES } from "./proofTree.js";

const tidy = (text) => removeDoubleSpaces(text).trim();

const STATEMENT_RULES = {
    AssignStatement: RULES.assignment,
    SkipStatement: RULES.skip,
    SequenceStatement: RULES.sequence,
    IfStatement: RULES.condition,
    WhileStatement: RULES.loop,
};

export default class ProofBuilder {

    constructor(input) {
        this.parser = new TripleParser(input);

        this.precondition = {}
        this.program = {}
        this.postcondition = {}

        this.texts = {}

        this.order = []
        this.counter = 0;
        this.invariant = ""

        this.stepOnly = false
        this.stepStarted = false
        this.statement = null
    }

    inputcheck() {
        this.parser.check()
    }

    isWhileStatement() {
        this.precondition = this.parser.parseCondition();
        this.program = this.parser.parseStatement();
        this.parser.reset()
        return countWhile(this.program)
    }

    async calculateProblem(input, invariant = "") {
        if (invariant.length !== 0) {
            this.invariant = normalizeCondition(invariant)
        }
        this.order = []
        this.counter = 0
        let root = await this.prove(input)
        return { root, order: this.order };
    }

    async calculateStep(input, invariant = "") {
        if (invariant.length !== 0) {
            this.invariant = normalizeCondition(invariant)
        }
        this.order = []
        this.counter = 0
        this.stepOnly = true
        this.stepStarted = false
        let root = await this.prove(input)
        return { root, statement: this.statement };
    }

    async prove(input) {
        this.parser = new TripleParser(input);
        this.texts = this.parser.readTexts();

        if (this.stepOnly) {
            if (this.stepStarted) {
                return this.openNode();
            }
            this.stepStarted = true;
        }

        this.precondition = this.parser.parseCondition();
        this.program = this.parser.parseStatement();
        this.postcondition = this.parser.parseCondition();

        return await this.chooseRule(this.program);
    }

    async chooseRule(program) {

        while (program.type === 'Parentheses') {
            program = program.expression
        }
        this.statement = STATEMENT_RULES[program.type] || null

        switch (program.type) {
            case "AssignStatement":
                return await this.assignRule();
            case "SkipStatement":
                return this.skipRule();
            case "SequenceStatement":
                return this.sequenceRule(program.firstStatement, program.secondStatement);
            case "IfStatement":
                this.program = program;
                return this.conditionRule();
            case "WhileStatement":
                this.program = program;
                return this.loopRule();
            default:
                break;
        }
    }

    makeNode(rule) {
        this.counter++;
        this.order.push(this.counter);
        return {
            id: this.counter,
            precondition: tidy(this.texts.preconditionOnly),
            program: tidy(this.texts.program),
            postcondition: tidy(this.texts.postconditionOnly),
            rule: rule,
            leftImplication: null,
            rightImplication: null,
            premises: [],
        };
    }

    openNode() {
        let node = this.makeNode(null);
        this.order.pop();
        return node;
    }

    async makeImplication(from, to, parentheses) {
        let text = parentheses ? "( " + from + " ) => ( " + to + " ) " : from + " => " + to
        let answer = await verify(implicationForProver(removeDoubleSpaces(text)));
        let implication = { from: tidy(from), to: tidy(to), holds: answer === "unsat" };
        return implication.holds ? implication : { ...implication, values: await counterexample(from, to) };
    }

    weakestPrecondition(statement) {
        return weakestPrecondition(statement, this.postcondition, this.invariant);
    }


    async assignRule() {
        let newCondition = "{ " + this.weakestPrecondition(this.program) + " } ";
        newCondition = removeDoubleSpaces(newCondition);
        let oldCondition = removeDoubleSpaces(this.texts.precondition)

        if (newCondition === oldCondition) {
            return this.makeNode(RULES.assignment);
        }
        return await this.consequenceOfPrecondition();
    }

    async skipRule() {
        let precondition = removeDoubleSpaces(printExpression(this.precondition));
        let postcondition = removeDoubleSpaces(printExpression(this.postcondition));

        if (precondition === postcondition) {
            return this.makeNode(RULES.skip);
        }
        return await this.consequenceOfPrecondition();
    }

    async sequenceRule(firstStatement, secondStatement) {
        let newCondition = "{ " + this.weakestPrecondition(secondStatement) + "} "
        let program = printStatement(secondStatement);
        let rightInput = newCondition + program + " { " + printExpression(this.postcondition) + " } "
        rightInput = removeDoubleSpaces(rightInput)

        program = printStatement(firstStatement);
        let leftInput = "{ " + printExpression(this.precondition) + " } " + program + newCondition
        leftInput = removeDoubleSpaces(leftInput)

        let node = this.makeNode(RULES.sequence);
        let right = await this.prove(rightInput)
        let left = await this.prove(leftInput)
        node.premises = [left, right]
        return node;
    }

    async conditionRule() {

        let leftPrecondition = joinAnd(printExpression(this.precondition), printExpression(this.program.condition));
        leftPrecondition = "{ " + leftPrecondition + "} "

        let program = printStatement(this.program.thenStatement)
        let leftInput = leftPrecondition + " " + program + "{ " + printExpression(this.postcondition) + "} ";
        leftInput = removeDoubleSpaces(leftInput);

        let rightPrecondition = joinAndNot(printExpression(this.precondition), printExpression(this.program.condition));
        rightPrecondition = "{ " + rightPrecondition + "} "
        program = printStatement(this.program.elseStatement)
        let rightInput = rightPrecondition + " " + program + "{ " + printExpression(this.postcondition) + "} ";
        rightInput = removeDoubleSpaces(rightInput);

        let node = this.makeNode(RULES.condition);
        let right = await this.prove(rightInput)
        let left = await this.prove(leftInput)
        node.premises = [left, right]
        return node;
    }


    async loopRule() {

        let condition = printExpression(this.program.condition)
        let precondition = printExpression(this.precondition)
        let postcondition = printExpression(this.postcondition);
        postcondition = removeDoubleSpaces(postcondition);
        let newPostcondition = joinAndNot(precondition, condition);
        newPostcondition = removeDoubleSpaces(newPostcondition);

        if (postcondition !== newPostcondition) {
            return await this.consequenceOfLoop();
        }

        let newPrecondition = "{ " + joinAnd(precondition, condition) + " } ";
        let program = printStatement(this.program.loopStatement);
        let result = newPrecondition + " " + program + " { " + precondition + " } ";
        result = removeDoubleSpaces(result)

        let node = this.makeNode(RULES.loop);
        node.premises = [await this.prove(result)]
        return node;
    }

    async consequenceOfPrecondition() {
        let precondition = printExpression(this.precondition)
        let newPrecondition = this.weakestPrecondition(this.program)
        let result = "{ " + newPrecondition + " } " + printStatement(this.program) + " { " + printExpression(this.postcondition) + " } ";
        result = removeDoubleSpaces(result);

        let node = this.makeNode(RULES.consequence);
        node.leftImplication = await this.makeImplication(precondition, newPrecondition, false);
        node.premises = [await this.prove(result)]
        return node;
    }

    async consequenceOfLoop() {
        let precondition = printExpression(this.precondition)
        let postcondition = printExpression(this.postcondition)
        let invariant = removeDoubleSpaces(this.invariant + " ")
        let invariantAndNotCondition = removeDoubleSpaces(joinAndNot(invariant, printExpression(this.program.condition)))
        let result = "{ " + invariant + " } " + removeDoubleSpaces(this.texts.program) + " { " + invariantAndNotCondition + " } ";
        result = removeDoubleSpaces(result);

        let node = this.makeNode(RULES.consequence);

        if (invariant !== removeDoubleSpaces(precondition)) {
            node.leftImplication = await this.makeImplication(precondition, invariant, true);
        }

        if (invariantAndNotCondition !== removeDoubleSpaces(postcondition)) {
            node.rightImplication = await this.makeImplication(invariantAndNotCondition, postcondition, true);
        }

        node.premises = [await this.prove(result)]
        return node;
    }
}
