// HuaSpeak Daily — Intent-Aware Natural Spoken Mandarin Dialogue Engine (100% offline human-like fallback + smart upgrades)

function pickUnused(candidates, usedTexts = []) {
  const used = new Set(usedTexts);
  const fresh = candidates.filter((c) => !used.has(c.hanzi));
  const pool = fresh.length ? fresh : candidates;
  return pool[usedTexts.length % pool.length];
}

const NATURAL_UPGRADE_PATTERNS = [
  {
    re: /我很累|我非常累|今天很累/u,
    upgrade: {
      hanzi: '今天真是累惨了，好想赶紧歇会儿！',
      pinyin: 'Jīntiān zhēn shì lèi cǎn le, hǎo xiǎng gǎnjǐn xiē huìr!',
      whyVi: 'Người bản xứ hay dùng "累惨了" (mệt rã rời) + "歇会儿" (nghỉ chút) nghe tự nhiên, giàu cảm xúc hơn hẳn "我很累"!',
    },
  },
  {
    re: /我想喝奶茶|我要喝奶茶|想喝奶茶/u,
    upgrade: {
      hanzi: '好想点杯少糖的奶茶解解馋呀！',
      pinyin: 'Hǎo xiǎng diǎn bēi shǎo táng de nǎichá jiějie chán ya!',
      whyVi: 'Cụm "解解馋" (đỡ thèm) + đuôi "呀" cực kỳ đời thường khi rủ nhau uống trà sữa!',
    },
  },
  {
    re: /我想喝咖啡|我要喝咖啡|想喝咖啡/u,
    upgrade: {
      hanzi: '必须来杯冰美式续续命才行！',
      pinyin: 'Bìxū lái bēi bīng měishì xùxu mìng cái xíng!',
      whyVi: 'Dân văn phòng Trung Quốc hay đùa "来杯咖啡续命" (làm ly cà phê hồi sinh) nghe bản xứ 100%!',
    },
  },
  {
    re: /我很忙|工作很忙|今天很忙/u,
    upgrade: {
      hanzi: '今天忙得脚不沾地，连喝口水的时间都没空！',
      pinyin: 'Jīntiān máng de jiǎo bù zhān dì, lián hē kǒu shuǐ de shíjiān dōu méi kòng!',
      whyVi: 'Thành ngữ khẩu ngữ "忙得脚不沾地" (bận tối mắt tối mũi) làm câu nói sinh động như người thật!',
    },
  },
  {
    re: /很好吃|非常好吃|太好吃/u,
    upgrade: {
      hanzi: '哇，这也太香了吧，绝了！',
      pinyin: 'Wā, zhè yě tài xiāng le ba, jué le!',
      whyVi: 'Khen đồ ăn bằng "太香了吧" hoặc "绝了" (đỉnh nóc) nghe tự nhiên hơn nhiều so với "很好吃"!',
    },
  },
  {
    re: /太贵了|很贵|非常贵/u,
    upgrade: {
      hanzi: '老板，这个有点小贵呀，能不能再给便宜点儿？',
      pinyin: 'Lǎobǎn, zhège yǒudiǎn xiǎo guì ya, néng bu néng zài gěi piányi diǎnr?',
      whyVi: 'Nói "有点小贵" (hơi đắt chút xíu nha) mềm mỏng, dễ thương khiến chủ tiệm vui vẻ giảm giá ngay!',
    },
  },
  {
    re: /我很开心|非常高兴|很高兴/u,
    upgrade: {
      hanzi: '今天心情超级好，感觉整个人都轻松啦！',
      pinyin: 'Jīntiān xīnqíng chāojí hǎo, gǎnjué zhěnggè rén dōu qīngsōng la!',
      whyVi: 'Dùng "心情超级好" + "整个人都轻松啦" nghe ấm áp, tự nhiên như đang tám chuyện với bạn thân!',
    },
  },
  {
    re: /我不知道|不太清楚/u,
    upgrade: {
      hanzi: '这个我还真说不好，你有什么好建议不？',
      pinyin: 'Zhège wǒ hái zhēn shuō bù hǎo, nǐ yǒu shénme hǎo jiànyì bù?',
      whyVi: 'Người bản xứ ít nói cộc lốc "我不知道", hay nói "我还真说不好" (cái này mình cũng chưa rõ lắm) rồi hỏi lại!',
    },
  },
];

