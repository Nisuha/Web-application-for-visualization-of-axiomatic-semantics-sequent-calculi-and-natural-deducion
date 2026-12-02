import React, { useEffect, useState } from 'react';
import Invariant from "./hoare/Invariant.jsx";
import "./RulesPanel.css";
import "./proof/ProofTree.css";
import { getTexts } from "../translations";
import { HOARE, SEQUENT, NATURAL } from "./CalculusSwitch.jsx";
import { math } from "./proof/mathText.jsx";


const fromHypothesis = (hypothesis, letter, proved) => ({ hypothesis, letter, proved });


function Rule({ name, premises = [], conclusion, label, note }) {
    const premise = (one, index) => (typeof one === "string"
        ? <span key={index} className="rule-premise">{math(one)}</span>
        : <span key={index} className="rule-premise rule-hypothesis">
            <span>[{math(one.hypothesis)}]<sup>{one.letter}</sup></span>
            <span className="rule-dots">⋮</span>
            <span>{math(one.proved)}</span>
        </span>);

    return (
        <div className="rule">
            {name && <span className="rule-name">{name}</span>}
            <div className={"rule-body" + (premises.length === 0 ? " rule-axiom" : "")}>
                {premises.length > 0 && <div className="rule-premises">{premises.map(premise)}</div>}
                {premises.length > 0 && <div className="rule-line" />}
                <span className="rule-conclusion">{math(conclusion)}</span>
                <span className="rule-label"><span>{label}</span></span>
            </div>
            {note && <span className="rule-note">{note}</span>}
        </div>
    );
}

const AS = (number) => <>({number}<sub><i>AS</i></sub>)</>;
const lettered = (label, letters) => <>{label}<sup>{letters}</sup></>;

function hoareRules(t) {
    const n = t.hoareRuleNames;
    return [
        <Rule key="1" name={n.assignment} conclusion="{φ[e/x]} x := e {φ}" label={AS(1)} />,
        <Rule key="2" name={n.skip} conclusion="{φ} skip {φ}" label={AS(2)} />,
        <Rule key="3" name={n.sequence} premises={["{φ} S_1 {θ}", "{θ} S_2 {ψ}"]} conclusion="{φ} S_1; S_2 {ψ}" label={AS(3)} />,
        <Rule key="4" name={n.conditional} premises={["{φ ∧ b} S_1 {ψ}", "{φ ∧ ¬b} S_2 {ψ}"]}
            conclusion="{φ} if b then S_1 else S_2 {ψ}" label={AS(4)} />,
        <Rule key="5" name={n.loop} premises={["{θ ∧ b} S {θ}"]} conclusion="{θ} while b do S {θ ∧ ¬b}" label={AS(5)} />,
        <Rule key="6" name={n.consequence} premises={["φ ⇒ θ", "{θ} S {ω}", "ω ⇒ ψ"]} conclusion="{φ} S {ψ}" label={<>(<i>CONSEQ</i>)</>} />,
        <Rule key="7" name={n.leftConsequence} premises={["φ ⇒ θ", "{θ} S {ψ}"]} conclusion="{φ} S {ψ}" label={<>(<i>L CONSEQ</i>)</>} />,
        <Rule key="8" name={n.rightConsequence} premises={["{φ} S {ω}", "ω ⇒ ψ"]} conclusion="{φ} S {ψ}" label={<>(<i>R CONSEQ</i>)</>} />,
    ];
}

