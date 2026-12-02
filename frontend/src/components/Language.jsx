import React from 'react';

const Language = ({ slovak, setSlovak }) => {
    const option = (id, label, value) => (
        <button id={id} className={"language-option" + (slovak === value ? " language-option-active" : "")}
            aria-pressed={slovak === value} onClick={() => setSlovak(value)}>{label}</button>
    );

    return (
        <div className="language" role="group" aria-label="Jazyk / Language">
            {option("slovak", "SK", true)}
            {option("english", "EN", false)}
        </div>
    );
};

export default Language;
