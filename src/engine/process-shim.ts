// php-parser reads process.arch while loading to find the largest integer. Browsers have no process.
(globalThis as { process?: unknown }).process ??= { arch: 'x64' };
