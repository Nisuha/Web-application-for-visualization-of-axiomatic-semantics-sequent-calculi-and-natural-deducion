import React, { useEffect, useRef, useState } from "react";
import "../deduction/RuleMenu.css";
import "./RuleMenu.css";
import { getTexts } from "../../translations";


const AS = (number) => <>({number}<sub className="pt-italic">AS</sub>)</>;
const HOARE_RULES = [
    { choice: "assignment", label: AS(1) },
    { choice: "skip", label: AS(2) },
    { choice: "sequence", label: AS(3) },
    { choice: "condition", label: AS(4) },
    { choice: "loop", label: AS(5) },
];

const CONSEQUENCE_RULES = [
    { choice: "consequence-both", label: <>(<span className="pt-italic">CONSEQ</span>)</> },
    { choice: "consequence-left", label: <>(<span className="pt-italic">L CONSEQ</span>)</> },
    { choice: "consequence-right", label: <>(<span className="pt-italic">R CONSEQ</span>)</> },
];

const labelOf = (choice) => [...HOARE_RULES, ...CONSEQUENCE_RULES].find((rule) => rule.choice === choice).label;

const Question = ({ asking, busy, onAnswer, onBack, t }) => {
    const [values, setValues] = useState(asking.initial);
    const submit = (event) => {
        event.preventDefault();
        onAnswer(values);
    };
    return (
        <form className="deduction-menu-question hoare-menu-question" onSubmit={submit}>
            <p className="deduction-menu-title hoare-menu-rule-title">{labelOf(asking.choice)}</p>
            {asking.fields.map((field, index) => (
                <label key={field} className="hoare-menu-field">
                    <span className="hoare-menu-field-name">{t.hoareFormulaField[field]}</span>
                    <input className="deduction-menu-input" autoFocus={index === 0} value={values[field]}
                        onChange={(event) => setValues({ ...values, [field]: event.target.value })} />
                </label>
            ))}
            <div className="deduction-menu-line hoare-menu-buttons">
                <button type="submit" className="button-default primary deduction-menu-apply" disabled={busy}>{t.applyRule}</button>
                <button type="button" className="button-default bsave deduction-menu-back" onClick={onBack}>{t.backToRules}</button>
            </div>
        </form>
    );
};


const RuleMenu = ({ anchor, asking, refusal, busy, onChoose, onAnswer, onBack, onClose, slovak }) => {
    const menu = useRef(null);
    const t = getTexts(slovak);

    useEffect(() => {
        const onKey = (event) => event.key === "Escape" && onClose();
        const onMouseDown = (event) => menu.current && !menu.current.contains(event.target) && onClose();
        document.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onMouseDown);
        window.addEventListener("resize", onClose);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("resize", onClose);
        };
    }, [onClose]);

    const below = window.innerHeight - anchor.bottom > 260;
    const style = {
        left: Math.max(Math.min(anchor.left, window.innerWidth - 470), 8) + "px",
        top: (below ? anchor.bottom + 6 : anchor.top - 6) + "px",
        transform: below ? "none" : "translateY(-100%)",
    };

    const group = (name, title, rules) => (
        <div className={"deduction-menu-section deduction-menu-" + name}>
            <p className="deduction-menu-title">{title}</p>
            <div className="deduction-menu-rules">
                {rules.map((rule) => (
                    <button key={rule.choice} className="deduction-menu-rule" data-rule={rule.choice} disabled={busy}
                        onClick={() => onChoose(rule.choice)}>{rule.label}</button>
                ))}
            </div>
        </div>
    );

    let content;
    if (asking) {
        content = <Question key={asking.choice} asking={asking} busy={busy} onAnswer={onAnswer} onBack={onBack} t={t} />;
    } else {
        content = <>
            {group("hoare", t.rulesHoare, HOARE_RULES)}
            {group("consequence", t.rulesConsequence, CONSEQUENCE_RULES)}
        </>;
    }

    return (
        <div className="deduction-menu hoare-menu" ref={menu} style={style}>
            {content}
            {refusal !== "" && <p className="deduction-menu-refused">{refusal}</p>}
        </div>
    );
};

export default RuleMenu;
