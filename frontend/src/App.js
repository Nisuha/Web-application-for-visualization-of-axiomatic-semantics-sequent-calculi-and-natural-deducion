import "./App.css";
import Editor from "@monaco-editor/react";
import Icon from "./components/Icon.jsx";
import RulesPanel from "./components/RulesPanel.jsx";
import React, { useState, useEffect, useRef, useCallback } from "react";
import ProofBuilder from "./logic/hoare/proof.js";
import Button from "./components/Button.jsx";
import ExampleButton from "./components/hoare/ExampleButton.jsx";
import WrongInput from "./components/WrongInput.jsx";
import HelpWindow from "./components/HelpWindow.jsx";
import DropDown from "./components/DropButton.jsx";
import Language from "./components/Language.jsx";
import ProofPanel from "./components/hoare/ProofPanel.jsx";
import CalculusSwitch, { HOARE, SEQUENT, NATURAL } from "./components/CalculusSwitch.jsx";
import Examples from "./components/deduction/Examples.jsx";
import SequentPanel from "./components/sequent/SequentPanel.jsx";
import NaturalPanel from "./components/natural/NaturalPanel.jsx";
import { parseSequent, parseConsequence } from "./logic/deduction/parser.js";
import { loopPlaces } from "./logic/hoare/parser.js";
import { tripleError } from "./logic/hoare/inputErrors.js";
import { findProof } from "./logic/sequent/search.js";
import { EXAMPLES as SEQUENT_EXAMPLES } from "./logic/sequent/examples.js";
import { EXAMPLES as NATURAL_EXAMPLES } from "./logic/natural/examples.js";
import { getTexts } from "./translations";


