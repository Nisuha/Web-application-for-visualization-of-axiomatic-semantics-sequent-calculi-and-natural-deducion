import { printFormula, printTerm } from "../deduction/printer.js";
import { parseSequent, parseTerm } from "../deduction/parser.js";
import { substitute, unusedVariable, termsOf } from "../deduction/formulas.js";
import { applyRule, formulasOf } from "./rules.js";

export const MAX_DEPTH = 25;
export const MAX_STEPS = 20000;
export const MAX_TIME = 2000;
export const MAX_BRANCH = 200;

const NOT_PROVABLE = "notProvable";
const NOT_FOUND = "notFound";

const TWO_SIDED = ["and", "or", "implies"];

function usesFunction(formula) {
    const inTerm = (term) => term.args.length > 0;
    if (formula.type === "atom") {
        return formula.args.some(inTerm);
    }
    if (formula.type === "not" || formula.type === "forall" || formula.type === "exists") {
        return usesFunction(formula.body);
    }
    if (TWO_SIDED.includes(formula.type)) {
        return usesFunction(formula.left) || usesFunction(formula.right);
    }
    return false;
}

function replaceAt(list, index, ...items) {
    return [...list.slice(0, index), ...items, ...list.slice(index + 1)];
}

function plain(state) {
    return { left: state.left.map((one) => one.formula), right: state.right.map((one) => one.formula) };
}

class Finder {

    constructor(sequent) {
        this.lastId = 0;
        this.steps = 0;
        this.started = Date.now();
        this.hasFunctions = [...sequent.left, ...sequent.right].some(usesFunction);
        this.start = {
            left: sequent.left.map((formula) => this.keep(formula)),
            right: sequent.right.map((formula) => this.keep(formula)),
            done: new Set(),
        };
    }

    keep(formula) {
        this.lastId++;
        return { id: this.lastId, formula, text: printFormula(formula) };
    }

    prove(state, depth) {
        this.steps++;
        if (this.steps > MAX_STEPS || depth > MAX_BRANCH || Date.now() - this.started > MAX_TIME) {
            throw NOT_FOUND;
        }
        return this.close(state)
            || this.takeApart(state, depth, "simple")
            || this.takeApart(state, depth, "branching")
            || this.takeApart(state, depth, "both")
            || this.instantiate(state, depth);
    }

    close(state) {
        for (let one of state.left) {
            if (one.formula.type === "bottom") {
                return { kind: "bottomL", principal: one.id, produced: [], premises: [] };
            }
        }
        for (let one of state.right) {
            if (one.formula.type === "top") {
                return { kind: "topR", principal: one.id, produced: [], premises: [] };
            }
        }
        for (let left of state.left) {
            for (let right of state.right) {
                if (left.text === right.text) {
                    return { kind: "id", principal: left.id, other: right.id, produced: [], premises: [] };
                }
            }
        }
        return null;
    }

    takeApart(state, depth, way) {
        for (let side of ["right", "left"]) {
            for (let index = 0; index < state[side].length; index++) {
                let step = way === "branching"
                    ? this.twoPremises(state, side, index, depth)
                    : this.onePremise(state, side, index, depth, way === "both");
                if (step) {
                    return step;
                }
            }
        }
        return null;
    }

    onePremise(state, side, index, depth, both) {
        let one = state[side][index];
        let formula = one.formula;
        let otherSide = side === "left" ? "right" : "left";
        const go = (kind, produced, next, term = null) => ({
            kind, principal: one.id, produced, term, premises: [this.prove({ ...next, done: state.done }, depth + 1)],
        });
        const inPlace = (...items) => ({ ...state, [side]: replaceAt(state[side], index, ...items) });

        if ((formula.type === "top" && side === "left") || (formula.type === "bottom" && side === "right")) {
            return this.prove({ ...inPlace(), done: state.done }, depth);
        }
        if (formula.type === "not") {
            let body = this.keep(formula.body);
            return go(side === "left" ? "notL" : "notR", [body],
                { [side]: replaceAt(state[side], index), [otherSide]: [...state[otherSide], body] });
        }
        if ((formula.type === "and" && side === "left") || (formula.type === "or" && side === "right")) {
            if (!both) {
                return null;
            }
            let first = this.keep(formula.left);
            let second = this.keep(formula.right);
            return go(side === "left" ? "andL" : "orR", [first, second], inPlace(first, second));
        }
        if (both) {
            return null;
        }
        if (formula.type === "implies" && side === "right") {
            let from = this.keep(formula.left);
            let to = this.keep(formula.right);
            return go("impliesR", [from, to], { left: [...state.left, from], right: replaceAt(state.right, index, to) });
        }
        if ((formula.type === "forall" && side === "right") || (formula.type === "exists" && side === "left")) {
            let variable = unusedVariable(formulasOf(plain(state)));
            let term = { type: "term", name: variable, args: [] };
            let instance = this.keep(substitute(formula.body, formula.variable, term));
            return go(side === "right" ? "forallR" : "existsL", [instance], inPlace(instance), term);
        }
        return null;
    }

