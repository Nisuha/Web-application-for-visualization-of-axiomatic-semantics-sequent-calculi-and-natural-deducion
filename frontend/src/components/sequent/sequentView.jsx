import React from "react";
import { tokenize } from "../../logic/deduction/tokens.js";
import { ruleNamed } from "../../logic/sequent/rules.js";

const Pieces = ({ text }) => (
    <>
        {tokenize(text).map((piece, index) => (
            <span key={index} className={"pt-piece pt-" + piece.kind}>{piece.text}</span>
        ))}
    </>
);


const CHECK_MARKS = {
    proved: ["✓", "pt-check-proved"],
    notProvable: ["✗", "pt-check-not"],
    notFound: ["?", "pt-check-unknown"],
};


export function makeSequentView({ onFormulaClick, onRemoveRule, checked, texts } = {}) {

    const side = (node, name) => node[name].map((text, index) => {
        let clickable = onFormulaClick && node.rule === null;
        const choose = (event) => {
            event.stopPropagation();
            onFormulaClick(node, { side: name, index }, event.currentTarget);
        };
        return (
            <React.Fragment key={index}>
                {index > 0 && <span className="pt-piece pt-punctuation">,</span>}
                {clickable
                    ? <span className="pt-sequent-formula pt-clickable" data-side={name} data-index={index} role="button" tabIndex={0}
                        onClick={choose} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && choose(event)}><Pieces text={text} /></span>
                    : <span className="pt-sequent-formula" data-side={name} data-index={index}><Pieces text={text} /></span>}
            </React.Fragment>
        );
    });

    const mark = (node) => {
        if (!checked || checked[node.id] === undefined) {
            return null;
        }
        let [sign, className] = CHECK_MARKS[checked[node.id]];
        return <span className={"pt-check " + className} title={texts.checkTitle[checked[node.id]]}>{sign}</span>;
    };

    return {
        conclusion: (node) => (
            <>
                {side(node, "left")}
                <span className="pt-piece pt-relation">⊢</span>
                {side(node, "right")}
                {mark(node)}
            </>
        ),
        label: (node) => (
            <span className="pt-label">
                {ruleNamed(node.rule).label}
                {onRemoveRule &&
                    <button className="pt-remove" title={texts.removeRule} aria-label={texts.removeRule} onClick={() => onRemoveRule(node)}>×</button>}
            </span>
        ),
    };
}

export const sequentView = makeSequentView();
