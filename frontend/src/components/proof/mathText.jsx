import React from "react";


const KEYWORDS = ["skip", "if", "then", "else", "while", "do"];
const TOKEN = /(skip|if|then|else|while|do)(?![A-Za-z])|([A-Za-zφψθωϕ])(_[0-9A-Za-z]+)?|([^A-Za-zφψθωϕ]+)/g;


export function math(text) {
    let parts = [];
    let key = 0;
    for (let match of text.matchAll(TOKEN)) {
        let [whole, keyword, letter, index, rest] = match;
        if (keyword !== undefined && KEYWORDS.includes(keyword)) {
            parts.push(<span key={key++} className="rule-keyword">{keyword}</span>);
        } else if (letter !== undefined) {
            parts.push(<i key={key++}>{letter}</i>);
            if (index !== undefined) {
                parts.push(<sub key={key++}>{index.slice(1)}</sub>);
            }
        } else {
            parts.push(<React.Fragment key={key++}>{rest !== undefined ? rest : whole}</React.Fragment>);
        }
    }
    return parts;
}
