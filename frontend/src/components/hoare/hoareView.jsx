import React from "react";
import { tokenize } from "../../logic/hoare/tokens.js";
import { RULES, RULE_NUMBERS, tripleText } from "../../logic/hoare/proofTree.js";

const Formula = ({ text }) => (
    <>
        {tokenize(text).map((piece, index) => (
            <span key={index} className={"pt-piece pt-" + piece.kind}>{piece.text}</span>
        ))}
    </>
);

const Implication = ({ implication }) => (
    <div className={"pt-formula pt-implication" + (implication.holds ? "" : " pt-false")}>
        <Formula text={"( " + implication.from + " )"} />
        <span className="pt-piece pt-relation">⇒</span>
        <Formula text={"( " + implication.to + " )"} />
    </div>
);

const RuleLabel = ({ node, children }) => {
    if (node.rule !== RULES.consequence) {
        return <span className="pt-label">{RULE_NUMBERS[node.rule]}<sub className="pt-italic">AS</sub>{children}</span>;
    }
    let side = "";
    if (node.leftImplication !== null && node.rightImplication === null) {
        side = "L";
    }
    if (node.leftImplication === null) {
        side = "R";
    }
    return (
        <span className="pt-label pt-italic">
            {side !== "" && <span className="pt-piece">{side}</span>}
            <span className="pt-piece">CONSEQ</span>
            {children}
        </span>
    );
};

// What ProofTree draws for a node 
export const hoareView = {
    conclusion: (node) => <Formula text={tripleText(node)} />,
    label: (node) => <RuleLabel node={node} />,
    before: (node) => node.leftImplication !== null && <Implication implication={node.leftImplication} />,
    after: (node) => node.rightImplication !== null && <Implication implication={node.rightImplication} />,
};

export function makeHoarePlaygroundView({ onTripleClick, onRemoveRule, texts }) {
    const triple = (node) => {
        if (node.rule !== null) {
            return <Formula text={tripleText(node)} />;
        }
        const choose = (event) => {
            event.stopPropagation();
            onTripleClick(node, event.currentTarget);
        };
        return (
            <span className="pt-hoare-triple pt-clickable" role="button" tabIndex={0} onClick={choose}
                onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && choose(event)}><Formula text={tripleText(node)} /></span>
        );
    };
    return {
        ...hoareView,
        conclusion: triple,
        label: (node) => (
            <RuleLabel node={node}>
                <button className="pt-remove" title={texts.removeRule} aria-label={texts.removeRule} onClick={() => onRemoveRule(node)}>×</button>
            </RuleLabel>
        ),
    };
}
