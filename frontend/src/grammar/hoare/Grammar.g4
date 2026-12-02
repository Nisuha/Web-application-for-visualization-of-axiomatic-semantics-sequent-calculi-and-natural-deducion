// parser
grammar Grammar;

program: condition statement condition EOF;

standaloneCondition: boolExpr EOF;

condition: LCURLY boolExpr RCURLY;

statement: VAR ':=' arithmeticExpr									# assignStatm
	| SSKIP															# skipStatm
	| statement ';' statement										# sequenceStatm
	| IF boolExpr THEN statement ELSE statement						# ifStatm
	| WHILE boolExpr DO statement									# whileStatm
	| '(' statement ')'												# parenthesesStatm
	;

arithmeticExpr: MINUS? NUMBER										# numberExpr
	| VAR															# varExpr
	| arithmeticExpr MULT arithmeticExpr							# multExpr
	| arithmeticExpr op=( PLUS | MINUS ) arithmeticExpr				# plusMinusExpr
	| '(' arithmeticExpr ')'										# parenthesesExpr
	;

boolExpr: TRUE														# booleanExpr
	| FALSE															# booleanExpr
	| arithmeticExpr '=' arithmeticExpr								# equalBExpr
	| arithmeticExpr op=( MORETHAN | LESSTHAN | MOREEQ | LESSEQ ) arithmeticExpr   # compareBExpr
	| NOT boolExpr													# notBExpr
	| boolExpr AND boolExpr											# conjuctionBExpr
	| boolExpr OR boolExpr											# disjuctionBExpr
	| '(' boolExpr ')'												# parenthesesBExpr
	;

// lexer
WHILE options { caseInsensitive = true; }: 'while';
DO options { caseInsensitive = true; }: 'do';
IF options { caseInsensitive = true; }: 'if';
THEN options { caseInsensitive = true; }: 'then';
ELSE options { caseInsensitive = true; }: 'else';
SSKIP options { caseInsensitive = true; }: 'skip';

AND options { caseInsensitive = true; }: 'and' | '\u2227';
OR options { caseInsensitive = true; }: 'or' | '\u2228';
NOT options { caseInsensitive = true; }: 'not' | '\u00AC';

TRUE options { caseInsensitive = true; }: 'true' | '\u22A4';
FALSE options { caseInsensitive = true; }: 'false' | '\u22A5';

PLUS: '+';
MINUS: '-';
MULT: '*';
EQ: '=';
MORETHAN: '>';
LESSTHAN: '<';
MOREEQ: '>=' | '\u2265';
LESSEQ: '<=' | '\u2264';

COMMA: ',';
SEMI: ';';
LPAREN: '(';
RPAREN: ')';
LCURLY: '{';
RCURLY: '}';

NUMBER: '0' | [1-9][0-9]*;
VAR: [a-zA-Z_][a-zA-Z_0-9]*;
WS: [ \t\n\r\f]+ -> skip;