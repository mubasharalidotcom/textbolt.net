/**
 * TextBolt — Web Worker for Heavy Text Repetition
 * Offloads heavy string loops and memory allocations from the main UI thread.
 */

const zalgoMild = ch => {
  if (ch === ' ' || ch === '\n' || ch === '\r') return ch;
  const d = ['\u0300','\u0301','\u0302','\u0303','\u0304','\u0306','\u0307','\u0308'];
  let o = ch;
  for (let i = 0; i < Math.floor(Math.random()*2)+1; i++) o += d[Math.floor(Math.random()*d.length)];
  return o;
};

const zalgoHeavy = ch => {
  if (ch === ' ' || ch === '\n' || ch === '\r') return ch;
  const a = ['\u0300','\u0301','\u0302','\u0303','\u0304','\u0305','\u0306','\u0307','\u0308','\u0309','\u030A','\u030B','\u030C'];
  const b = ['\u0316','\u0317','\u0318','\u031C','\u0323','\u0324','\u0325','\u0326','\u0327','\u0328','\u0329','\u0330','\u0331','\u0332','\u0333','\u0339'];
  let o = ch;
  for (let i = 0; i < Math.floor(Math.random()*5)+2; i++) o += a[Math.floor(Math.random()*a.length)];
  for (let i = 0; i < Math.floor(Math.random()*3)+1; i++) o += b[Math.floor(Math.random()*b.length)];
  return o;
};

self.onmessage = function(e) {
  const { text, count, opts } = e.data;
  const {
    separator = '\n',
    prefix = '',
    suffix = '',
    numbering = false,
    startNumber = 1,
    numberFormat = '{n}. ',
    numberPosition = 'before',
    percentage = false,
    percentagePosition = 'after',
    zigzag = false,
    reverse = false,
    noise = false,
    glitch = false,
  } = opts || {};

  if (!text || count < 1) {
    self.postMessage({ result: '' });
    return;
  }

  const processedText = reverse ? Array.from(text).reverse().join('') : text;
  const fillerChars = ' .·•';
  const parts = [];

  for (let i = 0; i < count; i++) {
    let line = processedText;
    const currentNum = startNumber + i;

    // Add Numbering
    if (numbering) {
      let numStr = numberFormat.replace('{n}', currentNum);
      if (numberPosition === 'after') {
        const cleanNumStr = numStr.replace(/(\d+)\.\s*$/, '$1');
        const spacedNum = cleanNumStr.startsWith(' ') ? cleanNumStr : ' ' + cleanNumStr;
        line = line + spacedNum;
      } else {
        line = numStr + line;
      }
    }

    // Add Percentage (Number + %)
    if (percentage) {
      const pctVal = currentNum + '%';
      if (percentagePosition === 'before') {
        line = pctVal + ' ' + line;
      } else {
        line = line + ' ' + pctVal;
      }
    }

    // Add Zigzag (Ping-pong wave oscillation: 0, 2, 4, 6, 8, 6, 4, 2, 0...)
    if (zigzag) {
      const step = i % 8;
      const indentLevel = step <= 4 ? step : 8 - step;
      const indent = '  '.repeat(indentLevel);
      line = indent + line;
    }

    // Add Noise
    if (noise) {
      let noiseStr = '';
      const noiseLen = Math.floor(Math.random() * 4);
      for (let j = 0; j < noiseLen; j++) {
        noiseStr += fillerChars[Math.floor(Math.random() * fillerChars.length)];
      }
      line = noiseStr + line + noiseStr;
    }

    parts.push(prefix + line + suffix);
  }

  if (reverse) parts.reverse();
  let result = parts.join(separator);

  // Apply Glitch (Zalgo)
  if (glitch === 'mild') {
    result = Array.from(result).map(zalgoMild).join('');
  } else if (glitch === 'heavy' || glitch === true) {
    result = Array.from(result).map(zalgoHeavy).join('');
  }

  self.postMessage({ result });
};
