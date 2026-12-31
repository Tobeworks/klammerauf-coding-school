import { LuaFactory } from 'wasmoon';
import wasm from 'wasmoon/dist/glue.wasm?url';
import { runLua } from './run-lua';
import { serve } from './serve';

const factory = new LuaFactory(new URL(wasm, self.location.origin).href);
serve(factory.getLuaModule().then(() => (request) => runLua(factory, request)));