export function suggestNativeMandarinUpgrade(userText, fallbackUpgrade = null) {
  const clean = String(userText || '').trim();
  for (const item of NATURAL_UPGRADE_PATTERNS) {
    if (item.re.test(clean)) return item.upgrade;
  }
  return fallbackUpgrade || null;
}

const INTENT_RULES = [
  {
    id: 'tired-busy-meeting',
    re: /累|忙|加班|开会|辛苦|困|烦|压力|事情多|好久没休息/u,
    replies: [
      {
        hanzi: '哎呀，连轴转确实累坏了吧！待会儿忙完一定要犒劳一下自己，晚上想吃点儿啥放松下呀？',
        pinyin: 'Āiyā, liánzhóuzhuàn quèshí lèi huài le ba! Dāihuìr máng wán yídìng yào kàoláo yíxià zìjǐ, wǎnshang xiǎng chī diǎnr shá fàngsōng xià ya?',
        vi: 'Ui chà, quay cuồng liên tục đúng là mệt rã rời rồi! Lát xong việc nhớ tự thưởng cho mình nha, tối nay chị muốn ăn gì thư giãn nào?',
        hints: [
          { hanzi: '我想点杯奶茶，回家好好追个剧！', pinyin: 'Wǒ xiǎng diǎn bēi nǎichá, huíjiā hǎohāo zhuī ge jù!', vi: 'Mình muốn gọi ly trà sữa, về nhà cày phim thư giãn!' },
          { hanzi: '今天就不做饭啦，出去吃顿火锅解解乏！', pinyin: 'Jīntiān jiù bú zuòfàn la, chūqù chī dùn huǒguō jiějie fá!', vi: 'Hôm nay khỏi nấu cơm luôn, ra ngoài làm nồi lẩu cho đỡ mệt!' },
        ],
      },
      {
        hanzi: '太懂你了！开会开多了一整天脑子都是懵的。你平时忙完最喜欢怎么给自己充充电呀？',
        pinyin: 'Tài dǒng nǐ le! Kāihuì kāi duō le yì zhěngtiān nǎozi dōu shì mēng de. Nǐ píngshí máng wán zuì xǐhuan zěnme gěi zìjǐ chōngchong diàn ya?',
        vi: 'Hiểu chị quá luôn! Họp nhiều nguyên ngày đầu óc quay cuồng thật. Bình thường xong việc chị thích nạp lại năng lượng bằng cách nào?',
        hints: [
          { hanzi: '我喜欢泡个热水澡，早点睡一觉！', pinyin: 'Wǒ xǐhuan pào ge rèshuǐzǎo, zǎodiǎn shuì yí jiào!', vi: 'Mình thích tắm nước nóng rồi đi ngủ sớm một giấc!' },
          { hanzi: '跟家人散散步聊聊天，心情立马就好啦。', pinyin: 'Gēn jiārén sànsan bù liáoliao tiān, xīnqíng lìmǎ jiù hǎo la.', vi: 'Đi dạo tán gẫu với gia đình là tâm trạng vui lên ngay.' },
        ],
      },
    ],
  },
  {
    id: 'drinks-milktea-coffee',
    re: /奶茶|咖啡|美式|拿铁|喝茶|饮料|少糖|半糖|去冰/u,
    replies: [
      {
        hanzi: '哇，说到我心坎里啦！我也超爱喝这个，你平时都点少糖去冰，还是全糖才过瘾呀？',
        pinyin: 'Wā, shuō dào wǒ xīnkǎn lǐ la! Wǒ yě chāo ài hē zhège, nǐ píngshí dōu diǎn shǎo táng qù bīng, háishi quán táng cái guòyǐn ya?',
        vi: 'Oa, nói trúng tim đen luôn! Mình cũng mê món này lắm, bình thường chị hay gọi ít đường không đá hay full đường mới đã?',
        hints: [
          { hanzi: '我一般点三分糖加冰，喝起来刚刚好！', pinyin: 'Wǒ yìbān diǎn sānfēn táng jiā bīng, hē qǐlái gānggāng hǎo!', vi: 'Mình thường gọi 30% đường có đá, uống vừa vặn lắm!' },
          { hanzi: '我喜欢少糖的，太甜了怕长胖哈哈！', pinyin: 'Wǒ xǐhuan shǎo táng de, tài tián le pà zhǎngpàng hāhā!', vi: 'Mình thích ít đường thôi, ngọt quá sợ tăng cân haha!' },
        ],
      },
      {
        hanzi: '哈哈必须安排上！下午犯困的时候来上一杯，瞬间精神百倍！你最常去哪家店买呀？',
        pinyin: 'Hāhā bìxū ānpái shàng! Xiàwǔ fànkùn de shíhou lái shàng yì bēi, shùnjiān jīngshén bǎibèi! Nǐ zuì cháng qù nǎ jiā diàn mǎi ya?',
        vi: 'Haha phải chốt ngay thôi! Chiều buồn ngủ mà làm một ly là tỉnh táo liền! Chị hay mua ở quán nào nhất?',
        hints: [
          { hanzi: '公司楼下就有一家，味道特别正！', pinyin: 'Gōngsī lóuxià jiù yǒu yì jiā, wèidào tèbié zhèng!', vi: 'Ngay dưới tòa nhà công ty có một quán, vị chuẩn lắm!' },
          { hanzi: '我经常在手机上直接点外卖，超方便。', pinyin: 'Wǒ jīngcháng zài shǒujī shàng zhíjiē diǎn wàimài, chāo fāngbiàn.', vi: 'Mình hay đặt giao hàng thẳng trên điện thoại, siêu tiện.' },
        ],
      },
    ],
  },
  {
    id: 'food-hungry-hotpot',
    re: /吃|火锅|饿|做饭|外卖|好吃|午饭|晚饭|早餐|早饭|菜|面|肉|甜品/u,
    replies: [
      {
        hanzi: '哎呀听你一说我都馋啦！你平时更喜欢自己在家下厨，还是出门探店吃好吃的呀？',
        pinyin: 'Āiyā tīng nǐ yì shuō wǒ dōu chán la! Nǐ píngshí gèng xǐhuan zìjǐ zài jiā xiàchú, háishi chūmén tàndiàn chī hǎochī de ya?',
        vi: 'Ui nghe chị kể mà mình cũng thèm theo luôn! Bình thường chị thích tự nấu ở nhà hay ra ngoài khám phá quán ngon hơn?',
        hints: [
          { hanzi: '工作日太忙就点外卖，周末在家好好做顿饭。', pinyin: 'Gōngzuòrì tài máng jiù diǎn wàimài, zhōumò zài jiā hǎohāo zuò dùn fàn.', vi: 'Ngày thường bận thì gọi đồ, cuối tuần ở nhà nấu bữa ngon.' },
          { hanzi: '我超爱和朋友出去探店，尤其是吃火锅！', pinyin: 'Wǒ chāo ài hé péngyou chūqù tàndiàn, yóuqí shì chī huǒguō!', vi: 'Mình mê đi khám phá quán mới cùng bạn bè, nhất là ăn lẩu!' },
        ],
      },
      {
        hanzi: '绝了！没有什么烦恼是一顿美食解决不了的哈哈！对了，你能吃辣吗，还是偏爱清淡一点儿？',
        pinyin: 'Jué le! Méiyǒu shénme fánnǎo shì yí dùn měishí jiějué bùliǎo de hāhā! Duìle, nǐ néng chī là ma, háishi piānài qīngdàn yìdiǎnr?',
        vi: 'Đỉnh luôn! Không có nỗi buồn nào mà một bữa ăn ngon không giải quyết được haha! Mà chị ăn cay được không hay thích thanh đạm?',
        hints: [
          { hanzi: '微辣还可以，太辣了我受不了哈哈。', pinyin: 'Wēilà hái kěyǐ, tài là le wǒ shòubuliǎo hāhā.', vi: 'Cay nhẹ thì được, cay quá mình chịu không nổi haha.' },
          { hanzi: '我超能吃辣，越辣越过瘾！', pinyin: 'Wǒ chāo néng chī là, yuè là yuè guòyǐn!', vi: 'Mình ăn cay siêu giỏi, càng cay càng đã!' },
        ],
      },
    ],
  },
  {
    id: 'shopping-fashion',
    re: /买|衣服|裙|护肤|口红|逛街|便宜|贵|试穿|打折|包|鞋|快递|网购/u,
    replies: [
      {
        hanzi: '哈哈女人嘛，买到心仪的东西真的能开心好几天！你平时爱去商场试穿，还是网上淘划算呀？',
        pinyin: 'Hāhā nǚrén ma, mǎi dào xīnyí de dōngxi zhēn de néng kāixīn hǎo jǐ tiān! Nǐ píngshí ài qù shāngchǎng shìchuān, háishi wǎngshàng táo huásuàn ya?',
        vi: 'Haha phụ nữ mà, mua được món ưng ý là vui cả mấy ngày liền! Chị hay ra trung tâm thương mại thử đồ hay săn sale online?',
        hints: [
          { hanzi: '衣服还是去店里试穿比较放心，能看版型。', pinyin: 'Yīfu háishi qù diàn lǐ shìchuān bǐjiào fàngxīn, néng kàn bǎnxíng.', vi: 'Quần áo cứ ra tiệm thử cho yên tâm, xem được phom dáng.' },
          { hanzi: '我爱在网上逛，选择多还经常打折！', pinyin: 'Wǒ ài zài wǎngshàng guàng, xuǎnzé duō hái jīngcháng dǎzhé!', vi: 'Mình thích lướt online, nhiều mẫu mà hay giảm giá lắm!' },
        ],
      },
    ],
  },
  {
    id: 'travel-trip',
    re: /旅游|上海|北京|杭州|成都|丽江|机票|酒店|拍照|玩|风景|海边|出国/u,
    replies: [
      {
        hanzi: '哇塞，想想就觉得超心动！出去换个环境拍拍美照、尝尝当地小吃最治愈了。你最想去哪儿打卡呀？',
        pinyin: 'Wāsāi, xiǎngxiang jiù juéde chāo xīndòng! Chūqù huàn ge huánjìng pāipai měizhào, chángchang dāngdì xiǎochī zuì zhìyù le. Nǐ zuì xiǎng qù nǎr dǎkǎ ya?',
        vi: 'Oa, nghĩ thôi đã thấy háo hức rồi! Đi đổi gió chụp ảnh đẹp, thử đồ ăn địa phương đúng là chữa lành nhất. Chị muốn check-in ở đâu nhất?',
        hints: [
          { hanzi: '我特别想去上海和杭州逛一逛！', pinyin: 'Wǒ tèbié xiǎng qù Shànghǎi hé Hángzhōu guàng yi guàng!', vi: 'Mình đặc biệt muốn đi Thượng Hải với Hàng Châu chơi!' },
          { hanzi: '我想找个安静的海边城市躺平几天。', pinyin: 'Wǒ xiǎng zhǎo ge ānjìng de hǎibiān chéngshì tǎngpíng jǐ tiān.', vi: 'Mình muốn tìm thành phố biển yên tĩnh nghỉ dưỡng vài ngày.' },
        ],
      },
    ],
  },
  {
    id: 'family-weekend',
    re: /家人|老公|先生|孩子|宝宝|爸妈|周末|休息|陪|散步|看电影/u,
    replies: [
      {
        hanzi: '听起来真温馨呀！平时大家都忙，能和家人舒舒服服待一块儿真的最幸福了。你们周末一般爱干嘛？',
        pinyin: 'Tīng qǐlái zhēn wēnxīn ya! Píngshí dàjiā dōu máng, néng hé jiārén shūshufúfu dāi yíkuàir zhēn de zuì xìngfú le. Nǐmen zhōumò yìbān ài gànmá?',
        vi: 'Nghe ấm áp quá đi mất! Ngày thường ai cũng bận, được quây quần thoải mái bên gia đình là hạnh phúc nhất rồi. Cuối tuần nhà chị hay làm gì?',
        hints: [
          { hanzi: '我们喜欢一起出去喝咖啡，顺便逛逛街。', pinyin: 'Wǒmen xǐhuan yìqǐ chūqù hē kāfēi, shùnbiàn guàngguang jiē.', vi: 'Nhà mình thích cùng nhau đi cà phê rồi tiện dạo phố luôn.' },
          { hanzi: '在家睡到自然醒，然后一起吃顿大餐！', pinyin: 'Zài jiā shuì dào zìrán xǐng, ránhòu yìqǐ chī dùn dàcān!', vi: 'Ở nhà ngủ nướng tới khi tự tỉnh, rồi cùng ăn bữa thịnh soạn!' },
        ],
      },
    ],
  },
  {
    id: 'study-chinese',
    re: /中文|汉语|听不懂|不会说|声调|发音|难|练习|学|口语|进步/u,
    replies: [
      {
        hanzi: '别担心呀，你刚才这句说得已经很自然啦！学口语最怕不敢开口，你每天像这样跟我聊几句，进步会飞快的！',
        pinyin: 'Bié dānxīn ya, nǐ gāngcái zhè jù shuō de yǐjīng hěn zìrán la! Xué kǒuyǔ zuì pà bù gǎn kāikǒu, nǐ měitiān xiàng zhèyàng gēn wǒ liáo jǐ jù, jìnbù huì fēikuài de!',
        vi: 'Đừng lo nha, câu vừa rồi chị nói tự nhiên lắm rồi! Học giao tiếp chỉ sợ ngại mở miệng, mỗi ngày chị cứ tám vài câu thế này tiến bộ vèo vèo luôn!',
        hints: [
          { hanzi: '谢谢鼓励！我会坚持每天练十分钟的。', pinyin: 'Xièxie gǔlì! Wǒ huì jiānchí měitiān liàn shí fēnzhōng de.', vi: 'Cảm ơn đã động viên! Mình sẽ kiên trì luyện 10 phút mỗi ngày.' },
          { hanzi: '我觉得跟真人聊天比背单词有意思多了！', pinyin: 'Wǒ juéde gēn zhēnrén liáotiān bǐ bèi dāncí yǒuyìsi duō le!', vi: 'Mình thấy nói chuyện kiểu người thật thú vị hơn học thuộc từ vựng nhiều!' },
        ],
      },
    ],
  },
  {
    id: 'weather-health',
    re: /天气|热|冷|下雨|太阳|风|感冒|头疼|舒服|运动|健身/u,
    replies: [
      {
        hanzi: '可不是嘛，最近天气变化真大！你平时出门记得照顾好自己呀，这几天感觉身体状态怎么样？',
        pinyin: 'Kě búshì ma, zuìjìn tiānqì biànhuà zhēn dà! Nǐ píngshí chūmén jìde zhàogù hǎo zìjǐ ya, zhè jǐ tiān gǎnjué shēntǐ zhuàngtài zěnmeyàng?',
        vi: 'Đúng thế thật, dạo này thời tiết thất thường quá! Ra ngoài chị nhớ giữ gìn sức khỏe nha, mấy hôm nay thấy trong người sao rồi?',
        hints: [
          { hanzi: '挺好的，我最近每天都有多喝温水。', pinyin: 'Tǐng hǎo de, wǒ zuìjìn měitiān dōu yǒu duō hē wēnshuǐ.', vi: 'Khá ổn, dạo này ngày nào mình cũng uống nhiều nước ấm.' },
          { hanzi: '稍微有点儿累，周末打算去散散步运动下。', pinyin: 'Shāowēi yǒudiǎnr lèi, zhōumò dǎsuàn qù sànsan bù yùndòng xià.', vi: 'Hơi mệt chút xíu, cuối tuần định đi dạo vận động tí.' },
        ],
      },
    ],
  },
  {
    id: 'ask-coach-back',
    re: /你呢|你喜欢|你觉得|你平时|你怎么|你今天|你是|你叫/u,
    replies: [
      {
        hanzi: '哈哈谢谢你问我呀！我今天状态超好，刚刚泡了杯热茶，最开心的就是陪你用中文聊聊天啦。你今天过得顺心吗？',
        pinyin: 'Hāhā xièxie nǐ wèn wǒ ya! Wǒ jīntiān zhuàngtài chāo hǎo, gānggāng pào le bēi rèchá, zuì kāixīn de jiùshì péi nǐ yòng Zhōngwén liáoliao tiān la. Nǐ jīntiān guò de shùnxīn ma?',
        vi: 'Haha cảm ơn chị hỏi thăm nha! Hôm nay mình siêu khỏe, vừa pha tách trà nóng, vui nhất là được tám tiếng Trung cùng chị đó. Hôm nay của chị có suôn sẻ không?',
        hints: [
          { hanzi: '今天挺顺的，就是有点儿想喝奶茶哈哈！', pinyin: 'Jīntiān tǐng shùn de, jiùshì yǒudiǎnr xiǎng hē nǎichá hāhā!', vi: 'Hôm nay khá suôn sẻ, chỉ hơi thèm trà sữa tí haha!' },
          { hanzi: '还不错呀，跟你聊完心情更好啦！', pinyin: 'Hái búcuò ya, gēn nǐ liáo wán xīnqíng gèng hǎo la!', vi: 'Cũng ổn lắm nha, tám với bạn xong tâm trạng còn vui hơn nữa!' },
        ],
      },
    ],
  },
  {
    id: 'thanks-goodbye',
    re: /谢谢|感谢|辛苦了|再见|拜拜|下次|回见|晚安/u,
    replies: [
      {
        hanzi: '客气啥呀，跟我还用这么见外！随时想找人用中文唠嗑就来找我哈，祝你今天开开心心的！',
        pinyin: 'Kèqi shá ya, gēn wǒ hái yòng zhème jiànwài! Suíshí xiǎng zhǎo rén yòng Zhōngwén làokē jiù lái zhǎo wǒ ha, zhù nǐ jīntiān kāikāixīnxīn de!',
        vi: 'Khách sáo gì chứ, với mình cần gì ngại! Lúc nào muốn tìm người tám tiếng Trung cứ nhắn mình nha, chúc chị hôm nay thật vui vẻ!',
        hints: [
          { hanzi: '好嘞，明天咱们接着聊！', pinyin: 'Hǎo lei, míngtiān zánmen jiēzhe liáo!', vi: 'Ok luôn, mai tụi mình tám tiếp nha!' },
        ],
      },
    ],
  },
  {
    id: 'happy-excited',
    re: /开心|高兴|太好了|不错|喜欢|超棒|好玩|好玩儿|哈哈|顺利|满意/u,
    replies: [
      {
        hanzi: '哇，隔着屏幕都能感受到你的好心情啦！快跟我说说，是发生什么好事儿让你这么开心呀？',
        pinyin: 'Wā, gézhe píngmù dōu néng gǎnshòu dào nǐ de hǎo xīnqíng la! Kuài gēn wǒ shuōshuo, shì fāshēng shénme hǎoshìr ràng nǐ zhème kāixīn ya?',
        vi: 'Oa, qua màn hình cũng cảm nhận được tâm trạng vui phơi phới của chị luôn! Mau kể mình nghe có chuyện gì vui thế?',
        hints: [
          { hanzi: '其实也没啥大事，就是今天一切都很顺！', pinyin: 'Qíshí yě méi shá dàshì, jiùshì jīntiān yíqiè dōu hěn shùn!', vi: 'Thực ra cũng không có chuyện gì lớn, chỉ là hôm nay mọi thứ đều suôn sẻ!' },
          { hanzi: '感觉自己中文越说越顺口了，特别有成就感！', pinyin: 'Gǎnjué zìjǐ Zhōngwén yuè shuō yuè shùnkǒu le, tèbié yǒu chéngjiùgǎn!', vi: 'Thấy mình nói tiếng Trung ngày càng trơn tru, có cảm giác thành tựu lắm!' },
        ],
      },
    ],
  },
];

