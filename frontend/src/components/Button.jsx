import React from 'react';

const Button = ({ children, onClick, theme, label }) => {
  return (
    <button className={"button-" + theme} onClick={onClick} aria-label={label}>{children}</button>
  );
};

export default Button;



