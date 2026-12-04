import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../proof/ProofTree.css";
import "./FalseImplications.css";
import { ImplicationFormula } from "./hoareView.jsx";
import { getTexts } from "../../translations";


const FalseImplications = ({ implications, slovak }) => {
    const t = getTexts(slovak);
    const content = JSON.stringify(implications);
    const [openFor, setOpenFor] = useState(null);
    const open = openFor === content;
    const shut = () => setOpenFor(null);

    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const onKey = (event) => event.key === "Escape" && setOpenFor(null);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    if (implications.length === 0) {
        return null;
    }

    return (
        <>
            <button type="button" className="false-implications-open" onClick={() => setOpenFor(content)}>{t.falseImplicationsShow}</button>
            {open && createPortal(
                <div className="false-implications-backdrop" onMouseDown={(event) => event.target === event.currentTarget && shut()}>
                    <div className="false-implications-window" role="dialog" aria-modal="true" aria-labelledby="false-implications-title">
                        <div className="false-implications-head">
                            <h2 id="false-implications-title" className="false-implications-title">{t.falseImplicationsTitle}</h2>
                            <button type="button" className="false-implications-close" title={t.falseImplicationsClose}
                                aria-label={t.falseImplicationsClose} onClick={shut}>×</button>
                        </div>
                        <ol className="false-implications-list">
                            {implications.map((implication, index) => {
                                const values = implication.values === undefined ? null : Object.entries(implication.values);
                                return (
                                    <li key={index} className="false-implication-item">
                                        <div className="false-implication-formula pt-formula"><ImplicationFormula implication={implication} /></div>
                                        {values !== null && values.length === 0 &&
                                            <p className="false-implication-note">{t.counterexampleNoVariables}</p>}
                                        {values !== null && values.length > 0 &&
                                            <>
                                                <p className="false-implication-note">{t.counterexample}</p>
                                                <ul className="false-implication-values">
                                                    {values.map(([name, value]) => <li key={name}>{name} = {value}</li>)}
                                                </ul>
                                            </>}
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default FalseImplications;
