import { runJs } from './run-js';
import { serve } from './serve';

serve(Promise.resolve(runJs));
