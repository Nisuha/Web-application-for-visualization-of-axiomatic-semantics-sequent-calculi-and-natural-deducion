// parser
grammar Deduction;

sequent: left=formulaList? TURNSTILE right=formulaList? EOF;

consequence: (premises=formulaList? TURNSTILE)? goals=formulaList? EOF;

standaloneFormula: formula EOF;

standaloneTerm: term EOF;

formulaList: formula (COMMA formula)*;

formula: TOP															# topFormula
	| BOTTOM															# bottomFormula
	| PREDICATE (LPAREN termList RPAREN)?								# atomFormula
	| NAME																# propositionFormula
	| NOT formula														# notFormula
	| LPAREN quantifier=( FORALL | EXISTS ) NAME RPAREN formula			# quantifiedFormula
	| formula AND formula												# andFormula
	| formula OR formula												# orFormula
	| <assoc=right> formula IMPLIES formula								# impliesFormula
	| LPAREN formula RPAREN												# parenthesesFormula
	;

termList: term (COMMA term)*;

term: NAME (LPAREN termList RPAREN)?;

// lexer
AND options { caseInsensitive = true; }: 'and' | '\u2227';
OR options { caseInsensitive = true; }: 'or' | '\u2228';
NOT options { caseInsensitive = true; }: 'not' | '\u00AC';
IMPLIES: '=>' | '\u21D2';

TOP options { caseInsensitive = true; }: 'true' | '\u22A4';
BOTTOM options { caseInsensitive = true; }: 'false' | '\u22A5';

FORALL options { caseInsensitive = true; }: 'forall' | '\u2200';
EXISTS options { caseInsensitive = true; }: 'exists' | '\u2203';

TURNSTILE: '|-' | '\u22A2';

COMMA: ',';
LPAREN: '(';
RPAREN: ')';

PREDICATE: [A-Z][a-zA-Z_0-9]*;
NAME: [a-z][a-zA-Z_0-9]*;
WS: [ \t\n\r\f]+ -> skip;
