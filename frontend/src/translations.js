

const sk = {
    editorPlaceholder: "//Zadajte Hoareovu trojicu",
    visualize: "Vizualizovať",
    help: "Nápoveda",
    stepByStep: "Krok za krokom",
    wholeProof: "Celý dôkaz",

    save: "Uložiť",
    savePicture: "Obrázok",
    saveLatex: "LaTeX",
    previous: "Predošlý",
    next: "Ďalší",
    startAgain: "Začať odznova",
    alphaRenamed: (renamed) => (renamed.length === 1
        ? `Viazaná premenná ${renamed[0].from} bola premenovaná na ${renamed[0].to} (α-konverzia).`
        : `Viazané premenné boli premenované: ${renamed.map((one) => one.from + " na " + one.to).join(", ")} (α-konverzia).`),
    falseImplication: "Červená implikácia neplatí.",
    falseImplicationsShow: "Ukázať protipríklad",
    falseImplicationsTitle: "Protipríklady k nesprávnym implikáciám",
    falseImplicationsClose: "Zavrieť",
    counterexample: "Neplatí napríklad pre:",
    counterexampleNoVariables: "Neplatí pre žiadne hodnoty premenných.",

    hoareInputError: (error) => ({
        empty: "Prázdny vstup.",
        missingPrecondition: "Chýba prepodmienka { }.",
        missingPostcondition: "Chýba postpodmienka { }.",
        missingSemicolon: "Chýba ; alebo postpodmienka.",
        afterSemicolon: "Za ; chýba príkaz.",
        assignmentSign: "Priradenie sa píše :=.",
        missingElse: "Chýba else.",
        missingDo: "Chýba do.",
        missingParenthesis: "Chýba zátvorka ).",
        unknownCharacter: `Neznámy znak „${error.character}“.`,
        other: "Chybný zápis.",
    })[error.code] + (error.line ? ` (riadok ${error.line})` : ""),
    serverUnavailable: "Server nie je dostupný.",
    ruleNotUsable: "Toto pravidlo nie je možné použiť.",


    invariantTab: "Invariant",
    invariantMissing: "Chýba invariant cyklu",
    invariantExplain: "Na dokončenie dôkazu treba invariant cyklu zvýrazneného v editore. Invariant platí pred cyklom aj po každom jeho prechode.",
    invariantField: "Invariant",
    invariantPlaceholder: "napríklad x <= 6",
    invariantConfirm: "Potvrdiť a dokázať",

    rulesHoare: "Pravidlá Hoareovej logiky",
    rulesConsequence: "Pravidlá následku",
    hoareRefusal: {
        otherConsequence: "Tu sa hodí iný variant pravidla následku.",
        noConsequence: "Pravidlo následku tu netreba.",
        prover: "Server nie je dostupný.",
        missingFormula: "Napíš formulu.",
    },
    hoareFillFormulas: "Formuly dopĺňa aplikácia",
    hoareManyLoops: "Automatický dôkaz je iba pre program s najviac jedným cyklom.",
    hoareFormulaField: {
        middle: "Podmienka medzi príkazmi",
        precondition: "Nová prepodmienka",
        postcondition: "Nová postpodmienka",
    },

    pasteExample: "Vložiť príklad",
    exampleIncrement: "Jednoduchá inkrementácia",
    exampleSwap: "Výmena premenných",
    exampleAbsolute: "Absolútna hodnota",
    exampleDynamic: "Dynamická inkrementácia",
    exampleDivision: "Delenie prirodzených čísel",


    calculusHoare: "Axiomatická sémantika",
    calculusSequent: "Sekventový kalkul",
    sequentPlaceholder: "//Zadajte sekvent, napríklad: p, p => q |- q",
    proofDone: "Dôkaz je hotový.",
    sequentNotProvable: "Tento sekvent nie je dokázateľný.",
    sequentNotFound: (depth) => `Dôkaz sa nepodarilo nájsť do hĺbky ${depth} pravidiel. Neznamená to, že neexistuje.`,

    modePlayground: "Vlastný dôkaz",
    zoomIn: "Zväčšiť",
    zoomOut: "Zmenšiť",
    zoomReset: "Pôvodná veľkosť (100 %)",
    naturalNotProvable: "Tento úsudok nie je dokázateľný.",
    naturalNotFound: (depth) => `Úsudok je dokázateľný, ale dôkaz sa nepodarilo nájsť do hĺbky ${depth} pravidiel.`,
    naturalNotPropositional: "Automatický dôkaz je iba pre výrokovú logiku.",
    check: "Skontrolovať",
    checkLegend: "✓ sekvent sa dá dokázať   ✗ sekvent sa nedá dokázať   ? nepodarilo sa zistiť",
    checkTitle: {
        proved: "Tento sekvent sa dá dokázať.",
        notProvable: "Tento sekvent sa nedá dokázať.",
        notFound: "Nepodarilo sa zistiť, či sa tento sekvent dá dokázať.",
    },
    removeRule: "Zrušiť pravidlo",
    ruleGroups: {
        logical: "Logické pravidlá", structural: "Štrukturálne pravidlá", identityCut: "Identita a rez",
        introduction: "Zavádzacie pravidlá", elimination: "Eliminačné pravidlá", contradiction: "Spor", hypothesis: "Hypotéza",
    },
    ruleSides: { left: "Ľavé", right: "Pravé" },
    ruleQuestion: {
        term: (variable) => `term, ktorý sa dosadí za ${variable}:`,
        variable: (variable) => `nová premenná namiesto ${variable}:`,
        formula: () => "formula rezu:",
    },
    applyRule: "Použiť",
    backToRules: "Späť",
    showTerms: "Zobraziť termy zo sekventu",
    noTerms: "V sekvente nie je žiadny term, ktorý sa dá dosadiť.",
    sequentRuleError: (error, label) => {
        const needs = { term: "Zadajte term.", variable: "Zadajte premennú.", formula: "Zadajte formulu." };
        const sentences = {
            notApplicable: sk.ruleNotUsable,
            missingInput: needs[error.needs],
            notVariable: "Treba premennú, nie term.",
            variableNotFresh: `Premenná ${error.variable} nie je nová: má voľný výskyt vo formule ${error.where}.`,
        };
        return sentences[error.code];
    },

    calculusNatural: "Prirodzená dedukcia",
    appTitle: "Vizualizácia dôkazov",
    helpTitle: "Nápoveda",
    helpClose: "Zavrieť nápovedu",
    helpTopics: [
        {
            id: "welcome", title: "Vitajte", blocks: [
                { p: "Aplikácia **Vizualizácia dôkazov** ukazuje dôkazy ako stromy v troch častiach logiky. Dôkaz si môžete nechať zostrojiť a prejsť krok za krokom, alebo ho postaviť sami." },
                {
                    list: [
                        "**Axiomatická sémantika**: správnosť programov pomocou Hoareových trojíc.",
                        "**Sekventový kalkul**: dôkazy sekventov vo výrokovej a predikátovej logike.",
                        "**Prirodzená dedukcia**: dôkazy formúl pomocou zavádzacích a eliminačných pravidiel.",
                    ]
                },
                { h: "Ako začať" },
                {
                    steps: [
                        "V hlavičke vyberte časť logiky.",
                        "Napíšte vstup do editora alebo vyberte príklad z ponuky vedľa tlačidla **Vizualizovať**.",
                        "Stlačte **Vizualizovať**.",
                        "Pod editorom sa ukáže dôkazový strom.",
                    ]
                },
                { h: "Obrazovka" },
                {
                    list: [
                        "**Hlavička**: výber časti logiky, vpravo jazyk (SK / EN).",
                        "**Nad editorom**: Vizualizovať, ponuka príkladov, Nápoveda a veľkosť písma editora.",
                        "**Editor**: sem sa píše vstup. Chybný vstup dostane červený rámik a pod editorom krátku hlášku, napríklad `Chýba do.`",
                        "**Panel vedľa editora**: karta **Syntax** ukazuje, ako sa vstup zapisuje, karta **Pravidlá** všetky pravidlá. Pri cykle v axiomatickej sémantike pribudne karta **Invariant**.",
                    ]
                },
                { h: "Dôkazový strom" },
                {
                    list: [
                        "**Krok za krokom**: na začiatku je iba záver (koreň stromu). **Ďalší** pridá jedno pravidlo, **Predošlý** ho vráti, **Začať odznova** vráti všetky kroky.",
                        "**Celý dôkaz**: celý strom naraz.",
                        "**Vlastný dôkaz**: dôkaz staviate sami.",
                        "**Uložiť**: **Obrázok** (`proof.png`) alebo **LaTeX** (`proof.txt`, potrebuje balík `bussproofs`, v axiomatickej sémantike aj `xcolor`).",
                        "**− 100 % +** v pravom dolnom rohu stromu ho zmenší alebo zväčší; kliknutie na percentá vráti 100 %.",
                    ]
                },
                { h: "Vlastný dôkaz" },
                {
                    steps: [
                        "Kliknite na otvorené miesto (prerušovaná čiara a `?`).",
                        "V okne pri ňom vyberte pravidlo.",
                        "Ak pravidlo potrebuje formulu, term alebo premennú, napíšte ju a stlačte **Použiť**; **Späť** vráti zoznam pravidiel.",
                    ]
                },
                {
                    list: [
                        "Pravidlo, ktoré sa nedá použiť, okno odmietne.",
                        "Krížik **×** pri pravidle ho zruší aj so všetkým nad ním.",
                        "**Predošlý** vráti poslednú akciu, **Začať odznova** celý strom.",
                        "Keď je všetko uzavreté, ukáže sa `Dôkaz je hotový.`",
                    ]
                },
            ]
        },
        {
            id: "hoare", calculus: "hoare", title: "Axiomatická sémantika", blocks: [
                { p: "Dokazuje sa správnosť programu: ak pred vykonaním programu platí **prepodmienka**, potom po jeho vykonaní platí **postpodmienka**. Zapisuje sa to Hoareovou trojicou `{ prepodmienka } program { postpodmienka }`." },
                { h: "Syntax" },
                { syntax: true },
                { h: "Pravidlá" },
                { rules: true },
                { p: "Pravidlá následku pridávajú implikácie. Overuje ich server (Z3); implikácia **červenou** neplatí a dôkaz potom nie je platný. Odkaz **Ukázať protipríklad** otvorí okno so všetkými nesprávnymi implikáciami a s hodnotami premenných, pre ktoré neplatia." },
                { h: "Ako používať", card: true },
                {
                    steps: [
                        "Napíšte trojicu, napríklad `{x = 1} x := x + 1 {x = 2}`, alebo vyberte príklad.",
                        "Stlačte **Vizualizovať**.",
                        "Ak program obsahuje jeden `while`, otvorí sa karta **Invariant**. Napíšte invariant a stlačte **Potvrdiť a dokázať**. Program s viacerými cyklami sa otvorí rovno vo **Vlastnom dôkaze**. Pri takom programe sú režimy **Krok za krokom** a **Celý dôkaz** nedostupné.",
                        "Strom si pozrite **krok za krokom** alebo **celý**, alebo ho postavte v režime **Vlastný dôkaz**.",
                    ]
                },
                { sub: "Vlastný dôkaz" },
                {
                    list: [
                        "Kliknite na ktorúkoľvek otvorenú trojicu, v ľubovoľnom poradí.",
                        "Na začiatku nie je zaškrtnuté pole **Formuly dopĺňa aplikácia**. Keď ho zaškrtnete, iba vyberáte pravidlá.",
                        "Bez neho píšete formuly sami: pri **3 AS** podmienku medzi príkazmi, pri pravidle následku novú prepodmienku a/alebo postpodmienku.",
                        "Pri programe s viacerými cyklami píšete formuly vždy sami, aj invariant každého cyklu.",
                        "**1 AS** sa dá použiť, len keď je prepodmienka presne dosadením do postpodmienky; inak najprv použite pravidlo následku.",
                    ]
                },
            ]
        },
        {
            id: "sequent", calculus: "sequent", title: "Sekventový kalkul", blocks: [
                { p: "Sekvent `Γ ⊢ Δ` hovorí, že z formúl vľavo vyplýva aspoň jedna formula vpravo. Dôkaz sa stavia od sekventu nahor, kým každá vetva nekončí axiómou, napríklad (id)." },
                { h: "Syntax" },
                { syntax: true },
                { h: "Pravidlá" },
                { rules: true },
                { h: "Ako používať", card: true },
                {
                    steps: [
                        "Napíšte sekvent, napríklad `p, p ⇒ q ⊢ q`, alebo vyberte príklad.",
                        "Stlačte **Vizualizovať**. Aplikácia dôkaz nájde sama (najviac 25 pravidiel v jednej vetve).",
                        "Strom si pozrite **krok za krokom** alebo **celý**, alebo ho postavte v režime **Vlastný dôkaz**.",
                    ]
                },
                { sub: "Vlastný dôkaz" },
                {
                    list: [
                        "Kliknite na formulu v otvorenom sekvente a vyberte pravidlo.",
                        "(∀l) a (∃r) sa pýtajú na term (**Zobraziť termy zo sekventu** ich ponúkne), (∀r) a (∃l) na novú premennú, (cut) na formulu.",
                        "**Skontrolovať** označí otvorené sekventy: ✓ dá sa dokázať, ✗ nedá sa dokázať, ? nepodarilo sa zistiť.",
                        "Ak by dosadenie zachytilo viazanú premennú, aplikácia ju premenuje (α-konverzia).",
                    ]
                },
            ]
        },
        {
            id: "natural", calculus: "natural", title: "Prirodzená dedukcia", blocks: [
                { p: "Formula sa dokazuje z predpokladov zavádzacími (I) a eliminačnými (E) pravidlami. Niektoré pravidlá si dočasne vezmú hypotézu a potom ju uzavrú. Dôkaz je hotový, keď je každý list predpokladom alebo uzavretou hypotézou." },
                { h: "Syntax" },
                { syntax: true },
                { h: "Pravidlá" },
                { rules: true },
                { h: "Ako používať", card: true },
                {
                    steps: [
                        "Napíšte formulu, napríklad `p ⇒ (q ⇒ p)`, alebo predpoklady a formulu: `p, p ⇒ q ⊢ q`.",
                        "Stlačte **Vizualizovať**. Vo výrokovej logike aplikácia nájde dôkaz sama (najviac 25 pravidiel v jednej vetve). Vstup s kvantifikátormi alebo predikátmi sa otvorí rovno v režime **Vlastný dôkaz**. Pri takom vstupe sú režimy **Krok za krokom** a **Celý dôkaz** nedostupné.",
                        "Nad stromom je zoznam **Hypotézy**: každá hypotéza má písmeno, ktoré je aj pri pravidle, ktoré ju uzavrelo.",
                    ]
                },
                { sub: "Vlastný dôkaz" },
                {
                    list: [
                        "Kliknite na otvorenú formulu a vyberte pravidlo; eliminačné pravidlá sa pýtajú na formulu, (∃I) na term, (∀I) a (∃E) na novú premennú.",
                        "**uzavrieť hypotézou** uzavrie formulu, ktorá je otvorenou hypotézou alebo predpokladom.",
                        "**Ukázať iba použiteľné pravidlá** skryje pravidlá, ktoré sa na formulu nedajú použiť.",
                    ]
                },
            ]
        },
    ],
    // Syntax
    syntaxTab: "Syntax",
    syntaxHoare: [
        {
            title: "Trojica", rows: [
                { what: "prepodmienka, program, postpodmienka", code: "{x >= 0} x := x + 1 {x >= 1}" },
            ]
        },
        {
            title: "Podmienky", rows: [
                { what: "porovnanie", code: "=  <  >  <=  >=" },
                { what: "spojky (slovom alebo symbolom)", code: "and  ∧    or  ∨    not  ¬" },
                { what: "pravda, nepravda", code: "true  false" },
            ]
        },
        {
            title: "Výrazy", rows: [
                { what: "operácie", code: "+  -  *" },
                { what: "čísla", code: "ℤ = {…, -2, -1, 0, 1, 2, …}" },
                { what: "unárne mínus pri čísle", code: "-5" },
                { what: "unárne mínus pri premennej (zápis -x je neplatný)", code: "-1 * x" },
                { what: "premenné", code: "x  sum  y1" },
            ]
        },
    ],
    syntaxSequentInput: {
        title: "Sekvent", rows: [
            { what: "formuly, znak ⊢, formuly", code: "p, p ⇒ q ⊢ q" },
            { what: "jedna strana môže byť prázdna", code: "⊢ p ∨ ¬p" },
        ]
    },
    syntaxNaturalInput: {
        title: "Vstup", rows: [
            { what: "formula", code: "(∀x) P(x) ⇒ P(t)" },
            { what: "predpoklady, znak ⊢, formula", code: "p, p ⇒ q ⊢ q" },
        ]
    },
    syntaxFormulas: [
        {
            title: "Znaky (slovom alebo symbolom)", rows: [
                { what: "negácia", code: "not  ¬" },
                { what: "a zároveň", code: "and  ∧" },
                { what: "alebo", code: "or  ∨" },
                { what: "implikácia", code: "=>  ⇒" },
                { what: "pravda, nepravda", code: "true  ⊤    false  ⊥" },
                { what: "pre všetky, existuje", code: "forall  ∀    exists  ∃" },
                { what: "turniket", code: "|-  ⊢" },
            ]
        },
        {
            title: "Písmená", rows: [
                { what: "výroková premenná", code: "p  q  r" },
                { what: "predikát", code: "P(x)  R(x, y)" },
                { what: "term", code: "x  a  f(x)" },
            ]
        },
        {
            title: "Kvantifikátor", rows: [
                { what: "premenná v zátvorkách", code: "(forall x) P(x)" },
                { what: "platí iba pre to, čo je hneď za ním", code: "(forall x) (P(x) and Q(x))" },
            ]
        },
    ],
    rulesPanelTitle: "Pravidlá",
    proofTreeTitle: "Dôkazový strom",
    hoareRuleNames: {
        assignment: "Príkaz priradenia", skip: "Prázdny príkaz", sequence: "Postupnosť príkazov",
        conditional: "Podmienený príkaz", loop: "Príkaz cyklu", consequence: "Pravidlo následku",
        leftConsequence: "Ľavý variant pravidla následku", rightConsequence: "Pravý variant pravidla následku",
    },
    rulesFreshSequent: "y nemá voľný výskyt v sekvente",
    rulesFreshNatural: "y nemá voľný výskyt v závere ani v otvorených hypotézach",
    chooseCalculus: "Čo chcete dokazovať",
    naturalPlaceholder: "//Zadajte formulu alebo predpoklady a formulu, napríklad: p, p => q |- q",
    assistedRules: "Ukázať iba použiteľné pravidlá",
    ruleHypothesis: "uzavrieť hypotézou",
    naturalHypotheses: "Hypotézy:",
    naturalShowTerms: "Zobraziť termy z dokazovanej formuly a hypotéz",
    naturalNoTerms: "V dokazovanej formule ani v hypotézach nie je žiadny term, ktorý sa dá dosadiť.",
    naturalQuestion: (rule, needs, variable) => {
        if (needs === "variable") {
            return `nová premenná namiesto ${variable}:`;
        }
        if (needs === "term") {
            return `term, ktorý sa dosadí za ${variable}:`;
        }
        return {
            andE1: "druhá formula konjunkcie, ψ vo φ ∧ ψ:",
            andE2: "prvá formula konjunkcie, φ vo φ ∧ ψ:",
            orE: "disjunkcia φ ∨ ψ, ktorá sa rozoberie na dva prípady:",
            impliesE: "formula φ z φ ⇒ ψ:",
            notE: "formula φ, ktorá spolu s ¬φ vedie k sporu:",
            forallE: "formula (∀x) φ, ktorej inštanciou je dokazovaná formula:",
            existsE: "formula (∃x) φ:",
        }[rule];
    },
    naturalRuleError: (error, label) => {
        const signs = { not: "¬", and: "∧", or: "∨", implies: "⇒", top: "⊤", bottom: "⊥", forall: "∀", exists: "∃" };
        const sign = signs[error.expected];
        const sentences = {
            notApplicable: error.reason === "givenShape" ? `Formula musí mať hlavný znak ${sign}.` : sk.ruleNotUsable,
            notInstance: "Formula nie je inštanciou zadanej formuly.",
            noHypothesis: sk.ruleNotUsable,
        };
        return sentences[error.code] || sk.sequentRuleError(error, label);
    },
    naturalError: (error) => {
        const sentences = {
            missingConclusion: "Chýba záver.",
            tooManyConclusions: "Za ⊢ môže byť iba jedna formula.",
            tooManyTurnstiles: "Vstup môže obsahovať iba jeden znak ⊢.",
        };
        if (sentences[error.code] === undefined) {
            return sk.sequentError(error);
        }
        return sentences[error.code];
    },

    sequentError: (error) => {
        const found = error.found;
        const capital = found !== null && /^[A-Z]/.test(found);
        const sentences = {
            missingTurnstile: "V sekvente chýba znak ⊢ (dá sa napísať aj ako |-).",
            tooManyTurnstiles: "Sekvent môže obsahovať iba jeden znak ⊢.",
            emptySequent: "Sekvent je prázdny. Aspoň na jednej strane znaku ⊢ musí byť formula.",
            unknownCharacter: `Neznámy znak „${found}“.`,
            smallPredicate: "Predikát sa píše veľkým písmenom: P(x).",
            expectedTerm: capital
                ? "Term sa píše malým písmenom: x, f(x)."
                : "Na tomto mieste chýba term, napríklad x alebo f(x).",
            expectedVariable: "Chýba premenná kvantifikátora.",
            quantifierParentheses: "Kvantifikátor sa píše (forall x).",
            missingFormula: "Chýba formula.",
            missingClosingParenthesis: "Chýba zátvorka ).",
            unexpected: found === null ? "Neúplný zápis." : `Nečakané „${found}“.`,
        };
        return sentences[error.code];
    },
};

