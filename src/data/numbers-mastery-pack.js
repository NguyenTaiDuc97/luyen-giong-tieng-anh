// USpeak Daily — Numbers & Figures Mastery Pack + Live English Number Decoder (v80)
// Designed specifically for Vietnamese learners & EV/Business managers to read ANY number in 1 second!

const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const ORDINAL_MAP = {
  1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth',
  10: 'tenth', 11: 'eleventh', 12: 'twelfth', 13: 'thirteenth', 14: 'fourteenth', 15: 'fifteenth',
  16: 'sixteenth', 17: 'seventeenth', 18: 'eighteenth', 19: 'nineteenth', 20: 'twentieth',
  21: 'twenty-first', 22: 'twenty-second', 23: 'twenty-third', 24: 'twenty-fourth', 25: 'twenty-fifth',
  26: 'twenty-sixth', 27: 'twenty-seventh', 28: 'twenty-eighth', 29: 'twenty-ninth', 30: 'thirtieth', 31: 'thirty-first',
};

const SCALE_META = [
  { scale: '', vi: 'đơn vị', color: 'amber' },
  { scale: 'thousand', vi: 'nghìn', color: 'emerald' },
  { scale: 'million', vi: 'triệu', color: 'sky' },
  { scale: 'billion', vi: 'tỷ', color: 'violet' },
  { scale: 'trillion', vi: 'nghìn tỷ', color: 'rose' },
];

export function underThousandToWords(n) {
  const num = Math.floor(Math.abs(Number(n) || 0)) % 1000;
  if (num === 0) return '';
  const parts = [];
  const h = Math.floor(num / 100);
  const rem = num % 100;
  if (h > 0) parts.push(`${ONES[h]} hundred`);
  if (rem > 0) {
    if (rem < 20) {
      parts.push(ONES[rem]);
    } else {
      const t = Math.floor(rem / 10);
      const o = rem % 10;
      parts.push(o > 0 ? `${TENS[t]}-${ONES[o]}` : TENS[t]);
    }
  }
  return parts.join(' ');
}

export function integerToWords(rawNum) {
  const num = Math.floor(Math.abs(Number(rawNum) || 0));
  if (!Number.isFinite(num)) return '';
  if (num === 0) return 'zero';
  const groups = [];
  let temp = num;
  let scaleIdx = 0;
  while (temp > 0 && scaleIdx < SCALE_META.length) {
    const chunk = temp % 1000;
    if (chunk > 0) {
      const words = underThousandToWords(chunk);
      const scale = SCALE_META[scaleIdx].scale;
      groups.unshift(scale ? `${words} ${scale}` : words);
    }
    temp = Math.floor(temp / 1000);
    scaleIdx += 1;
  }
  return groups.join(' ');
}

function buildThreeDigitChunks(numStr) {
  const digits = String(numStr || '').replace(/[^\d]/g, '').replace(/^0+(?=\d)/, '') || '0';
  if (digits === '0') {
    return [{ digits: '0', scale: '', spoken: 'zero', viHint: 'không', color: 'amber' }];
  }
  const chunks = [];
  let idx = digits.length;
  let scaleIdx = 0;
  while (idx > 0 && scaleIdx < SCALE_META.length) {
    const start = Math.max(0, idx - 3);
    const slice = digits.slice(start, idx);
    const val = Number(slice);
    const meta = SCALE_META[scaleIdx];
    if (val > 0) {
      chunks.unshift({
        digits: slice,
        scale: meta.scale,
        spoken: meta.scale ? `${underThousandToWords(val)} ${meta.scale}` : underThousandToWords(val),
        viHint: `${val} ${meta.vi}`.trim(),
        color: meta.color,
      });
    } else if (chunks.length > 0 || start > 0) {
      chunks.unshift({
        digits: slice,
        scale: '',
        spoken: '',
        viHint: 'bỏ qua (000)',
        color: 'muted',
      });
    }
    idx = start;
    scaleIdx += 1;
  }
  return chunks;
}

function digitsToPhoneWords(digits) {
  return digits
    .split('')
    .map((d) => (d === '0' ? 'oh' : ONES[Number(d)]))
    .join(' ');
}

function decimalDigitsToWords(decStr) {
  return String(decStr || '')
    .split('')
    .map((d) => ONES[Number(d)] || d)
    .join(' ');
}

function decodeYearNumber(year) {
  if (year >= 2000 && year <= 2009) {
    const tail = year - 2000;
    const spoken = tail === 0 ? 'two thousand' : `two thousand ${ONES[tail]}`;
    return {
      chunks: [
        { digits: '20', scale: 'year', spoken: 'two thousand', viHint: 'hai nghìn', color: 'sky' },
        ...(tail > 0 ? [{ digits: String(year).slice(2), scale: '', spoken: ONES[tail], viHint: `lẻ ${tail}`, color: 'amber' }] : []),
      ],
      spoken,
      tip: 'Các năm 2000–2009 thường đọc "two thousand + số lẻ" (VD: 2008 = two thousand eight).',
    };
  }
  const left = Math.floor(year / 100);
  const right = year % 100;
  const leftW = underThousandToWords(left);
  let rightW = '';
  if (right === 0) rightW = 'hundred';
  else if (right < 10) rightW = `oh ${ONES[right]}`;
  else rightW = underThousandToWords(right);
  return {
    chunks: [
      { digits: String(left), scale: 'nửa đầu', spoken: leftW, viHint: `cặp đầu ${left}`, color: 'sky' },
      { digits: String(right).padStart(2, '0'), scale: 'nửa sau', spoken: rightW, viHint: `cặp sau ${String(right).padStart(2, '0')}`, color: 'emerald' },
    ],
    spoken: `${leftW} ${rightW}`.trim(),
    tip: 'Mẹo đọc NĂM siêu nhanh: CHIA ĐÔI 4 chữ số thành 2 cặp 2 số! VD: 1997 → 19 | 97 (nineteen ninety-seven), 2027 → 20 | 27 (twenty twenty-seven).',
  };
}

/**
 * Live Universal English Number Decoder:
 * Turns ANY user input (49900, $2.45M, 18.75%, 1997, 9:05 AM, 0912-345-678, 87.7 kWh, 15th)
 * into color-coded visual chunks + exact spoken English + Vietnamese coaching tip!
 */
