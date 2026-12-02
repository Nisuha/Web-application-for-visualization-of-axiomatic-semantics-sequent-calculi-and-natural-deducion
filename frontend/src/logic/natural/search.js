import { printFormula } from "../deduction/printer.js";
import { nodeWithId } from "../deduction/proofTree.js";
import { startTree, applyAt } from "./playground.js";

export const MAX_DEPTH = 25;
export const MAX_STEPS = 20000;
export const MAX_TIME = 2000;
const MAX_SIZE = 80;
const FIRST_PART = 0.6;

const key = printFormula;
const BOTTOM = { type: "bottom" };
const not = (body) => ({ type: "not", body });

export function isPropositional(input) {
    const plain = (formula) => {
        switch (formula.type) {
            case "atom":
                return formula.args.length === 0;
            case "not":
                return plain(formula.body);
            case "and":
            case "or":
            case "implies":
                return plain(formula.left) && plain(formula.right);
            case "top":
            case "bottom":
                return true;
            default:
                return false;
        }
    };
    return [...input.premises, input.goal].every(plain);
}

function atomsOf(formula, found) {
    switch (formula.type) {
        case "atom":
            found.add(formula.name);
            break;
        case "not":
            atomsOf(formula.body, found);
            break;
        case "and":
        case "or":
        case "implies":
            atomsOf(formula.left, found);
            atomsOf(formula.right, found);
            break;
        default:
    }
    return found;
}

function truth(formula, values) {
    switch (formula.type) {
        case "atom":
            return values[formula.name];
        case "not":
            return !truth(formula.body, values);
        case "and":
            return truth(formula.left, values) && truth(formula.right, values);
        case "or":
            return truth(formula.left, values) || truth(formula.right, values);
        case "implies":
            return !truth(formula.left, values) || truth(formula.right, values);
        case "top":
            return true;
        default:
            return false;
    }
}

function isValid(input) {
    let atoms = [...atomsOf(input.goal, new Set(input.premises.flatMap((one) => [...atomsOf(one, new Set())])))];
    for (let row = 0; row < 2 ** atoms.length; row++) {
        let values = {};
        atoms.forEach((atom, index) => { values[atom] = Boolean(row & (1 << index)); });
        if (input.premises.every((one) => truth(one, values)) && !truth(input.goal, values)) {
            return false;
        }
    }
    return true;
}

function eliminable(context) {
    let found = new Map();
    const collect = (formula) => {
        if (found.has(key(formula))) {
            return;
        }
        found.set(key(formula), formula);
        if (formula.type === "and") {
            collect(formula.left);
            collect(formula.right);
        } else if (formula.type === "implies") {
            collect(formula.right);
        }
    };
    context.forEach(collect);
    return [...found.values()];
}

class Limit extends Error {}

class Search {

    constructor(allowRaa, maxSteps, deadline) {
        this.allowRaa = allowRaa;
        this.maxSteps = maxSteps;
        this.deadline = deadline;
        this.steps = 0;
        this.memo = new Map();
    }

    tick() {
        this.steps++;
        if (this.steps > this.maxSteps || (this.steps % 64 === 0 && Date.now() > this.deadline)) {
            throw new Limit();
        }
    }

    shortest(goal, context, budget) {
        this.tick();
        if (budget < 1) {
            return null;
        }
        let contextKeys = [...new Set(context.map(key))].sort();
        let memoKey = key(goal) + "|" + contextKeys.join(";");
        let known = this.memo.get(memoKey);
        if (known !== undefined) {
            if (known.size !== undefined) {
                return known.size <= budget ? known : null;
            }
            if (known.failed >= budget) {
                return null;
            }
        }
        let best = this.tryRules(goal, context, contextKeys, budget);
        if (best !== null) {
            this.memo.set(memoKey, best);
        } else {
            this.memo.set(memoKey, { failed: Math.max(budget, known ? known.failed : 0) });
        }
        return best;
    }

