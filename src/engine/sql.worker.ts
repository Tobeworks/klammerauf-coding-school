import initSqlJs from 'sql.js/dist/sql-wasm.js';
import wasm from 'sql.js/dist/sql-wasm.wasm?url';
import { runSql } from './run-sql';
import { serve } from './serve';

serve(initSqlJs({ locateFile: () => wasm }).then((sql) => (request) => runSql(sql, request)));