export function decodeAnyNumberToEnglish(rawInput) {
  const raw = String(rawInput || '').trim();
  if (!raw) return null;

  // 1. Time format (e.g., 9:05 AM, 14:30, 7:15, 0:05)
  const timeMatch = raw.match(/^(\d{1,2}):(\d{2})(?:\s*(am|pm|a\.m\.|p\.m\.))?$/i);
  if (timeMatch) {
    const h = Number(timeMatch[1]);
    const m = Number(timeMatch[2]);
    let mer = timeMatch[3] ? timeMatch[3].replace(/\./g, '').toUpperCase() : '';
    if (h <= 23 && m <= 59) {
      if (h === 0 && !mer) mer = 'AM';
      const displayHour = h === 0 ? 12 : h;
      const hWord = underThousandToWords(displayHour);
      let mWord = '';
      if (m === 0) mWord = mer ? '' : "o'clock";
      else if (m < 10) mWord = `oh ${ONES[m]}`;
      else mWord = underThousandToWords(m);
      const merWord = mer === 'AM' ? 'A.M.' : mer === 'PM' ? 'P.M.' : '';
      const spoken = [hWord, mWord, merWord].filter(Boolean).join(' ');
      return {
        raw,
        categoryLabel: '⏰ Giờ giấc',
        chunks: [
          { digits: String(h), scale: 'giờ', spoken: hWord, viHint: `${h} giờ`, color: 'sky' },
          { digits: String(m).padStart(2, '0'), scale: 'phút', spoken: mWord || "o'clock", viHint: m === 0 ? 'đúng' : `${m} phút`, color: 'emerald' },
          ...(mer ? [{ digits: mer, scale: '', spoken: merWord, viHint: mer === 'AM' ? 'sáng' : 'chiều/tối', color: 'amber' }] : []),
        ],
        spokenText: spoken,
        viMeaning: `${h} giờ ${m === 0 ? 'đúng' : `${m} phút`}${mer === 'AM' ? ' sáng' : mer === 'PM' ? ' chiều/tối' : ''}`,
        tip: m > 0 && m < 10
          ? 'Phút từ 01 đến 09: chữ số 0 đọc là "oh" (/oʊ/)! VD: 9:05 = nine oh five.'
          : 'Trong tiếng Anh Mỹ cứ đọc thẳng Giờ trước → Phút sau cực đơn giản!',
      };
    }
  }

  // 2. Phone number (leading 0 + 8-11 digits with optional spaces/dashes/dots)
  const strippedPhone = raw.replace(/[\s.-]/g, '');
  if (/^0\d{7,10}$/.test(strippedPhone) && !/[%$kmb+-]/i.test(raw)) {
    const g1 = strippedPhone.slice(0, 4);
    const g2 = strippedPhone.slice(4, 7);
    const g3 = strippedPhone.slice(7);
    const groups = [g1, g2, g3].filter(Boolean);
    const chunks = groups.map((g, i) => ({
      digits: g,
      scale: `nhịp ${i + 1}`,
      spoken: digitsToPhoneWords(g),
      viHint: `đọc lẻ từng số`,
      color: i === 0 ? 'sky' : i === 1 ? 'emerald' : 'amber',
    }));
    return {
      raw: groups.join('-'),
      categoryLabel: '📞 Số điện thoại / Mã số',
      chunks,
      spokenText: chunks.map((c) => c.spoken).join(', '),
      viMeaning: `Số điện thoại ${groups.join('-')}`,
      tip: 'Đọc số điện thoại theo nhịp 4-3-3 hoặc 3-3-4; số 0 đọc là "oh" (/oʊ/) sẽ tự nhiên như người Mỹ bản xứ!',
    };
  }

  // 3. Ordinal (1st, 2nd, 3rd, 15th, 21st, 31st)
  const ordMatch = raw.match(/^(\d{1,2})(st|nd|rd|th)$/i);
  if (ordMatch) {
    const n = Number(ordMatch[1]);
    if (ORDINAL_MAP[n]) {
      return {
        raw,
        categoryLabel: '📅 Số thứ tự / Ngày tháng',
        chunks: [{ digits: raw, scale: 'thứ tự', spoken: ORDINAL_MAP[n], viHint: `thứ ${n} / ngày ${n}`, color: 'violet' }],
        spokenText: ORDINAL_MAP[n],
        viMeaning: `Thứ ${n} / Ngày mùng ${n}`,
        tip: 'Chú ý bật nhẹ âm cuối /θ/ (đầu lưỡi chạm nhẹ giữa 2 hàm răng) với các số đuôi -th như fourth, fifth, fifteenth!',
      };
    }
  }

  // 4. Range (e.g., 10-70%, 15–20%, 20-30 minutes)
  const rangeMatch = raw.match(/^(\$?)([\d,.]+)\s*[-–]\s*(\$?)([\d,.]+)(%?)(?:\s*([a-zA-Z]+))?$/);
  if (rangeMatch && !raw.startsWith('0')) {
    const [, cur1, aStr, cur2, bStr, pct, unit] = rangeMatch;
    const aDec = decodeAnyNumberToEnglish(`${cur1}${aStr}`);
    const bDec = decodeAnyNumberToEnglish(`${cur2}${bStr}${pct}${unit ? ` ${unit}` : ''}`);
    if (aDec && bDec) {
      return {
        raw,
        categoryLabel: '↔️ Khoảng số liệu',
        chunks: [
          { digits: `${cur1}${aStr}`, scale: 'từ', spoken: aDec.spokenText, viHint: 'mốc đầu', color: 'sky' },
          { digits: 'to', scale: 'đến', spoken: 'to', viHint: 'đến', color: 'muted' },
          { digits: `${cur2}${bStr}${pct}${unit ? ` ${unit}` : ''}`, scale: 'đến', spoken: bDec.spokenText, viHint: 'mốc cuối', color: 'emerald' },
        ],
        spokenText: `${aDec.spokenText} to ${bDec.spokenText}`,
        viMeaning: `Từ ${aStr} đến ${bStr}${pct}${unit ? ` ${unit}` : ''}`,
        tip: 'Dấu gạch ngang (–) giữa 2 con số luôn đọc là "to" (VD: 10–70% = ten to seventy percent).',
      };
    }
  }

  // 5. General Numeric Parser: optional +/- sign, currency ($/€/£), number with commas/decimal, optional K/M/B suffix, %, unit
  const genMatch = raw.match(/^([+-])?\s*([\$€£])?\s*([\d,]+(?:\.\d+)?)\s*(k|m|b|thousand|million|billion)?\s*(%)?\s*(kwh|km|hp|vnd|usd|dollars?|minutes?|min|hours?|units?|ports?)?$/i);
  if (genMatch) {
    const [, sign = '', sym = '', numPart, suffixRaw = '', pct = '', unitRaw = ''] = genMatch;
    const cleanNum = numPart.replace(/,/g, '');
    const numericVal = Number(cleanNum);
    const isSingular = !suffixRaw && !cleanNum.includes('.') && numericVal === 1;
    const suffixMap = { k: 'thousand', m: 'million', b: 'billion', thousand: 'thousand', million: 'million', billion: 'billion' };
    const suffixWord = suffixMap[suffixRaw.toLowerCase()] || '';
    const unitMap = {
      kwh: isSingular ? 'kilowatt-hour' : 'kilowatt-hours',
      km: isSingular ? 'kilometer' : 'kilometers',
      hp: 'horsepower',
      vnd: 'dong',
      usd: isSingular ? 'US dollar' : 'US dollars',
      dollar: 'dollar',
      dollars: isSingular ? 'dollar' : 'dollars',
      min: isSingular ? 'minute' : 'minutes',
      minute: 'minute',
      minutes: isSingular ? 'minute' : 'minutes',
      hour: 'hour',
      hours: isSingular ? 'hour' : 'hours',
      unit: 'unit',
      units: isSingular ? 'unit' : 'units',
      port: 'port',
      ports: isSingular ? 'port' : 'ports',
    };
    const unitWord = unitMap[unitRaw.toLowerCase()] || '';
    const currencyWord =
      sym === '$' ? (isSingular ? 'dollar' : 'dollars')
        : sym === '€' ? (isSingular ? 'euro' : 'euros')
          : sym === '£' ? (isSingular ? 'pound' : 'pounds')
            : '';

    // Special check: 4-digit Year (1900–2099) without sign, commas, decimal, currency, suffix, % or unit
    if (!sign && !sym && !suffixWord && !pct && !unitWord && !numPart.includes(',') && !cleanNum.includes('.') && /^\d{4}$/.test(cleanNum)) {
      const yr = Number(cleanNum);
      if (yr >= 1900 && yr <= 2099) {
        const yRes = decodeYearNumber(yr);
        return {
          raw,
          categoryLabel: '📆 Năm (Year)',
          chunks: yRes.chunks,
          spokenText: yRes.spoken,
          viMeaning: `Năm ${yr} (hoặc số đếm: ${integerToWords(yr)})`,
          tip: yRes.tip,
        };
      }
    }

    const [intPart, decPart] = cleanNum.split('.');
    const intChunks = buildThreeDigitChunks(intPart);
    const chunks = [];
    const spokenParts = [];

    if (sign === '+' || sign === '-') {
      const signWord = sign === '+' ? 'plus' : 'minus';
      chunks.push({ digits: sign, scale: 'dấu', spoken: signWord, viHint: sign === '+' ? 'tăng / dương' : 'giảm / âm', color: sign === '+' ? 'emerald' : 'rose' });
      spokenParts.push(signWord);
    }

    chunks.push(...intChunks);
    spokenParts.push(integerToWords(intPart));

    if (decPart !== undefined) {
      const decWords = decimalDigitsToWords(decPart);
      chunks.push({ digits: `.${decPart}`, scale: 'thập phân', spoken: `point ${decWords}`, viHint: `phẩy ${decPart.split('').join(' ')}`, color: 'rose' });
      spokenParts.push(`point ${decWords}`);
    }
    if (suffixWord) {
      const viSuf = suffixWord === 'billion' ? 'tỷ' : suffixWord === 'million' ? 'triệu' : 'nghìn';
      chunks.push({ digits: suffixRaw.toUpperCase(), scale: 'bậc lớn', spoken: suffixWord, viHint: viSuf, color: 'violet' });
      spokenParts.push(suffixWord);
    }
    if (pct) {
      chunks.push({ digits: '%', scale: 'phần trăm', spoken: 'percent', viHint: 'phần trăm', color: 'emerald' });
      spokenParts.push('percent');
    }
    if (currencyWord) {
      chunks.push({ digits: sym, scale: 'tiền tệ', spoken: currencyWord, viHint: sym === '$' ? 'đô la Mỹ' : sym, color: 'amber' });
      spokenParts.push(currencyWord);
    } else if (unitWord) {
      chunks.push({ digits: unitRaw, scale: 'đơn vị', spoken: unitWord, viHint: unitRaw, color: 'amber' });
      spokenParts.push(unitWord);
    }

    const formattedInt = Number(intPart).toLocaleString('en-US');
    const prettyDisplay = `${sign}${sym}${formattedInt}${decPart !== undefined ? `.${decPart}` : ''}${suffixRaw ? ` ${suffixRaw.toUpperCase()}` : ''}${pct}${unitRaw ? ` ${unitRaw}` : ''}`.trim();
    const catLabel = pct
      ? '📊 Phần trăm (%)'
      : currencyWord
        ? '💵 Tiền tệ & Báo giá'
        : decPart !== undefined
          ? '🔢 Số thập phân'
          : Number(intPart) >= 1000 || suffixWord
            ? '🏦 Số lớn (Nghìn / Triệu / Tỷ)'
            : '🔢 Số đếm cơ bản';

    let tip = 'Đọc từng cụm 3 chữ số từ trái sang phải, gặp dấu phẩy (,) thì gắn bậc: thousand → million → billion!';
    if (sign === '-') {
      tip = 'Dấu trừ (-) trước số liệu hoặc phần trăm đọc là "minus" (hoặc trong báo cáo nói "down by...")!';
    } else if (sign === '+') {
      tip = 'Dấu cộng (+) trước tăng trưởng KPI đọc là "plus" (hoặc "up by...")!';
    } else if (decPart !== undefined) {
      tip = 'QUY TẮC VÀNG: Sau dấu chấm thập phân (.) luôn đọc "point" rồi đọc TỪNG CHỮ SỐ LẺ (VD: .75 đọc là "point seven five", KHÔNG đọc "seventy-five")!';
    } else if (Number(intPart) >= 13 && Number(intPart) <= 19) {
      tip = 'Nhấn MẠNH và kéo dài âm cuối "-TEEN" (VD: fif-TEEN, eigh-TEEN) để không bị nhầm thành 50, 80!';
    } else if ([20, 30, 40, 50, 60, 70, 80, 90].includes(Number(intPart))) {
      tip = 'Nhấn MẠNH âm đầu và đọc nhẹ đuôi "-dy" kiểu Mỹ (VD: THIR-dy, FOR-dy, FIF-dy)!';
    }

    return {
      raw: prettyDisplay,
      categoryLabel: catLabel,
      chunks,
      spokenText: spokenParts.join(' ').replace(/\s+/g, ' ').trim(),
      viMeaning: prettyDisplay,
      tip,
    };
  }

  return null;
}