const en = {
    editorPlaceholder: "//Enter Hoare Triple",
    visualize: "Visualize",
    help: " Help ",
    stepByStep: "Step by step",
    wholeProof: "Whole proof",
    save: "Save",
    savePicture: "Picture",
    saveLatex: "LaTeX",
    previous: "Previous",
    next: "Next",
    startAgain: "Start again",
    alphaRenamed: (renamed) => (renamed.length === 1
        ? `The bound variable ${renamed[0].from} was renamed to ${renamed[0].to} (α-conversion).`
        : `The bound variables were renamed: ${renamed.map((one) => one.from + " to " + one.to).join(", ")} (α-conversion).`),
    falseImplication: "The red implication does not hold.",
    falseImplicationsShow: "Show a counterexample",
    falseImplicationsTitle: "Counterexamples to the wrong implications",
    falseImplicationsClose: "Close",
    counterexample: "It does not hold, for example, for:",
    counterexampleNoVariables: "It holds for no values of the variables.",
    hoareInputError: (error) => ({
        empty: "Empty input.",
        missingPrecondition: "The precondition { } is missing.",
        missingPostcondition: "The postcondition { } is missing.",
        missingSemicolon: "A ; or the postcondition is missing.",
        afterSemicolon: "A statement is missing after ;.",
        assignmentSign: "An assignment is written :=.",
        missingElse: "else is missing.",
        missingDo: "do is missing.",
        missingParenthesis: "A parenthesis ) is missing.",
        unknownCharacter: `Unknown character "${error.character}".`,
        other: "Wrong notation.",
    })[error.code] + (error.line ? ` (line ${error.line})` : ""),
    serverUnavailable: "The server is not available.",
    ruleNotUsable: "This rule cannot be used.",


    invariantTab: "Invariant",
    invariantMissing: "The invariant of the loop is missing",
    invariantExplain: "The proof needs the invariant of the loop marked in the editor. An invariant holds before the loop and after each of its runs.",
    invariantField: "Invariant",
    invariantPlaceholder: "for example x <= 6",
    invariantConfirm: "Confirm and prove",

    rulesHoare: "Rules of Hoare logic",
    rulesConsequence: "Consequence rules",
    hoareRefusal: {
        otherConsequence: "Another variant of the consequence rule fits here.",
        noConsequence: "No consequence rule is needed here.",
        prover: "The server is not available.",
        missingFormula: "Write a formula.",
    },
    hoareFillFormulas: "The application fills in the formulas",
    hoareManyLoops: "The automatic proof is only for a program with at most one loop.",
    hoareFormulaField: {
        middle: "Condition between the statements",
        precondition: "New precondition",
        postcondition: "New postcondition",
    },

    pasteExample: "Paste example",
    exampleIncrement: "Simple increment",
    exampleSwap: "Swap variables",
    exampleAbsolute: "Absolute value",
    exampleDynamic: "Dynamic value increment",
    exampleDivision: "Division of Natural numbers",


    calculusHoare: "Axiomatic semantics",
    calculusSequent: "Sequent calculus",
    sequentPlaceholder: "//Enter a sequent, for example: p, p => q |- q",
    proofDone: "The proof is complete.",
    sequentNotProvable: "This sequent cannot be proved.",
    sequentNotFound: (depth) => `No proof was found up to the depth of ${depth} rules. That does not mean there is none.`,

    modePlayground: "Your proof",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    zoomReset: "Original size (100 %)",

    naturalNotProvable: "This inference cannot be proved.",
    naturalNotFound: (depth) => `The inference is provable, but no proof was found within ${depth} rules.`,
    naturalNotPropositional: "The automatic proof is for propositional logic only.",
    check: "Check",
    checkLegend: "✓ the sequent can be proved   ✗ the sequent cannot be proved   ? could not be decided",
    checkTitle: {
        proved: "This sequent can be proved.",
        notProvable: "This sequent cannot be proved.",
        notFound: "It could not be decided whether this sequent can be proved.",
    },
    removeRule: "Remove rule",
    ruleGroups: {
        logical: "Logical rules", structural: "Structural rules", identityCut: "Identity and cut",
        introduction: "Introduction rules", elimination: "Elimination rules", contradiction: "Contradiction", hypothesis: "Hypothesis",
    },
    ruleSides: { left: "Left", right: "Right" },
    ruleQuestion: {
        term: (variable) => `the term to put for ${variable}:`,
        variable: (variable) => `a new variable instead of ${variable}:`,
        formula: () => "the cut formula:",
    },
    applyRule: "Apply",
    backToRules: "Back",
    showTerms: "Show the terms of the sequent",
    noTerms: "The sequent has no term that can be put in.",
    sequentRuleError: (error, label) => {
        const needs = { term: "Enter a term.", variable: "Enter a variable.", formula: "Enter a formula." };
        const sentences = {
            notApplicable: en.ruleNotUsable,
            missingInput: needs[error.needs],
            notVariable: "A variable is needed, not a term.",
            variableNotFresh: `The variable ${error.variable} is not new: it is free in the formula ${error.where}.`,
        };
        return sentences[error.code];
    },

    calculusNatural: "Natural deduction",
    appTitle: "Proof visualization",
    helpTitle: "Help",
    helpClose: "Close the help",
    helpTopics: [
        {
            id: "welcome", title: "Welcome", blocks: [
                { p: "**Proof visualization** shows proofs as trees in three parts of logic. You can have a proof made and go through it step by step, or build it yourself." },
                {
                    list: [
                        "**Axiomatic semantics**: correctness of programs with Hoare triples.",
                        "**Sequent calculus**: proofs of sequents in propositional and predicate logic.",
                        "**Natural deduction**: proofs of formulas with introduction and elimination rules.",
                    ]
                },
                { h: "Getting started" },
                {
                    steps: [
                        "Choose the part of logic in the header.",
                        "Type the input into the editor or choose an example from the list beside **Visualize**.",
                        "Press **Visualize**.",
                        "The proof tree appears under the editor.",
                    ]
                },
                { h: "The screen" },
                {
                    list: [
                        "**Header**: the part of logic, at the right the language (SK / EN).",
                        "**Above the editor**: Visualize, the list of examples, Help and the font size of the editor.",
                        "**Editor**: the input is written here. A wrong input gets a red frame and a short sentence under the editor, for example `do is missing.`",
                        "**Panel beside the editor**: the tab **Syntax** shows how the input is written, the tab **Rules** all the rules. With a loop in axiomatic semantics the tab **Invariant** is added.",
                    ]
                },
                { h: "The proof tree" },
                {
                    list: [
                        "**Step by step**: at first there is only the conclusion (the root of the tree). **Next** adds one rule, **Previous** takes it back, **Start again** takes back all the steps.",
                        "**Whole proof**: the whole tree at once.",
                        "**Your proof**: you build the proof yourself.",
                        "**Save**: **Picture** (`proof.png`) or **LaTeX** (`proof.txt`, needs the package `bussproofs`, in axiomatic semantics also `xcolor`).",
                        "**− 100 % +** in the bottom right corner of the tree makes it smaller or larger; a click on the percentage goes back to 100 %.",
                    ]
                },
                { h: "Your proof" },
                {
                    steps: [
                        "Click an open place (a dashed line and `?`).",
                        "Choose a rule in the window beside it.",
                        "If the rule needs a formula, a term or a variable, type it and press **Apply**; **Back** returns to the rules.",
                    ]
                },
                {
                    list: [
                        "A rule that cannot be used is refused.",
                        "The cross **×** at a rule removes it with everything above it.",
                        "**Previous** takes back the last action, **Start again** the whole tree.",
                        "When everything is closed, `The proof is complete.` appears.",
                    ]
                },
            ]
        },
        {
            id: "hoare", calculus: "hoare", title: "Axiomatic semantics", blocks: [
                { p: "The correctness of a program is proved: if the **precondition** holds before the program runs, then the **postcondition** holds after it has run. It is written as a Hoare triple `{ precondition } program { postcondition }`." },
                { h: "Syntax" },
                { syntax: true },
                { h: "Rules" },
                { rules: true },
                { p: "The consequence rules add implications. The server (Z3) checks them; an implication in **red** does not hold and the proof is then not valid. **Show a counterexample** opens a window with all the wrong implications and the values of the variables for which they do not hold." },
                { h: "How to use", card: true },
                {
                    steps: [
                        "Type a triple, for example `{x = 1} x := x + 1 {x = 2}`, or choose an example.",
                        "Press **Visualize**.",
                        "If the program has one `while`, the tab **Invariant** opens. Type the invariant and press **Confirm and prove**. A program with more loops opens straight in **Your proof**. For such a program the modes **Step by step** and **Whole proof** are not available.",
                        "Go through the tree **step by step** or see it **whole**, or build it in **Your proof**.",
                    ]
                },
                { sub: "Your proof" },
                {
                    list: [
                        "Click any open triple, in any order.",
                        "At the start the check box **The application fills in the formulas** is not checked. When you check it, you only choose rules.",
                        "Without it you write the formulas: at **3 AS** the condition between the statements, at a consequence rule the new precondition and/or postcondition.",
                        "In a program with more loops you always write the formulas yourself, the invariant of every loop too.",
                        "**1 AS** can be used only when the precondition is exactly the substitution into the postcondition; otherwise use a consequence rule first.",
                    ]
                },
            ]
        },
        {
            id: "sequent", calculus: "sequent", title: "Sequent calculus", blocks: [
                { p: "A sequent `Γ ⊢ Δ` says that the formulas at the left imply at least one formula at the right. The proof is built from the sequent up until every branch ends with an axiom, for example (id)." },
                { h: "Syntax" },
                { syntax: true },
                { h: "Rules" },
                { rules: true },
                { h: "How to use", card: true },
                {
                    steps: [
                        "Type a sequent, for example `p, p ⇒ q ⊢ q`, or choose an example.",
                        "Press **Visualize**. The application finds the proof itself (at most 25 rules in one branch).",
                        "Go through the tree **step by step** or see it **whole**, or build it in **Your proof**.",
                    ]
                },
                { sub: "Your proof" },
                {
                    list: [
                        "Click a formula of an open sequent and choose a rule.",
                        "(∀l) and (∃r) ask for a term (**Show the terms of the sequent** offers them), (∀r) and (∃l) for a new variable, (cut) for a formula.",
                        "**Check** marks the open sequents: ✓ provable, ✗ not provable, ? could not be found out.",
                        "If a substitution would capture a bound variable, the application renames it (α-conversion).",
                    ]
                },
            ]
        },
        {
            id: "natural", calculus: "natural", title: "Natural deduction", blocks: [
                { p: "A formula is proved from premises by introduction (I) and elimination (E) rules. Some rules take a hypothesis for a while and then discharge it. The proof is complete when every leaf is a premise or a discharged hypothesis." },
                { h: "Syntax" },
                { syntax: true },
                { h: "Rules" },
                { rules: true },
                { h: "How to use", card: true },
                {
                    steps: [
                        "Type a formula, for example `p ⇒ (q ⇒ p)`, or premises and a formula: `p, p ⇒ q ⊢ q`.",
                        "Press **Visualize**. In propositional logic the application finds the proof itself (at most 25 rules in one branch). An input with quantifiers or predicates opens directly in **Your proof**. For such an input the modes **Step by step** and **Whole proof** are not available.",
                        "Above the tree is the list **Hypotheses**: every hypothesis has a letter, which is also at the rule that discharged it.",
                    ]
                },
                { sub: "Your proof" },
                {
                    list: [
                        "Click an open formula and choose a rule; the elimination rules ask for a formula, (∃I) for a term, (∀I) and (∃E) for a new variable.",
                        "**close by a hypothesis** closes a formula that is an open hypothesis or a premise.",
                        "**Show only usable rules** hides the rules that cannot be used on the formula.",
                    ]
                },
            ]
        },
    ],

    syntaxTab: "Syntax",
    syntaxHoare: [
        {
            title: "Triple", rows: [
                { what: "precondition, program, postcondition", code: "{x >= 0} x := x + 1 {x >= 1}" },
            ]
        },
        {
            title: "Conditions", rows: [
                { what: "comparison", code: "=  <  >  <=  >=" },
                { what: "connectives (as a word or a symbol)", code: "and  ∧    or  ∨    not  ¬" },
                { what: "true, false", code: "true  false" },
            ]
        },
        {
            title: "Expressions", rows: [
                { what: "operations", code: "+  -  *" },
                { what: "numbers", code: "ℤ = {…, -2, -1, 0, 1, 2, …}" },
                { what: "unary minus with a number", code: "-5" },
                { what: "unary minus with a variable (-x is not accepted)", code: "-1 * x" },
                { what: "variables", code: "x  sum  y1" },
            ]
        },
    ],
    syntaxSequentInput: {
        title: "Sequent", rows: [
            { what: "formulas, the sign ⊢, formulas", code: "p, p ⇒ q ⊢ q" },
            { what: "one side may be empty", code: "⊢ p ∨ ¬p" },
        ]
    },
    syntaxNaturalInput: {
        title: "Input", rows: [
            { what: "a formula", code: "(∀x) P(x) ⇒ P(t)" },
            { what: "premises, the sign ⊢, a formula", code: "p, p ⇒ q ⊢ q" },
        ]
    },
    syntaxFormulas: [
        {
            title: "Signs (as a word or a symbol)", rows: [
                { what: "negation", code: "not  ¬" },
                { what: "and", code: "and  ∧" },
                { what: "or", code: "or  ∨" },
                { what: "implication", code: "=>  ⇒" },
                { what: "true, false", code: "true  ⊤    false  ⊥" },
                { what: "for all, there is", code: "forall  ∀    exists  ∃" },
                { what: "turnstile", code: "|-  ⊢" },
            ]
        },
        {
            title: "Letters", rows: [
                { what: "propositional variable", code: "p  q  r" },
                { what: "predicate", code: "P(x)  R(x, y)" },
                { what: "term", code: "x  a  f(x)" },
            ]
        },
        {
            title: "Quantifier", rows: [
                { what: "the variable in parentheses", code: "(forall x) P(x)" },
                { what: "it reaches only what stands right after it", code: "(forall x) (P(x) and Q(x))" },
            ]
        },
    ],
    rulesPanelTitle: "Rules",
    proofTreeTitle: "Proof tree",
    hoareRuleNames: {
        assignment: "Assignment", skip: "Empty statement", sequence: "Sequence of statements",
        conditional: "Conditional statement", loop: "Loop", consequence: "Consequence rule",
        leftConsequence: "Left variant of the consequence rule", rightConsequence: "Right variant of the consequence rule",
    },
    rulesFreshSequent: "y is not free in the sequent",
    rulesFreshNatural: "y is free neither in the conclusion nor in an open hypothesis",
    chooseCalculus: "What to prove",
    naturalPlaceholder: "//Enter a formula, or premises and a formula, for example: p, p => q |- q",
    assistedRules: "Show only usable rules",
    ruleHypothesis: "close by a hypothesis",
    naturalHypotheses: "Hypotheses:",
    naturalShowTerms: "Show the terms of the formula and the hypotheses",
    naturalNoTerms: "Neither the formula nor the hypotheses have a term that can be put in.",
    naturalQuestion: (rule, needs, variable) => {
        if (needs === "variable") {
            return `a new variable instead of ${variable}:`;
        }
        if (needs === "term") {
            return `the term put for ${variable}:`;
        }
        return {
            andE1: "the second formula ψ of the conjunction φ ∧ ψ:",
            andE2: "the first formula φ of the conjunction φ ∧ ψ:",
            orE: "the disjunction φ ∨ ψ to be split into two cases:",
            impliesE: "the formula φ of φ ⇒ ψ:",
            notE: "the formula φ that leads to a contradiction together with ¬φ:",
            forallE: "the formula (∀x) φ of which the formula to be proved is an instance:",
            existsE: "the formula (∃x) φ:",
        }[rule];
    },
    naturalRuleError: (error, label) => {
        const signs = { not: "¬", and: "∧", or: "∨", implies: "⇒", top: "⊤", bottom: "⊥", forall: "∀", exists: "∃" };
        const sign = signs[error.expected];
        const sentences = {
            notApplicable: error.reason === "givenShape" ? `The formula must have the main sign ${sign}.` : en.ruleNotUsable,
            notInstance: "The formula is not an instance of the given formula.",
            noHypothesis: en.ruleNotUsable,
        };
        return sentences[error.code] || en.sequentRuleError(error, label);
    },
    naturalError: (error) => {
        const sentences = {
            missingConclusion: "The conclusion is missing.",
            tooManyConclusions: "Only one formula may follow ⊢.",
            tooManyTurnstiles: "The input can contain only one sign ⊢.",
        };
        if (sentences[error.code] === undefined) {
            return en.sequentError(error);
        }
        return sentences[error.code];
    },

    sequentError: (error) => {
        const found = error.found;
        const capital = found !== null && /^[A-Z]/.test(found);
        const sentences = {
            missingTurnstile: "The sequent has no sign ⊢ (it can also be written as |-).",
            tooManyTurnstiles: "A sequent can contain only one sign ⊢.",
            emptySequent: "The sequent is empty. There must be a formula on at least one side of ⊢.",
            unknownCharacter: `Unknown character "${found}".`,
            smallPredicate: "A predicate is written with a capital letter: P(x).",
            expectedTerm: capital
                ? "A term is written with a small letter: x, f(x)."
                : "A term is missing here, for example x or f(x).",
            expectedVariable: "The variable of the quantifier is missing.",
            quantifierParentheses: "A quantifier is written (forall x).",
            missingFormula: "A formula is missing.",
            missingClosingParenthesis: "A parenthesis ) is missing.",
            unexpected: found === null ? "Incomplete notation." : `Unexpected "${found}".`,
        };
        return sentences[error.code];
    },
};

export const translations = { sk, en };

export function getTexts(slovak) {
    return slovak ? sk : en;
}
