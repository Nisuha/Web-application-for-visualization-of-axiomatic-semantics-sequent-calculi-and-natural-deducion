import React, { useLayoutEffect, useRef } from "react";
import "./ProofTree.css";
import { useZoom, setZoom, zoomStep, ZOOMS } from "./zoom.js";
import { getTexts } from "../../translations";


const ProofNode = ({ node, revealed, markOpen, view }) => {
    const conclusion = <div key="conclusion" className="pt-formula pt-conclusion">{view.conclusion(node)}</div>;

    if (view.leaf && view.leaf(node)) {
        return <div className="pt-node pt-leaf" data-node-id={node.id}>{conclusion}</div>;
    }
    if (!revealed.has(node.id)) {
        if (!markOpen) {
            return <div className="pt-node pt-open" data-node-id={node.id}>{conclusion}</div>;
        }
        return (
            <div className="pt-node pt-open" data-node-id={node.id}>
                <div key="open-line" className="pt-line pt-line-open pt-mark"></div>
                <span key="open-label" className="pt-label pt-mark">?</span>
                {conclusion}
            </div>
        );
    }
    return (
        <div className="pt-node" data-node-id={node.id}>
            <div key="premises" className="pt-premises">
                {view.before && view.before(node)}
                {node.premises.map((premise) => <ProofNode key={premise.id} node={premise} revealed={revealed} markOpen={markOpen} view={view} />)}
                {view.after && view.after(node)}
            </div>
            <div key="line" className="pt-line"></div>
            <React.Fragment key="label">{view.label(node)}</React.Fragment>
            {conclusion}
        </div>
    );
};

function bottomFormula(premise) {
    return premise.classList.contains("pt-node") ? premise.querySelector(":scope > .pt-conclusion") : premise;
}

function centrePremises(holder, premises, conclusion) {
    holder.style.transform = "";
    if (premises.length === 0) {
        return;
    }
    const below = conclusion.getBoundingClientRect();
    const left = bottomFormula(premises[0]).getBoundingClientRect().left;
    const right = bottomFormula(premises[premises.length - 1]).getBoundingClientRect().right;
    const shift = (below.left + below.right) / 2 - (left + right) / 2;
    holder.style.transform = "translateX(" + shift + "px)";
}

function makeRoom(tree) {
    const root = tree.firstElementChild;
    if (!root || root.getBoundingClientRect().width === 0) {
        return;
    }
    root.style.marginLeft = "";
    root.style.marginRight = "";
    const box = root.getBoundingClientRect();
    let left = box.left;
    let right = box.right;
    for (const part of tree.querySelectorAll(".pt-conclusion, .pt-label, .pt-premises > :not(.pt-node)")) {
        const partBox = part.getBoundingClientRect();
        left = Math.min(left, partBox.left);
        right = Math.max(right, partBox.right);
    }
    const conclusion = root.querySelector(":scope > .pt-conclusion");
    if (conclusion) {
        const below = conclusion.getBoundingClientRect();
        const middle = (below.left + below.right) / 2;
        const half = Math.max(middle - left, right - middle);
        left = middle - half;
        right = middle + half;
    }
    root.style.marginLeft = (box.left - left) + "px";
    root.style.marginRight = (right - box.right) + "px";
}

function arrange(tree) {
    const overhang = parseFloat(getComputedStyle(tree).fontSize) * 0.25;

    for (const node of tree.querySelectorAll(".pt-node:not(.pt-open):not(.pt-leaf)")) {
        const line = node.querySelector(":scope > .pt-line");
        const label = node.querySelector(":scope > .pt-label");
        const conclusion = node.querySelector(":scope > .pt-conclusion");
        const holder = node.querySelector(":scope > .pt-premises");
        const premises = [...holder.children];
        line.style.marginLeft = "0";
        line.style.marginRight = "0";
        label.style.transform = "";

        const column = line.getBoundingClientRect();
        if (column.width === 0) {
            continue;
        }
        centrePremises(holder, premises, conclusion);
        let left = conclusion.getBoundingClientRect().left;
        let right = conclusion.getBoundingClientRect().right;
        if (premises.length > 0) {
            left = Math.min(left, bottomFormula(premises[0]).getBoundingClientRect().left);
            right = Math.max(right, bottomFormula(premises[premises.length - 1]).getBoundingClientRect().right);
        }
        const cutLeft = Math.max(left - overhang - column.left, 0);
        const cutRight = Math.max(column.right - (right + overhang), 0);
        line.style.marginLeft = cutLeft + "px";
        line.style.marginRight = cutRight + "px";
        label.style.transform = "translateX(" + (-cutRight) + "px)";
    }
    makeRoom(tree);
}