/**
 * Normalizes numbers inside English text into spoken words so SpeechRecognition
 * returning "49,900", "18.5%", or "87.7 kWh" matches spoken words fairly!
 */
export function normalizeNumbersInText(text) {
  let out = String(text || '');
  // $2.4M / $1.8B / $49,900 / -$1.2M
  out = out.replace(/([+-])?\$\s*([\d,]+(?:\.\d+)?)\s*(k|m|b|million|billion|thousand)?\b/gi, (_, sign, num, suf) => {
    const dec = decodeAnyNumberToEnglish(`${sign || ''}$${num}${suf || ''}`);
    return dec ? ` ${dec.spokenText} ` : ` ${num} dollars `;
  });
  // Percentages: +18.5%, -3.75%, 24%
  out = out.replace(/([+-])?\b(\d+(?:,\d{3})*(?:\.\d+)?)\s*%/g, (_, sign, num) => {
    const dec = decodeAnyNumberToEnglish(`${sign || ''}${num}%`);
    return dec ? ` ${dec.spokenText} ` : ` ${num} percent `;
  });
  // Common EV units attached to numbers: 87.7 kWh, 471 km, 402 hp
  out = out.replace(/\b(\d+(?:,\d{3})*(?:\.\d+)?)\s*(kwh|km|hp)\b/gi, (_, num, unit) => {
    const dec = decodeAnyNumberToEnglish(`${num} ${unit}`);
    return dec ? ` ${dec.spokenText} ` : ` ${num} ${unit} `;
  });
  // Times: 9:05, 10:30 AM
  out = out.replace(/\b(\d{1,2}:\d{2})(?:\s*(am|pm))?\b/gi, (m) => {
    const dec = decodeAnyNumberToEnglish(m);
    return dec ? ` ${dec.spokenText} ` : m;
  });
  // Ordinals: 1st, 15th, 24th
  out = out.replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, (m) => {
    const dec = decodeAnyNumberToEnglish(m);
    return dec ? ` ${dec.spokenText} ` : m;
  });
  // Plain integers / decimals / years (avoid breaking Q1-Q4, B2B, VF8)
  out = out.replace(/(?<![a-zA-Z])(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)(?![a-zA-Z])/g, (m) => {
    const dec = decodeAnyNumberToEnglish(m);
    return dec ? ` ${dec.spokenText} ` : m;
  });
  return out.replace(/\s+/g, ' ').trim();
}

