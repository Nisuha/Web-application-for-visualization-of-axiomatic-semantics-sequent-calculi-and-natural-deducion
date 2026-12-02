import React, { useEffect, useRef, useState } from "react";
import "./SaveMenu.css";
import { saveAsImage } from "./exportImage.js";
import { saveText } from "./saveText.js";
import { getTexts } from "../../translations";
import Icon from "../Icon.jsx";


const SaveMenu = ({ treeElement, latex, slovak, pictureNotes }) => {
    const t = getTexts(slovak);
    const [open, setOpen] = useState(false);
    const box = useRef(null);

    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const closeOutside = (event) => {
            if (box.current && !box.current.contains(event.target)) {
                setOpen(false);
            }
        };
        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", closeOutside);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("mousedown", closeOutside);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [open]);

    function savePicture() {
        const above = pictureNotes ? pictureNotes() : null;
        if (above) {
            saveAsImage(treeElement(), "proof.png", above);
        } else {
            saveAsImage(treeElement(), "proof.png");
        }
    }

    function choose(save) {
        setOpen(false);
        save();
    }

    return (
        <div className="save-menu" ref={box}>
            <button className="button-default proof-save-menu" aria-haspopup="menu" aria-expanded={open}
                onClick={() => setOpen(!open)}>
                <Icon name="save" />{t.save}<Icon name="down" />
            </button>
            {open &&
                <div className="save-menu-list" role="menu">
                    <button role="menuitem" className="save-menu-item proof-save"
                        onClick={() => choose(() => savePicture())}>{t.savePicture}</button>
                    <button role="menuitem" className="save-menu-item proof-latex"
                        onClick={() => choose(() => saveText(latex(), "proof.txt"))}>{t.saveLatex}</button>
                </div>}
        </div>
    );
};

export default SaveMenu;
