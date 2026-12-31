import { parse } from 'acorn';
import { Inserts } from './inserts';

// Baut in JavaScript Aufrufe von __s (Schritt) und __r (Rückgabe) ein.
// Sichtbare Variablen gehen als Getter mit, weil `let` vor der eigenen Zeile noch nicht lesbar ist.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Node = any;
interface Scope {
  names: string[];
  parent?: Scope;
  /** Eigene Funktion mit eigenem `this` */
  cut?: boolean;
}

export const parseJs = (code: string) => parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowAwaitOutsideFunction: true, locations: true });

function patternNames(node: Node): string[] {
  switch (node?.type) {
    case 'Identifier': return [node.name];
    case 'ObjectPattern': return node.properties.flatMap((p: Node) => patternNames(p.type === 'RestElement' ? p.argument : p.value));
    case 'ArrayPattern': return node.elements.flatMap(patternNames);
    case 'AssignmentPattern': return patternNames(node.left);
    case 'RestElement': return patternNames(node.argument);
    default: return [];
  }
}

const isNode = (value: unknown): value is Node => !!value && typeof (value as Node).type === 'string';
const isFunction = (node: Node) => /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(node.type);
const children = (node: Node): Node[] => Object.values(node).flat().filter(isNode);

/** `var` gehört zur ganzen Funktion, egal in welchem Block es steht. */
function varNames(node: Node): string[] {
  if (isFunction(node)) return [];
  const own = node.type === 'VariableDeclaration' && node.kind === 'var' ? node.declarations.flatMap((d: Node) => patternNames(d.id)) : [];
  return [...own, ...children(node).flatMap(varNames)];
}

const lexicalNames = (list: Node[]): string[] =>
  list.flatMap((s) => (s.type === 'VariableDeclaration' && s.kind !== 'var' ? s.declarations.flatMap((d: Node) => patternNames(d.id)) : []));

export function instrumentJs(code: string) {
  const program: Node = parseJs(code);
  const inserts = new Inserts();

  const getters = (scope: Scope) => {
    const names = new Set<string>();
    let ownThis = true;
    for (let s: Scope | undefined = scope; s; s = s.parent) {
      for (const name of s.names) if (name !== 'this' || ownThis) names.add(name);
      if (s.cut) ownThis = false;
    }
    return `{${[...names].map((name) => `${JSON.stringify(name)}:()=>${name}`).join()}}`;
  };
  const args = (node: Node, scope: Scope, fn: string) => `${node.loc.start.line},${JSON.stringify(fn)},${getters(scope)}`;

  function wrap(node: Node, open: string, close: string, scope: Scope, fn: string) {
    inserts.add(node.start, open);
    visit(node, scope, fn);
    inserts.add(node.end, close);
  }

  function func(node: Node, scope: Scope, name: string, method = false) {
    const arrow = node.type === 'ArrowFunctionExpression';
    const own: Scope = { names: [...node.params.flatMap(patternNames), ...varNames(node.body), ...(method ? ['this'] : [])], parent: scope, cut: !arrow };
    for (const param of node.params) visit(param, own, name);
    if (node.body.type === 'BlockStatement') block(node.body.body, own, name);
    else wrap(node.body, `__r(${args(node.body, own, name)},(`, '))', own, name);
  }

  /** Ausdrücke: nur Funktionen darin interessieren */
  function visit(node: Node, scope: Scope, fn: string) {
    if (isFunction(node)) return func(node, scope, node.id?.name ?? '(anonym)');
    if (node.type === 'ClassBody') {
      for (const member of node.body) {
        if (member.type === 'MethodDefinition') func(member.value, scope, member.key.name ?? '(Methode)', !member.static);
        else for (const child of children(member)) visit(child, scope, fn);
      }
      return;
    }
    const target = node.type === 'VariableDeclarator' ? node.init : node.type === 'Property' ? node.value : null;
    const name = node.type === 'VariableDeclarator' ? node.id.name : node.key?.name;
    for (const child of children(node)) {
      if (child === target && isFunction(child)) func(child, scope, child.id?.name ?? name ?? '(anonym)');
      else visit(child, scope, fn);
    }
  }

  function block(list: Node[], scope: Scope, fn: string) {
    const inner: Scope = { names: lexicalNames(list), parent: scope };
    for (const statement of list) stmt(statement, inner, fn);
    return inner;
  }

  /** Rumpf von if, for und Co., auch ohne geschweifte Klammern */
  function body(node: Node, scope: Scope, fn: string, first = '') {
    if (node.type === 'BlockStatement') {
      inserts.add(node.start + 1, first);
      block(node.body, scope, fn);
    } else {
      inserts.add(node.start, `{${first}`);
      stmt(node, scope, fn);
      inserts.add(node.end, '}');
    }
  }

  function test(node: Node, scope: Scope, fn: string) {
    wrap(node, `(__s(${args(node, scope, fn)})&&(`, '))', scope, fn);
  }

  function stmt(node: Node, scope: Scope, fn: string, step = true) {
    if (node.type === 'FunctionDeclaration') return func(node, scope, node.id.name);
    if (node.type === 'BlockStatement') return void block(node.body, scope, fn);
    if (node.type === 'EmptyStatement' || node.directive) return;

    const ownStep = (node.type === 'ForStatement' && node.test) || node.type === 'WhileStatement';
    if (step && !ownStep) inserts.add(node.start, `__s(${args(node, scope, fn)});`);

    switch (node.type) {
      case 'IfStatement':
        visit(node.test, scope, fn);
        body(node.consequent, scope, fn);
        if (node.alternate) body(node.alternate, scope, fn);
        break;
      case 'ForStatement': {
        const inner: Scope = { names: node.init ? lexicalNames([node.init]) : [], parent: scope };
        if (node.init) visit(node.init, inner, fn);
        if (node.test) test(node.test, inner, fn);
        if (node.update) visit(node.update, inner, fn);
        body(node.body, inner, fn);
        break;
      }
      case 'ForOfStatement':
      case 'ForInStatement': {
        const inner: Scope = { names: lexicalNames([node.left]), parent: scope };
        visit(node.right, scope, fn);
        body(node.body, inner, fn, `__s(${args(node, inner, fn)});`);
        break;
      }
      case 'WhileStatement':
        test(node.test, scope, fn);
        body(node.body, scope, fn);
        break;
      case 'DoWhileStatement':
        body(node.body, scope, fn);
        test(node.test, scope, fn);
        break;
      case 'ReturnStatement':
        if (node.argument) wrap(node.argument, `__r(${args(node, scope, fn)},(`, '))', scope, fn);
        break;
      case 'SwitchStatement': {
        visit(node.discriminant, scope, fn);
        const inner: Scope = { names: node.cases.flatMap((c: Node) => lexicalNames(c.consequent)), parent: scope };
        for (const c of node.cases) for (const s of c.consequent) stmt(s, inner, fn);
        break;
      }
      case 'TryStatement':
        block(node.block.body, scope, fn);
        if (node.handler) block(node.handler.body.body, { names: patternNames(node.handler.param), parent: scope }, fn);
        if (node.finalizer) block(node.finalizer.body, scope, fn);
        break;
      case 'LabeledStatement':
        stmt(node.body, scope, fn, false);
        break;
      default:
        for (const child of children(node)) visit(child, scope, fn);
    }
  }

  const top = block(program.body, { names: varNames(program) }, '');
  return { code: inserts.apply(code), end: getters(top) };
}
