import React, { useMemo, useState } from "react";
import ProofTree from "../proof/ProofTree.jsx";
import { makeNaturalView } from "./naturalView.jsx";
import { ruledIds } from "../../logic/deduction/proofTree.js";
import { hypothesesOf } from "../../logic/natural/playground.js";
import { math } from "../proof/mathText.jsx";
import { MAX_DEPTH } from "../../logic/natural/search.js";
import { getTexts } from "../../translations";
import Icon from "../Icon.jsx";

function revealedPart(node, shown) {
    if (!shown.has(node.id)) {
        return { ...node, rule: null, given: null, letters: [], closedBy: null, premises: [] };
    }
    return { ...node, premises: node.premises.map((premise) => revealedPart(premise, shown)) };
}

function Notes({ proof, part, title }) {
    const all = hypothesesOf(proof);
    if (all.length === 0) {
        return null;
    }
    const seen = new Set(hypothesesOf(part).map((one) => one.letter));
    const later = (shown) => (shown ? "" : " natural-note-later");
    return (
        <div className="natural-notes">
            <div className="natural-hypotheses">
                <p className={"natural-note-title" + later(seen.size > 0)}>{title}</p>
                {all.map((one) => (
                    <p key={one.letter} className={"natural-note-formula" + later(seen.has(one.letter))}>{math(`${one.letter} = [ ${one.text} ]`)}</p>
                ))}
            </div>
        </div>
    );
}


const NaturalShow = ({ result, whole, slovak, hidden }) => {
    const t = getTexts(slovak);
    const [revealed, setRevealed] = useState([]);
    const view = useMemo(() => makeNaturalView({ texts: t }), [t]);

    if (result.outcome !== "proved") {
        const sentence = {
            notProvable: t.naturalNotProvable,
            notFound: t.naturalNotFound(MAX_DEPTH),
            notPropositional: t.naturalNotPropositional,
        }[result.outcome];
        return (
            <div className="natural-show" hidden={hidden}>
                <p className="wrong-input proof-message natural-outcome">{sentence}</p>
            </div>
        );
    }

    const proof = result.proof;
    const shown = whole ? proof.order : revealed;
    const part = { root: revealedPart(proof.root, new Set(shown)), lastId: proof.lastId };
    const done = shown.length === proof.order.length;

    function next() {
        const nextId = proof.order.find((id) => !revealed.includes(id));
        if (nextId !== undefined) {
            setRevealed([...revealed, nextId]);
        }
    }

    return (
        <div className="natural-show" hidden={hidden}>
            <div className="proof-controls deduction-controls proof-actions">
                {!whole &&
                    <div className="steping proof-steps">
                        <button className="button-default proof-previous" onClick={() => setRevealed(revealed.slice(0, -1))}><Icon name="left" />{t.previous}</button>
                        <button className="button-default primary proof-next" onClick={next}>{t.next}<Icon name="right" /></button>
                        <button className="button-default bsave proof-restart" onClick={() => setRevealed([])}>{t.startAgain}</button>
                    </div>}
                <div className="proof-messages">
                    {done && <p className="wrong-input proof-message proof-solved">{t.proofDone}</p>}
                </div>
            </div>

            <div className="playground-notes"><Notes proof={proof} part={part} title={t.naturalHypotheses} /></div>

            <ProofTree proof={{ root: part.root, order: [] }} view={view} revealed={ruledIds(part)} slovak={slovak}
                focusNode={whole ? undefined : revealed[revealed.length - 1]} />
        </div>
    );
};

export default NaturalShow;
