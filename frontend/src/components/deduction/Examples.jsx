import React from 'react';
import { getTexts } from "../../translations";


const Examples = ({ id, examples, setEditorText, slovak }) => {
    const t = getTexts(slovak);

    return (
        <div className="custom-select ">
            <select id={id} onChange={(event) => setEditorText(event.target.value)}>
                <option hidden value={0}>{t.pasteExample}</option>
                {examples.map((example) => <option key={example} value={example}>{example}</option>)}
            </select>
        </div>
    );
};

export default Examples;
