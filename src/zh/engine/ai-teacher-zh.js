// HuaSpeak Daily — Gia sư AI Tiếng Trung Giản Thể (Cô Linh · 林老师)
// Tích hợp Bộ Tự động Phát hiện & Sửa lỗi Chính tả chữ Hán, Lượng từ, Ngữ pháp & Khẩu ngữ khi nói

export function computeMandarinFluency(text, durationMs = 0) {
  const chars = Array.from(String(text || '').replace(/[\s，。！？、；：“”‘’（）,.!?;:'"()\-]/g, ''));
  const charCount = chars.length;

  let cpm = null;
  let paceLabel = 'Tự nhiên';
  if (durationMs >= 700 && charCount >= 2) {
    cpm = Math.round((charCount / (durationMs / 1000)) * 60);
    if (cpm < 95) paceLabel = 'Hơi chậm — thử nối liền cụm từ tự tin hơn';
    else if (cpm <= 210) paceLabel = 'Nhịp nói chuẩn người bản xứ!';
    else paceLabel = 'Hơi nhanh — thả chậm chút để rõ 4 thanh điệu';
  }

  return { charCount, cpm, paceLabel };
}

// ==================== BỘ QUY TẮC SỬA LỖI CHÍNH TẢ & LỖI NÓI TIẾNG TRUNG ====================
// Tập trung đúng các lỗi chính tả đồng âm, lượng từ, trật tự từ & ảnh hưởng tiếng Việt hay gặp nhất
const MANDARIN_CORRECTION_RULES = [
  // 1. Lỗi đồng âm / chính tả chữ Hán (khi nói dễ bị nhận nhầm hoặc gõ sai)
  {
    type: 'Chính tả chữ Hán',
    re: /在见/gu,
    replace: '再见',
    wrongLabel: '在见',
    rightLabel: '再见 (zàijiàn)',
    reasonVi: 'Tạm biệt dùng chữ "再" (lại lần nữa), không dùng "在" (ở tại).',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /卖单/gu,
    replace: '买单',
    wrongLabel: '卖单',
    rightLabel: '买单 (mǎidān)',
    reasonVi: 'Tính tiền dùng "买 (mǎi - mua, thanh 3)", khác với "卖 (mài - bán, thanh 4)".',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /因该/gu,
    replace: '应该',
    wrongLabel: '因该',
    rightLabel: '应该 (yīnggāi)',
    reasonVi: 'Từ "nên" viết đúng là "应该", không phải "因该".',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /时后/gu,
    replace: '时候',
    wrongLabel: '时后',
    rightLabel: '时候 (shíhou)',
    reasonVi: '"Khi / lúc" viết chuẩn là "时候", không phải "时后".',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /便易/gu,
    replace: '便宜',
    wrongLabel: '便易',
    rightLabel: '便宜 (piányi)',
    reasonVi: '"Rẻ" viết đúng là "便宜", không phải "便易".',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /写写|谢写/gu,
    replace: '谢谢',
    wrongLabel: '写写',
    rightLabel: '谢谢 (xièxie)',
    reasonVi: 'Cảm ơn là "谢谢 (thanh 4)", chú ý hạ giọng dứt khoát để không bị nhận nhầm thành "写 (viết - thanh 3)".',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /(说|唱|写|做|跑|穿|吃|玩|聊)的(很|太|真|特别|非常|好|快|慢|不错|流利|清楚|自然)/gu,
    replace: '$1得$2',
    wrongLabel: 'Động từ + 的',
    rightLabel: 'Động từ + 得 (de)',
    reasonVi: 'Sau động từ khen/mô tả mức độ phải dùng "得" (ví dụ: 说得很好, 穿得好看), không dùng "的".',
  },
  {
    type: 'Chính tả chữ Hán',
    re: /(好看|漂亮|可爱|舒服|新鲜|便宜|温柔|热情)得(衣服|裙子|包|鞋|花|菜|人|朋友|天气|地方)/gu,
    replace: '$1的$2',
    wrongLabel: 'Tính từ + 得 + Danh từ',
    rightLabel: 'Tính từ + 的 + Danh từ',
    reasonVi: 'Trước danh từ phải dùng trợ từ "的" (ví dụ: 漂亮的衣服), không dùng "得".',
  },

  // 2. Lỗi ngữ pháp cực phổ biến ở người Việt khi nói tiếng Trung
  {
    type: 'Ngữ pháp cốt lõi',
    re: /不有/gu,
    replace: '没有',
    wrongLabel: '不有',
    rightLabel: '没有 (méiyǒu)',
    reasonVi: 'Phủ định của "有 (có)" trong tiếng Trung LUÔN dùng "没有", tuyệt đối không nói "不有"!',
  },
  {
    type: 'Số lượng & Lượng từ',
    re: /二(个|杯|件|张|道|间|位|条|双|套|瓶|块|天|次|本|辆)/gu,
    replace: '两$1',
    wrongLabel: '二 + lượng từ',
    rightLabel: '两 (liǎng) + lượng từ',
    reasonVi: 'Khi đếm số lượng 2 đi với lượng từ phải nói "两" (两个, 两杯, 两件), không nói "二"!',
  },
  {
    type: 'Lỗi lượng từ',
    re: /([一两三四五六七八九十几这那每])个(衣服|连衣裙|衬衫|外套|裙子|T恤)/gu,
    replace: '$1件$2',
    wrongLabel: '...个 + quần áo',
    rightLabel: '...件 (jiàn) + quần áo',
    reasonVi: 'Lượng từ chuẩn cho quần áo là "件 (jiàn)" — ví dụ: 一件衣服, 两件连衣裙.',
  },
  {
    type: 'Lỗi lượng từ',
    re: /([一两三四五六七八九十几这那每])个(奶茶|咖啡|茶|水|果汁|饮料|冰美式)/gu,
    replace: '$1杯$2',
    wrongLabel: '...个 + đồ uống',
    rightLabel: '...杯 (bēi) + đồ uống',
    reasonVi: 'Lượng từ chuẩn cho ly/cốc đồ uống là "杯 (bēi)" — ví dụ: 一杯奶茶, 两杯咖啡.',
  },
  {
    type: 'Lỗi lượng từ',
    re: /([一两三四五六七八九十几这那每])个(菜|招牌菜)/gu,
    replace: '$1道$2',
    wrongLabel: '...个 + món ăn',
    rightLabel: '...道 (dào) + món ăn',
    reasonVi: 'Gọi món trong nhà hàng dùng lượng từ "道 (dào)" — ví dụ: 这道菜 (món ăn này).',
  },
  {
    type: 'Lỗi lượng từ',
    re: /([一两三四五六七八九十几这那每])个(照片|合照|房卡|菜单|票)/gu,
    replace: '$1张$2',
    wrongLabel: '...个 + ảnh / thẻ',
    rightLabel: '...张 (zhāng) + ảnh / thẻ',
    reasonVi: 'Vật mỏng phẳng như ảnh, thẻ phòng, vé dùng lượng từ "张 (zhāng)" — ví dụ: 一张照片, 一张房卡.',
  },
  {
    type: 'Lỗi lượng từ',
    re: /([一两三四五六七八九十几这那每])个(房间|大床房|双床房)/gu,
    replace: '$1间$2',
    wrongLabel: '...个 + phòng',
    rightLabel: '...间 (jiān) + phòng',
    reasonVi: 'Đặt phòng khách sạn dùng lượng từ "间 (jiān)" — ví dụ: 一间大床房.',
  },
  {
    type: 'Thừa chữ "是"',
    re: /(我|你|他|她|今天|这里|这件|这个|天气)是(很|非常|特别|太|有点儿|真|挺)(好|开心|忙|累|漂亮|好看|便宜|贵|冷|热|好吃|舒服|满意|不错|喜欢)/gu,
    replace: '$1$2$3',
    wrongLabel: 'Chủ ngữ + 是 + 很 + Tính từ',
    rightLabel: 'Bỏ chữ "是" thừa',
    reasonVi: 'Trong tiếng Trung, trước tính từ đã có "很 / 太 / 非常" thì KHÔNG dùng "是" (nói "我很开心", không nói "我是很开心")!',
  },
  {
    type: 'Thừa chữ "吗"',
    re: /(什么|哪里|哪儿|怎么|多少|几点|谁|几号|什么时候)([^？?。！!]{0,12})吗([？?]?)/gu,
    replace: '$1$2$3',
    wrongLabel: 'Từ để hỏi + ... + 吗',
    rightLabel: 'Bỏ "吗" ở cuối câu',
    reasonVi: 'Câu đã có từ để hỏi (哪里, 多少, 怎么, 什么, 几点...) thì KHÔNG thêm "吗" ở cuối câu!',
  },
  {
    type: 'Thừa chữ "在"',
    re: /在(今天|明天|昨天|周末|上午|下午|晚上|星期[一二三四五六日天])/gu,
    replace: '$1',
    wrongLabel: '在 + thời gian',
    rightLabel: 'Bỏ chữ "在" trước thời gian',
    reasonVi: 'Người Việt hay dịch "vào ngày mai" thành "在明天", nhưng tiếng Trung nói thẳng "明天 / 周末 / 晚上" không cần "在"!',
  },
  {
    type: 'Ngữ pháp "比"',
    re: /比([^，。！？]{1,6})很(高|大|小|好|快|慢|便宜|贵|漂亮|好吃|方便)/gu,
    replace: '比$1更$2',
    wrongLabel: '比 + ... + 很 + Tính từ',
    rightLabel: '比 + ... + 更 (hoặc bỏ 很)',
    reasonVi: 'Trong câu so sánh "比", không dùng "很" trước tính từ; hãy dùng "更" (hơn nữa) hoặc nói thẳng tính từ!',
  },
  {
    type: 'Trật tự "过 / 了"',
    re: /吃过了饭/gu,
    replace: '吃过饭了',
    wrongLabel: '吃过了饭',
    rightLabel: '吃过饭了 (chīguò fàn le)',
    reasonVi: '"吃饭" là từ ly hợp: "过" đứng sau "吃", còn "了" đặt cuối cụm thành "吃过饭了".',
  },
  {
    type: 'Trật tự câu hỏi',
    re: /多少钱这个/gu,
    replace: '请问这个多少钱',
    wrongLabel: '多少钱这个',
    rightLabel: '请问这个多少钱 (Qǐngwèn zhège duōshao qián)',
    reasonVi: 'Tiếng Trung đặt chủ ngữ "这个 (cái này)" lên trước rồi mới hỏi "多少钱", thêm "请问" sẽ rất lịch sự!',
  },
  {
    type: 'Chính tả "哪 / 那"',
    re: /请问([^？?。！!]{0,10})在那里/gu,
    replace: '请问$1在哪里',
    wrongLabel: '在那里 (ở kia)',
    rightLabel: '在哪里 (zài nǎlǐ - ở đâu?)',
    reasonVi: 'Câu hỏi "ở đâu" phải dùng "哪 (nǎ - có bộ khẩu 口)", không dùng "那 (nà - ở kia)".',
  },
  {
    type: 'Chính tả "哪 / 那"',
    re: /去那儿玩|去那里玩/gu,
    replace: '去哪儿玩',
    wrongLabel: '去那儿 (đi kia)',
    rightLabel: '去哪儿 (qù nǎr - đi đâu?)',
    reasonVi: 'Khi hỏi "đi đâu" dùng "哪儿 (nǎr - thanh 3)", tránh nhầm với "那儿 (nàr - chỗ kia)".',
  },
  {
    type: 'Cách nói tự nhiên',
    re: /我很喜欢吃/gu,
    replace: '我特别爱吃',
    wrongLabel: '我很喜欢吃 (hơi sách vở)',
    rightLabel: '我特别爱吃 (tự nhiên hơn)',
    reasonVi: 'Khẩu ngữ Trung Quốc dùng "特别爱吃 (cực kỳ thích ăn)" nghe sống động và bản xứ hơn "很喜欢吃".',
  },

  // 3. Lỗi chính tả & Cặp liên từ ngữ pháp trọng tâm HSK 4
  {
    type: 'Chính tả HSK 4',
    re: /来不急/gu,
    replace: '来不及',
    wrongLabel: '来不急',
    rightLabel: '来不及 (láibují)',
    reasonVi: 'Không kịp là "来不及" (chữ 及 - kịp), không viết nhầm thành "急" (vội).',
  },
  {
    type: 'Chính tả HSK 4',
    re: /应为/gu,
    replace: '因为',
    wrongLabel: '应为',
    rightLabel: '因为 (yīnwèi)',
    reasonVi: '"Bởi vì" viết đúng là "因为", không nhầm sang "应为".',
  },
  {
    type: 'Chính tả HSK 4',
    re: /既使/gu,
    replace: '即使',
    wrongLabel: '既使',
    rightLabel: '即使 (jíshǐ)',
    reasonVi: '"Cho dù" viết đúng là "即使" (chữ 即 - jí), tránh nhầm với "既然 (jìrán)".',
  },
  {
    type: 'Liên từ HSK 4',
    re: /只有([^，。！？]{2,18})[，,]?([^，。！？]{0,6})就/gu,
    replace: '只有$1，$2才',
    wrongLabel: '只有...就...',
    rightLabel: '只有...才... (Chỉ có... mới...)',
    reasonVi: 'Cặp liên từ chuẩn HSK 4: "只有" LUÔN đi với "才" (còn "只要" mới đi với "就")!',
  },
  {
    type: 'Liên từ HSK 4',
    re: /只要([^，。！？]{2,18})[，,]?([^，。！？]{0,6})才/gu,
    replace: '只要$1，$2就',
    wrongLabel: '只要...才...',
    rightLabel: '只要...就... (Chỉ cần... thì...)',
    reasonVi: 'Cặp liên từ chuẩn HSK 4: "只要" đi với "就", không đi với "才"!',
  },
  {
    type: 'Liên từ HSK 4',
    re: /不仅([^，。！？]{2,18})[，,]?(但是|可是)/gu,
    replace: '不仅$1，而且',
    wrongLabel: '不仅...但是...',
    rightLabel: '不仅...而且... (Không chỉ... mà còn...)',
    reasonVi: '"不仅" biểu thị tăng tiến nên phải đi cặp với "而且 / 还", không đi với "但是".',
  },
  {
    type: 'Liên từ HSK 4',
    re: /虽然([^，。！？]{2,18})[，,]?所以/gu,
    replace: '虽然$1，但是',
    wrongLabel: '虽然...所以...',
    rightLabel: '虽然...但是... (Tuy... nhưng...)',
    reasonVi: '"虽然 (tuy)" đi với "但是 (nhưng)", còn "因为 (vì)" mới đi với "所以 (nên)".',
  },
  {
    type: 'Câu chữ 把 (HSK 4)',
    re: /把([^，。！？]{1,8})(没|不)(完成|整理|做好|通知|准备|带|放|写|发)/gu,
    replace: '$2把$1$3',
    wrongLabel: '把 + ... + 没/不',
    rightLabel: '没/不 + 把 + ...',
    reasonVi: 'Quy tắc vàng câu chữ 把 (HSK 4): Phó từ phủ định "没 / 不 / 别" PHẢI đặt TRƯỚC chữ "把"!',
  },
];

// Bảng nâng cấp câu tự nhiên (khi câu không sai lỗi chính tả nhưng có thể nói hay hơn chuẩn Bắc Kinh)
const OFFLINE_ZH_UPGRADES = [
  {
    re: /多少钱/u,
    upgrade: '请问这个怎么卖？能便宜一点儿吗？',
    pinyin: 'Qǐngwèn zhège zěnme mài? Néng piányi yìdiǎnr ma?',
    whyVi: 'Thêm "请问" (xin hỏi) và "怎么卖" nghe lịch sự, thân thiện và đúng khẩu ngữ mua sắm tại Trung Quốc hơn nói cộc "多少钱".',
    keyExpr: '请问这个怎么卖？ (Xin hỏi cái này bán thế nào?)',
  },
  {
    re: /我要|我想买|给我/u,
    upgrade: '麻烦帮我拿一下这个，谢谢！',
    pinyin: 'Máfán bāng wǒ ná yíxià zhège, xièxie!',
    whyVi: 'Dùng "麻烦帮我..." (phiền bạn giúp tôi...) khiến người Trung Quốc rất quý và phục vụ nhiệt tình hơn hẳn "我要".',
    keyExpr: '麻烦帮我... (Phiền bạn giúp tôi...)',
  },
  {
    re: /很好吃|喜欢吃|爱吃/u,
    upgrade: '这道菜太好吃了，味道特别正宗！',
    pinyin: 'Zhè dào cài tài hǎochī le, wèidao tèbié zhèngzōng!',
    whyVi: 'Cấu trúc "太...了" + "特别正宗" (cực kỳ chuẩn vị) là cách khen món ăn cực tự nhiên của người Trung.',
    keyExpr: '太好吃了！(Ngon quá trời luôn!)',
  },
  {
    re: /不知道|不懂|听不懂/u,
    upgrade: '不好意思，我没太听清楚，可以再说慢一点儿吗？',
    pinyin: 'Bù hǎoyìsi, wǒ méi tài tīng qīngchu, kěyǐ zài shuō màn yìdiǎnr ma?',
    whyVi: 'Câu "cứu cánh" siêu lịch sự khi nghe người Trung nói nhanh — dùng được trong mọi tình huống!',
    keyExpr: '可以再说慢一点儿吗？ (Có thể nói chậm lại chút được không?)',
  },
  {
    re: /谢谢|感谢/u,
    upgrade: '真的太谢谢你了，麻烦你了！',
    pinyin: 'Zhēnde tài xièxie nǐ le, máfán nǐ le!',
    whyVi: 'Thêm "真的太...了" (thật sự cảm ơn quá) tạo cảm giác ấm áp, gần gũi hơn hẳn chỉ nói "谢谢".',
    keyExpr: '真的太谢谢你了！(Thật sự cảm ơn bạn nhiều lắm!)',
  },
  {
    re: /你好|认识你/u,
    upgrade: '你好呀！很高兴认识你，我来自越南。',
    pinyin: 'Nǐ hǎo ya! Hěn gāoxìng rènshi nǐ, wǒ láizì Yuènán.',
    whyVi: 'Thêm trợ từ ngữ khí "呀 (ya)" sau "你好" nghe nhẹ nhàng, dễ thương và tự nhiên hơn rất nhiều.',
    keyExpr: '你好呀！很高兴认识你 (Chào bạn nhé! Rất vui được quen bạn)',
  },
  {
    re: /去|怎么走|在哪/u,
    upgrade: '请问一下，去地铁站怎么走比较方便？',
    pinyin: 'Qǐngwèn yíxià, qù dìtiězhàn zěnme zǒu bǐjiào fāngbiàn?',
    whyVi: 'Cụm "请问一下...怎么走比较方便" là câu hỏi đường chuẩn bản xứ, lịch sự và dễ nhận được chỉ dẫn chi tiết.',
    keyExpr: '请问一下...怎么走？ (Cho hỏi chút... đi thế nào?)',
  },
];

/**
 * Phân tích câu nói/gõ tiếng Trung của học viên:
 * 1) Tìm & sửa trực tiếp từng lỗi chính tả chữ Hán, lượng từ, ngữ pháp ("mistakes[]")
 * 2) Trả về câu đã sửa lỗi hoàn chỉnh (`correctedSentence`)
 * 3) Gợi ý phiên bản nâng cấp chuẩn khẩu ngữ Bắc Kinh (`nativeUpgrade`)
 */
export function analyzeAndCorrectMandarin(userText, fallbackUpgrade = null) {
  const original = String(userText || '').trim();
  let fixed = original;
  const mistakes = [];

  for (const rule of MANDARIN_CORRECTION_RULES) {
    rule.re.lastIndex = 0;
    const match = rule.re.exec(fixed);
    if (match) {
      const wrongSnippet = match[0];
      rule.re.lastIndex = 0;
      const nextFixed = fixed.replace(rule.re, rule.replace);
      if (nextFixed !== fixed) {
        // Lấy đoạn đã thay thế thực tế để hiển thị Đỏ -> Xanh chính xác
        const rightSnippet = wrongSnippet.replace(new RegExp(rule.re.source, 'u'), rule.replace);
        mistakes.push({
          type: rule.type,
          wrong: wrongSnippet,
          right: rightSnippet || rule.rightLabel,
          reasonVi: rule.reasonVi,
        });
        fixed = nextFixed;
      }
    }
  }

  // Nếu phát hiện lỗi chính tả / ngữ pháp cụ thể -> ưu tiên hiển thị bản đã sửa lỗi ngay lập tức!
  const hasMistakes = mistakes.length > 0;

  let upgrade = null;
  for (const r of OFFLINE_ZH_UPGRADES) {
    if (r.re.test(fixed)) {
      upgrade = r;
      break;
    }
  }

  if (hasMistakes) {
    return {
      whatYouSaid: original,
      correctedSentence: fixed,
      hasMistakes: true,
      mistakes,
      nativeUpgrade: fixed,
      nativePinyin: upgrade?.pinyin && fixed === upgrade.upgrade ? upgrade.pinyin : '',
      whyVi: mistakes.length === 1
        ? mistakes[0].reasonVi
        : `Cô Linh đã tự động sửa ${mistakes.length} lỗi chính tả / ngữ pháp trong câu chị vừa nói!`,
      keyExpr: upgrade?.keyExpr || `Câu đúng: ${fixed}`,
      bonusNative: upgrade && upgrade.upgrade !== fixed ? { hanzi: upgrade.upgrade, pinyin: upgrade.pinyin } : null,
    };
  }

  if (upgrade) {
    return {
      whatYouSaid: original,
      correctedSentence: original,
      hasMistakes: false,
      mistakes: [],
      nativeUpgrade: upgrade.upgrade,
      nativePinyin: upgrade.pinyin,
      whyVi: `Không có lỗi chính tả hay ngữ pháp! ${upgrade.whyVi}`,
      keyExpr: upgrade.keyExpr,
    };
  }

  if (fallbackUpgrade) {
    return {
      whatYouSaid: original,
      correctedSentence: original,
      hasMistakes: false,
      mistakes: [],
      nativeUpgrade: fallbackUpgrade.hanzi,
      nativePinyin: fallbackUpgrade.pinyin,
      whyVi: `Không có lỗi chính tả! ${fallbackUpgrade.whyVi || 'Cô Linh gợi ý cách nói tự nhiên chuẩn Bắc Kinh hơn nhé.'}`,
      keyExpr: fallbackUpgrade.keyExpr || '',
    };
  }

  return {
    whatYouSaid: original,
    correctedSentence: original,
    hasMistakes: false,
    mistakes: [],
    nativeUpgrade: original,
    nativePinyin: '',
    whyVi: 'Tuyệt vời! Câu tiếng Trung chị nói không có lỗi chính tả hay ngữ pháp — chị có thể thêm trợ từ “呀、呢、吧” cuối câu để giọng mềm mại hơn nhé.',
    keyExpr: '发音清晰，表达正确！(Phát âm rõ ràng, diễn đạt chuẩn xác!)',
  };
}

// Giữ alias tương thích ngược
export function offlineMandarinCorrection(userText, fallbackUpgrade = null) {
  return analyzeAndCorrectMandarin(userText, fallbackUpgrade);
}

let _zhLlmCooldownUntil = 0;
let _zhLlmLastKey = '';
let _zhLlmFailStreak = 0;
let _zhPreferFallbackModel = false;

export function resetZhTeacherCooldown() {
  _zhLlmCooldownUntil = 0;
  _zhLlmFailStreak = 0;
  _zhPreferFallbackModel = false;
}

function parseLooseJsonZh(rawText) {
  const cleaned = String(rawText || '').replace(/^```json\s*|\s*```$/gi, '').trim();
  if (!cleaned) return null;
  try {
    return JSON.parse(cleaned);
  } catch {}
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end > start) {
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {}
  }
  const grab = (key) => {
    const m = cleaned.match(new RegExp(`"${key}"\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`));
    if (!m) return '';
    try {
      return JSON.parse(`"${m[1]}"`);
    } catch {
      return m[1].replace(/\\"/g, '"').replace(/\\n/g, ' ');
    }
  };
  const replyZh = grab('replyZh');
  if (!replyZh) return null;
  return {
    replyZh,
    replyPinyin: grab('replyPinyin'),
    replyVi: grab('replyVi'),
    correctedSentence: grab('correctedSentence'),
    nativeUpgrade: grab('nativeUpgrade'),
    nativePinyin: grab('nativePinyin'),
    whyVi: grab('whyVi'),
    keyExpr: grab('keyExpr'),
    mistakes: [],
    nextHints: [],
  };
}

export async function askGeminiMandarinTeacher({
  apiKey,
  classContext = '',
  topicTitle = '',
  mode = 'hsk',
  history = [],
  userText,
}) {
  const key = String(apiKey || '').trim();
  if (!key) return null;

  if (key !== _zhLlmLastKey) {
    _zhLlmLastKey = key;
    resetZhTeacherCooldown();
  }
  if (Date.now() < _zhLlmCooldownUntil) {
    return null;
  }

  const contextLabel = classContext || topicTitle || 'Giao tiếp đời sống';
  const isNativeDaily = mode === 'native-daily';

  const systemPrompt = isNativeDaily
    ? [
        'Bạn là Cô Linh (小琳), bạn thân 28 tuổi gốc Bắc Kinh đang tám chuyện tiếng Trung cùng học viên nữ Việt Nam.',
        'Quy tắc: Phản ứng cảm xúc thật (哎呀/哇/哈哈), dùng khẩu ngữ tự nhiên có trợ từ (呀/呢/吧/啦), chỉ 1–2 câu ngắn + 1 câu hỏi mở. Chỉ dùng 简体中文 + Pinyin + Tiếng Việt (cấm tiếng Anh).',
        `Chủ đề: ${contextLabel}`,
        'Chỉ trả về JSON hợp lệ:',
        '{"replyZh":"1-2 câu ngắn","replyPinyin":"Pinyin","replyVi":"nghĩa Việt","correctedSentence":"câu đã sửa","mistakes":[{"type":"Lỗi","wrong":"sai","right":"đúng","reasonVi":"ngắn"}],"nativeUpgrade":"câu tự nhiên hơn","nativePinyin":"Pinyin","whyVi":"ngắn","keyExpr":"cụm vàng","nextHints":[{"hanzi":"gợi ý 1","pinyin":"Pinyin","vi":"Việt"},{"hanzi":"gợi ý 2","pinyin":"Pinyin","vi":"Việt"}]}',
      ].join('\n')
    : [
        'Bạn là Cô Linh (林老师), giáo viên HSK 1-1 ấm áp, nói tự nhiên (哎呀/哇/哈哈, trợ từ 呀/呢/吧/啦) cho học viên nữ Việt Nam. Chỉ dùng 简体中文 + Pinyin + Tiếng Việt (cấm tiếng Anh).',
        `Bối cảnh: ${contextLabel}`,
        'Chỉ trả về JSON hợp lệ:',
        '{"replyZh":"1-2 câu ngắn + 1 câu hỏi mở","replyPinyin":"Pinyin","replyVi":"nghĩa Việt","correctedSentence":"câu đã sửa","mistakes":[{"type":"Lỗi","wrong":"sai","right":"đúng","reasonVi":"ngắn"}],"nativeUpgrade":"câu tự nhiên hơn","nativePinyin":"Pinyin","whyVi":"ngắn","keyExpr":"cụm vàng","nextHints":[{"hanzi":"gợi ý 1","pinyin":"Pinyin","vi":"Việt"},{"hanzi":"gợi ý 2","pinyin":"Pinyin","vi":"Việt"}]}',
      ].join('\n');

  const contents = [
    ...history
      .slice(-4)
      .filter((m) => m && (m.text || m.hanzi))
      .map((m) => ({
        role: m.role === 'coach' ? 'model' : 'user',
        parts: [{ text: m.text || m.hanzi }],
      })),
    { role: 'user', parts: [{ text: userText }] },
  ];

  const payloadBody = JSON.stringify({
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents,
    generationConfig: {
      temperature: isNativeDaily ? 0.72 : 0.6,
      maxOutputTokens: 480,
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: 'application/json',
    },
  });

  const callModel = async (modelName, timeoutMs) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(key)}`;
      return await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: payloadBody,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    const primaryModel = _zhPreferFallbackModel ? 'gemini-2.5-flash' : 'gemini-2.5-flash-lite';
    const startedAt = Date.now();
    let res = await callModel(primaryModel, 2800);

    if (res.status === 404 && primaryModel === 'gemini-2.5-flash-lite') {
      _zhPreferFallbackModel = true;
      const remainMs = Math.max(900, 2800 - (Date.now() - startedAt));
      res = await callModel('gemini-2.5-flash', remainMs);
    }

    if (!res.ok) {
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        _zhLlmCooldownUntil = Date.now() + 10 * 60 * 1000;
      } else if (res.status === 429) {
        _zhLlmCooldownUntil = Date.now() + 90 * 1000;
      } else {
        _zhLlmFailStreak += 1;
        if (_zhLlmFailStreak >= 2) _zhLlmCooldownUntil = Date.now() + 45 * 1000;
      }
      throw new Error(`Gemini API HTTP ${res.status}`);
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = parseLooseJsonZh(rawText);
    if (!parsed?.replyZh) {
      _zhLlmFailStreak += 1;
      if (_zhLlmFailStreak >= 2) _zhLlmCooldownUntil = Date.now() + 45 * 1000;
      throw new Error('Gemini JSON parse error');
    }

    _zhLlmFailStreak = 0;
    _zhLlmCooldownUntil = 0;

    const mistakes = Array.isArray(parsed.mistakes) ? parsed.mistakes.filter((m) => m && m.wrong && m.right) : [];
    const nextHints = Array.isArray(parsed.nextHints)
      ? parsed.nextHints.filter((h) => h && h.hanzi).slice(0, 2)
      : [];

    return {
      replyZh: parsed.replyZh,
      replyPinyin: parsed.replyPinyin || '',
      replyVi: parsed.replyVi || '',
      nextHints,
      nativeUpgradeObj: parsed.nativeUpgrade
        ? {
            hanzi: parsed.nativeUpgrade,
            pinyin: parsed.nativePinyin || '',
            whyVi: parsed.whyVi || 'Cách diễn đạt bản xứ tự nhiên hơn.',
          }
        : null,
      correction: {
        whatYouSaid: userText,
        correctedSentence: parsed.correctedSentence || parsed.nativeUpgrade || userText,
        hasMistakes: mistakes.length > 0,
        mistakes,
        nativeUpgrade: parsed.nativeUpgrade || parsed.correctedSentence || userText,
        nativePinyin: parsed.nativePinyin || '',
        whyVi: parsed.whyVi || 'Cô Linh đã kiểm tra và điều chỉnh câu sang khẩu ngữ Trung Quốc chuẩn hơn.',
        keyExpr: parsed.keyExpr || '',
      },
    };
  } catch (err) {
    if (Date.now() >= _zhLlmCooldownUntil) {
      _zhLlmFailStreak += 1;
      if (_zhLlmFailStreak >= 2) _zhLlmCooldownUntil = Date.now() + 45 * 1000;
    }
    throw err;
  }
}
