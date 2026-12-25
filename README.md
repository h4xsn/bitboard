# Bitboard

Explore an unsigned byte by switching individual bits on and off. The place-value equation and four representations update together. Runs offline with plain JavaScript.

## Try it

Open `index.html` in a browser. Reset, then click 128, 16, 8, 4 and 1. You should see the following values.

| Decimal | Binary | Octal | Hex |
| --- | --- | --- | --- |
| 157 | 10011101 | 235 | 9D |

Alternatively, choose Hex and enter 9D. Enter digits without a base prefix. Values outside 0–255 are rejected.

## Tests

Run `node test.js` with Node.js 18+ for all 256 values in four bases using a simulated DOM. For a separate browser smoke test in a Python virtual environment run

~~~sh
python -m pip install playwright
python -m playwright install chromium
python test_ui.py
~~~
