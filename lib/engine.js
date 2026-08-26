/**
 * TextBolt — Combined Engine for Next.js
 * Merges all vanilla JS modules into importable ES modules.
 */

// ==================== VALIDATORS ====================
export const Validators = (() => {
  const DEFAULTS = { maxRepeat: 500000, softWarnRepeat: 20000, maxInputChars: 100000 };

  function sanitizeText(input) {
    if (typeof input !== 'string') return '';
    return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '').replace(/<[^>]*>/g, '').trim();
  }

  function parseRepeatCount(raw, max = DEFAULTS.maxRepeat) {
    const n = parseInt(raw, 10);
    if (isNaN(n) || n < 1) return { value: 1, warning: null };
    if (n > max) return { value: max, warning: `Maximum ${max.toLocaleString()} repetitions.` };
    const warning = n > DEFAULTS.softWarnRepeat ? `High repeat counts (${n.toLocaleString()}+) may slow your browser.` : null;
    return { value: n, warning };
  }

  function parseStartNumber(raw) {
    const n = parseInt(raw, 10);
    return isNaN(n) || n < 0 ? 1 : n;
  }

  function countWords(text) {
    if (!text || !text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  }

  function countChars(text) { return text ? text.length : 0; }

  return { DEFAULTS, sanitizeText, parseRepeatCount, parseStartNumber, countWords, countChars };
})();

// ==================== REPEATER ====================
export const Repeater = (() => {
  function repeat(text, count, opts = {}) {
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
    } = opts;

    if (!text || count < 1) return '';

    // Reverse input text characters if reverse option is enabled
    const processedText = reverse ? Array.from(text).reverse().join('') : text;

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

      parts.push(prefix + line + suffix);
    }

    if (reverse) parts.reverse();
    return parts.join(separator);
  }

  function presetRepeat(text, count, preset) {
    switch (preset) {
      case 'withNumbers': return repeat(text, count, { separator: '\n', numbering: true, numberFormat: ' {n}', numberPosition: 'after' });
      case 'withEmojis': return repeat(text, count, { separator: '\n', prefix: '', suffix: ' ❤️' });
      case 'withPercentage': return repeat(text, count, { separator: '\n', percentage: true, percentagePosition: 'after' });
      case 'zigzag': {
        const parts = [];
        for (let i = 0; i < count; i++) {
          const step = i % 8;
          const indentLevel = step <= 4 ? step : 8 - step;
          parts.push('  '.repeat(indentLevel) + text);
        }
        return parts.join('\n');
      }
      default: return repeat(text, count);
    }
  }

  function repeatWithNoise(text, count, opts = {}) {
    const { fillerChars = ' .·•', separator = '\n' } = opts;
    const parts = [];
    for (let i = 0; i < count; i++) {
      let noise = '';
      const noiseLen = Math.floor(Math.random() * 4);
      for (let j = 0; j < noiseLen; j++) { noise += fillerChars[Math.floor(Math.random() * fillerChars.length)]; }
      parts.push(noise + text + noise);
    }
    return parts.join(separator);
  }

  function removeDuplicateLines(text) {
    if (!text) return '';
    const lines = text.split('\n');
    const seen = new Set();
    const result = [];
    for (const line of lines) {
      const trimmed = line.trim();
      if (!seen.has(trimmed)) { seen.add(trimmed); result.push(line); }
    }
    return result.join('\n');
  }

  return { repeat, presetRepeat, repeatWithNoise, removeDuplicateLines };
})();

