const get = selector => document.querySelector(selector);
const weights = Array.from({length: 8}, (_, i) => 128 >> i);
const formats = [['Decimal', 10], ['Binary', 2], ['Octal', 8], ['Hex', 16]];
let value = 157;

function render() {
  get('[role=alert]').textContent = '';
  weights.forEach((weight, i) => {
    const button = get('#bits').children[i];
    const active = Boolean(value & weight);
    button.setAttribute('aria-pressed', active);
    button.innerHTML = '<span>' + weight + '</span>' + Number(active);
  });
  const terms = weights.filter(weight => value & weight);
  get('#sum').textContent = (terms.join(' + ') || '0') + ' = ' + value;
  get('.values').innerHTML = formats.map(([label, base]) => {
    const digits = value.toString(base).toUpperCase().padStart(base === 2 ? 8 : 1, '0');
    return '<article><small>' + label + '</small><output>' + digits + '</output></article>';
  }).join('');
}

for (const weight of weights) {
  const bit = document.createElement('button');
  bit.setAttribute('aria-label', 'Toggle weight ' + weight);
  bit.onclick = () => { value ^= weight; render(); };
  get('#bits').append(bit);
}
get('#clear').onclick = () => { value = 0; get('form').reset(); render(); };
get('form').onsubmit = event => {
  event.preventDefault();
  const base = Number(get('select').value);
  const raw = get('#entry').value.trim().toLowerCase();
  const valid = [...raw].every(digit => parseInt(digit, 16) < base);
  const number = parseInt(raw, base);
  if (!raw || !valid || number > 255) {
    get('[role=alert]').textContent = 'Use valid base ' + base + ' digits within the range 0–255 decimal.';
    return;
  }
  value = number;
  render();
};
render();