    twoPremises(state, side, index, depth) {
        let one = state[side][index];
        let formula = one.formula;
        const go = (kind, first, firstState, second, secondState) => ({
            kind, principal: one.id, produced: [first, second], term: null,
            premises: [
                this.prove({ ...firstState, done: new Set(state.done) }, depth + 1),
                this.prove({ ...secondState, done: new Set(state.done) }, depth + 1),
            ],
        });
        const inPlace = (item) => ({ ...state, [side]: replaceAt(state[side], index, item) });

        if ((formula.type === "and" && side === "right") || (formula.type === "or" && side === "left")) {
            let first = this.keep(formula.left);
            let second = this.keep(formula.right);
            return go(side === "right" ? "andR" : "orL", first, inPlace(first), second, inPlace(second));
        }
        if (formula.type === "implies" && side === "left") {
            let from = this.keep(formula.left);
            let to = this.keep(formula.right);
            return go("impliesL",
                from, { left: replaceAt(state.left, index), right: [...state.right, from] },
                to, inPlace(to));
        }
        return null;
    }

    instantiate(state, depth) {
        let quantified = [
            ...state.left.filter((one) => one.formula.type === "forall").map((one) => ["left", one]),
            ...state.right.filter((one) => one.formula.type === "exists").map((one) => ["right", one]),
        ];
        if (quantified.length === 0) {
            throw NOT_PROVABLE;
        }
        let terms = termsOf(formulasOf(plain(state)));
        if (terms.length === 0) {
            terms = [{ type: "term", name: unusedVariable(formulasOf(plain(state))), args: [] }];
        }

        for (let term of terms) {
            for (let [side, one] of quantified) {
                let key = one.id + " " + printTerm(term);
                if (state.done.has(key)) {
                    continue;
                }
                state.done.add(key);
                let instance = this.keep(substitute(one.formula.body, one.formula.variable, term));
                if (state[side].some((other) => other.text === instance.text)) {
                    continue;
                }
                return {
                    kind: side === "left" ? "forallL" : "existsR", principal: one.id, produced: [instance], term,
                    premises: [this.prove({ ...state, [side]: [...state[side], instance] }, depth + 1)],
                };
            }
        }

        throw this.hasFunctions ? NOT_FOUND : NOT_PROVABLE;
    }
}

function needs(step) {
    if (step.premises.length === 0) {
        step.needed = new Set(step.kind === "id" ? [step.principal, step.other] : [step.principal]);
        return step.needed;
    }

    let fromPremises = new Set();
    for (let index = 0; index < step.premises.length; index++) {
        let needed = needs(step.premises[index]);
        let produced = step.premises.length === 1 ? step.produced : [step.produced[index]];
        if (!produced.some((one) => needed.has(one.id))) {
            step.skip = index;
            step.needed = needed;
            return needed;
        }
        needed.forEach((id) => {
            if (!step.produced.some((one) => one.id === id)) {
                fromPremises.add(id);
            }
        });
    }
    step.again = fromPremises.has(step.principal);
    step.used = step.produced.map((one) => step.premises.some((premise) => premise.needed.has(one.id)));
    fromPremises.add(step.principal);
    step.needed = fromPremises;
    return fromPremises;
}

class Writer {

    constructor() {
        this.lastId = 0;
        this.order = [];
    }

    node(state, rule, side, index, term, premises) {
        this.lastId++;
        this.order.push(this.lastId);
        let node = {
            id: this.lastId,
            left: state.left.map((one) => one.text),
            right: state.right.map((one) => one.text),
            rule,
            target: { side, index },
            term: term === null ? null : printTerm(term),
            premises: [],
        };
        node.premises = premises.map((make) => make());
        return node;
    }