// ==================== 1. BẢNG QUY TẮC VÀNG (5 BÍ KÍP NHÌN SỐ ĐỌC NGAY) ====================
export const NUMBER_GOLDEN_RULES = [
  {
    id: 'rule-commas',
    icon: '🧩',
    title: 'Bí kíp 1: Cắt cụm 3 số theo dấu phẩy (,)',
    badge: 'QUAN TRỌNG NHẤT',
    summary: 'Đừng đếm số 0 kiểu "chục nghìn / trăm triệu" tiếng Việt! Trong tiếng Anh, cứ MỖI DẤU PHẨY là 1 bậc lớn:',
    visualDemo: {
      raw: '125,450,800',
      chunks: [
        { digits: '125', label: 'million (triệu)', spoken: 'one hundred twenty-five million', color: 'sky' },
        { digits: '450', label: 'thousand (nghìn)', spoken: 'four hundred fifty thousand', color: 'emerald' },
        { digits: '800', label: 'đơn vị', spoken: 'eight hundred', color: 'amber' },
      ],
      spoken: 'One hundred twenty-five million, four hundred fifty thousand, eight hundred.',
      vi: '125 triệu 450 nghìn 800',
    },
    cheatTable: [
      { fig: '1,000', en: 'one thousand', vi: '1 nghìn' },
      { fig: '10,000', en: 'ten thousand', vi: '10 nghìn' },
      { fig: '100,000', en: 'one hundred thousand', vi: '100 nghìn' },
      { fig: '1,000,000', en: 'one million', vi: '1 triệu' },
      { fig: '10,000,000', en: 'ten million', vi: '10 triệu' },
      { fig: '100,000,000', en: 'one hundred million', vi: '100 triệu' },
      { fig: '1,000,000,000', en: 'one billion', vi: '1 tỷ' },
    ],
  },
  {
    id: 'rule-decimal',
    icon: '🎯',
    title: 'Bí kíp 2: Dấu chấm (.) & Phần trăm (%)',
    badge: 'HAY SAI NHẤT',
    summary: 'Trước dấu chấm đọc như số bình thường; gặp dấu chấm đọc "POINT"; SAU dấu chấm đọc TỪNG CHỮ SỐ LẺ một!',
    examples: [
      { fig: '3.75%', spoken: 'three point seven five percent', wrong: 'KHÔNG đọc three point seventy-five!', vi: '3,75%' },
      { fig: '87.7 kWh', spoken: 'eighty-seven point seven kilowatt-hours', wrong: 'Đọc rõ "point seven"', vi: 'Pin 87,7 kWh' },
      { fig: '0.5%', spoken: 'zero point five percent', wrong: 'Hoặc "point five percent"', vi: '0,5%' },
    ],
  },
  {
    id: 'rule-years-time',
    icon: '📆',
    title: 'Bí kíp 3: Năm (chia đôi) & Số 0 = "OH"',
    badge: 'SIÊU NHANH',
    summary: 'Đọc NĂM chỉ cần cắt đôi 4 chữ số (2 số đầu | 2 số sau). Số 0 đứng lẻ trong giờ, phòng, SĐT đọc là "oh" (/oʊ/)!',
    examples: [
      { fig: '1997', spoken: 'nineteen ninety-seven', wrong: 'Cắt đôi 19 | 97', vi: 'Năm 1997' },
      { fig: '2027', spoken: 'twenty twenty-seven', wrong: 'Cắt đôi 20 | 27', vi: 'Năm 2027' },
      { fig: '9:05 AM', spoken: 'nine oh five A.M.', wrong: 'Số 0 đọc "oh"', vi: '9 giờ 05 sáng' },
      { fig: '0912-345-678', spoken: 'oh nine one two, three four five, six seven eight', wrong: 'Nhịp 4-3-3', vi: 'Số điện thoại' },
    ],
  },
  {
    id: 'rule-money',
    icon: '💵',
    title: 'Bí kíp 4: Đọc Giá Tiền & KPI Giám đốc',
    badge: 'THỰC CHIẾN EV',
    summary: 'Với tiền đô ($), đọc con số trước rồi thêm "dollars" ở cuối. Với số có M/B (triệu/tỷ), đọc "point" rồi thêm "million / billion dollars"!',
    examples: [
      { fig: '$49,900', spoken: 'forty-nine thousand nine hundred dollars', wrong: '49 nghìn + 9 trăm + dollars', vi: '49.900 USD' },
      { fig: '$2.4M', spoken: 'two point four million dollars', wrong: '2 phẩy 4 triệu đô', vi: '2,4 triệu USD' },
      { fig: '$1.25B', spoken: 'one point two five billion dollars', wrong: '1 phẩy 2 5 tỷ đô', vi: '1,25 tỷ USD' },
    ],
  },
];

// ==================== 2. BẢNG SO SÁNH -TEEN vs -TY (7 CẶP DỄ NHẦM) ====================
export const TEEN_VS_TY_PAIRS = [
  { a: '13', aWord: 'thirteen', aStress: 'thir-TEEN', aIpa: '/ˌθɝːˈtiːn/', b: '30', bWord: 'thirty', bStress: 'THIR-dy', bIpa: '/ˈθɝː.t̬i/', tip: '13 kéo dài "-TEEN"; 30 nhấn âm đầu, T biến thành "đ" nhẹ.' },
  { a: '14', aWord: 'fourteen', aStress: 'four-TEEN', aIpa: '/ˌfɔːrˈtiːn/', b: '40', bWord: 'forty', bStress: 'FOR-dy', bIpa: '/ˈfɔːr.t̬i/', tip: 'Chú ý chính tả: forty không có chữ "u"!' },
  { a: '15', aWord: 'fifteen', aStress: 'fif-TEEN', aIpa: '/ˌfɪfˈtiːn/', b: '50', bWord: 'fifty', bStress: 'FIF-ty', bIpa: '/ˈfɪf.ti/', tip: '15 nâng giọng ở cuối (fif-TEEN); 50 dứt gọn đầu (FIF-ty).' },
  { a: '16', aWord: 'sixteen', aStress: 'six-TEEN', aIpa: '/ˌsɪksˈtiːn/', b: '60', bWord: 'sixty', bStress: 'SIX-ty', bIpa: '/ˈsɪk.sti/', tip: 'Bật rõ âm /ks/ ở giữa: six-TEEN vs SIX-ty.' },
  { a: '17', aWord: 'seventeen', aStress: 'seven-TEEN', aIpa: '/ˌsev.ənˈtiːn/', b: '70', bWord: 'seventy', bStress: 'SEV-en-dy', bIpa: '/ˈsev.ən.t̬i/', tip: '70 giọng Mỹ nghe rất êm: "sê-vần-đi".' },
  { a: '18', aWord: 'eighteen', aStress: 'eigh-TEEN', aIpa: '/ˌeɪˈtiːn/', b: '80', bWord: 'eighty', bStress: 'EIGH-dy', bIpa: '/ˈeɪ.t̬i/', tip: '80 giọng Mỹ là "ây-đi", khác hẳn 18 "ây-TIIN"!' },
  { a: '19', aWord: 'nineteen', aStress: 'nine-TEEN', aIpa: '/ˌnaɪnˈtiːn/', b: '90', bWord: 'ninety', bStress: 'NINE-dy', bIpa: '/ˈnaɪn.t̬i/', tip: '90 nhấn rõ "NINE-đi" ngắn gọn; 19 kéo dài "nine-TIIN".' },
];

