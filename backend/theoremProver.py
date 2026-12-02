from z3 import And, Or, Not, Int, Solver, Implies
import sys, logging, re, ast, json

logging.basicConfig(level=logging.ERROR)

Z3_WORDS = {"And": And, "Or": Or, "Not": Not, "True": True, "False": False}

ALLOWED = (
    ast.Expression, ast.Call, ast.Compare, ast.BinOp, ast.UnaryOp, ast.Name, ast.Constant, ast.Load,
    ast.Add, ast.Sub, ast.Mult, ast.USub,
    ast.Eq, ast.Lt, ast.LtE, ast.Gt, ast.GtE,
)


def evaluate(text, scope):
    tree = ast.parse(text.strip(), mode="eval")
    for node in ast.walk(tree):
        if not isinstance(node, ALLOWED):
            raise ValueError("not allowed in an expression: " + type(node).__name__)
        if isinstance(node, ast.Call):
            if not isinstance(node.func, ast.Name) or node.func.id not in ("And", "Or", "Not") or node.keywords:
                raise ValueError("only And, Or and Not can be called")
        if isinstance(node, ast.Constant) and not isinstance(node.value, (bool, int, float)):
            raise ValueError("not allowed in an expression: " + repr(node.value))
    return eval(compile(tree, "<expression>", "eval"), {"__builtins__": {}}, scope)


try:
    arguments = sys.argv[1:]
    equivalent = len(arguments) > 0 and arguments[0] == "--equivalent"
    if equivalent:
        arguments = arguments[1:]
    expString = ' '.join(arguments)

    names = {}

    def internalName(match):
        name = match.group(0)
        if name in Z3_WORDS:
            return name
        if name not in names:
            names[name] = 'v' + str(len(names))
        return names[name]

    expString = re.sub(r'[A-Za-z_][A-Za-z_0-9]*', internalName, expString)

    scope = dict(Z3_WORDS)
    for name, key in names.items():
        scope[key] = Int(name)

    if equivalent:
        part = expString.split("<=>")
        if len(part) != 2 or "=>" in part[0] or "=>" in part[1]:
            raise ValueError("expected one equivalence: <condition> <=> <condition>")
        s = Solver()
        s.add(Not(evaluate(part[0], scope) == evaluate(part[1], scope)))
        if str(s.check()) == "sat":
            model = s.model()
            values = {name: model.eval(Int(name), model_completion=True).as_long() for name in names}
            print(json.dumps({"result": "sat", "values": values}))
        else:
            print(json.dumps({"result": "unsat"}))
    else:
        part = expString.split("=>")
        if len(part) != 2:
            raise ValueError("expected one implication: <condition> => <condition>")

        s = Solver()
        s.add(Not(Implies(evaluate(part[0], scope), evaluate(part[1], scope))))
        print(s.check())

    sys.stdout.flush()

except Exception as e:
  logging.error(f"An error occurred: {e}")
  sys.exit(1)
