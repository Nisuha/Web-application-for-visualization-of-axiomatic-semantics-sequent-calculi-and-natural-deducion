import React, { useState } from "react";
import Button from '../Button';
import { conditionError } from '../../logic/hoare/inputErrors.js'
import { getTexts } from "../../translations";


const Invariant = ({ slovak, calculateProblem, label, onFocus, onBlur }) => {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState(null);
    const t = getTexts(slovak);

    function confirm() {
        let result = inputValue.trim()
        const found = conditionError(result)
        setError(found)
        if (found !== null) {
            return
        }
        calculateProblem(result)
    }

    return (
        <div className="invariant-field">
            <label className="invariant-label-row">
                <span className="invariant-label">{label || t.invariantField}</span>
                <input className="invariant-input-block" type="text" value={inputValue} placeholder={t.invariantPlaceholder}
                    onChange={(event) => setInputValue(event.target.value)} onFocus={onFocus} onBlur={onBlur}
                    aria-invalid={error !== null} />
            </label>
            {error !== null && <p className="wrong-input invariant-error" role="alert">{t.hoareInputError(error)}</p>}
            <Button theme="default primary invariant" onClick={confirm}>{t.invariantConfirm}</Button>
        </div>
    );
}

export default Invariant