// ==================== 3. 6 CẤP ĐỘ LUYỆN ĐỌC SỐ & SỐ LIỆU (48 BÀI) ====================
export const NUMBER_DRILL_CATEGORIES = [
  {
    id: 'teen-ty',
    icon: '⚡',
    title: 'Cấp 1 · Bẫy -teen & -ty',
    shortTitle: '13–99',
    subtitle: 'Phân biệt sắc nét 13/30, 14/40, 15/50, 18/80, 19/90',
    items: [
      { id: 'n-t1', display: '13 vs 30', spoken: 'thirteen and thirty', ipa: '/ˌθɝːˈtiːn ænd ˈθɝː.t̬i/', vi: '13 và 30', chunks: [{ digits: '13', spoken: 'thir-TEEN', color: 'sky' }, { digits: '30', spoken: 'THIR-dy', color: 'amber' }], tip: 'Kéo dài chữ TEEN ở 13, nhấn mạnh đầu THIR-dy ở 30.' },
      { id: 'n-t2', display: '14 vs 40', spoken: 'fourteen and forty', ipa: '/ˌfɔːrˈtiːn ænd ˈfɔːr.t̬i/', vi: '14 và 40', chunks: [{ digits: '14', spoken: 'four-TEEN', color: 'sky' }, { digits: '40', spoken: 'FOR-dy', color: 'amber' }], tip: '40 đọc cực gọn kiểu Mỹ: "pho-đi".' },
      { id: 'n-t3', display: '15 vs 50', spoken: 'fifteen and fifty', ipa: '/ˌfɪfˈtiːn ænd ˈfɪf.ti/', vi: '15 và 50', chunks: [{ digits: '15', spoken: 'fif-TEEN', color: 'sky' }, { digits: '50', spoken: 'FIF-ty', color: 'amber' }], tip: 'Cắn nhẹ môi dưới cho âm /f/ ở cả hai số!' },
      { id: 'n-t4', display: '18 vs 80', spoken: 'eighteen and eighty', ipa: '/ˌeɪˈtiːn ænd ˈeɪ.t̬i/', vi: '18 và 80', chunks: [{ digits: '18', spoken: 'eigh-TEEN', color: 'sky' }, { digits: '80', spoken: 'EIGH-dy', color: 'amber' }], tip: 'Người Việt hay đọc nhầm 18 thành 80 — nhớ giữ cao độ ở "-TEEN"!' },
      { id: 'n-t5', display: '19 vs 90', spoken: 'nineteen and ninety', ipa: '/ˌnaɪnˈtiːn ænd ˈnaɪn.t̬i/', vi: '19 và 90', chunks: [{ digits: '19', spoken: 'nine-TEEN', color: 'sky' }, { digits: '90', spoken: 'NINE-dy', color: 'amber' }], tip: 'Bật rõ âm /n/ cuối chữ nine trước khi nối sang -teen / -dy.' },
      { id: 'n-t6', display: '47', spoken: 'forty-seven', ipa: '/ˈfɔːr.t̬i ˈsev.ən/', vi: '47', chunks: [{ digits: '40', spoken: 'forty', color: 'sky' }, { digits: '7', spoken: 'seven', color: 'emerald' }], tip: 'Số 2 chữ số từ 21–99 cứ ghép hàng chục + hàng đơn vị.' },
      { id: 'n-t7', display: '68', spoken: 'sixty-eight', ipa: '/ˈsɪk.sti eɪt/', vi: '68', chunks: [{ digits: '60', spoken: 'sixty', color: 'sky' }, { digits: '8', spoken: 'eight', color: 'emerald' }], tip: 'Bật nhẹ âm /t/ cuối chữ eight.' },
      { id: 'n-t8', display: 'We booked 15 test drives for 50 VIP guests.', spoken: 'We booked fifteen test drives for fifty VIP guests.', ipa: '/wiː bʊkt ˌfɪfˈtiːn test draɪvz fɚ ˈfɪf.ti ˌviː.aɪˈpiː ɡests/', vi: 'Chúng tôi đã đặt 15 suất lái thử cho 50 khách VIP.', chunks: [{ digits: '15', spoken: 'fif-TEEN', color: 'sky' }, { digits: '50', spoken: 'FIF-ty', color: 'amber' }], tip: 'Đọc rõ đối lập fif-TEEN (15) và FIF-ty (50) trong cùng 1 câu!' },
    ],
  },
  {
    id: 'big-numbers',
    icon: '🏦',
    title: 'Cấp 2 · Nghìn, Triệu, Tỷ',
    shortTitle: '1K → 2B',
    subtitle: 'Luyện cắt cụm 3 số theo dấu phẩy (,) cực dễ nhớ',
    items: [
      { id: 'n-b1', display: '1,250', spoken: 'one thousand two hundred fifty', ipa: '/wʌn ˈθaʊ.zənd tuː ˈhʌn.drəd ˈfɪf.ti/', vi: '1 nghìn 250', chunks: [{ digits: '1', spoken: 'one thousand', color: 'emerald' }, { digits: '250', spoken: 'two hundred fifty', color: 'amber' }], tip: '1 dấu phẩy = thousand! Đọc "1 + thousand", rồi "250".' },
      { id: 'n-b2', display: '15,800', spoken: 'fifteen thousand eight hundred', ipa: '/ˌfɪfˈtiːn ˈθaʊ.zənd eɪt ˈhʌn.drəd/', vi: '15 nghìn 800', chunks: [{ digits: '15', spoken: 'fifteen thousand', color: 'emerald' }, { digits: '800', spoken: 'eight hundred', color: 'amber' }], tip: 'Cụm trước phẩy là 15 → fifteen thousand; cụm sau là 800 → eight hundred.' },
      { id: 'n-b3', display: '48,500', spoken: 'forty-eight thousand five hundred', ipa: '/ˈfɔːr.t̬i eɪt ˈθaʊ.zənd faɪv ˈhʌn.drəd/', vi: '48 nghìn 500', chunks: [{ digits: '48', spoken: 'forty-eight thousand', color: 'emerald' }, { digits: '500', spoken: 'five hundred', color: 'amber' }], tip: 'Nhìn cụm 48 trước → forty-eight thousand → rồi 500.' },
      { id: 'n-b4', display: '150,000', spoken: 'one hundred fifty thousand', ipa: '/wʌn ˈhʌn.drəd ˈfɪf.ti ˈθaʊ.zənd/', vi: '150 nghìn', chunks: [{ digits: '150', spoken: 'one hundred fifty thousand', color: 'emerald' }, { digits: '000', spoken: '(bỏ qua)', color: 'muted' }], tip: 'Ba số 0 cuối bỏ qua luôn! Chỉ đọc cụm 150 + thousand.' },
      { id: 'n-b5', display: '325,600', spoken: 'three hundred twenty-five thousand six hundred', ipa: '/θriː ˈhʌn.drəd ˈtwen.t̬i faɪv ˈθaʊ.zənd sɪks ˈhʌn.drəd/', vi: '325 nghìn 600', chunks: [{ digits: '325', spoken: 'three hundred twenty-five thousand', color: 'emerald' }, { digits: '600', spoken: 'six hundred', color: 'amber' }], tip: 'Chia làm 2 hơi thở: [325 thousand] — nghỉ 0.2s — [600].' },
      { id: 'n-b6', display: '2,400,000', spoken: 'two million four hundred thousand', ipa: '/tuː ˈmɪl.jən fɔːr ˈhʌn.drəd ˈθaʊ.zənd/', vi: '2 triệu 400 nghìn', chunks: [{ digits: '2', spoken: 'two million', color: 'sky' }, { digits: '400', spoken: 'four hundred thousand', color: 'emerald' }, { digits: '000', spoken: '(bỏ qua)', color: 'muted' }], tip: '2 dấu phẩy = million! Hoặc nói nhanh là "two point four million"!' },
      { id: 'n-b7', display: '12,500,000', spoken: 'twelve million five hundred thousand', ipa: '/twelv ˈmɪl.jən faɪv ˈhʌn.drəd ˈθaʊ.zənd/', vi: '12 triệu 500 nghìn', chunks: [{ digits: '12', spoken: 'twelve million', color: 'sky' }, { digits: '500', spoken: 'five hundred thousand', color: 'emerald' }], tip: 'Đừng nghĩ "12 triệu rưỡi" mà cứ cắt cụm: [12 million] + [500 thousand].' },
      { id: 'n-b8', display: '1,250,000,000', spoken: 'one billion two hundred fifty million', ipa: '/wʌn ˈbɪl.jən tuː ˈhʌn.drəd ˈfɪf.ti ˈmɪl.jən/', vi: '1 tỷ 250 triệu', chunks: [{ digits: '1', spoken: 'one billion', color: 'violet' }, { digits: '250', spoken: 'two hundred fifty million', color: 'sky' }], tip: '3 dấu phẩy = billion! Trong họp cũng hay nói gọn: "one point two five billion".' },
    ],
  },
  {
    id: 'decimals-percent',
    icon: '📊',
    title: 'Cấp 3 · Thập phân & %',
    shortTitle: '3.75% · ¾',
    subtitle: 'Đọc số lẻ "point", phần trăm & phân số chuẩn xác',
    items: [
      { id: 'n-p1', display: '18.5%', spoken: 'eighteen point five percent', ipa: '/ˌeɪˈtiːn pɔɪnt faɪv pɚˈsent/', vi: '18,5 phần trăm', chunks: [{ digits: '18', spoken: 'eighteen', color: 'sky' }, { digits: '.5', spoken: 'point five', color: 'rose' }, { digits: '%', spoken: 'percent', color: 'emerald' }], tip: 'Nhấn âm 2 ở "per-CENT" (/pɚˈsent/)!' },
      { id: 'n-p2', display: '3.75%', spoken: 'three point seven five percent', ipa: '/θriː pɔɪnt ˈsev.ən faɪv pɚˈsent/', vi: '3,75 phần trăm', chunks: [{ digits: '3', spoken: 'three', color: 'sky' }, { digits: '.75', spoken: 'point seven five', color: 'rose' }, { digits: '%', spoken: 'percent', color: 'emerald' }], tip: 'NHỚ KỸ: .75 đọc là "point seven five" — KHÔNG bao giờ đọc seventy-five!' },
      { id: 'n-p3', display: '0.25%', spoken: 'zero point two five percent', ipa: '/ˈzɪr.oʊ pɔɪnt tuː faɪv pɚˈsent/', vi: '0,25 phần trăm', chunks: [{ digits: '0', spoken: 'zero', color: 'amber' }, { digits: '.25', spoken: 'point two five', color: 'rose' }, { digits: '%', spoken: 'percent', color: 'emerald' }], tip: 'Lãi suất / tỷ lệ nhỏ: đọc rõ "zero point two five percent".' },
      { id: 'n-p4', display: '99.4%', spoken: 'ninety-nine point four percent', ipa: '/ˈnaɪn.t̬i naɪn pɔɪnt fɔːr pɚˈsent/', vi: '99,4 phần trăm', chunks: [{ digits: '99', spoken: 'ninety-nine', color: 'sky' }, { digits: '.4', spoken: 'point four', color: 'rose' }, { digits: '%', spoken: 'percent', color: 'emerald' }], tip: 'Đọc tỷ lệ hài lòng khách hàng cực mượt!' },
      { id: 'n-p5', display: '10% – 70%', spoken: 'ten to seventy percent', ipa: '/ten tə ˈsev.ən.t̬i pɚˈsent/', vi: 'Từ 10% đến 70%', chunks: [{ digits: '10%', spoken: 'ten', color: 'sky' }, { digits: '–', spoken: 'to', color: 'muted' }, { digits: '70%', spoken: 'seventy percent', color: 'emerald' }], tip: 'Dấu gạch ngang đọc "to", chỉ cần đọc "percent" 1 lần ở cuối!' },
      { id: 'n-p6', display: '1/3 & 3/4', spoken: 'one third and three quarters', ipa: '/wʌn θɝːd ænd θriː ˈkwɔːr.t̬ɚz/', vi: 'Một phần ba & Ba phần tư', chunks: [{ digits: '1/3', spoken: 'one third', color: 'violet' }, { digits: '3/4', spoken: 'three quarters', color: 'amber' }], tip: 'Tử số đọc số đếm, mẫu số đọc số thứ tự (1/4 = a quarter, 3/4 = three quarters).' },
      { id: 'n-p7', display: '24/7', spoken: 'twenty-four seven', ipa: '/ˈtwen.t̬i fɔːr ˈsev.ən/', vi: '24 giờ / 7 ngày (liên tục)', chunks: [{ digits: '24', spoken: 'twenty-four', color: 'sky' }, { digits: '7', spoken: 'seven', color: 'emerald' }], tip: 'Dịch vụ hỗ trợ 24/7 chỉ cần đọc gọn: "twenty-four seven"!' },
      { id: 'n-p8', display: 'Our profit margin rose by 4.25% this quarter.', spoken: 'Our profit margin rose by four point two five percent this quarter.', ipa: '/aʊr ˈprɑː.fɪt ˈmɑːr.dʒɪn roʊz baɪ fɔːr pɔɪnt tuː faɪv pɚˈsent ðɪs ˈkwɔːr.t̬ɚ/', vi: 'Biên lợi nhuận quý này của chúng ta tăng 4,25%.', chunks: [{ digits: '4.25%', spoken: 'four point two five percent', color: 'rose' }], tip: 'Thử đọc liền mạch cả câu báo cáo có số thập phân!' },
    ],
  },
  {
    id: 'money-pricing',
    icon: '💵',
    title: 'Cấp 4 · Tiền tệ & Báo giá',
    shortTitle: '$49K · $2.4M',
    subtitle: 'Đọc giá xe USD, tiền triệu VND & ngân sách triệu/tỷ đô',
    items: [
      { id: 'n-m1', display: '$19,900', spoken: 'nineteen thousand nine hundred dollars', ipa: '/ˌnaɪnˈtiːn ˈθaʊ.zənd naɪn ˈhʌn.drəd ˈdɑː.lɚz/', vi: '19.900 đô la Mỹ', chunks: [{ digits: '19', spoken: 'nineteen thousand', color: 'emerald' }, { digits: '900', spoken: 'nine hundred', color: 'amber' }, { digits: '$', spoken: 'dollars', color: 'sky' }], tip: 'Ký hiệu $ viết ở ĐẦU nhưng luôn đọc "dollars" ở CUỐI!' },
      { id: 'n-m2', display: '$49,900', spoken: 'forty-nine thousand nine hundred dollars', ipa: '/ˈfɔːr.t̬i naɪn ˈθaʊ.zənd naɪn ˈhʌn.drəd ˈdɑː.lɚz/', vi: '49.900 đô la Mỹ', chunks: [{ digits: '49', spoken: 'forty-nine thousand', color: 'emerald' }, { digits: '900', spoken: 'nine hundred', color: 'amber' }, { digits: '$', spoken: 'dollars', color: 'sky' }], tip: 'Báo giá xe phân khúc cao cực tự tin: [49 thousand] + [900 dollars].' },
      { id: 'n-m3', display: '$2.4M', spoken: 'two point four million dollars', ipa: '/tuː pɔɪnt fɔːr ˈmɪl.jən ˈdɑː.lɚz/', vi: '2,4 triệu đô la', chunks: [{ digits: '2.4', spoken: 'two point four', color: 'rose' }, { digits: 'M', spoken: 'million', color: 'violet' }, { digits: '$', spoken: 'dollars', color: 'amber' }], tip: 'M = million, B = billion. Đọc liền: "two point four million dollars".' },
      { id: 'n-m4', display: '$1.85B', spoken: 'one point eight five billion dollars', ipa: '/wʌn pɔɪnt eɪt faɪv ˈbɪl.jən ˈdɑː.lɚz/', vi: '1,85 tỷ đô la', chunks: [{ digits: '1.85', spoken: 'one point eight five', color: 'rose' }, { digits: 'B', spoken: 'billion', color: 'violet' }, { digits: '$', spoken: 'dollars', color: 'amber' }], tip: 'Đừng quên đọc .85 là "point eight five"!' },
      { id: 'n-m5', display: '850 million VND', spoken: 'eight hundred fifty million dong', ipa: '/eɪt ˈhʌn.drəd ˈfɪf.ti ˈmɪl.jən dɔːŋ/', vi: '850 triệu đồng', chunks: [{ digits: '850', spoken: 'eight hundred fifty', color: 'emerald' }, { digits: 'million', spoken: 'million', color: 'sky' }, { digits: 'VND', spoken: 'dong', color: 'amber' }], tip: 'Giá tiền Việt khi nói với khách nước ngoài: [số] + million dong.' },
      { id: 'n-m6', display: '$399 / month', spoken: 'three hundred ninety-nine dollars a month', ipa: '/θriː ˈhʌn.drəd ˈnaɪn.t̬i naɪn ˈdɑː.lɚz ə mʌnθ/', vi: '399 đô một tháng', chunks: [{ digits: '$399', spoken: 'three hundred ninety-nine dollars', color: 'amber' }, { digits: '/mo', spoken: 'a month', color: 'sky' }], tip: 'Người Mỹ cũng hay đọc ngắn: "three ninety-nine a month"!' },
      { id: 'n-m7', display: '$12,500 deposit', spoken: 'twelve thousand five hundred dollar deposit', ipa: '/twelv ˈθaʊ.zənd faɪv ˈhʌn.drəd ˈdɑː.lɚ dɪˈpɑː.zɪt/', vi: 'Khoản đặt cọc 12.500 đô', chunks: [{ digits: '12', spoken: 'twelve thousand', color: 'emerald' }, { digits: '500', spoken: 'five hundred dollar', color: 'amber' }], tip: 'Khi đứng trước danh từ (deposit), "dollar" không có -s.' },
      { id: 'n-m8', display: 'This fleet deal is worth $3.6 million.', spoken: 'This fleet deal is worth three point six million dollars.', ipa: '/ðɪs fliːt diːl ɪz wɝːθ θriː pɔɪnt sɪks ˈmɪl.jən ˈdɑː.lɚz/', vi: 'Thương vụ bán lô xe này trị giá 3,6 triệu đô.', chunks: [{ digits: '$3.6M', spoken: 'three point six million dollars', color: 'violet' }], tip: 'Bật rõ âm /θ/ cuối chữ "worth" rồi nối sang "three"!' },
    ],
  },
  {
    id: 'dates-years-phone',
    icon: '📆',
    title: 'Cấp 5 · Năm, Ngày, Giờ & SĐT',
    shortTitle: '2027 · 9:05',
    subtitle: 'Chia đôi năm, số 0 = "oh", ngày tháng & lịch họp',
    items: [
      { id: 'n-d1', display: '1997', spoken: 'nineteen ninety-seven', ipa: '/ˌnaɪnˈtiːn ˈnaɪn.t̬i ˈsev.ən/', vi: 'Năm 1997', chunks: [{ digits: '19', spoken: 'nineteen', color: 'sky' }, { digits: '97', spoken: 'ninety-seven', color: 'emerald' }], tip: 'Chia đôi 19 | 97 — đọc trong 1 giây!' },
      { id: 'n-d2', display: '2008', spoken: 'two thousand eight', ipa: '/tuː ˈθaʊ.zənd eɪt/', vi: 'Năm 2008', chunks: [{ digits: '2000', spoken: 'two thousand', color: 'sky' }, { digits: '8', spoken: 'eight', color: 'amber' }], tip: 'Riêng 2000–2009 đọc "two thousand + số lẻ".' },
      { id: 'n-d3', display: '2027', spoken: 'twenty twenty-seven', ipa: '/ˈtwen.t̬i ˈtwen.t̬i ˈsev.ən/', vi: 'Năm 2027', chunks: [{ digits: '20', spoken: 'twenty', color: 'sky' }, { digits: '27', spoken: 'twenty-seven', color: 'emerald' }], tip: 'Từ 2010 trở đi lại chia đôi: 20 | 27 (twenty twenty-seven)!' },
      { id: 'n-d4', display: 'March 15th', spoken: 'March fifteenth', ipa: '/mɑːrtʃ ˌfɪfˈtiːnθ/', vi: 'Ngày 15 tháng 3', chunks: [{ digits: 'March', spoken: 'March', color: 'sky' }, { digits: '15th', spoken: 'fifteenth', color: 'violet' }], tip: 'Ngày trong tháng luôn dùng số thứ tự (1st, 2nd, 3rd, 15th).' },
      { id: 'n-d5', display: '9:05 AM', spoken: 'nine oh five A.M.', ipa: '/naɪn oʊ faɪv ˌeɪˈem/', vi: '9 giờ 05 sáng', chunks: [{ digits: '9', spoken: 'nine', color: 'sky' }, { digits: '05', spoken: 'oh five', color: 'rose' }, { digits: 'AM', spoken: 'A.M.', color: 'amber' }], tip: 'Số 0 trong giờ đọc là "oh" (/oʊ/), KHÔNG đọc "zero"!' },
      { id: 'n-d6', display: '0912-345-678', spoken: 'oh nine one two, three four five, six seven eight', ipa: '/oʊ naɪn wʌn tuː θriː fɔːr faɪv sɪks ˈsev.ən eɪt/', vi: 'Số điện thoại 0912-345-678', chunks: [{ digits: '0912', spoken: 'oh nine one two', color: 'sky' }, { digits: '345', spoken: 'three four five', color: 'emerald' }, { digits: '678', spoken: 'six seven eight', color: 'amber' }], tip: 'Ngắt nhẹ sau mỗi cụm 3–4 số để người nghe kịp ghi lại.' },
      { id: 'n-d7', display: 'Q3 2027', spoken: 'Q three twenty twenty-seven', ipa: '/kjuː θriː ˈtwen.t̬i ˈtwen.t̬i ˈsev.ən/', vi: 'Quý 3 năm 2027', chunks: [{ digits: 'Q3', spoken: 'Q three', color: 'violet' }, { digits: '2027', spoken: 'twenty twenty-seven', color: 'sky' }], tip: 'Cụm cực hay dùng trong báo cáo kinh doanh!' },
      { id: 'n-d8', display: 'Our kickoff meeting starts at 10:05 AM on May 24th.', spoken: 'Our kickoff meeting starts at ten oh five A.M. on May twenty-fourth.', ipa: '/aʊr ˈkɪk.ɔːf ˈmiː.t̬ɪŋ stɑːrts æt ten oʊ faɪv ˌeɪˈem ɑːn meɪ ˈtwen.t̬i fɔːrθ/', vi: 'Cuộc họp khởi động bắt đầu lúc 10 giờ 05 sáng ngày 24 tháng 5.', chunks: [{ digits: '10:05 AM', spoken: 'ten oh five A.M.', color: 'rose' }, { digits: 'May 24th', spoken: 'May twenty-fourth', color: 'violet' }], tip: 'Kết hợp giờ có "oh" + ngày có đuôi "-th" cực chuẩn Mỹ!' },
    ],
  },
  {
    id: 'ev-kpi-real',
    icon: '🚗',
    title: 'Cấp 6 · Số liệu EV & KPI thực chiến',
    shortTitle: 'EV · KPI',
    subtitle: 'Đọc mượt cả câu thông số xe điện, pin, trạm sạc & doanh số',
    items: [
      { id: 'n-e1', display: '87.7 kWh · 471 km', spoken: 'eighty-seven point seven kilowatt-hours and four hundred seventy-one kilometers', ipa: '/ˈeɪ.t̬i ˈsev.ən pɔɪnt ˈsev.ən ˈkɪl.ə.wɑːt aʊrz ænd fɔːr ˈhʌn.drəd ˈsev.ən.t̬i wʌn kɪˈlɑː.mɪ.t̬ɚz/', vi: 'Pin 87,7 kWh và tầm hoạt động 471 km', chunks: [{ digits: '87.7 kWh', spoken: 'eighty-seven point seven kilowatt-hours', color: 'sky' }, { digits: '471 km', spoken: 'four hundred seventy-one kilometers', color: 'emerald' }], tip: 'Thông số pin & quãng đường nói với khách quốc tế cực chuyên nghiệp!' },
      { id: 'n-e2', display: '10% → 70% in 24 min', spoken: 'Fast charging takes twenty-four minutes from ten to seventy percent.', ipa: '/fæst ˈtʃɑːr.dʒɪŋ teɪks ˈtwen.t̬i fɔːr ˈmɪn.ɪts frʌm ten tə ˈsev.ən.t̬i pɚˈsent/', vi: 'Sạc nhanh chỉ mất 24 phút từ 10% lên 70%.', chunks: [{ digits: '24 min', spoken: 'twenty-four minutes', color: 'amber' }, { digits: '10–70%', spoken: 'ten to seventy percent', color: 'emerald' }], tip: 'Nối mượt "from ten to seventy percent"!' },
      { id: 'n-e3', display: '402 hp · 123 kWh', spoken: 'The flagship SUV delivers four hundred two horsepower with a one hundred twenty-three kilowatt-hour battery.', ipa: '/ðə ˈflæɡ.ʃɪp ˌes.juːˈviː dɪˈlɪv.ɚz fɔːr ˈhʌn.drəd tuː ˈhɔːrs.paʊ.ɚ wɪð ə wʌn ˈhʌn.drəd ˈtwen.t̬i θriː ˈkɪl.ə.wɑːt aʊr ˈbæt̬.ɚ.i/', vi: 'Mẫu SUV đầu bảng đạt công suất 402 mã lực với bộ pin 123 kWh.', chunks: [{ digits: '402 hp', spoken: 'four hundred two horsepower', color: 'sky' }, { digits: '123 kWh', spoken: 'one hundred twenty-three kilowatt-hour', color: 'violet' }], tip: 'Trong tiếng Anh Mỹ hay bỏ chữ "and" ở 402: "four hundred two".' },
      { id: 'n-e4', display: '+24.5% · 12,800 units', spoken: 'Our Q3 deliveries jumped twenty-four point five percent to twelve thousand eight hundred units.', ipa: '/aʊr kjuː θriː dɪˈlɪv.ɚ.iz dʒʌmpt ˈtwen.t̬i fɔːr pɔɪnt faɪv pɚˈsent tə twelv ˈθaʊ.zənd eɪt ˈhʌn.drəd ˈjuː.nɪts/', vi: 'Lượng giao xe Quý 3 tăng vọt 24,5% lên 12.800 chiếc.', chunks: [{ digits: '24.5%', spoken: 'twenty-four point five percent', color: 'rose' }, { digits: '12,800', spoken: 'twelve thousand eight hundred', color: 'emerald' }], tip: 'Câu mở màn họp Ban Giám đốc siêu ấn tượng!' },
      { id: 'n-e5', display: '150,000 ports · 63 provinces', spoken: 'Our charging network covers one hundred fifty thousand ports across sixty-three provinces.', ipa: '/aʊr ˈtʃɑːr.dʒɪŋ ˈnet.wɝːk ˈkʌv.ɚz wʌn ˈhʌn.drəd ˈfɪf.ti ˈθaʊ.zənd pɔːrts əˈkrɔːs ˈsɪk.sti θriː ˈprɑː.vɪn.sɪz/', vi: 'Mạng lưới sạc của chúng tôi phủ 150.000 cổng trên khắp 63 tỉnh thành.', chunks: [{ digits: '150,000', spoken: 'one hundred fifty thousand', color: 'emerald' }, { digits: '63', spoken: 'sixty-three', color: 'amber' }], tip: '150,000 đọc gọn 4 từ: "one hundred fifty thousand"!' },
      { id: 'n-e6', display: '10-year · 200,000 km', spoken: 'Every vehicle comes with a ten-year or two hundred thousand kilometer warranty.', ipa: '/ˈev.ri ˈviː.ə.kəl kʌmz wɪð ə ten jɪr ɔːr tuː ˈhʌn.drəd ˈθaʊ.zənd kɪˈlɑː.mɪ.t̬ɚ ˈwɔːr.ən.t̬i/', vi: 'Mỗi xe đều đi kèm bảo hành 10 năm hoặc 200.000 km.', chunks: [{ digits: '10-year', spoken: 'ten-year', color: 'sky' }, { digits: '200,000 km', spoken: 'two hundred thousand kilometer', color: 'emerald' }], tip: 'Chú ý: "vehicle" chữ H câm (/ˈviː.ə.kəl/)!' },
      { id: 'n-e7', display: '$1.45M · 35% cost saving', spoken: 'Switching sixty fleet cars saves one point four five million dollars, a thirty-five percent cut in operating costs.', ipa: '/ˈswɪtʃ.ɪŋ ˈsɪk.sti fliːt kɑːrz seɪvz wʌn pɔɪnt fɔːr faɪv ˈmɪl.jən ˈdɑː.lɚz ə ˈθɝː.t̬i faɪv pɚˈsent kʌt ɪn ˈɑː.pə.reɪ.t̬ɪŋ kɔːsts/', vi: 'Chuyển đổi 60 xe đội giúp tiết kiệm 1,45 triệu đô, giảm 35% chi phí vận hành.', chunks: [{ digits: '60', spoken: 'sixty', color: 'amber' }, { digits: '$1.45M', spoken: 'one point four five million dollars', color: 'violet' }, { digits: '35%', spoken: 'thirty-five percent', color: 'rose' }], tip: 'Thuyết phục khách B2B bằng 3 con số rõ ràng trong 1 hơi!' },
      { id: 'n-e8', display: '98.6% · 1,500+ showrooms', spoken: 'Customer satisfaction reached ninety-eight point six percent across fifteen hundred global showrooms.', ipa: '/ˈkʌs.tə.mɚ ˌsæt̬.ɪsˈfæk.ʃən riːtʃt ˈnaɪn.t̬i eɪt pɔɪnt sɪks pɚˈsent əˈkrɔːs ˌfɪfˈtiːn ˈhʌn.drəd ˈɡloʊ.bəl ˈʃoʊ.ruːmz/', vi: 'Mức độ hài lòng khách hàng đạt 98,6% trên 1.500 showroom toàn cầu.', chunks: [{ digits: '98.6%', spoken: 'ninety-eight point six percent', color: 'rose' }, { digits: '1,500', spoken: 'fifteen hundred', color: 'emerald' }], tip: 'Mẹo bản xứ: 1,500 hay đọc gọn là "fifteen hundred" (thay vì one thousand five hundred)!' },
    ],
  },
];

