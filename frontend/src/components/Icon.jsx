import React from 'react';

// Simple line icons for buttons 
const PATHS = {
    play: <path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none" />,
    help: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 0 1 5 .5c0 1.5-2.5 2-2.5 3.5" />
            <path d="M12 17h.01" />
        </>
    ),
    left: (
        <>
            <path d="M19 12H5" />
            <path d="M11 6l-6 6 6 6" />
        </>
    ),
    right: (
        <>
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
        </>
    ),
    down: <path d="M6 9l6 6 6-6" />,
    alert: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v5" />
            <path d="M12 16.5h.01" />
        </>
    ),
    save: (
        <>
            <path d="M12 4v11" />
            <path d="M7 10l5 5 5-5" />
            <path d="M5 20h14" />
        </>
    ),
};

const Icon = ({ name }) => (
    <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {PATHS[name]}
    </svg>
);

export default Icon;
