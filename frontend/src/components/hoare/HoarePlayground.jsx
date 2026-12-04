import React, { useCallback, useEffect, useMemo, useState } from "react";
import "../proof/ProofPanel.css";
import "../deduction/Deduction.css";
import ProofTree from "../proof/ProofTree.jsx";
import RuleMenu from "./RuleMenu.jsx";
import { makeHoarePlaygroundView } from "./hoareView.jsx";
import { getTexts } from "../../translations";
import { startTree, applyAt, removeRule, isSolved } from "../../logic/hoare/playground.js";
import { ruledIds, nodesOf, nodeWithId } from "../../logic/deduction/proofTree.js";
import { hasFalseImplication, falseImplicationsOf } from "../../logic/hoare/proofTree.js";
import Icon from "../Icon.jsx";
import FalseImplications from "./FalseImplications.jsx";


const HoarePlayground = ({ input, invariant, fillsLocked = false, slovak, hidden, onTreeChange }) => {
    const t = getTexts(slovak);
    const [trees, setTrees] = useState(() => [startTree(input)]);
    const [menu, setMenu] = useState(null);
    const [fills, setFills] = useState(false);
    const [busy, setBusy] = useState(false);
    const [focus, setFocus] = useState(undefined);

    const tree = trees[trees.length - 1];
    const closeMenu = useCallback(() => setMenu(null), []);

    useEffect(() => {
        if (onTreeChange) {
            onTreeChange(tree);
        }
    }, [tree, onTreeChange]);

    function show(newTree, focusId) {
        setTrees((old) => [...old, newTree]);
        setMenu(null);
        setFocus(focusId);
    }

    function question(choice, node) {
        const fields = {
            "sequence": ["middle"],
            "consequence-left": ["precondition"],
            "consequence-right": ["postcondition"],
            "consequence-both": ["precondition", "postcondition"],
        }[choice];
        return { choice, fields, initial: { middle: "", precondition: node.precondition, postcondition: node.postcondition } };
    }

    function choose(choice) {
        attempt(choice, fills ? null : {}, false);
    }

    function answer(values) {
        attempt(menu.asking.choice, values, true);
    }

    async function attempt(choice, formulas, asked) {
        const nodeId = menu.nodeId;
        setBusy(true);
        try {
            show(await applyAt(tree, nodeId, choice, { invariant, formulas }), nodeId);
        } catch (error) {
            if (error.reason === "missingFormula" && !asked) {
                setMenu((old) => (old === null ? null : { ...old, asking: question(choice, nodeWithId(tree, nodeId)), refusal: "" }));
                return;
            }
            let refusal;
            if (error.reason === "statementRule" || error.reason === "needsConsequence") {
                refusal = t.ruleNotUsable;
            } else if (error.reason === "syntax") {
                refusal = t.hoareInputError(error.error);
            } else if (error.reason !== undefined) {
                refusal = t.hoareRefusal[error.reason];
            } else {
                refusal = t.hoareRefusal.prover;
            }
            setMenu((old) => (old === null ? null : { ...old, refusal }));
        } finally {
            setBusy(false);
        }
    }

    function previous() {
        if (trees.length > 1) {
            setTrees(trees.slice(0, -1));
        }
        setMenu(null);
    }

    function startAgain() {
        setTrees([startTree(input)]);
        setMenu(null);
        setFocus(undefined);
    }

    const view = useMemo(() => makeHoarePlaygroundView({
        texts: t,
        onTripleClick: (node, element) => {
            const box = element.getBoundingClientRect();
            setMenu({
                nodeId: node.id,
                anchor: { left: box.left, top: box.top, bottom: box.bottom },
                asking: null,
                refusal: "",
            });
        },
        onRemoveRule: (node) => show(removeRule(tree, node.id), node.id),
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }), [tree, slovak]);

    const failed = nodesOf(tree).some(hasFalseImplication);

    return (
        <div className="deduction-playground hoare-playground" hidden={hidden} aria-busy={busy}>
            <div className="proof-controls deduction-controls proof-actions">
                <div className="steping proof-steps">
                    <button className="button-default proof-previous" onClick={previous}><Icon name="left" />{t.previous}</button>
                    <button className="button-default bsave proof-restart" onClick={startAgain}>{t.startAgain}</button>
                </div>
                {!fillsLocked &&
                    <label className="playground-assisted">
                        <input type="checkbox" checked={fills} onChange={() => { setFills(!fills); setMenu(null); }} />
                        {t.hoareFillFormulas}
                    </label>}
                <div className="proof-messages">
                    {failed && <p className="wrong-input proof-message">{t.falseImplication}<FalseImplications implications={falseImplicationsOf(tree)} slovak={slovak} /></p>}
                    {isSolved(tree) && <p className="wrong-input proof-message proof-solved">{t.proofDone}</p>}
                </div>
            </div>

            <ProofTree proof={{ root: tree.root, order: [] }} view={view} revealed={ruledIds(tree)} focusNode={focus} markOpen slovak={slovak} />

            {menu !== null &&
                <RuleMenu anchor={menu.anchor} asking={menu.asking} refusal={menu.refusal} busy={busy}
                    onChoose={choose} onAnswer={answer} onBack={() => setMenu({ ...menu, asking: null, refusal: "" })}
                    onClose={closeMenu} slovak={slovak} />}
        </div>
    );
};

export default HoarePlayground;
