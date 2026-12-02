import React from 'react';
import { getTexts } from "../translations";

export const HOARE = "hoare";
export const SEQUENT = "sequent";
export const NATURAL = "natural";

const CalculusSwitch = ({ calculus, setCalculus, slovak }) => {
    const t = getTexts(slovak);

    const tab = (id, name, label) => (
        <button id={id} className={"calculus-tab" + (calculus === name ? " calculus-tab-active" : "")}
            aria-pressed={calculus === name} onClick={() => setCalculus(name)}>{label}</button>
    );

    return (
        <nav className="calculus-tabs" aria-label={t.chooseCalculus}>
            {tab("calculus-hoare", HOARE, t.calculusHoare)}
            {tab("calculus-sequent", SEQUENT, t.calculusSequent)}
            {tab("calculus-natural", NATURAL, t.calculusNatural)}
        </nav>
    );
};

export default CalculusSwitch;
