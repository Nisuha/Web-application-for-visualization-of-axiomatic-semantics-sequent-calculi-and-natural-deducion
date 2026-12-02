import GrammarLexer from "../generated/GrammarLexer";

const WORDS = {
    [GrammarLexer.WHILE]: "while",
    [GrammarLexer.DO]: "do",
    [GrammarLexer.IF]: "if",
    [GrammarLexer.THEN]: "then",
    [GrammarLexer.ELSE]: "else",
    [GrammarLexer.SSKIP]: "skip",
    [GrammarLexer.AND]: "and",
    [GrammarLexer.OR]: "or",
    [GrammarLexer.NOT]: "not",
    [GrammarLexer.TRUE]: "true",
    [GrammarLexer.FALSE]: "false",
    [GrammarLexer.MOREEQ]: ">=",
    [GrammarLexer.LESSEQ]: "<=",
};

export function wordOf(token) {
    return WORDS[token.type] || token.text;
}
