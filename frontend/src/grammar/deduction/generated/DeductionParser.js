// Generated from Deduction.g4 by ANTLR 4.13.1
// jshint ignore: start
import antlr4 from 'antlr4';
import DeductionListener from './DeductionListener.js';
import DeductionVisitor from './DeductionVisitor.js';

const serializedATN = [4,1,15,104,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,1,0,3,0,18,8,0,1,0,1,0,3,0,22,8,0,1,0,1,0,1,1,
3,1,27,8,1,1,1,3,1,30,8,1,1,1,3,1,33,8,1,1,1,1,1,1,2,1,2,1,2,1,3,1,3,1,3,
1,4,1,4,1,4,5,4,46,8,4,10,4,12,4,49,9,4,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,
3,5,59,8,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,3,5,73,8,5,1,
5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,5,5,84,8,5,10,5,12,5,87,9,5,1,6,1,6,1,
6,5,6,92,8,6,10,6,12,6,95,9,6,1,7,1,7,1,7,1,7,1,7,3,7,102,8,7,1,7,0,1,10,
8,0,2,4,6,8,10,12,14,0,1,1,0,7,8,113,0,17,1,0,0,0,2,29,1,0,0,0,4,36,1,0,
0,0,6,39,1,0,0,0,8,42,1,0,0,0,10,72,1,0,0,0,12,88,1,0,0,0,14,96,1,0,0,0,
16,18,3,8,4,0,17,16,1,0,0,0,17,18,1,0,0,0,18,19,1,0,0,0,19,21,5,9,0,0,20,
22,3,8,4,0,21,20,1,0,0,0,21,22,1,0,0,0,22,23,1,0,0,0,23,24,5,0,0,1,24,1,
1,0,0,0,25,27,3,8,4,0,26,25,1,0,0,0,26,27,1,0,0,0,27,28,1,0,0,0,28,30,5,
9,0,0,29,26,1,0,0,0,29,30,1,0,0,0,30,32,1,0,0,0,31,33,3,8,4,0,32,31,1,0,
0,0,32,33,1,0,0,0,33,34,1,0,0,0,34,35,5,0,0,1,35,3,1,0,0,0,36,37,3,10,5,
0,37,38,5,0,0,1,38,5,1,0,0,0,39,40,3,14,7,0,40,41,5,0,0,1,41,7,1,0,0,0,42,
47,3,10,5,0,43,44,5,10,0,0,44,46,3,10,5,0,45,43,1,0,0,0,46,49,1,0,0,0,47,
45,1,0,0,0,47,48,1,0,0,0,48,9,1,0,0,0,49,47,1,0,0,0,50,51,6,5,-1,0,51,73,
5,5,0,0,52,73,5,6,0,0,53,58,5,13,0,0,54,55,5,11,0,0,55,56,3,12,6,0,56,57,
5,12,0,0,57,59,1,0,0,0,58,54,1,0,0,0,58,59,1,0,0,0,59,73,1,0,0,0,60,73,5,
14,0,0,61,62,5,3,0,0,62,73,3,10,5,6,63,64,5,11,0,0,64,65,7,0,0,0,65,66,5,
14,0,0,66,67,5,12,0,0,67,73,3,10,5,5,68,69,5,11,0,0,69,70,3,10,5,0,70,71,
5,12,0,0,71,73,1,0,0,0,72,50,1,0,0,0,72,52,1,0,0,0,72,53,1,0,0,0,72,60,1,
0,0,0,72,61,1,0,0,0,72,63,1,0,0,0,72,68,1,0,0,0,73,85,1,0,0,0,74,75,10,4,
0,0,75,76,5,1,0,0,76,84,3,10,5,5,77,78,10,3,0,0,78,79,5,2,0,0,79,84,3,10,
5,4,80,81,10,2,0,0,81,82,5,4,0,0,82,84,3,10,5,2,83,74,1,0,0,0,83,77,1,0,
0,0,83,80,1,0,0,0,84,87,1,0,0,0,85,83,1,0,0,0,85,86,1,0,0,0,86,11,1,0,0,
0,87,85,1,0,0,0,88,93,3,14,7,0,89,90,5,10,0,0,90,92,3,14,7,0,91,89,1,0,0,
0,92,95,1,0,0,0,93,91,1,0,0,0,93,94,1,0,0,0,94,13,1,0,0,0,95,93,1,0,0,0,
96,101,5,14,0,0,97,98,5,11,0,0,98,99,3,12,6,0,99,100,5,12,0,0,100,102,1,
0,0,0,101,97,1,0,0,0,101,102,1,0,0,0,102,15,1,0,0,0,12,17,21,26,29,32,47,
58,72,83,85,93,101];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class DeductionParser extends antlr4.Parser {

    static grammarFileName = "Deduction.g4";
    static literalNames = [ null, null, null, null, null, null, null, null, 
                            null, null, "','", "'('", "')'" ];
    static symbolicNames = [ null, "AND", "OR", "NOT", "IMPLIES", "TOP", 
                             "BOTTOM", "FORALL", "EXISTS", "TURNSTILE", 
                             "COMMA", "LPAREN", "RPAREN", "PREDICATE", "NAME", 
                             "WS" ];
    static ruleNames = [ "sequent", "consequence", "standaloneFormula", 
                         "standaloneTerm", "formulaList", "formula", "termList", 
                         "term" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = DeductionParser.ruleNames;
        this.literalNames = DeductionParser.literalNames;
        this.symbolicNames = DeductionParser.symbolicNames;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 5:
    	    		return this.formula_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    formula_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 4);
    		case 1:
    			return this.precpred(this._ctx, 3);
    		case 2:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };




	sequent() {
	    let localctx = new SequentContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, DeductionParser.RULE_sequent);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 17;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if((((_la) & ~0x1f) === 0 && ((1 << _la) & 26728) !== 0)) {
	            this.state = 16;
	            localctx.left = this.formulaList();
	        }

	        this.state = 19;
	        this.match(DeductionParser.TURNSTILE);
	        this.state = 21;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if((((_la) & ~0x1f) === 0 && ((1 << _la) & 26728) !== 0)) {
	            this.state = 20;
	            localctx.right = this.formulaList();
	        }

	        this.state = 23;
	        this.match(DeductionParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	consequence() {
	    let localctx = new ConsequenceContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, DeductionParser.RULE_consequence);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 29;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,3,this._ctx);
	        if(la_===1) {
	            this.state = 26;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if((((_la) & ~0x1f) === 0 && ((1 << _la) & 26728) !== 0)) {
	                this.state = 25;
	                localctx.premises = this.formulaList();
	            }

	            this.state = 28;
	            this.match(DeductionParser.TURNSTILE);

	        }
	        this.state = 32;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if((((_la) & ~0x1f) === 0 && ((1 << _la) & 26728) !== 0)) {
	            this.state = 31;
	            localctx.goals = this.formulaList();
	        }

	        this.state = 34;
	        this.match(DeductionParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	standaloneFormula() {
	    let localctx = new StandaloneFormulaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, DeductionParser.RULE_standaloneFormula);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 36;
	        this.formula(0);
	        this.state = 37;
	        this.match(DeductionParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	standaloneTerm() {
	    let localctx = new StandaloneTermContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, DeductionParser.RULE_standaloneTerm);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 39;
	        this.term();
	        this.state = 40;
	        this.match(DeductionParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	formulaList() {
	    let localctx = new FormulaListContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, DeductionParser.RULE_formulaList);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 42;
	        this.formula(0);
	        this.state = 47;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===10) {
	            this.state = 43;
	            this.match(DeductionParser.COMMA);
	            this.state = 44;
	            this.formula(0);
	            this.state = 49;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	formula(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new FormulaContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 10;
	    this.enterRecursionRule(localctx, 10, DeductionParser.RULE_formula, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 72;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,7,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new TopFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;

	            this.state = 51;
	            this.match(DeductionParser.TOP);
	            break;

	        case 2:
	            localctx = new BottomFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 52;
	            this.match(DeductionParser.BOTTOM);
	            break;

	        case 3:
	            localctx = new AtomFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 53;
	            this.match(DeductionParser.PREDICATE);
	            this.state = 58;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,6,this._ctx);
	            if(la_===1) {
	                this.state = 54;
	                this.match(DeductionParser.LPAREN);
	                this.state = 55;
	                this.termList();
	                this.state = 56;
	                this.match(DeductionParser.RPAREN);

	            }
	            break;

	        case 4:
	            localctx = new PropositionFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 60;
	            this.match(DeductionParser.NAME);
	            break;

	        case 5:
	            localctx = new NotFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 61;
	            this.match(DeductionParser.NOT);
	            this.state = 62;
	            this.formula(6);
	            break;

	        case 6:
	            localctx = new QuantifiedFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 63;
	            this.match(DeductionParser.LPAREN);
	            this.state = 64;
	            localctx.quantifier = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!(_la===7 || _la===8)) {
	                localctx.quantifier = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 65;
	            this.match(DeductionParser.NAME);
	            this.state = 66;
	            this.match(DeductionParser.RPAREN);
	            this.state = 67;
	            this.formula(5);
	            break;

	        case 7:
	            localctx = new ParenthesesFormulaContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 68;
	            this.match(DeductionParser.LPAREN);
	            this.state = 69;
	            this.formula(0);
	            this.state = 70;
	            this.match(DeductionParser.RPAREN);
	            break;

	        }
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 85;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,9,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                this.state = 83;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,8,this._ctx);
	                switch(la_) {
	                case 1:
	                    localctx = new AndFormulaContext(this, new FormulaContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, DeductionParser.RULE_formula);
	                    this.state = 74;
	                    if (!( this.precpred(this._ctx, 4))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 4)");
	                    }
	                    this.state = 75;
	                    this.match(DeductionParser.AND);
	                    this.state = 76;
	                    this.formula(5);
	                    break;

	                case 2:
	                    localctx = new OrFormulaContext(this, new FormulaContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, DeductionParser.RULE_formula);
	                    this.state = 77;
	                    if (!( this.precpred(this._ctx, 3))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 3)");
	                    }
	                    this.state = 78;
	                    this.match(DeductionParser.OR);
	                    this.state = 79;
	                    this.formula(4);
	                    break;

	                case 3:
	                    localctx = new ImpliesFormulaContext(this, new FormulaContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, DeductionParser.RULE_formula);
	                    this.state = 80;
	                    if (!( this.precpred(this._ctx, 2))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                    }
	                    this.state = 81;
	                    this.match(DeductionParser.IMPLIES);
	                    this.state = 82;
	                    this.formula(2);
	                    break;

	                } 
	            }
	            this.state = 87;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,9,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}



	termList() {
	    let localctx = new TermListContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, DeductionParser.RULE_termList);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 88;
	        this.term();
	        this.state = 93;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===10) {
	            this.state = 89;
	            this.match(DeductionParser.COMMA);
	            this.state = 90;
	            this.term();
	            this.state = 95;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	term() {
	    let localctx = new TermContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, DeductionParser.RULE_term);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 96;
	        this.match(DeductionParser.NAME);
	        this.state = 101;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===11) {
	            this.state = 97;
	            this.match(DeductionParser.LPAREN);
	            this.state = 98;
	            this.termList();
	            this.state = 99;
	            this.match(DeductionParser.RPAREN);
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

DeductionParser.EOF = antlr4.Token.EOF;
DeductionParser.AND = 1;
DeductionParser.OR = 2;
DeductionParser.NOT = 3;
DeductionParser.IMPLIES = 4;
DeductionParser.TOP = 5;
DeductionParser.BOTTOM = 6;
DeductionParser.FORALL = 7;
DeductionParser.EXISTS = 8;
DeductionParser.TURNSTILE = 9;
DeductionParser.COMMA = 10;
DeductionParser.LPAREN = 11;
DeductionParser.RPAREN = 12;
DeductionParser.PREDICATE = 13;
DeductionParser.NAME = 14;
DeductionParser.WS = 15;

DeductionParser.RULE_sequent = 0;
DeductionParser.RULE_consequence = 1;
DeductionParser.RULE_standaloneFormula = 2;
DeductionParser.RULE_standaloneTerm = 3;
DeductionParser.RULE_formulaList = 4;
DeductionParser.RULE_formula = 5;
DeductionParser.RULE_termList = 6;
DeductionParser.RULE_term = 7;

class SequentContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_sequent;
        this.left = null;
        this.right = null;
    }

	TURNSTILE() {
	    return this.getToken(DeductionParser.TURNSTILE, 0);
	};

	EOF() {
	    return this.getToken(DeductionParser.EOF, 0);
	};

	formulaList = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(FormulaListContext);
	    } else {
	        return this.getTypedRuleContext(FormulaListContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterSequent(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitSequent(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitSequent(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ConsequenceContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_consequence;
        this.premises = null;
        this.goals = null;
    }

	EOF() {
	    return this.getToken(DeductionParser.EOF, 0);
	};

	TURNSTILE() {
	    return this.getToken(DeductionParser.TURNSTILE, 0);
	};

	formulaList = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(FormulaListContext);
	    } else {
	        return this.getTypedRuleContext(FormulaListContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterConsequence(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitConsequence(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitConsequence(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StandaloneFormulaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_standaloneFormula;
    }

	formula() {
	    return this.getTypedRuleContext(FormulaContext,0);
	};

	EOF() {
	    return this.getToken(DeductionParser.EOF, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterStandaloneFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitStandaloneFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitStandaloneFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StandaloneTermContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_standaloneTerm;
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	EOF() {
	    return this.getToken(DeductionParser.EOF, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterStandaloneTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitStandaloneTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitStandaloneTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FormulaListContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_formulaList;
    }

	formula = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(FormulaContext);
	    } else {
	        return this.getTypedRuleContext(FormulaContext,i);
	    }
	};

	COMMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(DeductionParser.COMMA);
	    } else {
	        return this.getToken(DeductionParser.COMMA, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterFormulaList(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitFormulaList(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitFormulaList(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FormulaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_formula;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class BottomFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	BOTTOM() {
	    return this.getToken(DeductionParser.BOTTOM, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterBottomFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitBottomFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitBottomFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.BottomFormulaContext = BottomFormulaContext;

class QuantifiedFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        this.quantifier = null;;
        super.copyFrom(ctx);
    }

	LPAREN() {
	    return this.getToken(DeductionParser.LPAREN, 0);
	};

	NAME() {
	    return this.getToken(DeductionParser.NAME, 0);
	};

	RPAREN() {
	    return this.getToken(DeductionParser.RPAREN, 0);
	};

	formula() {
	    return this.getTypedRuleContext(FormulaContext,0);
	};

	FORALL() {
	    return this.getToken(DeductionParser.FORALL, 0);
	};

	EXISTS() {
	    return this.getToken(DeductionParser.EXISTS, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterQuantifiedFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitQuantifiedFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitQuantifiedFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.QuantifiedFormulaContext = QuantifiedFormulaContext;

class AtomFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	PREDICATE() {
	    return this.getToken(DeductionParser.PREDICATE, 0);
	};

	LPAREN() {
	    return this.getToken(DeductionParser.LPAREN, 0);
	};

	termList() {
	    return this.getTypedRuleContext(TermListContext,0);
	};

	RPAREN() {
	    return this.getToken(DeductionParser.RPAREN, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterAtomFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitAtomFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitAtomFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.AtomFormulaContext = AtomFormulaContext;

class AndFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	formula = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(FormulaContext);
	    } else {
	        return this.getTypedRuleContext(FormulaContext,i);
	    }
	};

	AND() {
	    return this.getToken(DeductionParser.AND, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterAndFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitAndFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitAndFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.AndFormulaContext = AndFormulaContext;

class NotFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NOT() {
	    return this.getToken(DeductionParser.NOT, 0);
	};

	formula() {
	    return this.getTypedRuleContext(FormulaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterNotFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitNotFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitNotFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.NotFormulaContext = NotFormulaContext;

class OrFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	formula = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(FormulaContext);
	    } else {
	        return this.getTypedRuleContext(FormulaContext,i);
	    }
	};

	OR() {
	    return this.getToken(DeductionParser.OR, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterOrFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitOrFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitOrFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.OrFormulaContext = OrFormulaContext;

class ImpliesFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	formula = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(FormulaContext);
	    } else {
	        return this.getTypedRuleContext(FormulaContext,i);
	    }
	};

	IMPLIES() {
	    return this.getToken(DeductionParser.IMPLIES, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterImpliesFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitImpliesFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitImpliesFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.ImpliesFormulaContext = ImpliesFormulaContext;

class PropositionFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NAME() {
	    return this.getToken(DeductionParser.NAME, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterPropositionFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitPropositionFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitPropositionFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.PropositionFormulaContext = PropositionFormulaContext;

class TopFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	TOP() {
	    return this.getToken(DeductionParser.TOP, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterTopFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitTopFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitTopFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.TopFormulaContext = TopFormulaContext;

class ParenthesesFormulaContext extends FormulaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	LPAREN() {
	    return this.getToken(DeductionParser.LPAREN, 0);
	};

	formula() {
	    return this.getTypedRuleContext(FormulaContext,0);
	};

	RPAREN() {
	    return this.getToken(DeductionParser.RPAREN, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterParenthesesFormula(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitParenthesesFormula(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitParenthesesFormula(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DeductionParser.ParenthesesFormulaContext = ParenthesesFormulaContext;

class TermListContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_termList;
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	COMMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(DeductionParser.COMMA);
	    } else {
	        return this.getToken(DeductionParser.COMMA, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterTermList(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitTermList(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitTermList(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TermContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DeductionParser.RULE_term;
    }

	NAME() {
	    return this.getToken(DeductionParser.NAME, 0);
	};

	LPAREN() {
	    return this.getToken(DeductionParser.LPAREN, 0);
	};

	termList() {
	    return this.getTypedRuleContext(TermListContext,0);
	};

	RPAREN() {
	    return this.getToken(DeductionParser.RPAREN, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.enterTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DeductionListener ) {
	        listener.exitTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DeductionVisitor ) {
	        return visitor.visitTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




DeductionParser.SequentContext = SequentContext; 
DeductionParser.ConsequenceContext = ConsequenceContext; 
DeductionParser.StandaloneFormulaContext = StandaloneFormulaContext; 
DeductionParser.StandaloneTermContext = StandaloneTermContext; 
DeductionParser.FormulaListContext = FormulaListContext; 
DeductionParser.FormulaContext = FormulaContext; 
DeductionParser.TermListContext = TermListContext; 
DeductionParser.TermContext = TermContext; 
