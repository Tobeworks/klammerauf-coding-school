<?php
$GLOBALS['__result'] = ['steps' => [], 'checks' => []];

class __Stop extends Exception {}

function __val($x, int $depth = 0): array {
    if ($x === null) return ['t' => 'leer', 'v' => 'null'];
    if (is_bool($x)) return ['t' => 'wahr', 'v' => $x ? 'true' : 'false'];
    if (is_int($x)) return ['t' => 'zahl', 'v' => (string) $x];
    if (is_float($x)) return ['t' => 'zahl', 'v' => var_export($x, true)];
    if (is_string($x)) return ['t' => 'text', 'v' => $x];
    if ($x instanceof Closure) return ['t' => 'code', 'v' => 'ƒ (anonym)'];
    if ($x instanceof UnitEnum) return ['t' => 'code', 'v' => $x::class . '::' . $x->name];
    if ($x instanceof Generator) return ['t' => 'code', 'v' => 'Generator'];
    if ($depth > 4 || is_resource($x)) return ['t' => 'code', 'v' => '…'];

    $entries = (array) $x;
    $items = [];
    foreach (array_slice($entries, 0, 40, true) as $key => $value) {
        // When converted, private properties are called "\0Klasse\0name"
        $parts = explode("\0", (string) $key);
        $items[] = [end($parts), __val($value, $depth + 1)];
    }
    $result = ['t' => is_object($x) ? 'objekt' : (array_is_list($x) ? 'liste' : 'map'), 'items' => $items];
    if (is_object($x)) $result['n'] = $x::class;
    if (count($entries) > 40) $result['mehr'] = count($entries) - 40;
    return $result;
}

function __record(int $line, string $fn, array $vars, ?object $self, array $extra = []): void {
    if (count($GLOBALS['__result']['steps']) >= __MAX_STEPS) throw new __Stop();
    $seen = [];
    if ($self) $seen[] = ['$this', __val($self)];
    foreach ($vars as $name => $value) {
        if (str_starts_with($name, '_') || $name === 'GLOBALS' || $value instanceof Closure) continue;
        $seen[] = ['$' . $name, __val($value)];
    }
    $GLOBALS['__result']['steps'][] = ['line' => $line, 'fn' => $fn, 'vars' => $seen, 'out' => __length(ob_get_contents()), ...$extra];
}

// JavaScript counts UTF-16 units: one per start byte, two for characters of four bytes
function __length(string $text): int {
    return preg_match_all('/[\x00-\x7F\xC0-\xFF]/', $text) + preg_match_all('/[\xF0-\xF7]/', $text);
}

function __s(int $line, string $fn, array $vars, ?object $self): bool {
    __record($line, $fn, $vars, $self);
    return true;
}

function __r(int $line, string $fn, array $vars, ?object $self, mixed $value): mixed {
    __record($line, $fn, $vars, $self, ['ret' => __val($value)]);
    return $value;
}

function __message(Throwable $e): string {
    return $e::class . ': ' . $e->getMessage();
}

set_error_handler(function (int $level, string $message, string $file, int $line): bool {
    echo "__T_WARNING: $message (__T_ON_LINE $line)\n";
    return true;
});

$__request = json_decode(base64_decode('__REQUEST'), true);
ob_start();
try {
    eval($__request['code']);
    if (!empty($__request['trace'])) {
        if (!empty($__request['call'])) {
            __record(0, '', [], null);
            $__got = eval('return (' . $__request['call'] . ');');
            __record(0, '', [], null, ['ret' => __val($__got)]);
        } else {
            __record(0, '', get_defined_vars(), null);
        }
    } else {
        foreach ($__request['tests'] as $__test) {
            try {
                $__got = eval('return (' . $__test['call'] . ');');
                $__want = eval('return (' . $__test['expect'] . ');');
                $GLOBALS['__result']['checks'][] = ['got' => __val($__got), 'want' => __val($__want)];
            } catch (Throwable $__e) {
                $GLOBALS['__result']['checks'][] = ['error' => __message($__e)];
            }
        }
    }
} catch (__Stop) {
    $GLOBALS['__result']['stopped'] = true;
} catch (Throwable $__e) {
    // Errors in built-in functions carry the line of the call
    $GLOBALS['__result']['error'] = ['message' => __message($__e), 'line' => $__e->getLine()];
}
$GLOBALS['__result']['output'] = ob_get_clean();
echo '__RESULT', json_encode($GLOBALS['__result'], JSON_INVALID_UTF8_SUBSTITUTE | JSON_UNESCAPED_UNICODE);