// ==================== FANCY FONTS ====================
export const FancyFonts = (() => {
  function buildMap(from, to) {
    const fromArr = Array.from(from);
    const toArr = Array.from(to);
    const m = {};
    for (let i = 0; i < fromArr.length; i++) {
      if (i < toArr.length) m[fromArr[i]] = toArr[i];
    }
    return m;
  }

  function applyMap(text, map) {
    return Array.from(text).map(ch => map[ch] !== undefined ? map[ch] : ch).join('');
  }

  const lc = 'abcdefghijklmnopqrstuvwxyz';
  const uc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const dg = '0123456789';

  const styles = [
    { name: 'Bold', category: 'basic', lc: '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇', uc: '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭', dg: '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵' },
    { name: 'Italic', category: 'basic', lc: '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻', uc: '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡', dg: null },
    { name: 'Bold Italic', category: 'basic', lc: '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯', uc: '𝘼𝘽𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭', dg: null },
    { name: 'Monospace', category: 'basic', lc: '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣', uc: '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉', dg: '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿' },
    { name: 'Script / Cursive', category: 'decorative', lc: '𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏', uc: '𝒜𝐵𝒞𝒟𝐸𝐹𝒢𝐻𝐼𝐽𝒦𝐿𝑀𝒩𝒪𝒫𝒬𝑅𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵', dg: null },
    { name: 'Gothic / Fraktur', category: 'decorative', lc: '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷', uc: '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ', dg: null },
    { name: 'Double-Struck', category: 'decorative', lc: '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫', uc: '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ', dg: '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡' },
    { name: 'Bubble', category: 'fun', lc: 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ', uc: 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ', dg: '⓪①②③④⑤⑥⑦⑧⑨' },
    { name: 'Square Letters', category: 'fun', lc: null, uc: '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉', dg: null },
    { name: 'Small Caps', category: 'typographic', lc: 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ', uc: null, dg: null },
    { name: 'Fullwidth', category: 'typographic', lc: 'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ', uc: 'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ', dg: '０１２３４５６７８９' },
    { name: 'Superscript', category: 'typographic', lc: 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖ𐞥ʳˢᵗᵘᵛʷˣʸᶻ', uc: 'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾ𐞥ᴿˢᵀᵁⱽᵂˣʸᶻ', dg: '⁰¹²³⁴⁵⁶⁷⁸⁹' },
    { name: 'Subscript', category: 'typographic', lc: 'ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz', uc: null, dg: '₀₁₂₃₄₅₆₇₈₉' },
    { name: 'Circled (Filled)', category: 'special', lc: '🅐🅑🅒🅓🅔🅕🅖ⓗ🅘🅙🅚🅛ⓜⓝⓞⓟ🅠🅡🅢🅣🅤ⓥ🅦🅧🅨🅩', uc: '🅐🅑🅒🅓🅔🅕🅖ⓗ🅘🅙🅚🅛ⓜⓝⓞⓟ🅠🅡🅢🅣🅤ⓥ🅦🅧🅨🅩', dg: '⓿❶❷❸❹❺❻❼❽❾' },
    { name: 'Inverted Case', category: 'fun', transform: ch => { if (ch >= 'a' && ch <= 'z') return ch.toUpperCase(); if (ch >= 'A' && ch <= 'Z') return ch.toLowerCase(); return ch; } },
    { name: 'Upside Down', category: 'fun', map: buildMap('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ɐqɔpǝɟᵷɥᴉɾʞlɯuodbɹsʇnʌʍxʎz' + '∀qƆpƎℲפHIſʞ˥WNOԀQɹS⊥∩ΛMXʎZ') },
    { name: 'Strikethrough', category: 'typographic', transform: ch => ch + '\u0336' },
    { name: 'Underline', category: 'typographic', transform: ch => ch + '\u0332' },
    { name: 'Overline', category: 'typographic', transform: ch => ch + '\u0305' },
    { name: 'Dot Below', category: 'typographic', transform: ch => ch + '\u0323' },
    { name: 'Slash Through', category: 'typographic', transform: ch => ch + '\u0338' },
    { name: 'Zalgo (Mild)', category: 'decorative', transform: ch => { if (ch === ' ' || ch === '\n') return ch; const d = ['\u0300','\u0301','\u0302','\u0303','\u0304','\u0306','\u0307','\u0308']; let o = ch; for (let i = 0; i < Math.floor(Math.random()*2)+1; i++) o += d[Math.floor(Math.random()*d.length)]; return o; } },
    { name: 'Zalgo (Heavy)', category: 'decorative', transform: ch => { if (ch === ' ' || ch === '\n') return ch; const a = ['\u0300','\u0301','\u0302','\u0303','\u0304','\u0305','\u0306','\u0307','\u0308','\u0309','\u030A','\u030B','\u030C']; const b = ['\u0316','\u0317','\u0318','\u0319','\u031C','\u0323','\u0324','\u0325','\u0326','\u0327','\u0328','\u0329','\u0330','\u0331','\u0332','\u0333','\u0339']; let o = ch; for (let i = 0; i < Math.floor(Math.random()*5)+2; i++) o += a[Math.floor(Math.random()*a.length)]; for (let i = 0; i < Math.floor(Math.random()*3)+1; i++) o += b[Math.floor(Math.random()*b.length)]; return o; } },
    { name: 'Regional Indicator', category: 'fun', transform: ch => { const c = ch.toUpperCase(); if (c >= 'A' && c <= 'Z') return String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 65); return ch; } },
    { name: 'Mirror (Approx)', category: 'fun', map: buildMap('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 'AdƆbƎꓘ⅁HIſꖃ⅂WNdbOꟼЯTUΛMX⅄Z' + 'Adɔbǝꓘᵷhiſʞlmuodbɹstnʌwxyz') },
    { name: 'Serif Bold', category: 'basic', lc: '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳', uc: '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙', dg: '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗' },
    { name: 'Serif Italic', category: 'basic', lc: '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧', uc: '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍', dg: null },
    { name: 'Serif Bold Italic', category: 'basic', lc: '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛', uc: '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑁𝑲𝑳𝑴𝑵𝑶𝑫𝑑𝑹𝑺𝑻𝑴ⱽ𝑾𝑿𝒀𝒁', dg: null },
    { name: 'Square (Filled)', category: 'fun', lc: null, uc: '🅰🅱🅲🅳🅴🅵🅖🅷🅸🅹🅺🅻🅼🅽🅾🅿🅀🆁🅂🅃🅄🅅🅆🅇🅈🅉', dg: null },
    { name: 'Parenthesized', category: 'fun', lc: '⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵', uc: null, dg: '⑴⑵⑶⑷⑸⑹⑺⑻⑼' },
    { name: 'Circled Numbers', category: 'fun', lc: null, uc: null, dg: '①②③④⑤⑥⑦⑧⑨⑩' },
    { name: 'Double Underline', category: 'typographic', transform: ch => ch + '\u0333' },
    { name: 'Wavy Underline', category: 'typographic', transform: ch => ch + '\u0330' },
    { name: 'Sparkles', category: 'decorative', transform: ch => ch === ' ' ? ' ' : ch + '✨' },
    { name: 'Hearts Decor', category: 'decorative', transform: ch => ch === ' ' ? ' ' : ch + '💖' },
    { name: 'Star Decor', category: 'decorative', transform: ch => ch === ' ' ? ' ' : ch + '⭐' },
    { name: 'Cross Above', category: 'typographic', transform: ch => ch + '\u033D' },
  ];

  // Build maps for styles with lc/uc/dg
  styles.forEach(s => {
    if (s.transform || s.map) return;
    if (s.lc || s.uc || s.dg) {
      let from = '', to = '';
      if (s.lc) { from += lc; to += s.lc; }
      if (s.uc) { from += uc; to += (s.uc || s.lc); }
      if (s.dg) { from += dg; to += s.dg; }
      s.map = buildMap(from, to);
    }
  });

  function getStyleCatalog() { return styles.map((s, i) => ({ index: i, name: s.name, category: s.category })); }
  function applyStyle(text, styleIndex) { const s = styles[styleIndex]; if (!s) return text; if (s.transform) return text.split('').map(ch => s.transform(ch)).join(''); if (s.map) return applyMap(text, s.map); return text; }
  function applyStyleByName(text, name) { const idx = styles.findIndex(s => s.name.toLowerCase() === name.toLowerCase()); return idx >= 0 ? applyStyle(text, idx) : text; }
  function generateAll(text) { return styles.map((s, i) => ({ name: s.name, category: s.category, text: applyStyle(text, i) })); }
  function generateBlankText() {
    return {
      zws: '\u200B', zwnj: '\u200C', zwj: '\u200D', bom: '\uFEFF', wj: '\u2060',
      wa_blank: '\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B',
    };
  }

  return { getStyleCatalog, applyStyle, applyStyleByName, generateAll, generateBlankText, styles };
})();

// ==================== CLIPBOARD ====================
export const Clipboard = (() => {
  async function copyToClipboard(text) {
    if (!text) return false;
    // Normalize newlines to Windows CRLF (\r\n) for 100% Notepad & native app compatibility
    const normalizedText = text.includes('\r\n') ? text : text.replace(/\n/g, '\r\n');
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(normalizedText);
        return true;
      }
    } catch (e) {
      console.warn('Async clipboard API error, trying fallback...', e);
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = normalizedText;
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.width = '2em';
      ta.style.height = '2em';
      ta.style.padding = '0';
      ta.style.border = 'none';
      ta.style.outline = 'none';
      ta.style.boxShadow = 'none';
      ta.style.background = 'transparent';
      ta.style.opacity = '0.01';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      if (ta.setSelectionRange) {
        ta.setSelectionRange(0, normalizedText.length);
      }
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      console.error('Clipboard copy failed:', err);
      return false;
    }
  }

  function downloadAsTxt(text, filename = 'textbolt-output.txt') {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function downloadAsPng(text, opts = {}) {
    const { fontSize = 18, bgColor = '#ffffff', textColor = '#1a1a1a', padding = 32, maxWidth = 800 } = opts;
    const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
    ctx.font = `${fontSize}px Inter, system-ui, sans-serif`;
    const lines = []; const rawLines = text.split('\n'); const lineMaxW = maxWidth - padding * 2;
    for (const raw of rawLines) { const words = raw.split(' '); let cur = ''; for (const w of words) { const test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width > lineMaxW && cur) { lines.push(cur); cur = w; } else { cur = test; } } lines.push(cur); }
    const lh = fontSize * 1.5; const h = lines.length * lh + padding * 2; const w = Math.min(maxWidth, Math.max(400, ...lines.map(l => ctx.measureText(l).width + padding * 2)));
    canvas.width = w * 2; canvas.height = h * 2; canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; ctx.scale(2, 2);
    ctx.fillStyle = bgColor; ctx.fillRect(0, 0, w, h); ctx.fillStyle = textColor; ctx.font = `${fontSize}px Inter, system-ui, sans-serif`; ctx.textBaseline = 'top';
    lines.forEach((line, i) => ctx.fillText(line, padding, padding + i * lh));
    canvas.toBlob(blob => { if (blob) { const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'textbolt-output.png'; a.click(); URL.revokeObjectURL(url); } }, 'image/png');
  }

  return { copyToClipboard, downloadAsTxt, downloadAsPng };
})();

// ==================== SHARE ====================
export const Share = (() => {
  const BASE = 'https://textbolt.net';
  const enc = t => encodeURIComponent(t);
  function whatsapp(text) {
    const e = enc(text);
    return e.length <= 1800 ? `https://api.whatsapp.com/send?text=${e}` : `https://api.whatsapp.com/send`;
  }
  function sms(text) { return `sms:?&body=${enc(text.slice(0, 500))}`; }
  function email(text) { return `mailto:?subject=${enc('Check out TextBolt')}&body=${enc(text.slice(0, 1000))}`; }
  function telegram(text) {
    const e = enc(text);
    return e.length <= 1800 ? `https://t.me/share/url?url=${enc(BASE)}&text=${e}` : `https://t.me/share/url?url=${enc(BASE)}`;
  }
  function messenger(text) { return `https://www.facebook.com/send?link=${enc(BASE)}&quote=${enc(text.slice(0, 500))}`; }
  function twitter(text) { return `https://twitter.com/intent/tweet?text=${enc(text.slice(0, 260))}&url=${enc(BASE)}`; }
  function getAll(text) { return { whatsapp: whatsapp(text), sms: sms(text), email: email(text), telegram: telegram(text), messenger: messenger(text), twitter: twitter(text) }; }
  return { whatsapp, sms, email, telegram, messenger, twitter, getAll };
})();
