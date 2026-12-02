import React from "react";
import { tokenize } from "../../logic/deduction/tokens.js";
import { ruleNamed } from "../../logic/natural/rules.js";

const Pieces = ({ text }) => (
    <>
        {tokenize(text).map((piece, index) => (
            <span key={index} className={"pt-piece pt-" + piece.kind}>{piece.text}</span>
        ))}
    </>
);


const Letters = ({ letters }) => (letters.length === 0 ? null : <sup className="pt-letters">{letters.join(", ")}</sup>);


export function makeNaturalView({ onFormulaClick, onRemoveRule, texts } = {}) {

    const remove = (node) => onRemoveRule &&
        <button className="pt-remove" title={texts.removeRule} aria-label={texts.removeRule} onClick={() => onRemoveRule(node)}>×</button>;

    const formula = (node) => {
        if (onFormulaClick && node.rule === null) {
            const choose = (event) => {
                event.stopPropagation();
                onFormulaClick(node, null, event.currentTarget);
            };
            return (
                <span className="pt-natural-formula pt-clickable" data-text={node.text} role="button" tabIndex={0}
                    onClick={choose} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && choose(event)}><Pieces text={node.text} /></span>
            );
        }
        return <span className="pt-natural-formula" data-text={node.text}><Pieces text={node.text} /></span>;
    };

    return {
        leaf: (node) => node.rule === "hypothesis",
        conclusion: (node) => (node.rule === "hypothesis"
            ? <>
                <span className="pt-piece pt-bracket">[</span>{formula(node)}<span className="pt-piece pt-bracket">]</span>
                <Letters letters={node.closedBy === null ? [] : [node.closedBy]} />
                {remove(node)}
            </>
            : formula(node)),
        label: (node) => (
            <span className="pt-label">
                {ruleNamed(node.rule).label}
                <Letters letters={node.letters} />
                {remove(node)}
            </span>
        ),
    };
}
