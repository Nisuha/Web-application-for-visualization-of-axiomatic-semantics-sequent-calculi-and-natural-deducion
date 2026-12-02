export const EXAMPLES = [
    "p, p ⇒ q ⊢ q",
    "p ∧ q ⊢ q ∧ p",
    "⊢ p ⇒ (q ⇒ p)",
    "⊢ p ∨ ¬p",
    "⊢ (∀x) P(x) ⇒ (∀y) P(y)",
    "⊢ (∀x) P(x) ⇒ (∃y) P(y)",
    "⊢ ¬(∀x) P(x) ⇒ (∃x) ¬P(x)",
    "⊢ (∃x) (∀y) R(x, y) ⇒ (∀y) (∃x) R(x, y)",
    "⊢ (∀x) R(x) ⇒ (∀x) P(x) ⇒ (∀y) (R(y) ∧ P(y))",
    "⊢ (∀x) (∀y) (P(x) ∧ Q(y)) ⇒ P(y)",
];
