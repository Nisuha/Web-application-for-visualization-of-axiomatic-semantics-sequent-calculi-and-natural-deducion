import React, { useEffect, useRef, useState } from "react";
import "./RuleMenu.css";
import { getTexts } from "../../translations";
import { parseFormula, parseTerm } from "../../logic/deduction/parser.js";
import { printTerm } from "../../logic/deduction/printer.js";
import { freshVariable, termsOf } from "../../logic/deduction/formulas.js";

const SIDES = ["left", "right"];


const RuleMenu = ({ anchor, rules, groups, formula, formulas, ruleError, ruleQuestion, termTexts, onApply, onClose, slovak }) => {
    const menu = useRef(null);
    const t = getTexts(slovak);
    const [asking, setAsking] = useState(null);
    const [value, setValue] = useState("");
    const [termsShown, setTermsShown] = useState(false);
    const [refusal, setRefusal] = useState("");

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

    const below = window.innerHeight - anchor.bottom > 410;
    const style = {
        left: Math.max(Math.min(anchor.left, window.innerWidth - 470), 8) + "px",
        top: (below ? anchor.bottom + 6 : anchor.top - 6) + "px",
        transform: below ? "none" : "translateY(-100%)",
    };

    function ask(rule, needs, have) {
        setAsking({ rule, needs, have });
        setTermsShown(false);
        let quantified = have.formula || formula;
        setValue(needs === "variable" ? freshVariable(have.formula ? [...formulas, have.formula] : formulas, quantified) : "");
    }

    function choose(rule) {
        setRefusal("");
        try {
            onApply(rule.name, {});
        } catch (error) {
            if (error.code === undefined) {
                throw error;
            }
            if (error.code !== "missingInput") {
                setRefusal(ruleError(error, rule.label));
                return;
            }
            ask(rule, error.needs, {});
        }
    }

    function confirm(event) {
        event.preventDefault();
        setRefusal("");
        const { rule, needs, have } = asking;
        if (value.trim() === "") {
            setRefusal(ruleError({ code: "missingInput", needs }, rule.label));
            return;
        }
        let extra;
        try {
            extra = { ...have, ...(needs === "formula" ? { formula: parseFormula(value) } : { term: parseTerm(value) }) };
        } catch (error) {
            if (error.code === undefined) {
                throw error;
            }
            setRefusal(t.sequentError(error));
            return;
        }
        try {
            onApply(rule.name, extra);
        } catch (error) {
            if (error.code === undefined) {
                throw error;
            }
            if (error.code === "missingInput" && error.needs !== needs) {
                ask(rule, error.needs, extra);
                return;
            }
            setRefusal(ruleError(error, rule.label));
        }
    }

    const buttons = (rules) => (
        <div className="deduction-menu-rules">
            {rules.map((rule) => (
                <button key={rule.name} className="deduction-menu-rule" data-rule={rule.name} onClick={() => choose(rule)}>{rule.label}</button>
            ))}
        </div>
    );

    const group = (name) => {
        const inGroup = rules.filter((rule) => rule.group === name);
        if (inGroup.length === 0) {
            return null;
        }
        const sided = inGroup.every((rule) => rule.side !== null);
        return (
            <div className={"deduction-menu-section deduction-menu-" + name} key={name}>
                <p className="deduction-menu-title">{t.ruleGroups[name]}</p>
                {sided
                    ? SIDES.map((side) => (
                        <div className="deduction-menu-side" key={side}>
                            <p className="deduction-menu-subtitle">{t.ruleSides[side]}</p>
                            {buttons(inGroup.filter((rule) => rule.side === side))}
                        </div>
                    ))
                    : buttons(inGroup)}
            </div>
        );
    };

    const offeredTerms = () => termsOf(formulas).map(printTerm);

    const quantified = () => asking.have.formula || formula;
    const questionText = () => (ruleQuestion
        ? ruleQuestion(asking.rule, asking.needs, quantified())
        : t.ruleQuestion[asking.needs](quantified().variable));
    const texts = termTexts || { showTerms: t.showTerms, noTerms: t.noTerms };

    const question = () => (
        <form className="deduction-menu-question" onSubmit={confirm}>
            <p className="deduction-menu-title">{asking.rule.label} — {questionText()}</p>
            <div className="deduction-menu-line">
                <input className="deduction-menu-input" autoFocus value={value} onChange={(event) => setValue(event.target.value)} />
                <button type="submit" className="button-default primary deduction-menu-apply">{t.applyRule}</button>
                <button type="button" className="button-default bsave deduction-menu-back" onClick={() => { setAsking(null); setRefusal(""); }}>{t.backToRules}</button>
            </div>
            {asking.needs === "term" && !termsShown &&
                <button type="button" className="deduction-menu-link deduction-menu-show-terms" onClick={() => setTermsShown(true)}>{texts.showTerms}</button>}
            {asking.needs === "term" && termsShown &&
                <div className="deduction-menu-terms">
                    {offeredTerms().length === 0 && <span className="deduction-menu-none">{texts.noTerms}</span>}
                    {offeredTerms().map((term) => (
                        <button type="button" key={term} className="deduction-menu-term" onClick={() => setValue(term)}>{term}</button>
                    ))}
                </div>}
        </form>
    );

    return (
        <div className="deduction-menu" ref={menu} style={style}>
            {asking === null ? groups.map(group) : question()}
            {refusal !== "" && <p className="deduction-menu-refused">{refusal}</p>}
        </div>
    );
};

export default RuleMenu;
