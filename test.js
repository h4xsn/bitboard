// Exercise app events with a minimal DOM in Node.
const assert = require('node:assert/strict');
const elements = {};
function element() {
  return {children: [], append(child) { this.children.push(child); }, setAttribute() {}, reset() {}};
}
global.document = {
  createElement: element,
  querySelector(selector) { return elements[selector] ??= element(); }
};
require('./app');
document.querySelector('select');
document.querySelector('#entry');
for (const base of [2, 8, 10, 16]) {
  elements.select.value = base;
  for (let n = 0; n < 256; n++) {
    elements['#entry'].value = n.toString(base);
    elements.form.onsubmit({preventDefault() {}});
    assert.equal(elements['[role=alert]'].textContent, '');
    assert.ok(elements['#sum'].textContent.endsWith(' = ' + n));
    assert.ok(elements['.values'].innerHTML.includes('>' + n.toString(2).padStart(8, '0') + '<'));
  }
}
for (const raw of ['100', '-1', '1.5', 'fg', '']) {
  elements['#entry'].value = raw;
  elements.form.onsubmit({preventDefault() {}});
  assert.ok(elements['[role=alert]'].textContent);
}
elements['#clear'].onclick();
elements['#bits'].children[0].onclick();
assert.equal(elements['#sum'].textContent, '128 = 128');
console.log('1024 conversions, invalid inputs and bit toggling passed');
