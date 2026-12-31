-- Führt eine Aufgabe aus und schreibt für den Debugger jede Zeile mit.
local MAX_ITEMS = 40
local SOURCE = '=aufgabe'
local STOP = {}
local tests = {}

-- Vor dem Code der Aufgabe sichern, er darf alles überschreiben
local debug, table, string, math, coroutine = debug, table, string, math, coroutine
local type, tostring, load, pcall, error, select, rawlen = type, tostring, load, pcall, error, select, rawlen
local next, rawget, assert, _G = next, rawget, assert, _G
local getinfo, getlocal, getupvalue, sethook = debug.getinfo, debug.getlocal, debug.getupvalue, debug.sethook
local concat, sort, unpack, pack = table.concat, table.sort, table.unpack, table.pack
local create, resume = coroutine.create, coroutine.resume
local match, gsub, format, byte = string.match, string.gsub, string.format, string.byte
local math_type = math.type

local function quote(s)
  return '"' .. gsub(s, '[%c"\\\127]', function(c) return format('\\u%04x', byte(c)) end) .. '"'
end

local function plain(t, v)
  return '{"t":"' .. t .. '","v":' .. quote(v) .. '}'
end

local function value(x, depth)
  local kind = type(x)
  if kind == 'nil' then return plain('leer', 'nil') end
  if kind == 'boolean' then return plain('wahr', tostring(x)) end
  if kind == 'number' then return plain('zahl', tostring(x)) end
  if kind == 'string' then return plain('text', x) end
  if kind ~= 'table' then return plain('code', kind == 'function' and 'ƒ' or kind) end
  if depth > 4 then return plain('code', '…') end

  local keys = {}
  for key in next, x do keys[#keys + 1] = key end
  local list = #keys > 0 and rawlen(x) == #keys
  -- pairs hat keine feste Reihenfolge, der Debugger braucht eine
  sort(keys, function(a, b)
    if math_type(a) and math_type(b) then return a < b end
    return tostring(a) < tostring(b)
  end)
  local items = {}
  for i = 1, math.min(#keys, MAX_ITEMS) do
    local key = keys[i]
    local name = type(key) == 'table' and '{…}' or tostring(key)
    items[i] = '[' .. quote(name) .. ',' .. value(rawget(x, key), depth + 1) .. ']'
  end
  local more = #keys > MAX_ITEMS and ',"mehr":' .. (#keys - MAX_ITEMS) or ''
  return '{"t":"' .. (list and 'liste' or 'map') .. '","items":[' .. concat(items, ',') .. ']' .. more .. '}'
end

-- "aufgabe:3: Meldung" in Zeile und Meldung zerlegen
local function problem(e, prefix)
  local message = tostring(e)
  local line, rest = match(message, '^aufgabe:(%d+): (.*)$')
  rest = gsub(rest or message, '^aufruf:%d+: ', '')
  return '{"message":' .. quote((prefix or 'Lua: ') .. rest) .. (line and ',"line":' .. line or '') .. '}', (prefix or '') .. rest
end

function klammer_test(call, expect)
  tests[#tests + 1] = { call, expect }
end

function klammer_run(code, trace, call, max_steps)
  local out, length = {}, 0
  local steps, checks = {}, {}
  local stopped, failure = false, nil
  local builtin = {}

  local function write(s)
    out[#out + 1] = s
    -- JavaScript zählt Zeichen außerhalb der BMP doppelt
    length = length + select(2, gsub(s, '[^\128-\191]', '')) + select(2, gsub(s, '[\240-\247]', ''))
  end
  function print(...)
    local parts = pack(...)
    for i = 1, parts.n do parts[i] = tostring(parts[i]) end
    write(concat(parts, '\t', 1, parts.n) .. '\n')
  end
  function io.write(...)
    for i = 1, select('#', ...) do write(tostring((select(i, ...)))) end
    return io.stdout
  end

  -- Funktionen heißen so wie in der Zeile, in der sie anfangen
  local names, number = {}, 0
  for line in string.gmatch(code .. '\n', '(.-)\n') do
    number = number + 1
    names[number] = match(line, 'function%s+([%w_.:]+)') or match(line, '([%w_]+)%s*=%s*function')
  end

  local function step(line, fn, vars, ret)
    if #steps >= max_steps then
      stopped = true
      error(STOP, 0)
    end
    steps[#steps + 1] = '{"line":' .. line .. ',"fn":' .. quote(fn) .. ',"vars":[' .. concat(vars, ',') .. '],"out":' .. length .. (ret and ',"ret":' .. ret or '') .. '}'
  end

  -- order hält die Reihenfolge, seen den letzten Wert je Name
  local function list(order, seen)
    local vars = {}
    for _, name in next, order do
      if type(seen[name]) ~= 'function' then vars[#vars + 1] = '[' .. quote(name) .. ',' .. value(seen[name], 0) .. ']' end
    end
    return vars
  end
  local function globals(order, seen)
    local found = {}
    for name, x in next, _G do
      if not builtin[name] and type(name) == 'string' and seen[name] == nil and type(x) ~= 'function' then found[#found + 1] = name end
    end
    sort(found)
    for _, name in next, found do
      order[#order + 1] = name
      seen[name] = _G[name]
    end
  end

  local function hook(event, line)
    local info = getinfo(2, 'Slfr')
    if info.source ~= SOURCE then return end
    local main = info.what == 'main'
    if event == 'return' and main then return end

    local order, seen, known = {}, {}, {}
    local function add(name, x)
      if not known[name] then order[#order + 1] = name end
      known[name] = true
      seen[name] = x
    end
    for i = 1, 200 do
      local name, x = getupvalue(info.func, i)
      if not name then break end
      if name ~= '_ENV' then add(name, x) end
    end
    for i = 1, 200 do
      local name, x = getlocal(2, i)
      if not name then break end
      if not match(name, '^%(') then add(name, x) end
    end
    globals(order, seen)

    local fn = main and '' or names[info.linedefined] or 'Funktion'
    if event == 'line' then
      step(line, fn, list(order, seen))
    else
      local ret
      if info.ntransfer > 0 then
        local _, x = getlocal(2, info.ftransfer)
        ret = x
      end
      step(info.currentline, fn, list(order, seen), value(ret, 0))
    end
  end

  if trace then
    coroutine.create = function(f)
      local co = create(f)
      sethook(co, hook, 'lr')
      return co
    end
    coroutine.wrap = function(f)
      local co = coroutine.create(f)
      return function(...)
        local result = pack(resume(co, ...))
        if not result[1] then error(result[2], 0) end
        return unpack(result, 2, result.n)
      end
    end
  end
  for name in next, _G do builtin[name] = true end

  local function guarded(f)
    if trace then sethook(hook, 'lr') end
    local ok, result = pcall(f)
    sethook()
    return ok, result
  end

  local chunk, syntax = load(code, SOURCE, 't')
  if not chunk then
    failure = problem(syntax, 'SyntaxError: ')
  else
    -- Eigene Umgebung wäre schöner, aber local-Funktionen sieht auch sie nicht
    local ok, e = guarded(chunk)
    if not ok and not stopped then failure = problem(e) end
    if ok and trace then
      ok, e = pcall(function()
        local order, seen = {}, {}
        globals(order, seen)
        step(0, '', call == '' and list(order, seen) or {})
      end)
      if ok and call ~= '' then
        local f, wrong = load('return ' .. call, '=aufruf', 't')
        if f then ok, e = guarded(f) else ok, e = false, wrong end
        if ok then pcall(step, 0, '', {}, value(e, 0)) elseif not stopped then failure = problem(e) end
      end
    elseif ok then
      for i, test in next, tests do
        local results = {}
        local fine, wrong = pcall(function()
          for j = 1, 2 do results[j] = value((assert(load('return ' .. test[j], '=aufruf', 't'))()), 0) end
        end)
        if fine then
          checks[i] = '{"got":' .. results[1] .. ',"want":' .. results[2] .. '}'
        else
          checks[i] = '{"error":' .. quote((select(2, problem(wrong)))) .. '}'
        end
      end
    end
  end

  return '{"output":' .. quote(concat(out)) .. ',"steps":[' .. concat(steps, ',') .. '],"checks":[' .. concat(checks, ',') .. ']'
    .. (failure and ',"error":' .. failure or '') .. (stopped and ',"stopped":true' or '') .. '}'
end