const GENERAL_HUMAN_FOLLOWUPS = [
  {
    hanzi: '嗯嗯，说得太有道理啦！对了，那你平时遇到这种情况，一般会怎么处理呀？',
    pinyin: 'Ńg ng, shuō de tài yǒu dàolǐ la! Duìle, nà nǐ píngshí yùdào zhè zhǒng qíngkuàng, yìbān huì zěnme chǔlǐ ya?',
    vi: 'Ừm ừm, nói có lý quá luôn! À mà bình thường gặp tình huống kiểu này chị hay xử lý thế nào?',
    hints: [
      { hanzi: '我一般会先冷静一下，再慢慢想办法。', pinyin: 'Wǒ yìbān huì xiān lěngjìng yíxià, zài mànmàn xiǎng bànfǎ.', vi: 'Mình thường bình tĩnh lại chút rồi từ từ nghĩ cách.' },
      { hanzi: '其实顺其自然就好啦，不用想太复杂！', pinyin: 'Qíshí shùnqízìrán jiù hǎo la, búyòng xiǎng tài fùzá!', vi: 'Thật ra cứ thuận theo tự nhiên thôi, đừng nghĩ phức tạp quá!' },
    ],
  },
  {
    hanzi: '哈哈你这句语气超自然，听着就跟老朋友聊天似的！你今天接下来还有什么安排吗？',
    pinyin: 'Hāhā nǐ zhè jù yǔqì chāo zìrán, tīngzhe jiù gēn lǎo péngyou liáotiān shì de! Nǐ jīntiān jiēxiàlái hái yǒu shénme ānpái ma?',
    vi: 'Haha ngữ điệu câu này siêu tự nhiên, nghe cứ như đang tám với bạn cũ ấy! Lát nữa hôm nay chị còn dự định gì không?',
    hints: [
      { hanzi: '待会儿打算放松一下，顺便听点音乐。', pinyin: 'Dāihuìr dǎsuàn fàngsōng yíxià, shùnbiàn tīng diǎn yīnyuè.', vi: 'Lát nữa mình định thư giãn chút, tiện nghe ít nhạc.' },
      { hanzi: '晚上想和家人一起吃顿好吃的！', pinyin: 'Wǎnshang xiǎng hé jiārén yìqǐ chī dùn hǎochī de!', vi: 'Tối nay muốn ăn một bữa thật ngon cùng gia đình!' },
    ],
  },
  {
    hanzi: '真不错呀！其实聊天嘛，就是要像你这样随口说出来才最地道。你还想顺着这个聊聊别的吗？',
    pinyin: 'Zhēn búcuò ya! Qíshí liáotiān ma, jiùshì yào xiàng nǐ zhèyàng suíkǒu shuō chūlái cái zuì dìdào. Nǐ hái xiǎng shùnzhe zhège liáoliao biéde ma?',
    vi: 'Hay quá nha! Thật ra nói chuyện mà, cứ bật miệng tự nhiên như chị vừa nói mới chuẩn bản xứ nhất. Chị có muốn tám thêm chuyện khác không?',
    hints: [
      { hanzi: '好呀，咱们聊聊周末去哪儿玩吧！', pinyin: 'Hǎo ya, zánmen liáoliao zhōumò qù nǎr wán ba!', vi: 'Được nha, tụi mình tám chuyện cuối tuần đi đâu chơi đi!' },
      { hanzi: '我想聊聊平时怎么点地道的中餐。', pinyin: 'Wǒ xiǎng liáoliao píngshí zěnme diǎn dìdào de Zhōngcān.', vi: 'Mình muốn nói chuyện về cách gọi món Trung chuẩn bản xứ.' },
    ],
  },
  {
    hanzi: '哇，你表达得越来越自然啦！对了，如果明天突然多出半天假期，你最想拿来做什么？',
    pinyin: 'Wā, nǐ biǎodá de yuèláiyuè zìrán la! Duìle, rúguǒ míngtiān tūrán duō chū bàntiān jiàqī, nǐ zuì xiǎng nálái zuò shénme?',
    vi: 'Oa, chị diễn đạt ngày càng tự nhiên rồi đấy! À mà nếu ngày mai bỗng dưng có thêm nửa ngày nghỉ, chị muốn dùng để làm gì nhất?',
    hints: [
      { hanzi: '我会找一家安静的咖啡馆看书发呆！', pinyin: 'Wǒ huì zhǎo yì jiā ānjìng de kāfēiguǎn kànshū fādāi!', vi: 'Mình sẽ tìm một quán cà phê yên tĩnh đọc sách thư giãn!' },
      { hanzi: '我想去逛逛街，给自己买束鲜花！', pinyin: 'Wǒ xiǎng qù guàngguang jiē, gěi zìjǐ mǎi shù xiānhuā!', vi: 'Mình muốn đi dạo phố rồi tự mua cho mình một bó hoa tươi!' },
    ],
  },
  {
    hanzi: '听你这么一说我也觉得很有共鸣！你平时跟朋友聚会，大家最爱聊什么话题呀？',
    pinyin: 'Tīng nǐ zhème yì shuō wǒ yě juéde hěn yǒu gòngmíng! Nǐ píngshí gēn péngyou jùhuì, dàjiā zuì ài liáo shénme huàtí ya?',
    vi: 'Nghe chị nói thế mình cũng thấy đồng cảm quá! Bình thường tụ tập bạn bè, mọi người hay tám chủ đề gì nhất?',
    hints: [
      { hanzi: '我们最爱聊美食、旅行和最近好看的电视剧！', pinyin: 'Wǒmen zuì ài liáo měishí, lǚxíng hé zuìjìn hǎokàn de diànshìjù!', vi: 'Bọn mình mê nhất tám chuyện đồ ăn, du lịch và phim mới hay!' },
      { hanzi: '大家会互相分享生活趣事和好用的东西。', pinyin: 'Dàjiā huì hùxiāng fēnxiǎng shēnghuó qùshì hé hǎoyòng de dōngxi.', vi: 'Mọi người hay chia sẻ chuyện vui đời sống và đồ dùng hay ho.' },
    ],
  },
  {
    hanzi: '说得真棒！顺便考考你，今天有没有哪一件小事让你忍不住笑出来呀？',
    pinyin: 'Shuō de zhēn bàng! Shùnbiàn kǎokao nǐ, jīntiān yǒu méiyǒu nǎ yí jiàn xiǎoshì ràng nǐ rěnbuzhù xiào chūlái ya?',
    vi: 'Nói xuất sắc luôn! Tiện đố nhẹ chị nha, hôm nay có chuyện nhỏ nào khiến chị bật cười không?',
    hints: [
      { hanzi: '刚才喝到一杯超好喝的饮品，心情一下子美极了！', pinyin: 'Gāngcái hēdào yì bēi chāo hǎohē de yǐnpǐn, xīnqíng yíxiàzi měi jí le!', vi: 'Lúc nãy uống được ly nước siêu ngon, tâm trạng vui lên hẳn!' },
      { hanzi: '家人发来一条很搞笑的消息，把我逗乐了！', pinyin: 'Jiārén fālái yì tiáo hěn gǎoxiào de xiāoxi, bǎ wǒ dòulè le!', vi: 'Người nhà gửi tin nhắn hài hước làm mình cười quá trời!' },
    ],
  },
  {
    hanzi: '你刚才那句节奏感超好！要是让你推荐一道越南招牌美食给中国朋友，你会首选哪道？',
    pinyin: 'Nǐ gāngcái nà jù jiézòugǎn chāo hǎo! Yàoshi ràng nǐ tuījiàn yí dào Yuènán zhāopái měishí gěi Zhōngguó péngyou, nǐ huì shǒuxuǎn nǎ dào?',
    vi: 'Câu vừa rồi nhịp điệu siêu mượt! Nếu để chị giới thiệu một món đặc sản Việt Nam cho bạn Trung Quốc, chị chọn món nào đầu tiên?',
    hints: [
      { hanzi: '我一定会首选越南牛肉河粉，汤头鲜美极了！', pinyin: 'Wǒ yídìng huì shǒuxuǎn Yuènán niúròu héfěn, tāngtóu xiānměi jí le!', vi: 'Mình chắc chắn chọn phở bò Việt Nam đầu tiên, nước dùng ngon tuyệt!' },
      { hanzi: '越南法棍面包和冰奶咖啡绝对不能错过！', pinyin: 'Yuènán fǎgùn miànbāo hé bīngnǎi kāfēi juéduì bùnéng cuòguò!', vi: 'Bánh mì Việt Nam với cà phê sữa đá tuyệt đối không thể bỏ qua!' },
    ],
  },
];

