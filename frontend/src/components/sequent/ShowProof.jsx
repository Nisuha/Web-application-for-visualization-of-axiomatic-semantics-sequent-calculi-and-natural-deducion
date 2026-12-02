import React, { useState } from "react";
import ProofTree from "../proof/ProofTree.jsx";
import { sequentView } from "./sequentView.jsx";
import { getTexts } from "../../translations";
import { MAX_DEPTH } from "../../logic/sequent/search.js";
import Icon from "../Icon.jsx";


const ShowProof = ({ result, whole, slovak, hidden }) => {
    const t = getTexts(slovak);
    const [revealed, setRevealed] = useState([]);

    if (result.outcome !== "proved") {
        return (
            <div className="sequent-show" hidden={hidden}>
                <p className="wrong-input proof-message sequent-outcome">
                    {result.outcome === "notProvable" ? t.sequentNotProvable : t.sequentNotFound(MAX_DEPTH)}
                </p>
            </div>
        );
    }

    const proof = result.proof;
    const done = whole || revealed.length === proof.order.length;

    function next() {
        const nextId = proof.order.find((id) => !revealed.includes(id));
        if (nextId !== undefined) {
            setRevealed([...revealed, nextId]);
        }
    }

    return (
        <div className="sequent-show" hidden={hidden}>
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

            <ProofTree proof={proof} view={sequentView} revealed={whole ? proof.order : revealed} slovak={slovak}
                focusNode={whole ? undefined : revealed[revealed.length - 1]} />
        </div>
    );
};

export default ShowProof;
