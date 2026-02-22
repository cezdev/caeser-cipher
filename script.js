(function () {
  'use strict';

  const shiftInput = document.getElementById('shift');
  const shiftValue = document.getElementById('shiftValue');
  const cipherStripInner = document.getElementById('cipherStripInner');
  const modeTabs = document.querySelectorAll('.mode-tabs .tab');
  const inputText = document.getElementById('input');
  const outputText = document.getElementById('output');
  const runBtn = document.getElementById('runBtn');

  const CELL_WIDTH_REM = 1.35;

  let mode = 'encrypt';

  function applyCaesar(text, shift) {
    if (!text) return '';
    const effectiveShift = mode === 'decrypt' ? (26 - shift) % 26 : shift % 26;
    return text.replace(/[a-zA-Z]/g, function (char) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;
      const code = char.charCodeAt(0) - base;
      const shifted = (code + effectiveShift + 26) % 26;
      return String.fromCharCode(base + shifted);
    });
  }

  function updateShiftLabel() {
    const value = shiftInput.value;
    shiftValue.textContent = value;
  }

  function updateCipherStrip() {
    if (!cipherStripInner) return;
    const shift = parseInt(shiftInput.value, 10);
    const effectiveShift = mode === 'decrypt' ? (26 - shift) % 26 : shift;
    const offsetRem = -effectiveShift * CELL_WIDTH_REM;
    cipherStripInner.style.transform = 'translateX(' + offsetRem + 'rem)';
  }

  function runCipher() {
    const text = inputText.value;
    const shift = parseInt(shiftInput.value, 10);
    outputText.value = applyCaesar(text, shift);
  }

  function setMode(newMode) {
    mode = newMode;
    modeTabs.forEach(function (tab) {
      tab.classList.toggle('active', tab.dataset.mode === mode);
    });
    runBtn.textContent = mode === 'encrypt' ? 'Encrypt' : 'Decrypt';
    updateCipherStrip();
    runCipher();
  }

  shiftInput.addEventListener('input', function () {
    updateShiftLabel();
    updateCipherStrip();
    runCipher();
  });

  modeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setMode(tab.dataset.mode);
    });
  });

  inputText.addEventListener('input', runCipher);

  runBtn.addEventListener('click', runCipher);

  updateShiftLabel();
  updateCipherStrip();
  runCipher();
})();
