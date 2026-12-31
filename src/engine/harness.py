import contextlib
import io
import json
import sys
import traceback
import types

_MAX_ITEMS = 40


class _Stop(BaseException):
    pass


def _val(x, depth=0):
    if x is None:
        return {"t": "leer", "v": "None"}
    if isinstance(x, bool):
        return {"t": "wahr", "v": str(x)}
    if isinstance(x, (int, float, complex)):
        return {"t": "zahl", "v": repr(x)}
    if isinstance(x, str):
        return {"t": "text", "v": x}
    if isinstance(x, (types.FunctionType, types.BuiltinFunctionType, types.MethodType)):
        return {"t": "code", "v": f"ƒ {x.__name__}"}
    if isinstance(x, type):
        return {"t": "code", "v": f"class {x.__name__}"}
    if isinstance(x, types.GeneratorType):
        return {"t": "code", "v": f"Generator {x.__name__}"}
    if depth > 4:
        return {"t": "code", "v": "…"}

    name = type(x).__name__
    if isinstance(x, dict):
        kind, entries, name = "map", list(x.items()), "" if name == "dict" else name
    elif isinstance(x, (list, tuple)):
        kind, entries, name = "liste", list(enumerate(x)), "" if name == "list" else name
    elif isinstance(x, (set, frozenset)):
        # Sets haben keine feste Reihenfolge
        kind, entries = "liste", list(enumerate(sorted(x, key=repr)))
    elif hasattr(x, "__dict__"):
        kind, entries = "objekt", list(vars(x).items())
    else:
        return {"t": "code", "v": repr(x)}

    result = {"t": kind, "items": [[k if isinstance(k, str) else repr(k), _val(v, depth + 1)] for k, v in entries[:_MAX_ITEMS]]}
    if name:
        result["n"] = name
    if len(entries) > _MAX_ITEMS:
        result["mehr"] = len(entries) - _MAX_ITEMS
    return result


def _problem(e):
    if isinstance(e, SyntaxError) and e.filename == "<aufgabe>":
        return {"message": f"{type(e).__name__}: {e.msg}", "line": e.lineno}
    problem = {"message": f"{type(e).__name__}: {e}"}
    lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "<aufgabe>"]
    if lines:
        problem["line"] = lines[-1]
    return problem


def run_request(request_json, max_steps):
    request = json.loads(request_json)
    out = io.StringIO()
    result = {"steps": [], "checks": []}
    steps = result["steps"]
    space = {"__name__": "__main__"}
    failed = set()

    def record(line, fn, variables, **extra):
        if len(steps) >= max_steps:
            raise _Stop()
        hidden = (types.FunctionType, types.ModuleType, types.BuiltinFunctionType, type)
        seen = [[k, _val(v)] for k, v in variables.items() if not k.startswith(("__", ".")) and not isinstance(v, hidden)]
        # JavaScript zählt Zeichen außerhalb der BMP doppelt
        length = len(out.getvalue().encode("utf-16-le")) // 2
        steps.append({"line": line, "fn": fn, "vars": seen, "out": length, **extra})

    def trace(frame, event, arg):
        code = frame.f_code
        if code.co_filename != "<aufgabe>":
            return None
        top = code.co_name == "<module>"
        if not top and not code.co_flags & 1:  # Rumpf einer Klasse
            return None
        fn = "" if top else code.co_name
        if event == "line":
            failed.discard(id(frame))
            record(frame.f_lineno, fn, dict(frame.f_locals))
        elif event == "exception":
            failed.add(id(frame))
        elif event == "return" and not top and id(frame) not in failed:
            record(frame.f_lineno, fn, dict(frame.f_locals), ret=_val(arg))
        return trace

    with contextlib.redirect_stdout(out):
        try:
            program = compile(request["code"], "<aufgabe>", "exec")
            if request.get("trace"):
                call = request.get("call")
                try:
                    sys.settrace(trace)
                    exec(program, space)
                    if call:
                        record(0, "", {})
                        value = eval(compile(call, "<aufruf>", "eval"), space)
                        record(0, "", {}, ret=_val(value))
                    else:
                        record(0, "", space)
                finally:
                    sys.settrace(None)
            else:
                exec(program, space)
                for test in request["tests"]:
                    try:
                        got = eval(compile(test["call"], "<aufruf>", "eval"), space)
                        want = eval(compile(test["expect"], "<aufruf>", "eval"), space)
                        result["checks"].append({"got": _val(got), "want": _val(want)})
                    except Exception as e:
                        result["checks"].append({"error": _problem(e)["message"]})
        except _Stop:
            result["stopped"] = True
        except (Exception, SystemExit) as e:
            result["error"] = _problem(e)

    result["output"] = out.getvalue()
    return json.dumps(result)
