import React from 'react';
import { getTexts } from "../../translations";

const ExampleButton = ({ setEditorText, slovak }) => {
    const t = getTexts(slovak);

    const examples = {
        example1: "{ k = 5 } k := k + 1 { k = 6 }",
        example2: "{ j = 3 } skip { j = 3 }",
        example3: "{true} if x < 0 then x := -1 * x else x := x {x >= 0}",
        example4:
            "{x = m and y = n}\n" +
            "x:= x + y;\n" +
            "y:= x - y;\n" +
            "x:= x - y\n" +
            "{x = n and y = m}",
        example5: "{ x <= 0 } while x <= 5 do x := x + 1 { x = 6 }", // invariant x <= 6
        example6: "{x >= 0 and y >= 0}\n" +
            "q:=0;\n" +
            "r:=x;\n" +
            "while not (r <= y) do\n" +
            "(r:=r - y;\n" +
            "q:=q + 1)\n" +
            "{q * y + r = x and 0 <= r and r <= y}", // invariant     q * y + r = x and 0 <= r
    };

    function clickChange(e) {
        setEditorText(e.target.value)
    }

    return (
        <div className="custom-select ">
            <select id="example" onChange={clickChange}>
                <option hidden value={0}>{t.pasteExample}</option>
                <option value={examples.example1}>{t.exampleIncrement}</option>
                <option value={examples.example4}>{t.exampleSwap}</option>
                <option value={examples.example3}>{t.exampleAbsolute}</option>
                <option value={examples.example5}>{t.exampleDynamic}</option>
                <option value={examples.example6}>{t.exampleDivision}</option>
            </select>
        </div>
    )
};

export default ExampleButton;

