import { conditionToProverSyntax } from "./parser.js";
import { removeDoubleSpaces } from "./printer.js";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

export function implicationForProver(implication) {
    let sides = implication.split("=>")
    sides[0] = conditionToProverSyntax(sides[0])
    sides[1] = conditionToProverSyntax(sides[1])
    return removeDoubleSpaces(sides.join(' => '))
}

async function ask(path, userInput) {
    const response = await fetch(BACKEND_URL + path, {
        method: "POST",
        body: JSON.stringify({ userInput }),
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        }
    })
    return await response.json();
}

export async function verify(exprToVerify) {
    return (await ask("/solve", exprToVerify)).result
}

export async function sameMeaning(first, second) {
    const answer = await ask("/equivalent", conditionToProverSyntax(first) + " <=> " + conditionToProverSyntax(second))
    return answer.result === "unsat" ? { same: true } : { same: false, values: answer.values || {} }
}

export async function counterexample(from, to) {
    return (await sameMeaning("( " + from + " ) and ( " + to + " )", from)).values || {}
}