/**
 * Checks whether the user's message strongly matches a real-life off-script intent
 * (e.g., tired/busy/milk tea/food/asking Cô Linh a question) so Cô Linh reacts to
 * what they ACTUALLY said instead of ignoring them with a rigid script.
 */
export function detectMandarinIntent(userText) {
  const clean = String(userText || '').trim();
  for (const rule of INTENT_RULES) {
    if (rule.re.test(clean)) return rule;
  }
  return null;
}

export function generateNaturalMandarinReply({ userText, history = [], passedPromptTexts = [], fallbackUpgrade = null } = {}) {
  const clean = String(userText || '').trim();
  const usedCoachTexts = [
    ...(history || [])
      .filter((m) => m.role === 'coach')
      .map((m) => m.hanzi || m.text || ''),
    ...(Array.isArray(passedPromptTexts) ? passedPromptTexts : []),
  ];

  const matchedRule = detectMandarinIntent(clean);
  const chosen = matchedRule
    ? pickUnused(matchedRule.replies, usedCoachTexts)
    : pickUnused(GENERAL_HUMAN_FOLLOWUPS, usedCoachTexts);

  return {
    intentId: matchedRule?.id || 'general',
    hanzi: chosen.hanzi,
    pinyin: chosen.pinyin,
    vi: chosen.vi,
    hints: chosen.hints || [],
    nativeUpgrade: suggestNativeMandarinUpgrade(clean, fallbackUpgrade),
  };
}