    write(step, state) {
        if (step.skip !== undefined) {
            return this.write(step.premises[step.skip], state);
        }

        const where = (side) => state[side].findIndex((one) => one.id === step.principal);
        const above = (index, next) => () => this.write(step.premises[index], next);
        const inPlace = (side, index, ...items) => ({ ...state, [side]: replaceAt(state[side], index, ...items) });
        let [first, second] = step.produced;

        switch (step.kind) {
            case "id":
            case "bottomL":
                return this.node(state, step.kind, "left", where("left"), null, []);
            case "topR":
                return this.node(state, "topR", "right", where("right"), null, []);

            case "notL": {
                let index = where("left");
                return this.node(state, "notL", "left", index, null,
                    [above(0, { left: replaceAt(state.left, index), right: [...state.right, first] })]);
            }
            case "notR": {
                let index = where("right");
                return this.node(state, "notR", "right", index, null,
                    [above(0, { left: [...state.left, first], right: replaceAt(state.right, index) })]);
            }

            case "andL":
            case "orR": {
                let side = step.kind === "andL" ? "left" : "right";
                let [one, two, copy] = step.kind === "andL" ? ["andL1", "andL2", "cl"] : ["orR1", "orR2", "cr"];
                let index = where(side);
                let principal = state[side][index];
                if (step.used[0] && step.used[1]) {
                    let copied = inPlace(side, index, principal, principal);
                    let half = { ...state, [side]: replaceAt(state[side], index, first, principal) };
                    return this.node(state, copy, side, index, null, [
                        () => this.node(copied, one, side, index, null, [
                            () => this.node(half, two, side, index + 1, null, [above(0, inPlace(side, index, first, second))]),
                        ]),
                    ]);
                }
                return step.used[0]
                    ? this.node(state, one, side, index, null, [above(0, inPlace(side, index, first))])
                    : this.node(state, two, side, index, null, [above(0, inPlace(side, index, second))]);
            }

            case "andR":
            case "orL": {
                let side = step.kind === "andR" ? "right" : "left";
                let index = where(side);
                return this.node(state, step.kind, side, index, null,
                    [above(0, inPlace(side, index, first)), above(1, inPlace(side, index, second))]);
            }

            case "impliesR": {
                let index = where("right");
                return this.node(state, "impliesR", "right", index, null,
                    [above(0, { left: [...state.left, first], right: replaceAt(state.right, index, second) })]);
            }
            case "impliesL": {
                let index = where("left");
                return this.node(state, "impliesL", "left", index, null, [
                    above(0, { left: replaceAt(state.left, index), right: [...state.right, first] }),
                    above(1, inPlace("left", index, second)),
                ]);
            }

            case "forallR":
            case "existsL": {
                let side = step.kind === "forallR" ? "right" : "left";
                let index = where(side);
                return this.node(state, step.kind, side, index, step.term, [above(0, inPlace(side, index, first))]);
            }

            case "forallL":
            case "existsR": {
                let side = step.kind === "forallL" ? "left" : "right";
                let index = where(side);
                let principal = state[side][index];
                if (!step.again) {
                    return this.node(state, step.kind, side, index, step.term, [above(0, inPlace(side, index, first))]);
                }
                let copied = inPlace(side, index, principal, principal);
                return this.node(state, side === "left" ? "cl" : "cr", side, index, null, [
                    () => this.node(copied, step.kind, side, index, step.term, [above(0, inPlace(side, index, first, principal))]),
                ]);
            }

            default:
                throw new Error("unknown step: " + step.kind);
        }
    }
}

export function depthOf(node) {
    return 1 + Math.max(0, ...node.premises.map(depthOf));
}

export function firstWrongStep(proof) {
    const text = (sequent) => JSON.stringify([sequent.left.map(printFormula), sequent.right.map(printFormula)]);
    const check = (node) => {
        let sequent = parseSequent(node.left.join(", ") + " ⊢ " + node.right.join(", "));
        let premises;
        try {
            premises = applyRule(sequent, node.rule, node.target, node.term === null ? {} : { term: parseTerm(node.term) });
        } catch (error) {
            return node.id;
        }
        if (premises.length !== node.premises.length
            || premises.some((premise, index) => text(premise) !== JSON.stringify([node.premises[index].left, node.premises[index].right]))) {
            return node.id;
        }
        for (let premise of node.premises) {
            let wrong = check(premise);
            if (wrong !== null) {
                return wrong;
            }
        }
        return null;
    };
    return check(proof.root);
}

export function findProof(sequent) {
    let finder = new Finder(sequent);
    let steps;
    try {
        steps = finder.prove(finder.start, 0);
    } catch (reason) {
        if (reason === NOT_PROVABLE || reason === NOT_FOUND) {
            return { outcome: reason };
        }
        throw reason;
    }

    needs(steps);
    let writer = new Writer();
    let root = writer.write(steps, { left: finder.start.left, right: finder.start.right });
    let proof = { root, order: writer.order };

    if (depthOf(root) > MAX_DEPTH || firstWrongStep(proof) !== null) {
        return { outcome: NOT_FOUND };
    }
    return { outcome: "proved", proof };
}
