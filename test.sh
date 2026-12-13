#!/bin/sh
# Local test for the bathroom-mirror note: run main.ts, then check
# /output/entry.txt against the 140-character gate.
set -eu
node main.ts
python3 -c "
import pathlib
t = pathlib.Path('/output/entry.txt').read_text(encoding='utf-8')
print('chars:', len(t))
print('content:', t)
assert 1 <= len(t) <= 140, 'length out of gate range'
assert '\n' not in t, 'not one line'
print('GATE PASS')
"