    tryRules(goal, context, contextKeys, budget) {
        const goalKey = key(goal);
        if (contextKeys.includes(goalKey)) {
            return { size: 1, proof: { rule: "hypothesis", given: null, premises: [] } };
        }
        let best = null;
        const consider = (rule, given, subgoals) => {
            let limit = best === null ? budget : Math.min(budget, best.size - 1);
            let room = limit - 1;
            if (room < subgoals.length) {
                return;
            }
            let used = 0;
            let parts = [];
            for (let index = 0; index < subgoals.length; index++) {
                let reserve = subgoals.length - index - 1;
                let found = this.shortest(subgoals[index].goal, [...context, ...(subgoals[index].adds || [])], room - used - reserve);
                if (found === null) {
                    return;
                }
                used += found.size;
                parts.push(found.proof);
            }
            best = { size: 1 + used, proof: { rule, given, premises: parts } };
        };

        switch (goal.type) {
            case "top":
                consider("topI", null, []);
                break;
            case "and":
                consider("andI", null, [{ goal: goal.left }, { goal: goal.right }]);
                break;
            case "or":
                consider("orI1", null, [{ goal: goal.left }]);
                consider("orI2", null, [{ goal: goal.right }]);
                break;
            case "implies":
                consider("impliesI", null, [{ goal: goal.right, adds: [goal.left] }]);
                break;
            case "not":
                consider("notI", null, [{ goal: BOTTOM, adds: [goal.body] }]);
                break;
            default:
        }

        let majors = eliminable(context);
        for (let formula of majors) {
            if (formula.type === "implies" && key(formula.right) === goalKey) {
                consider("impliesE", formula.left, [{ goal: formula.left }, { goal: formula }]);
            }
            if (formula.type === "and" && key(formula.left) === goalKey) {
                consider("andE1", formula.right, [{ goal: formula }]);
            }
            if (formula.type === "and" && key(formula.right) === goalKey) {
                consider("andE2", formula.left, [{ goal: formula }]);
            }
            if (goal.type === "bottom" && formula.type === "not") {
                consider("notE", formula.body, [{ goal: formula.body }, { goal: formula }]);
            }
        }
        for (let formula of majors) {
            if (formula.type === "or") {
                consider("orE", formula, [{ goal: formula }, { goal, adds: [formula.left] }, { goal, adds: [formula.right] }]);
            }
        }
        if (goal.type !== "bottom") {
            consider("bottomE1", null, [{ goal: BOTTOM }]);
            if (this.allowRaa && !contextKeys.includes(key(not(goal)))) {
                consider("bottomE2", null, [{ goal: BOTTOM, adds: [not(goal)] }]);
            }
        }
        return best;
    }

    find(goal, context) {
        for (let budget = 1; budget <= MAX_SIZE; budget++) {
            let found = this.shortest(goal, context, budget);
            if (found !== null) {
                return found.proof;
            }
        }
        return null;
    }
}

function build(input, found) {
    let order = [];
    const apply = (tree, nodeId, proof) => {
        tree = applyAt(tree, nodeId, proof.rule, proof.given ? { formula: proof.given } : {});
        order.push(nodeId);
        let premises = nodeWithId(tree, nodeId).premises;
        proof.premises.forEach((part, index) => {
            tree = apply(tree, premises[index].id, part);
        });
        return tree;
    };
    let tree = apply(startTree(input), 1, found);
    return { root: tree.root, lastId: tree.lastId, order };
}

const depthOf = (node) => (node.premises.length === 0 ? 1 : 1 + Math.max(...node.premises.map(depthOf)));

export function findNaturalProof(input, { maxDepth = MAX_DEPTH, maxSteps = MAX_STEPS, maxTime = MAX_TIME } = {}) {
    if (!isPropositional(input)) {
        return { outcome: "notPropositional" };
    }
    if (!isValid(input)) {
        return { outcome: "notProvable" };
    }
    let start = Date.now();
    let found = null;
    for (let [allowRaa, share] of [[false, FIRST_PART], [true, 1]]) {
        let search = new Search(allowRaa, Math.floor(maxSteps * (allowRaa ? 1 - FIRST_PART : FIRST_PART)),
            start + maxTime * share);
        try {
            found = search.find(input.goal, input.premises);
        } catch (error) {
            if (!(error instanceof Limit)) {
                throw error;
            }
        }
        if (found !== null) {
            break;
        }
    }
    if (found === null) {
        return { outcome: "notFound" };
    }
    let proof = build(input, found);
    if (depthOf(proof.root) > maxDepth) {
        return { outcome: "notFound" };
    }
    return { outcome: "proved", proof };
}
