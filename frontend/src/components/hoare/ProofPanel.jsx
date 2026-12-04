import React, { useRef, useState } from "react";
import "../proof/ProofPanel.css";
import ProofTree from "../proof/ProofTree.jsx";
import { hoareView } from "./hoareView.jsx";
import HoarePlayground from "./HoarePlayground.jsx";
import SaveMenu from "../proof/SaveMenu.jsx";
import FalseImplications from "./FalseImplications.jsx";
import { getTexts } from "../../translations";
import { tripleText, showsFalseImplication, falseImplicationsOf } from "../../logic/hoare/proofTree.js";
import { proofToLatex } from "../../logic/hoare/latex.js";
import Icon from "../Icon.jsx";


const STEPPING = "step";
const PLAYGROUND = "playground";
const WHOLE = "whole";


const ProofPanel = ({ proof, slovak, hidden }) => {
    const t = getTexts(slovak);
    const panel = useRef(null);
    const playgroundTree = useRef(null);
    const playgroundOnly = proof.playgroundOnly === true;
    const [mode, setMode] = useState(playgroundOnly ? PLAYGROUND : STEPPING);
    const [playgroundOpened, setPlaygroundOpened] = useState(playgroundOnly);
    const [revealed, setRevealed] = useState([]);

    const shown = mode === WHOLE ? proof.order : revealed;
    const failed = showsFalseImplication(proof, shown);
    const solved = !playgroundOnly && mode === STEPPING && revealed.length === proof.order.length && !failed;

    function changeMode(newMode) {
        setMode(newMode);
        if (newMode === PLAYGROUND) {
            setPlaygroundOpened(true);
        }
    }

    function next() {
        const nextId = proof.order.find((id) => !revealed.includes(id));
        if (nextId !== undefined) {
            setRevealed([...revealed, nextId]);
        }
    }

    const modeButton = (id, name, label) => {
        const locked = playgroundOnly && name !== PLAYGROUND;
        return (
            <button id={id} className={"showTree-Buttons" + (mode === name ? " showTree-Buttons-clicked" : "") + (locked ? " showTree-Buttons-disabled" : "")}
                aria-disabled={locked ? "true" : undefined} title={locked ? t.hoareManyLoops : undefined}
                onClick={() => { if (!locked) { changeMode(name); } }}>{label}</button>
        );
    };

    return (
        <div ref={panel} hidden={hidden}>
            <div className="proof-controls">
                <div className="upper-options proof-toolbar">
                    <div className="showTree showTree-three">
                        {modeButton("Steps", STEPPING, t.stepByStep)}
                        {modeButton("Whole", WHOLE, t.wholeProof)}
                        {modeButton("Playground", PLAYGROUND, t.modePlayground)}
                    </div>
                    <SaveMenu slovak={slovak}
                        treeElement={() => panel.current.querySelector(mode === PLAYGROUND || playgroundOnly ? ".hoare-playground .proof-tree" : ".proof-shown .proof-tree")}
                        latex={() => (mode === PLAYGROUND || playgroundOnly
                            ? proofToLatex(playgroundTree.current, (node) => node.rule !== null)
                            : proofToLatex(proof))} />
                </div>

                {mode !== PLAYGROUND && !playgroundOnly &&
                    <div className="proof-actions">
                        {mode === STEPPING &&
                            <div id="StepsCommands" className="steping proof-steps">
                                <button className="button-default proof-previous" onClick={() => setRevealed(revealed.slice(0, -1))}><Icon name="left" />{t.previous}</button>
                                <button className="button-default primary proof-next" onClick={next}>{t.next}<Icon name="right" /></button>
                                <button className="button-default bsave proof-restart" onClick={() => setRevealed([])}>{t.startAgain}</button>
                            </div>}
                        <div className="proof-messages">
                            {failed && <p className="wrong-input proof-message"> {t.falseImplication}<FalseImplications implications={falseImplicationsOf(proof, shown)} slovak={slovak} /></p>}
                            {solved && <p className="wrong-input proof-message proof-solved">{t.proofDone}</p>}
                        </div>
                    </div>}
            </div>

            {!playgroundOnly &&
                <div className="proof-shown" hidden={mode === PLAYGROUND}>
                    <ProofTree proof={proof} view={hoareView} revealed={shown} slovak={slovak}
                        focusNode={mode === WHOLE ? undefined : revealed[revealed.length - 1]} />
                </div>}

            {playgroundOpened &&
                <HoarePlayground input={tripleText(proof.root)} invariant={proof.invariant || ""} fillsLocked={playgroundOnly} slovak={slovak} hidden={mode !== PLAYGROUND}
                    onTreeChange={(tree) => { playgroundTree.current = tree; }} />}
        </div>
    );
};

export default ProofPanel;
