import React, { useMemo, useRef, useState } from "react";
import "../proof/ProofPanel.css";
import "../deduction/Deduction.css";
import "./SequentPanel.css";
import ShowProof from "./ShowProof.jsx";
import Playground from "../deduction/Playground.jsx";
import SaveMenu from "../proof/SaveMenu.jsx";
import { sequentCalculus } from "./sequentCalculus.js";
import { findProof } from "../../logic/sequent/search.js";
import { proofToLatex } from "../../logic/sequent/latex.js";
import { getTexts } from "../../translations";


const STEPPING = "step";
const WHOLE = "whole";
const PLAYGROUND = "playground";


const SequentPanel = ({ input, slovak, hidden }) => {
    const t = getTexts(slovak);
    const panel = useRef(null);
    const result = useMemo(() => findProof(input), [input]);
    const [mode, setMode] = useState(STEPPING);
    const [playgroundOpened, setPlaygroundOpened] = useState(false);
    const playgroundTree = useRef(null);

    function changeMode(newMode) {
        setMode(newMode);
        if (newMode === PLAYGROUND) {
            setPlaygroundOpened(true);
        }
    }

    const modeButton = (id, name, label) => (
        <button id={id} className={"showTree-Buttons" + (mode === name ? " showTree-Buttons-clicked" : "")} onClick={() => changeMode(name)}>{label}</button>
    );

    const proved = result.outcome === "proved";

    return (
        <div hidden={hidden} ref={panel}>
            <div className="proof-controls deduction-controls sequent-controls">
                <div className="upper-options proof-toolbar">
                    <div className="showTree showTree-three">
                        {modeButton("SequentSteps", STEPPING, t.stepByStep)}
                        {modeButton("SequentWhole", WHOLE, t.wholeProof)}
                        {modeButton("SequentPlayground", PLAYGROUND, t.modePlayground)}
                    </div>
                    {(mode === PLAYGROUND || proved) &&
                        <SaveMenu slovak={slovak}
                            treeElement={() => panel.current.querySelector(mode === PLAYGROUND ? ".deduction-playground .proof-tree" : ".sequent-show .proof-tree")}
                            latex={() => (mode === PLAYGROUND
                                ? sequentCalculus.latex(playgroundTree.current.root)
                                : proofToLatex(result.proof.root))} />}
                </div>
            </div>
            <ShowProof result={result} whole={mode === WHOLE} slovak={slovak} hidden={mode === PLAYGROUND} />
            {playgroundOpened &&
                <Playground input={input} calculus={sequentCalculus} slovak={slovak} hidden={mode !== PLAYGROUND}
                    ownSave={false} onTreeChange={(tree) => { playgroundTree.current = tree; }} />}
        </div>
    );
};

export default SequentPanel;