function sequentGroups(t) {
    const fresh = t.rulesFreshSequent;
    return [
        [t.ruleGroups.logical, [
            <Rule key="notL" premises={["Γ ⊢ Δ, φ"]} conclusion="Γ, ¬φ ⊢ Δ" label="(¬l)" />,
            <Rule key="notR" premises={["Γ, φ ⊢ Δ"]} conclusion="Γ ⊢ Δ, ¬φ" label="(¬r)" />,
            <Rule key="andL1" premises={["Γ, φ ⊢ Δ"]} conclusion="Γ, φ ∧ ψ ⊢ Δ" label="(∧l1)" />,
            <Rule key="andL2" premises={["Γ, ψ ⊢ Δ"]} conclusion="Γ, φ ∧ ψ ⊢ Δ" label="(∧l2)" />,
            <Rule key="andR" premises={["Γ ⊢ Δ, φ", "Γ ⊢ Δ, ψ"]} conclusion="Γ ⊢ Δ, φ ∧ ψ" label="(∧r)" />,
            <Rule key="orL" premises={["Γ, φ ⊢ Δ", "Γ, ψ ⊢ Δ"]} conclusion="Γ, φ ∨ ψ ⊢ Δ" label="(∨l)" />,
            <Rule key="orR1" premises={["Γ ⊢ Δ, φ"]} conclusion="Γ ⊢ Δ, φ ∨ ψ" label="(∨r1)" />,
            <Rule key="orR2" premises={["Γ ⊢ Δ, ψ"]} conclusion="Γ ⊢ Δ, φ ∨ ψ" label="(∨r2)" />,
            <Rule key="impliesL" premises={["Γ ⊢ Δ, φ", "Γ, ψ ⊢ Δ"]} conclusion="Γ, φ ⇒ ψ ⊢ Δ" label="(⇒l)" />,
            <Rule key="impliesR" premises={["Γ, φ ⊢ Δ, ψ"]} conclusion="Γ ⊢ Δ, φ ⇒ ψ" label="(⇒r)" />,
            <Rule key="topL" premises={["Γ ⊢ Δ"]} conclusion="Γ, ⊤ ⊢ Δ" label="(⊤l)" />,
            <Rule key="topR" conclusion="Γ ⊢ Δ, ⊤" label="(⊤r)" />,
            <Rule key="bottomL" conclusion="Γ, ⊥ ⊢ Δ" label="(⊥l)" />,
            <Rule key="bottomR" premises={["Γ ⊢ Δ"]} conclusion="Γ ⊢ Δ, ⊥" label="(⊥r)" />,
            <Rule key="forallL" premises={["Γ, φ[t/x] ⊢ Δ"]} conclusion="Γ, (∀x)φ ⊢ Δ" label="(∀l)" />,
            <Rule key="forallR" premises={["Γ ⊢ Δ, φ[y/x]"]} conclusion="Γ ⊢ Δ, (∀x)φ" label="(∀r)" note={fresh} />,
            <Rule key="existsL" premises={["Γ, φ[y/x] ⊢ Δ"]} conclusion="Γ, (∃x)φ ⊢ Δ" label="(∃l)" note={fresh} />,
            <Rule key="existsR" premises={["Γ ⊢ Δ, φ[t/x]"]} conclusion="Γ ⊢ Δ, (∃x)φ" label="(∃r)" />,
        ]],
        [t.ruleGroups.structural, [
            <Rule key="wl" premises={["Γ ⊢ Δ"]} conclusion="Γ, φ ⊢ Δ" label="(wl)" />,
            <Rule key="wr" premises={["Γ ⊢ Δ"]} conclusion="Γ ⊢ Δ, φ" label="(wr)" />,
            <Rule key="cl" premises={["Γ, φ, φ ⊢ Δ"]} conclusion="Γ, φ ⊢ Δ" label="(cl)" />,
            <Rule key="cr" premises={["Γ ⊢ Δ, φ, φ"]} conclusion="Γ ⊢ Δ, φ" label="(cr)" />,
        ]],
        [t.ruleGroups.identityCut, [
            <Rule key="id" conclusion="Γ, φ ⊢ Δ, φ" label="(id)" />,
            <Rule key="cut" premises={["Γ ⊢ Δ, φ", "Γ, φ ⊢ Δ"]} conclusion="Γ ⊢ Δ" label="(cut)" />,
        ]],
    ];
}

function naturalGroups(t) {
    const fresh = t.rulesFreshNatural;
    return [
        [t.ruleGroups.introduction, [
            <Rule key="andI" premises={["φ", "ψ"]} conclusion="φ ∧ ψ" label="(∧I)" />,
            <Rule key="orI1" premises={["φ"]} conclusion="φ ∨ ψ" label="(∨I1)" />,
            <Rule key="orI2" premises={["ψ"]} conclusion="φ ∨ ψ" label="(∨I2)" />,
            <Rule key="impliesI" premises={[fromHypothesis("φ", "a", "ψ")]} conclusion="φ ⇒ ψ" label={lettered("(⇒I)", "a")} />,
            <Rule key="notI" premises={[fromHypothesis("φ", "a", "⊥")]} conclusion="¬φ" label={lettered("(¬I)", "a")} />,
            <Rule key="topI" conclusion="⊤" label="(⊤I)" />,
            <Rule key="forallI" premises={["φ[y/x]"]} conclusion="(∀x)φ" label="(∀I)" note={fresh} />,
            <Rule key="existsI" premises={["φ[t/x]"]} conclusion="(∃x)φ" label="(∃I)" />,
        ]],
        [t.ruleGroups.elimination, [
            <Rule key="andE1" premises={["φ ∧ ψ"]} conclusion="φ" label="(∧E1)" />,
            <Rule key="andE2" premises={["φ ∧ ψ"]} conclusion="ψ" label="(∧E2)" />,
            <Rule key="orE" premises={["φ ∨ ψ", fromHypothesis("φ", "a", "θ"), fromHypothesis("ψ", "b", "θ")]} conclusion="θ"
                label={lettered("(∨E)", "a, b")} />,
            <Rule key="impliesE" premises={["φ", "φ ⇒ ψ"]} conclusion="ψ" label="(⇒E)" />,
            <Rule key="notE" premises={["φ", "¬φ"]} conclusion="⊥" label="(¬E)" />,
            <Rule key="forallE" premises={["(∀x)φ"]} conclusion="φ[t/x]" label="(∀E)" />,
            <Rule key="existsE" premises={["(∃x)φ", fromHypothesis("φ[y/x]", "a", "ψ")]} conclusion="ψ" label={lettered("(∃E)", "a")} note={fresh} />,
        ]],
        [t.ruleGroups.contradiction, [
            <Rule key="bottomE1" premises={["⊥"]} conclusion="φ" label="(⊥E1)" />,
            <Rule key="bottomE2" premises={[fromHypothesis("¬φ", "a", "⊥")]} conclusion="φ" label={lettered("(⊥E2)", "a")} />,
        ]],
    ];
}