function rootPoint(area, tree) {
    const conclusion = tree.querySelector(":scope > .pt-node > .pt-conclusion");
    if (!conclusion) {
        return null;
    }
    const areaBox = area.getBoundingClientRect();
    const box = conclusion.getBoundingClientRect();
    if (box.width === 0) {
        return null;
    }
    return { x: box.left + box.width / 2 - areaBox.left, y: box.bottom - areaBox.top };
}


function keepRoot(area, tree, anchor) {
    const now = rootPoint(area, tree);
    if (now === null) {
        return;
    }
    if (anchor.current === null) {
        area.scrollLeft += now.x - area.clientWidth / 2;
        area.scrollTop = area.scrollHeight;
    } else {
        area.scrollLeft += now.x - anchor.current.x;
        area.scrollTop += now.y - anchor.current.y;
    }
    anchor.current = rootPoint(area, tree);
}


function revealNode(area, tree, nodeId) {
    const node = tree.querySelector('[data-node-id="' + nodeId + '"]');
    if (!node) {
        return;
    }
    const areaBox = area.getBoundingClientRect();
    const formulaBox = (node.querySelector(":scope > .pt-conclusion") || node).getBoundingClientRect();
    const nodeBox = node.getBoundingClientRect();
    if (areaBox.width === 0) {
        return;
    }
    const room = 16;
    if (formulaBox.left < areaBox.left + room) {
        area.scrollLeft -= areaBox.left + room - formulaBox.left;
    } else if (formulaBox.right > areaBox.right - room) {
        area.scrollLeft += formulaBox.right - (areaBox.right - room);
    }
    if (nodeBox.top < areaBox.top + room) {
        area.scrollTop -= areaBox.top + room - nodeBox.top;
    }
}


const ZoomControl = ({ slovak }) => {
    const t = getTexts(slovak);
    const zoom = useZoom();
    return (
        <div className="proof-zoom">
            <button type="button" className="proof-zoom-out" title={t.zoomOut} aria-label={t.zoomOut}
                disabled={zoom === ZOOMS[0]} onClick={() => setZoom(zoomStep(zoom, -1))}>−</button>
            <button type="button" className="proof-zoom-reset" title={t.zoomReset} aria-label={t.zoomReset}
                onClick={() => setZoom(1)}>{Math.round(zoom * 100)} %</button>
            <button type="button" className="proof-zoom-in" title={t.zoomIn} aria-label={t.zoomIn}
                disabled={zoom === ZOOMS[ZOOMS.length - 1]} onClick={() => setZoom(zoomStep(zoom, 1))}>+</button>
        </div>
    );
};


const ProofTree = ({ proof, view, revealed, focusNode, markOpen, slovak }) => {
    const tree = useRef(null);
    const area = useRef(null);
    const anchor = useRef(null);
    const lastFocus = useRef(undefined);
    const zoom = useZoom();
    const revealedIds = [...revealed];

    function settle() {
        if (!tree.current || !area.current) {
            return;
        }
        arrange(tree.current);
        keepRoot(area.current, tree.current, anchor);
        if (focusNode !== undefined && focusNode !== lastFocus.current) {
            revealNode(area.current, tree.current, focusNode);
            anchor.current = rootPoint(area.current, tree.current) || anchor.current;
        }
        lastFocus.current = focusNode;
    }

    useLayoutEffect(settle);

    useLayoutEffect(() => {
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => tree.current && area.current && settle());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function scrolled() {
        if (tree.current && area.current) {
            anchor.current = rootPoint(area.current, tree.current) || anchor.current;
        }
    }

    if (!proof || !proof.root) {
        return <div className="proof-window"></div>;
    }
    return (
        <div className="proof-frame">
            <div className="proof-window" ref={area} onScroll={scrolled}>
                <div className="proof-tree" ref={tree} data-zoom={zoom}
                    style={zoom === 1 ? undefined : { fontSize: "calc(1.21rem * " + zoom + ")" }}>
                    <ProofNode node={proof.root} revealed={new Set(revealedIds)} markOpen={markOpen} view={view} />
                </div>
            </div>
            <ZoomControl slovak={slovak} />
        </div>
    );
};

export default ProofTree;
