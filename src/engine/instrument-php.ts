import './process-shim'; // muss vor php-parser stehen
import PhpParser from 'php-parser';
import { Inserts } from './inserts';

// Baut in PHP Aufrufe von __s (Schritt) und __r (Rückgabe) ein. Die Variablen liefert get_defined_vars().

/* eslint-disable @typescript-eslint/no-explicit-any */
type Node = any;

// Die mitgelieferten Typen kennen die Klasse nicht als Default-Export
const Engine = PhpParser as unknown as new (options: object) => { parseCode(code: string, file: string): Node };
const parser = new Engine({ parser: { extractDoc: false }, ast: { withPositions: true } });
const DECLARATIONS = new Set(['function', 'class', 'interface', 'trait', 'enum', 'declare', 'namespace', 'usegroup', 'inline', 'nop']);

const isNode = (value: unknown): value is Node => !!value && typeof (value as Node).kind === 'string';
const children = (node: Node): Node[] => Object.entries(node).filter(([key]) => key !== 'loc').map(([, value]) => value).flat().filter(isNode);
const start = (node: Node): number => node.loc.start.offset;
const end = (node: Node): number => node.loc.end.offset;
const nameOf = (name: Node): string => (typeof name === 'string' ? name : (name?.name ?? '(anonym)'));

export function instrumentPhp(code: string) {
  const program: Node = parser.parseCode(code, 'aufgabe.php');
  const inserts = new Inserts();
  const args = (node: Node, fn: string) => `${node.loc.start.line},'${fn}',get_defined_vars(),isset($this)?$this:null`;

  function visit(node: Node, fn: string) {
    if (node.kind === 'function' || node.kind === 'method' || node.kind === 'closure') {
      const name = node.kind === 'closure' ? '(anonym)' : nameOf(node.name);
      if (node.body) list(node.body.children, name);
    } else if (node.kind === 'arrowfunc') {
      inserts.add(start(node.body), `__r(${args(node.body, '(anonym)')},(`);
      visit(node.body, '(anonym)');
      inserts.add(end(node.body), '))');
    } else for (const child of children(node)) visit(child, fn);
  }

  const list = (nodes: Node[], fn: string) => nodes.forEach((node) => stmt(node, fn));

  function body(node: Node, fn: string, first = '') {
    if (node.kind === 'block') {
      if (first && node.children.length) inserts.add(start(node.children[0]), first);
      list(node.children, fn);
    } else {
      inserts.add(start(node), `{${first}`);
      stmt(node, fn);
      inserts.add(end(node), '}');
    }
  }

  function test(node: Node, fn: string) {
    inserts.add(start(node), `(__s(${args(node, fn)})&&(`);
    visit(node, fn);
    inserts.add(end(node), '))');
  }

  function branch(node: Node, fn: string) {
    visit(node.test, fn);
    body(node.body, fn);
    // elseif lässt sich nicht einklammern, deshalb ohne eigenen Schritt
    if (node.alternate?.kind === 'if') branch(node.alternate, fn);
    else if (node.alternate) body(node.alternate, fn);
  }

  function stmt(node: Node, fn: string) {
    if (node.kind === 'block') return list(node.children, fn);
    if (node.kind === 'namespace') return list(node.children, fn);
    if (DECLARATIONS.has(node.kind)) return visit(node, fn);

    const ownStep = node.kind === 'while' || (node.kind === 'for' && node.test.length);
    if (!ownStep) inserts.add(start(node), `__s(${args(node, fn)});`);

    switch (node.kind) {
      case 'if':
        branch(node, fn);
        break;
      case 'for':
        node.init.forEach((n: Node) => visit(n, fn));
        if (node.test.length) test(node.test.at(-1), fn);
        node.increment.forEach((n: Node) => visit(n, fn));
        body(node.body, fn);
        break;
      case 'foreach':
        visit(node.source, fn);
        body(node.body, fn, `__s(${args(node, fn)});`);
        break;
      case 'while':
        test(node.test, fn);
        body(node.body, fn);
        break;
      case 'do':
        body(node.body, fn);
        test(node.test, fn);
        break;
      case 'switch':
        visit(node.test, fn);
        for (const c of node.body.children) if (c.body) list(c.body.children, fn);
        break;
      case 'try':
        list(node.body.children, fn);
        for (const c of node.catches) list(c.body.children, fn);
        if (node.always) list(node.always.children, fn);
        break;
      case 'return':
        if (node.expr) {
          // Ab dem Wort return bis zum Semikolon, dann stören Klammern im Ausdruck nicht
          const semicolon = code[end(node) - 1] === ';' ? 1 : 0;
          inserts.add(start(node) + 'return'.length, ` __r(${args(node, fn)},(`);
          visit(node.expr, fn);
          inserts.add(end(node) - semicolon, '))');
        }
        break;
      default:
        for (const child of children(node)) visit(child, fn);
    }
  }

  list(program.children, '');
  return inserts.apply(code);
}
