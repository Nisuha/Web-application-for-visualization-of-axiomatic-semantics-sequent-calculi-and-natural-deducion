import React, { useEffect, useRef, useState } from "react";
import "./HelpWindow.css";
import { getTexts } from "../translations";
import { Syntax, Rules } from "./RulesPanel.jsx";


function rich(text) {
    return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter((part) => part !== "").map((part, index) => {
        if (part.startsWith("**")) {
            return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("`")) {
            return <code key={index} className="help-code">{part.slice(1, -1)}</code>;
        }
        return part;
    });
}

function Block({ block, calculus, t }) {
    if (block.h !== undefined) {
        return <h3 className="help-heading">{rich(block.h)}</h3>;
    }
    if (block.sub !== undefined) {
        return <h4 className="help-subheading">{rich(block.sub)}</h4>;
    }
    if (block.list !== undefined) {
        return <ul className="help-list">{block.list.map((item, index) => <li key={index}>{rich(item)}</li>)}</ul>;
    }
    if (block.steps !== undefined) {
        return <ol className="help-steps">{block.steps.map((item, index) => <li key={index}>{rich(item)}</li>)}</ol>;
    }
    if (block.syntax !== undefined) {
        return <div className="help-syntax"><Syntax calculus={calculus} t={t} /></div>;
    }
    if (block.rules !== undefined) {
        return <div className="help-rules"><Rules calculus={calculus} t={t} /></div>;
    }
    return <p className="help-paragraph">{rich(block.p)}</p>;
}

const HelpWindow = ({ slovak, calculus, onClose }) => {
    const t = getTexts(slovak);
    const topics = t.helpTopics;
    const [chosen, setChosen] = useState(() => (topics.find((one) => one.calculus === calculus) || topics[0]).id);
    const close = useRef(null);
    const content = useRef(null);

    useEffect(() => {
        const onKey = (event) => event.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        if (close.current) {
            close.current.focus();
        }
        return () => document.removeEventListener("keydown", onKey);
    }, [onClose]);

    function choose(id) {
        setChosen(id);
        if (content.current) {
            content.current.scrollTop = 0;
        }
    }

    const topic = topics.find((one) => one.id === chosen);
    const sections = [];
    topic.blocks.forEach((block) => {
        if (block.h !== undefined || sections.length === 0) {
            sections.push([]);
        }
        sections[sections.length - 1].push(block);
    });

    return (
        <div className="help-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
            <div className="help-window" role="dialog" aria-modal="true" aria-labelledby="help-title">
                <div className="help-head">
                    <h2 id="help-title" className="help-title">{t.helpTitle}</h2>
                    <button ref={close} type="button" className="help-close" title={t.helpClose} aria-label={t.helpClose} onClick={onClose}>×</button>
                </div>
                <div className="help-body">
                    <nav className="help-nav">
                        {topics.map((one) => (
                            <button key={one.id} type="button" data-topic={one.id}
                                className={"help-nav-item" + (one.id === chosen ? " help-nav-item-chosen" : "")}
                                aria-current={one.id === chosen ? "page" : undefined}
                                onClick={() => choose(one.id)}>{one.title}</button>
                        ))}
                    </nav>
                    <div className="help-content" ref={content}>
                        <h2 className="help-topic-title">{topic.title}</h2>
                        {sections.map((blocks, number) => (
                            <section key={topic.id + number} className={blocks[0].h === undefined ? "help-intro" : blocks[0].card ? "help-section help-card" : "help-section"}>
                                {blocks.map((block, index) => <Block key={index} block={block} calculus={topic.calculus} t={t} />)}
                            </section>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpWindow;
