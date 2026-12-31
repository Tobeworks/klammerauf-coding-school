// php-parser fragt beim Laden process.arch ab, um die größte ganze Zahl zu kennen. Im Browser gibt es process nicht.
(globalThis as { process?: unknown }).process ??= { arch: 'x64' };
