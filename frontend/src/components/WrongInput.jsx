import React from 'react';
import Icon from "./Icon.jsx";

const WrongInput = ({ text }) => {
    return (
        <div className="wrong-input input-error" role="alert">
            <Icon name="alert" />
            <p>{text}</p>
        </div>
    );

}

export default WrongInput