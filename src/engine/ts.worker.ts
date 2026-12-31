import { checkTypes, runTs } from './run-ts';
import { serve } from './serve';

serve(
  fetch('/laufzeit/ts-libs.json')
    .then((response) => response.json())
    .then((libs) => async (request) => ({ ...(await runTs(request)), types: request.trace ? [] : checkTypes(request, libs) })),
);
