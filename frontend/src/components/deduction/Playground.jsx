import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "../proof/ProofPanel.css";
import "./Deduction.css";
import ProofTree from "../proof/ProofTree.jsx";
import SaveMenu from "../proof/SaveMenu.jsx";
import RuleMenu from "./RuleMenu.jsx";
import { getTexts } from "../../translations";
import { ruledIds, isComplete, nodeWithId } from "../../logic/deduction/proofTree.js";
import Icon from "../Icon.jsx";


const Playground = ({ input, calculus, slovak, hidden, ownSave = true, onTreeChange }) => {
    const t = getTexts(slovak);
    const panel = useRef(null);
    const [trees, setTrees] = useState(() => [calculus.start(input)]);
    const [menu, setMenu] = useState(null);
    const [checked, setChecked] = useState(null);
    const [focus, setFocus] = useState(undefined);
    const [assisted, setAssisted] = useState(false);
    const [renamed, setRenamed] = useState([]);

    const tree = trees[trees.length - 1];
    const closeMenu = useCallback(() => setMenu(null), []);

    useEffect(() => {
        if (onTreeChange) {
            onTreeChange(tree);
        }
    }, [tree, onTreeChange]);

    function show(newTree, focusId) {
        setTrees([...trees, newTree]);
        setChecked(null);
        setMenu(null);
        setFocus(focusId);
        setRenamed([]);
    }

    function apply(rule, extra) {
        const newTree = calculus.apply(tree, menu.nodeId, menu.target, rule, extra);
        show(newTree, menu.nodeId);
        setRenamed(nodeWithId(newTree, menu.nodeId).renamed || []);
    }

    function previous() {
        if (trees.length > 1) {
            setTrees(trees.slice(0, -1));
        }
        setChecked(null);
        setMenu(null);
        setRenamed([]);
    }

    function startAgain() {
        setTrees([calculus.start(input)]);
        setChecked(null);
        setMenu(null);
        setFocus(undefined);
        setRenamed([]);
    }

    const view = useMemo(() => calculus.makeView({
        texts: t,
        checked,
        onFormulaClick: (node, target, element) => {
            const box = element.getBoundingClientRect();
            setMenu({ nodeId: node.id, target, anchor: { left: box.left, top: box.top, bottom: box.bottom } });
        },
        onRemoveRule: (node) => show(calculus.remove(tree, node.id), node.id),
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }), [tree, checked, slovak]);

    const menuNode = menu === null ? null : nodeWithId(tree, menu.nodeId);

    return (
        <div className={"deduction-playground" + (calculus.className ? " " + calculus.className : "")} hidden={hidden} ref={panel}>
            <div className="proof-controls deduction-controls proof-actions">
                <div className="steping proof-steps">
                    <button className="button-default proof-previous" onClick={previous}><Icon name="left" />{t.previous}</button>
                    <button className="button-default bsave proof-restart" onClick={startAgain}>{t.startAgain}</button>
                </div>
                {calculus.check &&
                    <button className="button-default bsave playground-check" onClick={() => setChecked(calculus.check(tree))}>{t.check}</button>}
                {calculus.assisted &&
                    <label className="playground-assisted">
                        <input type="checkbox" checked={assisted} onChange={() => { setAssisted(!assisted); setMenu(null); }} />
                        {t.assistedRules}
                    </label>}
                <div className="proof-messages">
                    {isComplete(tree) && <p className="wrong-input proof-message proof-solved">{t.proofDone}</p>}
                    {checked !== null && !isComplete(tree) && <p className="proof-message playground-legend">{t.checkLegend}</p>}
                    {renamed.length > 0 && <p className="proof-message proof-alpha">{t.alphaRenamed(renamed)}</p>}
                </div>
                {ownSave && <div className="playground-export">
                    <SaveMenu slovak={slovak} treeElement={() => panel.current.querySelector(".proof-tree")}
                        latex={() => calculus.latex(tree.root)}
                        pictureNotes={() => panel.current.querySelector(".playground-notes > *")
                            && panel.current.querySelector(".playground-notes")} />
                </div>}
            </div>

            {calculus.notes && <div className="playground-notes">{calculus.notes(tree, t)}</div>}

            <ProofTree proof={{ root: tree.root, order: [] }} view={view} revealed={ruledIds(tree)} focusNode={focus} markOpen slovak={slovak} />

            {menuNode !== null &&
                <RuleMenu anchor={menu.anchor} {...calculus.menu(menuNode, menu.target, t, { assisted })}
                    onApply={apply} onClose={closeMenu} slovak={slovak} />}
        </div>
    );
};

export default Playground;