// ==================== 4. RANDOM FLASH NUMBER GENERATOR ====================
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateRandomNumberDrill(mode = 'mix') {
  const effective = mode === 'mix' ? pick(['teen-ty', 'big', 'money', 'percent', 'year-time', 'ev-kpi']) : mode;
  let sample = '12,500';
  if (effective === 'teen-ty') {
    const pool = [13, 30, 14, 40, 15, 50, 16, 60, 17, 70, 18, 80, 19, 90, randInt(21, 99)];
    sample = String(pick(pool));
  } else if (effective === 'big') {
    const tier = pick(['k', '10k', '100k', 'm', '10m', 'b']);
    if (tier === 'k') sample = (randInt(1, 9) * 1000 + randInt(1, 9) * 100 + pick([0, 20, 50, 75])).toLocaleString('en-US');
    else if (tier === '10k') sample = (randInt(12, 95) * 1000 + randInt(1, 9) * 100).toLocaleString('en-US');
    else if (tier === '100k') sample = (randInt(110, 950) * 1000 + pick([0, 200, 500, 800])).toLocaleString('en-US');
    else if (tier === 'm') sample = (randInt(1, 9) * 1000000 + randInt(1, 9) * 100000).toLocaleString('en-US');
    else if (tier === '10m') sample = (randInt(12, 85) * 1000000 + randInt(1, 9) * 100000).toLocaleString('en-US');
    else sample = `${randInt(1, 9)}.${randInt(1, 9)}${randInt(1, 9)}B`;
  } else if (effective === 'money') {
    sample = pick([
      `$${(randInt(15, 89) * 1000 + pick([500, 900, 990])).toLocaleString('en-US')}`,
      `$${randInt(1, 25)}.${randInt(1, 9)}M`,
      `$${randInt(1, 8)}.${randInt(1, 9)}${randInt(1, 9)}B`,
      `${randInt(350, 980)} million VND`,
    ]);
  } else if (effective === 'percent') {
    sample = pick([
      `${randInt(1, 95)}.${randInt(1, 9)}%`,
      `${randInt(1, 15)}.${randInt(1, 9)}${randInt(1, 9)}%`,
      `0.${randInt(1, 9)}${randInt(1, 9)}%`,
      `${randInt(10, 30)}-${randInt(50, 85)}%`,
    ]);
  } else if (effective === 'year-time') {
    sample = pick([
      String(randInt(1985, 2029)),
      `${randInt(7, 11)}:0${randInt(1, 9)} AM`,
      `${randInt(1, 8)}:${pick(['15', '30', '45'])} PM`,
      `09${randInt(10, 99)}-${randInt(100, 999)}-${randInt(100, 999)}`,
      `${pick([1, 2, 3, 4, 15, 21, 24, 30])}${pick(['st', 'nd', 'rd', 'th'])}`.replace(/^1(nd|rd|th)/, '1st').replace(/^2(st|rd|th)/, '2nd').replace(/^3(st|nd|th)/, '3rd').replace(/^(4|15|24|30)(st|nd|rd)/, '$1th').replace(/^21(nd|rd|th)/, '21st'),
    ]);
  } else {
    sample = pick([
      `${randInt(60, 125)}.${randInt(1, 9)} kWh`,
      `${randInt(320, 620)} km`,
      `${randInt(18, 35)} minutes`,
      `${randInt(150, 520)} hp`,
      `${(randInt(2, 45) * 1000 + randInt(1, 9) * 100).toLocaleString('en-US')} units`,
    ]);
  }
  return decodeAnyNumberToEnglish(sample);
}

/**
 * Exports all curated English sentences for Studio Neural Audio pre-generation.
 */
export function getAllNumbersMasteryStudioSentences() {
  const out = [];
  for (const pair of TEEN_VS_TY_PAIRS) {
    out.push(pair.aWord, pair.bWord);
  }
  for (const r of NUMBER_GOLDEN_RULES) {
    if (r.visualDemo?.spoken) out.push(r.visualDemo.spoken);
    for (const c of r.cheatTable || []) out.push(c.en);
    for (const ex of r.examples || []) out.push(ex.spoken);
  }
  for (const cat of NUMBER_DRILL_CATEGORIES) {
    for (const it of cat.items || []) {
      if (it.spoken) out.push(it.spoken);
    }
  }
  return out;
}