function App() {
  const editorRef = useRef(null);
  const [isWrongInput, setWrongInput] = useState(false)
  const [serverError, setServerError] = useState(false)
  const [retrievedValue, setRetrievedValue] = useState(false);
  const [whileCount, setWhileCount] = useState(0)
  const [help, setHelp] = useState(false);
  const closeHelp = useCallback(() => setHelp(false), []);
  const [proof, setProof] = useState(null)
  const [proofNumber, setProofNumber] = useState(0)

  const [loops, setLoops] = useState([])
  const [invariantNumber, setInvariantNumber] = useState(0)
  const [invariantWaiting, setInvariantWaiting] = useState(false)
  const [loopsMarked, setLoopsMarked] = useState(false)
  const [activeLoop, setActiveLoop] = useState(null)
  const decorations = useRef([])
  const [slovak, setSlovak] = useState(true)
  const t = getTexts(slovak);

  const [calculus, setCalculus] = useState(HOARE)
  const [editorTexts, setEditorTexts] = useState({ [HOARE]: t.editorPlaceholder, [SEQUENT]: t.sequentPlaceholder, [NATURAL]: t.naturalPlaceholder });
  const editorText = editorTexts[calculus];
  const setEditorText = (text) => setEditorTexts((texts) => ({ ...texts, [calculus]: text }));

  const [sequentError, setSequentError] = useState(null)
  const [sequentResult, setSequentResult] = useState(null)
  const [sequentNumber, setSequentNumber] = useState(0)

  const [naturalError, setNaturalError] = useState(null)
  const [naturalInput, setNaturalInput] = useState(null)
  const [naturalNumber, setNaturalNumber] = useState(0)
  const [editorOptions, setEditorOptions] = useState({
    autoIndent: "full",
    matchBrackets: "always",
    fontSize: "18px",
    lineHeight: "27px",
    scrollBeyondLastLine: false,
    automaticLayout: true,
    scrollbar: { handleMouseWheel: false },
  })
  const targetDivRef = useRef(null);

  function handleEditorValue(editor, monaco) {
    editorRef.current = editor;
  }

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || typeof editor.deltaDecorations !== "function") {
      return;
    }
    const marks = calculus === HOARE && loopsMarked
      ? loops.map((range, index) => ({ range, options: { className: index === activeLoop ? "loop-mark loop-mark-active" : "loop-mark" } }))
      : [];
    decorations.current = editor.deltaDecorations(decorations.current, marks);
  }, [calculus, loops, loopsMarked, activeLoop])

  useEffect(() => {
    if (proofNumber + sequentNumber + naturalNumber > 0 && targetDivRef.current) {
      targetDivRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [proofNumber, sequentNumber, naturalNumber])



  function visualizeSequent() {
    setSequentError(null)
    try {
      const sequent = parseSequent(editorRef.current.getValue());
      setSequentResult({ sequent, result: findProof(sequent) })
      setSequentNumber((number) => number + 1)
    } catch (error) {
      if (error.code === undefined) {
        throw error
      }
      setSequentError(error)
    }
  }

  function visualizeNatural() {
    setNaturalError(null)
    try {
      setNaturalInput(parseConsequence(editorRef.current.getValue()))
      setNaturalNumber((number) => number + 1)
    } catch (error) {
      if (error.code === undefined) {
        throw error
      }
      setNaturalError(error)
    }
  }

  async function getEditorValue() {
    if (calculus === SEQUENT) {
      visualizeSequent()
      return
    }
    if (calculus === NATURAL) {
      visualizeNatural()
      return
    }
    setRetrievedValue(false)
    setLoopsMarked(false)
    setWrongInput(false)
    setServerError(false)
    let input = editorRef.current.getValue();
    const myParser = new ProofBuilder(input);
    try {
      myParser.inputcheck()
      let whileCount = myParser.isWhileStatement()
      setWhileCount(whileCount)
      if (whileCount !== 0) {
        setRetrievedValue(true)
        setLoops(loopPlaces(input))
        setInvariantNumber((number) => number + 1)
        setInvariantWaiting(true)
        setActiveLoop(null)
        setLoopsMarked(true)
      } else {
        showProof(await myParser.calculateProblem(input));
      }
    } catch (error) {
      if (error.msg === undefined) {
        setServerError(true)
        return
      }
      setWrongInput(tripleError(input) || { code: "other", line: null })
      return
    }
  }

  function showProof(newProof) {
    setProof(newProof)
    setProofNumber((number) => number + 1)
  }

  async function calculateProblemWithInvariant(invariant) {
    let input = editorRef.current.getValue();
    const myParser = new ProofBuilder(input);
    setServerError(false)
    try {
      showProof({ ...(await myParser.calculateProblem(input, invariant)), invariant });
    } catch (error) {
      setServerError(true)
      return
    }
    setInvariantWaiting(false)
    setLoopsMarked(false)
  }

  const invariant = calculus === HOARE && retrievedValue !== false ? {
    number: invariantNumber,
    fields: whileCount > 1
      ? Array.from({ length: whileCount }, (_, index) => t.invariantLoop(index + 1, loops[index] ? loops[index].startLineNumber : null))
      : [null],
    waiting: invariantWaiting,
    onConfirm: calculateProblemWithInvariant,
    onFocusLoop: setActiveLoop,
    onBlurLoop: () => setActiveLoop(null),
  } : null;


  useEffect(() => {
    const texts = getTexts(slovak);
    setEditorTexts((old) => ({
      [HOARE]: old[HOARE].includes("//") ? texts.editorPlaceholder : old[HOARE],
      [SEQUENT]: old[SEQUENT].includes("//") ? texts.sequentPlaceholder : old[SEQUENT],
      [NATURAL]: old[NATURAL].includes("//") ? texts.naturalPlaceholder : old[NATURAL],
    }))
  }, [slovak])


  const hasInputError = (calculus === HOARE && isWrongInput !== false) || (calculus === SEQUENT && sequentError !== null)
    || (calculus === NATURAL && naturalError !== null);


  const hasResult = (calculus === HOARE && proof !== null) || (calculus === SEQUENT && sequentResult !== null)
    || (calculus === NATURAL && naturalInput !== null);

  return (
    <div className="App">
      <header className="app-header">
        <span className="app-title">{t.appTitle}</span>
        <CalculusSwitch calculus={calculus} setCalculus={setCalculus} slovak={slovak} />
        <Language slovak={slovak} setSlovak={setSlovak} />
      </header>
      <div className="frame-6">
        <Button theme="default orange" onClick={getEditorValue}><Icon name="play" />{t.visualize}</Button>
        {calculus === HOARE && <ExampleButton slovak={slovak} setEditorText={setEditorText} />}
        {calculus === SEQUENT && <Examples key="sequent" id="sequent-example" examples={SEQUENT_EXAMPLES} slovak={slovak} setEditorText={setEditorText} />}
        {calculus === NATURAL && <Examples key="natural" id="natural-example" examples={NATURAL_EXAMPLES} slovak={slovak} setEditorText={setEditorText} />}
        <Button theme="default help" onClick={() => setHelp(true)}><Icon name="help" />{t.help}</Button>
        {help && <HelpWindow slovak={slovak} calculus={calculus} onClose={closeHelp} />}
        <DropDown handleclick={setEditorOptions} />
      </div>


      <div className="frame-7">
        <div className="editor-column">
          <div className={"editor-box" + (hasInputError ? " editor-box-error" : "")}>
            <Editor
              options={editorOptions}
              language="apex"
              value={editorText}
              height={"400px"}
              width={"100%"}
              onChange={(value) => { setEditorText(value); setLoopsMarked(false); }}
              onMount={handleEditorValue}
            />
          </div>

          <div className="editor-message">
            {calculus === HOARE && isWrongInput !== false && <WrongInput text={t.hoareInputError(isWrongInput)} />}
            {calculus === HOARE && serverError && <WrongInput text={t.serverUnavailable} />}
            {calculus === SEQUENT && sequentError !== null && <WrongInput text={t.sequentError(sequentError)} />}
            {calculus === NATURAL && naturalError !== null && <WrongInput text={t.naturalError(naturalError)} />}
          </div>
        </div>
        <RulesPanel calculus={calculus} slovak={slovak} invariant={invariant} />
      </div>

      <div ref={targetDivRef} id="target-div" className="proof-card" hidden={!hasResult}>
        <h2 className="proof-card-title">{t.proofTreeTitle}</h2>
        {proof !== null && <ProofPanel key={proofNumber} proof={proof} slovak={slovak} hidden={calculus !== HOARE} />}
        {sequentResult !== null && <SequentPanel key={"sequent" + sequentNumber} sequent={sequentResult.sequent} result={sequentResult.result} slovak={slovak} hidden={calculus !== SEQUENT} />}
        {naturalInput !== null && <NaturalPanel key={"natural" + naturalNumber} input={naturalInput} slovak={slovak} hidden={calculus !== NATURAL} />}
      </div>

    </div>
  );
}


export default App;