function setSigns(code) {
    return code.split("ℤ").flatMap((part, index) => (index === 0 ? [part] : [<span key={index} className="syntax-set">ℤ</span>, part]));
}

export function Syntax({ calculus, t }) {
    const sections = calculus === HOARE ? t.syntaxHoare
        : [calculus === SEQUENT ? t.syntaxSequentInput : t.syntaxNaturalInput, ...t.syntaxFormulas];
    return (
        <>
            {sections.map((section) => (
                <section key={section.title} className="rules-group syntax-group">
                    <h3 className="rules-group-title">{section.title}</h3>
                    {section.rows.map((row) => (
                        <div key={row.what} className="syntax-row">
                            <span className="syntax-what">{row.what}</span>
                            <code className="syntax-code">{setSigns(row.code)}</code>
                        </div>
                    ))}
                </section>
            ))}
        </>
    );
}

export function Rules({ calculus, t }) {
    const groups = calculus === SEQUENT ? sequentGroups(t) : calculus === NATURAL ? naturalGroups(t) : null;
    return (
        <>
            {calculus === HOARE && <div className="rules-group">{hoareRules(t)}</div>}
            {groups !== null && groups.map(([title, list]) => (
                <section key={title} className="rules-group">
                    <h3 className="rules-group-title">{title}</h3>
                    {list}
                </section>
            ))}
        </>
    );
}

const RulesPanel = ({ calculus, slovak, invariant = null }) => {
    const t = getTexts(slovak);
    const [tab, setTab] = useState("rules");
    const invariantNumber = invariant === null ? 0 : invariant.number;

    useEffect(() => {
        setTab(invariantNumber > 0 ? "invariant" : "syntax");
    }, [invariantNumber]);
    const shown = tab === "invariant" && invariant === null ? "syntax" : tab;

    const rules = <Rules calculus={calculus} t={t} />;

    const tabButton = (id, name, label, dot) => (
        <button id={id} role="tab" aria-selected={shown === name} aria-controls={id + "-panel"}
            className={"panel-tab" + (shown === name ? " panel-tab-active" : "")} onClick={() => setTab(name)}>
            {label}{dot && <span className="panel-tab-dot" aria-hidden="true" />}
        </button>
    );

    return (
        <aside className="rules-panel rules-panel-tabs" aria-label={t.rulesPanelTitle}>
            <div className="panel-tablist" role="tablist">
                {tabButton("panel-tab-syntax", "syntax", t.syntaxTab, false)}
                {tabButton("panel-tab-rules", "rules", t.rulesPanelTitle, false)}
                {invariant !== null && tabButton("panel-tab-invariant", "invariant", t.invariantTab, invariant.waiting)}
            </div>
            <div id="panel-tab-syntax-panel" role="tabpanel" className="panel-tabpanel" hidden={shown !== "syntax"}>
                <Syntax calculus={calculus} t={t} />
            </div>
            <div id="panel-tab-rules-panel" role="tabpanel" className="panel-tabpanel" hidden={shown !== "rules"}>{rules}</div>
            {invariant !== null &&
                <div id="panel-tab-invariant-panel" role="tabpanel" className="panel-tabpanel invariant-panel" hidden={shown !== "invariant"}>
                    <h2 className="rules-panel-title">{t.invariantMissing}</h2>
                    <p className="invariant-explain">{t.invariantExplain}</p>
                    {invariant.fields.map((label, index) => (
                        <Invariant key={invariant.number + "-" + index} slovak={slovak} calculateProblem={invariant.onConfirm}
                            label={label} onFocus={() => invariant.onFocusLoop(index)} onBlur={invariant.onBlurLoop} />
                    ))}
                </div>}
        </aside>
    );
};

export default RulesPanel;
