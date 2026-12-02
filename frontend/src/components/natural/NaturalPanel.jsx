import React, { useMemo, useRef, useState } from "react";
import "../proof/ProofPanel.css";
import "../deduction/Deduction.css";
import "./NaturalPanel.css";
import Playground from "../deduction/Playground.jsx";
import NaturalShow from "./NaturalShow.jsx";
import SaveMenu from "../proof/SaveMenu.jsx";
import { naturalCalculus } from "./naturalCalculus.js";
import { findNaturalProof } from "../../logic/natural/search.js";
import { proofToLatex } from "../../logic/natural/latex.js";
import { getTexts } from "../../translations";


const STEPPING = "step";
const WHOLE = "whole";
const PLAYGROUND = "playground";


const NaturalPanel = ({ input, slovak, hidden }) => {
    const t = getTexts(slovak);
    const panel = useRef(null);
    const result = useMemo(() => findNaturalProof(input), [input]);
    const [mode, setMode] = useState(result.outcome === "notPropositional" ? PLAYGROUND : STEPPING);
    const [playgroundOpened, setPlaygroundOpened] = useState(mode === PLAYGROUND);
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


    const part = () => panel.current.querySelector(mode === PLAYGROUND ? ".natural-playground" : ".natural-show");

    return (
        <div className="natural-panel" hidden={hidden} ref={panel}>
            <div className="proof-controls deduction-controls">
                <div className="upper-options proof-toolbar">
                    <div className="showTree showTree-three">
                        {modeButton("NaturalSteps", STEPPING, t.stepByStep)}
                        {modeButton("NaturalWhole", WHOLE, t.wholeProof)}
                        {modeButton("NaturalPlayground", PLAYGROUND, t.modePlayground)}
                    </div>
                    {(mode === PLAYGROUND || result.outcome === "proved") &&
                        <SaveMenu slovak={slovak}
                            treeElement={() => part().querySelector(".proof-tree")}
                            pictureNotes={() => part().querySelector(".playground-notes .natural-note-formula:not(.natural-note-later)")
                                && part().querySelector(".playground-notes")}
                            latex={() => (mode === PLAYGROUND
                                ? naturalCalculus.latex(playgroundTree.current.root)
                                : proofToLatex(result.proof.root))} />}
                </div>
            </div>
            <NaturalShow result={result} whole={mode === WHOLE} slovak={slovak} hidden={mode === PLAYGROUND} />
            {playgroundOpened &&
                <Playground input={input} calculus={naturalCalculus} slovak={slovak} hidden={mode !== PLAYGROUND}
                    ownSave={false} onTreeChange={(tree) => { playgroundTree.current = tree; }} />}
        </div>
    );
};

export default NaturalPanel;
