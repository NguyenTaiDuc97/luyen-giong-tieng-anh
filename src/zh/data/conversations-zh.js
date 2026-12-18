// HuaSpeak Daily — 8 Kịch bản Gọi & Nhập vai 1–1 + 15 Thẻ Phản xạ 5 Giây Tiếng Trung Giản Thể

export const ZH_SCENARIOS = [
  {
    id: 'zh-freetalk',
    featured: true,
    icon: '🎙',
    level: 'Tự do · Mỗi ngày',
    title: 'Trò chuyện tự do hàng ngày cùng Cô Linh',
    desc: 'Nói bất cứ chuyện gì hôm nay bằng tiếng Trung — Cô Linh lắng nghe, đáp lại tự nhiên và sửa câu mượt như người bản xứ.',
    isFreeTalk: true,
    opener: {
      hanzi: '你好呀！今天过得开心吗？随便用中文跟我聊聊你今天做了什么吧！',
      pinyin: 'Nǐ hǎo ya! Jīntiān guò de kāixīn ma? Suíbiàn yòng Zhōngwén gēn wǒ liáoliao nǐ jīntiān zuò le shénme ba!',
      vi: 'Chào chị nha! Hôm nay chị thấy vui không? Cứ thoải mái kể bằng tiếng Trung xem hôm nay chị đã làm gì nhé!',
    },
    hints: [
      { hanzi: '今天我很开心，刚才喝了一杯奶茶！', pinyin: 'Jīntiān wǒ hěn kāixīn, gāngcái hē le yì bēi nǎichá!', vi: 'Hôm nay tôi rất vui, vừa uống một ly trà sữa!' },
      { hanzi: '今天有点儿忙，但是我还是坚持学中文。', pinyin: 'Jīntiān yǒudiǎnr máng, dànshì wǒ háishi jiānchí xué Zhōngwén.', vi: 'Hôm nay hơi bận, nhưng tôi vẫn kiên trì học tiếng Trung.' },
      { hanzi: '周末我想和家人一起出去吃饭。', pinyin: 'Zhōumò wǒ xiǎng hé jiārén yìqǐ chūqù chīfàn.', vi: 'Cuối tuần tôi muốn cùng gia đình ra ngoài ăn cơm.' },
    ],
    turns: [],
  },
  {
    id: 'zh-milktea',
    icon: '🧋',
    level: 'Sơ cấp · Đời sống',
    title: 'Gọi trà sữa & Ăn nhà hàng Trung Hoa',
    desc: 'Luyện gọi đồ uống ít đường ít đá, hỏi món đặc sản không cay và thanh toán quét mã.',
    opener: {
      hanzi: '欢迎光临！请问您想喝什么奶茶？要加珍珠或者椰果吗？',
      pinyin: 'Huānyíng guānglín! Qǐngwèn nín xiǎng hē shénme nǎichá? Yào jiā zhēnzhū huòzhě yēguǒ ma?',
      vi: 'Chào mừng quý khách! Chị muốn uống trà sữa gì ạ? Có thêm trân châu hay thạch dừa không?',
    },
    turns: [
      {
        coachHanzi: '好的，记下来了！请问甜度和冰度您怎么选呢？',
        coachPinyin: 'Hǎo de, jì xiàlái le! Qǐngwèn tiándù hé bīngdù nín zěnme xuǎn ne?',
        coachVi: 'Dạ vâng, em ghi lại rồi! Cho hỏi độ ngọt và độ đá chị chọn thế nào ạ?',
        hints: [
          { hanzi: '我要少糖去冰，谢谢！', pinyin: 'Wǒ yào shǎo táng qù bīng, xièxie!', vi: 'Cho tôi ít đường không đá, cảm ơn!' },
          { hanzi: '微糖少冰就可以了。', pinyin: 'Wēitáng shǎo bīng jiù kěyǐ le.', vi: 'Ngọt nhẹ ít đá là được rồi.' },
        ],
      },
      {
        coachHanzi: '一共二十二块，请您在这边扫码付款，大概等三分钟就好哦！',
        coachPinyin: 'Yígòng èrshí\'èr kuài, qǐng nín zài zhèbiān sǎomǎ fùkuǎn, dàgài děng sān fēnzhōng jiù hǎo o!',
        coachVi: 'Tổng cộng 22 tệ, mời chị quét mã bên này, đợi khoảng 3 phút là có ngay ạ!',
        hints: [
          { hanzi: '好的，我扫支付宝付款啦，谢谢！', pinyin: 'Hǎo de, wǒ sǎo Zhīfùbǎo fùkuǎn la, xièxie!', vi: 'Vâng, tôi quét Alipay trả rồi nha, cảm ơn!' },
          { hanzi: '谢谢你，帮我打包带走哦！', pinyin: 'Xièxie nǐ, bāng wǒ dǎbāo dàizǒu o!', vi: 'Cảm ơn bạn, đóng gói mang về giúp mình nhé!' },
        ],
      },
    ],
  },
  {
    id: 'zh-shopping',
    icon: '🛍️',
    level: 'Sơ cấp · Mua sắm',
    title: 'Thử váy áo & Trả giá khéo léo',
    desc: 'Hỏi màu sắc, đổi size nhỏ/lớn hơn và thương lượng giảm giá duyên dáng.',
    opener: {
      hanzi: '美女你好呀！今天想找什么风格的衣服？连衣裙还是衬衫？',
      pinyin: 'Měinǚ nǐ hǎo ya! Jīntiān xiǎng zhǎo shénme fēnggé de yīfu? Liányīqún háishi chènshān?',
      vi: 'Người đẹp ơi! Hôm nay chị muốn tìm đồ phong cách nào? Váy liền hay áo sơ mi ạ?',
    },
    turns: [
      {
        coachHanzi: '这件白色连衣裙卖得特别好！请问您平时穿什么尺码？',
        coachPinyin: 'Zhè jiàn báisè liányīqún mài de tèbié hǎo! Qǐngwèn nín píngshí chuān shénme chǐmǎ?',
        coachVi: 'Chiếc váy liền màu trắng này bán chạy cực kỳ! Bình thường chị mặc size nào ạ?',
        hints: [
          { hanzi: '我平时穿中码，可以试穿一下吗？', pinyin: 'Wǒ píngshí chuān zhōngmǎ, kěyǐ shìchuān yíxià ma?', vi: 'Tôi hay mặc size M, mặc thử chút được không?' },
          { hanzi: '请问这件还有其他颜色吗？', pinyin: 'Qǐngwèn zhè jiàn hái yǒu qítā yánsè ma?', vi: 'Cho hỏi chiếc này còn màu khác không?' },
        ],
      },
      {
        coachHanzi: '您穿起来真显气质！这件原价三百二，您喜欢的话我给您算两百八吧！',
        coachPinyin: 'Nín chuān qǐlái zhēn xiǎn qìzhì! Zhè jiàn yuánjià sānbǎi èr, nín xǐhuan de huà wǒ gěi nín suàn liǎngbǎi bā ba!',
        coachVi: 'Chị mặc lên tôn khí chất quá! Giá gốc 320 tệ, chị thích thì em tính 280 tệ nha!',
        hints: [
          { hanzi: '老板再便宜一点儿嘛，两百五我就立刻买！', pinyin: 'Lǎobǎn zài piányi yìdiǎnr ma, liǎngbǎi wǔ wǒ jiù lìkè mǎi!', vi: 'Bớt thêm chút đi chủ quán, 250 tệ tôi mua ngay!' },
          { hanzi: '好呀，那我就要这件，帮我包起来吧！', pinyin: 'Hǎo ya, nà wǒ jiù yào zhè jiàn, bāng wǒ bāo qǐlái ba!', vi: 'Được đấy, tôi lấy chiếc này, gói giúp tôi nhé!' },
        ],
      },
    ],
  },
  {
    id: 'zh-hotel',
    icon: '🏨',
    level: 'Du lịch · Thực tế',
    title: 'Nhận phòng khách sạn tại Thượng Hải',
    desc: 'Check-in nhanh gọn, hỏi mật khẩu Wi-Fi, giờ ăn sáng và gửi hành lý.',
    opener: {
      hanzi: '您好，欢迎光临！请问您是办理入住还是退房呢？',
      pinyin: 'Nínhǎo, huānyíng guānglín! Qǐngwèn nín shì bànlǐ rùzhù háishi tuìfáng ne?',
      vi: 'Xin chào, chào mừng quý khách! Chị làm thủ tục nhận phòng hay trả phòng ạ?',
    },
    turns: [
      {
        coachHanzi: '好的，已经查到您的预订了！请出示一下您的护照。您需要高楼层安静一点儿的房间吗？',
        coachPinyin: 'Hǎo de, yǐjīng chádào nín de yùdìng le! Qǐng chūshì yíxià nín de hùzhào. Nín xūyào gāolóucéng ānjìng yìdiǎnr de fángjiān ma?',
        coachVi: 'Dạ em tìm thấy đặt phòng rồi! Chị cho em xem hộ chiếu nhé. Chị có muốn phòng tầng cao yên tĩnh chút không ạ?',
        hints: [
          { hanzi: '好的，麻烦帮我安排安静一点儿的房间，谢谢！', pinyin: 'Hǎo de, máfán bāng wǒ ānpái ānjìng yìdiǎnr de fángjiān, xièxie!', vi: 'Vâng, phiền sắp xếp giúp tôi phòng yên tĩnh chút nhé, cảm ơn!' },
          { hanzi: '请问房间里有免费无线网络吗？', pinyin: 'Qǐngwèn fángjiān lǐ yǒu miǎnfèi wúxiàn wǎngluò ma?', vi: 'Cho hỏi trong phòng có Wi-Fi miễn phí không?' },
        ],
      },
      {
        coachHanzi: '都帮您安排好了，这是房卡！明天退房后也可以免费寄存行李哦。',
        coachPinyin: 'Dōu bāng nín ānpái hǎo le, zhè shì fángkǎ! Míngtiān tuìfáng hòu yě kěyǐ miǎnfèi jìcún xíngli o.',
        coachVi: 'Em sắp xếp xong hết rồi, đây là thẻ phòng! Ngày mai trả phòng xong vẫn gửi hành lý miễn phí được ạ.',
        hints: [
          { hanzi: '太贴心了，请问早餐几点开始？', pinyin: 'Tài tiēxīn le, qǐngwèn zǎocān jǐ diǎn kāishǐ?', vi: 'Chu đáo quá, cho hỏi bữa sáng mấy giờ bắt đầu?' },
          { hanzi: '非常感谢，辛苦你了！', pinyin: 'Fēicháng gǎnxiè, xīnkǔ nǐ le!', vi: 'Cảm ơn bạn rất nhiều, vất vả cho bạn rồi!' },
        ],
      },
    ],
  },
  {
    id: 'zh-beauty',
    icon: '💄',
    level: 'Đời sống · Làm đẹp',
    title: 'Chọn mỹ phẩm & Dưỡng da tại trung tâm thương mại',
    desc: 'Hỏi loại kem dưỡng hợp da, màu son tôn da và dùng thử sản phẩm.',
    opener: {
      hanzi: '您好，欢迎体验我们的护肤专柜！请问您想找保湿产品还是彩妆呢？',
      pinyin: 'Nínhǎo, huānyíng tǐyàn wǒmen de hùfū zhuānguì! Qǐngwèn nín xiǎng zhǎo bǎoshī chǎnpǐn háishi cǎizhuāng ne?',
      vi: 'Xin chào, chào mừng chị đến quầy mỹ phẩm! Chị muốn tìm đồ dưỡng ẩm hay trang điểm ạ?',
    },
    turns: [
      {
        coachHanzi: '这款补水精华卖得最火，质地很清爽不油腻，您可以先在手上试一下！',
        coachPinyin: 'Zhè kuǎn bǔshuǐ jīnghuá mài de zuì huǒ, zhìdì hěn qīngshuǎng bù yóunì, nín kěyǐ xiān zài shǒushàng shì yíxià!',
        coachVi: 'Tinh chất cấp ẩm này bán chạy nhất, kết cấu mỏng nhẹ không nhờn rít, chị thử lên tay xem nhé!',
        hints: [
          { hanzi: '摸起来真的很清爽！请问这款多少钱？', pinyin: 'Mō qǐlái zhēnde hěn qīngshuǎng! Qǐngwèn zhè kuǎn duōshao qián?', vi: 'Thoa lên nhẹ mát thật! Cho hỏi chai này bao nhiêu tiền?' },
          { hanzi: '请问还有适合敏感肌的面霜推荐吗？', pinyin: 'Qǐngwèn hái yǒu shìhé mǐngǎnjī de miànshuāng tuījiàn ma?', vi: 'Có kem dưỡng nào hợp da nhạy cảm gợi ý không?' },
        ],
      },
    ],
  },
  {
    id: 'zh-supplier',
    icon: '📦',
    level: 'Kinh doanh · Đối tác',
    title: 'Hỏi giá sỉ & Đặt mẫu với xưởng Trung Quốc',
    desc: 'Hỏi hàng sẵn, số lượng đặt tối thiểu, giá sỉ và thời gian gửi mẫu.',
    opener: {
      hanzi: '您好老板！感谢咨询我们工厂，请问您看中了哪几款产品？',
      pinyin: 'Nínhǎo lǎobǎn! Gǎnxiè zīxún wǒmen gōngchǎng, qǐngwèn nín kànzhòng le nǎ jǐ kuǎn chǎnpǐn?',
      vi: 'Chào chị chủ! Cảm ơn chị đã liên hệ xưởng em, chị đang quan tâm những mẫu nào ạ?',
    },
    turns: [
      {
        coachHanzi: '这款我们有现货，起订量是五十件。您第一次拿货的话，可以先订几个样品看看质量！',
        coachPinyin: 'Zhè kuǎn wǒmen yǒu xiànhuò, qǐdìngliàng shì wǔshí jiàn. Nín dì yī cì náhuò de huà, kěyǐ xiān dìng jǐ gè yàngpǐn kànkan zhìliàng!',
        coachVi: 'Mẫu này bên em có sẵn, số lượng tối thiểu 50 chiếc. Lần đầu nhập chị có thể lấy vài mẫu xem chất lượng trước nhé!',
        hints: [
          { hanzi: '好的，我先订三个样品，麻烦发我报价单。', pinyin: 'Hǎo de, wǒ xiān dìng sān gè yàngpǐn, máfán fā wǒ bàojiàdān.', vi: 'Vâng, tôi đặt 3 mẫu trước, gửi giúp tôi bảng báo giá nhé.' },
          { hanzi: '如果拿一百件的话，批发价能再优惠吗？', pinyin: 'Rúguǒ ná yìbǎi jiàn de huà, pīfājià néng zài yōuhuì ma?', vi: 'Nếu lấy 100 chiếc thì giá sỉ có ưu đãi thêm không?' },
        ],
      },
    ],
  },
  {
    id: 'zh-friend',
    icon: '☕',
    level: 'Xã giao · Bạn bè',
    title: 'Trò chuyện làm quen bạn mới Trung Quốc',
    desc: 'Hỏi thăm công việc, sở thích du lịch và rủ nhau đi cà phê cuối tuần.',
    opener: {
      hanzi: '嗨，好巧呀！你也常来这家咖啡馆吗？我叫小美。',
      pinyin: 'Hāi, hǎo qiǎo ya! Nǐ yě cháng lái zhè jiā kāfēiguǎn ma? Wǒ jiào Xiǎoměi.',
      vi: 'Chào bạn, trùng hợp quá! Bạn cũng hay tới quán cà phê này à? Mình tên Tiểu Mỹ.',
    },
    turns: [
      {
        coachHanzi: '很高兴认识你！你的中文说得这么好，平时是怎么练习的呀？',
        coachPinyin: 'Hěn gāoxìng rènshi nǐ! Nǐ de Zhōngwén shuō de zhème hǎo, píngshí shì zěnme liànxí de ya?',
        coachVi: 'Rất vui được quen bạn! Tiếng Trung bạn nói hay thế, bình thường bạn luyện thế nào vậy?',
        hints: [
          { hanzi: '我每天都跟林老师练习十五分钟！', pinyin: 'Wǒ měitiān dōu gēn Lín lǎoshī liànxí shíwǔ fēnzhōng!', vi: 'Ngày nào tôi cũng luyện 15 phút với Cô Linh!' },
          { hanzi: '谢谢夸奖，我还在慢慢进步呢！', pinyin: 'Xièxie kuājiǎng, wǒ hái zài mànmàn jìnbù ne!', vi: 'Cảm ơn lời khen, mình vẫn đang tiến bộ dần thôi!' },
        ],
      },
    ],
  },
  {
    id: 'zh-taxi',
    icon: '🚕',
    level: 'Du lịch · Di chuyển',
    title: 'Bắt taxi & Chỉ điểm đến cùng tài xế',
    desc: 'Báo điểm đến, hỏi bao lâu thì tới nơi và cảm ơn lịch sự khi xuống xe.',
    opener: {
      hanzi: '你好，上车吧！请问今天要去哪里？',
      pinyin: 'Nǐ hǎo, shàngchē ba! Qǐngwèn jīntiān yào qù nǎlǐ?',
      vi: 'Chào chị, lên xe đi! Hôm nay chị muốn đi đâu ạ?',
    },
    turns: [
      {
        coachHanzi: '好的没问题！现在路况不错，大概二十分钟就能到。',
        coachPinyin: 'Hǎo de méi wèntí! Xiànzài lùkuàng búcuò, dàgài èrshí fēnzhōng jiù néng dào.',
        coachVi: 'Ok không vấn đề gì! Giờ đường khá thoáng, khoảng 20 phút là tới thôi.',
        hints: [
          { hanzi: '太好了，麻烦师傅在正门口停一下，谢谢！', pinyin: 'Tài hǎo le, máfán shīfu zài zhèngménkǒu tíng yíxià, xièxie!', vi: 'Tuyệt quá, phiền chú dừng ở cổng chính nhé, cảm ơn!' },
          { hanzi: '好的，辛苦师傅了！', pinyin: 'Hǎo de, xīnkǔ shīfu le!', vi: 'Vâng, vất vả cho chú tài xế rồi!' },
        ],
      },
    ],
  },
];

// 15 Thẻ Phản Xạ 5 Giây Tiếng Trung (Nghe câu hỏi → Bật đáp ngay không kịp dịch thầm!)
export const ZH_REFLEX_PROMPTS = [
  {
    id: 'zr1', pack: 'daily', packLabel: '☕ Đời sống',
    coachAsk: '你好呀，你今天过得怎么样？',
    coachPinyin: 'Nǐ hǎo ya, nǐ jīntiān guò de zěnmeyàng?',
    coachVi: 'Chào bạn nha, hôm nay của bạn thế nào?',
    models: [
      { hanzi: '我今天很好，谢谢你！', pinyin: 'Wǒ jīntiān hěn hǎo, xièxie nǐ!' },
      { hanzi: '有点儿忙，但是很开心！', pinyin: 'Yǒudiǎnr máng, dànshì hěn kāixīn!' },
    ],
  },
  {
    id: 'zr2', pack: 'daily', packLabel: '☕ Đời sống',
    coachAsk: '你吃早饭了吗？',
    coachPinyin: 'Nǐ chī zǎofàn le ma?',
    coachVi: 'Bạn ăn sáng chưa?',
    models: [
      { hanzi: '我吃过了，谢谢！你呢？', pinyin: 'Wǒ chīguò le, xièxie! Nǐ ne?' },
      { hanzi: '还没呢，正准备去吃！', pinyin: 'Hái méi ne, zhèng zhǔnbèi qù chī!' },
    ],
  },
  {
    id: 'zr3', pack: 'daily', packLabel: '☕ Đời sống',
    coachAsk: '周末你有什么安排吗？',
    coachPinyin: 'Zhōumò nǐ yǒu shénme ānpái ma?',
    coachVi: 'Cuối tuần bạn có kế hoạch gì chưa?',
    models: [
      { hanzi: '我想和家人一起出去吃饭。', pinyin: 'Wǒ xiǎng hé jiārén yìqǐ chūqù chīfàn.' },
      { hanzi: '还没安排呢，一起喝咖啡吧！', pinyin: 'Hái méi ānpái ne, yìqǐ hē kāfēi ba!' },
    ],
  },
  {
    id: 'zr4', pack: 'daily', packLabel: '☕ Đời sống',
    coachAsk: '你平时喜欢喝咖啡还是喝茶？',
    coachPinyin: 'Nǐ píngshí xǐhuan hē kāfēi háishi hē chá?',
    coachVi: 'Bình thường bạn thích uống cà phê hay uống trà?',
    models: [
      { hanzi: '我早上喜欢喝咖啡，下午喜欢喝茶。', pinyin: 'Wǒ zǎoshang xǐhuan hē kāfēi, xiàwǔ xǐhuan hē chá.' },
      { hanzi: '我更喜欢喝奶茶，少糖的！', pinyin: 'Wǒ gèng xǐhuan hē nǎichá, shǎo táng de!' },
    ],
  },
  {
    id: 'zr5', pack: 'daily', packLabel: '☕ Đời sống',
    coachAsk: '你的中文说得真好听！',
    coachPinyin: 'Nǐ de Zhōngwén shuō de zhēn hǎotīng!',
    coachVi: 'Tiếng Trung bạn nói nghe hay quá!',
    models: [
      { hanzi: '谢谢夸奖，我还在努力学习呢！', pinyin: 'Xièxie kuājiǎng, wǒ hái zài nǔlì xuéxí ne!' },
      { hanzi: '哪里哪里，谢谢你鼓励我！', pinyin: 'Nǎlǐ nǎlǐ, xièxie nǐ gǔlì wǒ!' },
    ],
  },
  {
    id: 'zr6', pack: 'shopping', packLabel: '🛍️ Mua sắm & Ăn uống',
    coachAsk: '请问您这杯奶茶要少糖吗？',
    coachPinyin: 'Qǐngwèn nín zhè bēi nǎichá yào shǎo táng ma?',
    coachVi: 'Cho hỏi ly trà sữa này chị lấy ít đường phải không?',
    models: [
      { hanzi: '对的，我要少糖去冰，谢谢！', pinyin: 'Duì de, wǒ yào shǎo táng qù bīng, xièxie!' },
      { hanzi: '帮我做微糖少冰吧，谢谢！', pinyin: 'Bāng wǒ zuò wēitáng shǎo bīng ba, xièxie!' },
    ],
  },
  {
    id: 'zr7', pack: 'shopping', packLabel: '🛍️ Mua sắm & Ăn uống',
    coachAsk: '请问您平时穿什么尺码？',
    coachPinyin: 'Qǐngwèn nín píngshí chuān shénme chǐmǎ?',
    coachVi: 'Cho hỏi bình thường chị mặc size mấy ạ?',
    models: [
      { hanzi: '我平时穿中码，可以试一下吗？', pinyin: 'Wǒ píngshí chuān zhōngmǎ, kěyǐ shì yíxià ma?' },
      { hanzi: '我穿小码，请问还有货吗？', pinyin: 'Wǒ chuān xiǎomǎ, qǐngwèn hái yǒu huò ma?' },
    ],
  },
  {
    id: 'zr8', pack: 'shopping', packLabel: '🛍️ Mua sắm & Ăn uống',
    coachAsk: '请问这里吃还是打包带走？',
    coachPinyin: 'Qǐngwèn zhèlǐ chī háishi dǎbāo dàizǒu?',
    coachVi: 'Chị ăn ở đây hay đóng gói mang đi ạ?',
    models: [
      { hanzi: '我打包带走，谢谢你！', pinyin: 'Wǒ dǎbāo dàizǒu, xièxie nǐ!' },
      { hanzi: '我们在里面坐着吃。', pinyin: 'Wǒmen zài lǐmiàn zuòzhe chī.' },
    ],
  },
  {
    id: 'zr9', pack: 'shopping', packLabel: '🛍️ Mua sắm & Ăn uống',
    coachAsk: '这道菜合您的口味吗？',
    coachPinyin: 'Zhè dào cài hé nín de kǒuwèi ma?',
    coachVi: 'Món này có hợp khẩu vị của chị không ạ?',
    models: [
      { hanzi: '特别好吃，味道非常正宗！', pinyin: 'Tèbié hǎochī, wèidao fēicháng zhèngzōng!' },
      { hanzi: '很好吃，我们都很喜欢！', pinyin: 'Hěn hǎochī, wǒmen dōu hěn xǐhuan!' },
    ],
  },
  {
    id: 'zr10', pack: 'shopping', packLabel: '🛍️ Mua sắm & Ăn uống',
    coachAsk: '请问您用微信支付还是支付宝？',
    coachPinyin: 'Qǐngwèn nín yòng Wēixìn zhīfù háishi Zhīfùbǎo?',
    coachVi: 'Chị thanh toán bằng WeChat Pay hay Alipay ạ?',
    models: [
      { hanzi: '我用支付宝扫码付款。', pinyin: 'Wǒ yòng Zhīfùbǎo sǎomǎ fùkuǎn.' },
      { hanzi: '用微信支付可以吗？', pinyin: 'Yòng Wēixìn zhīfù kěyǐ ma?' },
    ],
  },
  {
    id: 'zr11', pack: 'travel', packLabel: '✈️ Du lịch & Công việc',
    coachAsk: '请问您有提前预订房间吗？',
    coachPinyin: 'Qǐngwèn nín yǒu tíqián yùdìng fángjiān ma?',
    coachVi: 'Cho hỏi chị đã đặt phòng trước chưa ạ?',
    models: [
      { hanzi: '有的，我在网上预订了一间大床房。', pinyin: 'Yǒu de, wǒ zài wǎngshàng yùdìng le yì jiān dàchuángfáng.' },
      { hanzi: '预订好了，这是我的护照。', pinyin: 'Yùdìng hǎo le, zhè shì wǒ de hùzhào.' },
    ],
  },
  {
    id: 'zr12', pack: 'travel', packLabel: '✈️ Du lịch & Công việc',
    coachAsk: '请问您明天几点退房？',
    coachPinyin: 'Qǐngwèn nín míngtiān jǐ diǎn tuìfáng?',
    coachVi: 'Cho hỏi ngày mai mấy giờ chị trả phòng ạ?',
    models: [
      { hanzi: '大概中午十二点，可以寄存行李吗？', pinyin: 'Dàgài zhōngwǔ shí\'èr diǎn, kěyǐ jìcún xíngli ma?' },
      { hanzi: '可以延迟到下午两点退房吗？', pinyin: 'Kěyǐ yánchí dào xiàwǔ liǎng diǎn tuìfáng ma?' },
    ],
  },
  {
    id: 'zr13', pack: 'travel', packLabel: '✈️ Du lịch & Công việc',
    coachAsk: '方便加一下您的微信吗？',
    coachPinyin: 'Fāngbiàn jiā yíxià nín de Wēixìn ma?',
    coachVi: 'Có tiện kết bạn WeChat với chị không ạ?',
    models: [
      { hanzi: '当然方便，您扫我的二维码吧！', pinyin: 'Dāngrán fāngbiàn, nín sǎo wǒ de èrwéimǎ ba!' },
      { hanzi: '没问题，以后保持联系！', pinyin: 'Méi wèntí, yǐhòu bǎochí liánxì!' },
    ],
  },
  {
    id: 'zr14', pack: 'travel', packLabel: '✈️ Du lịch & Công việc',
    coachAsk: '请问您这次想先订几个样品？',
    coachPinyin: 'Qǐngwèn nín zhècì xiǎng xiān dìng jǐ gè yàngpǐn?',
    coachVi: 'Lần này chị muốn đặt trước mấy mẫu ạ?',
    models: [
      { hanzi: '我想先订三个颜色的样品看看质量。', pinyin: 'Wǒ xiǎng xiān dìng sān gè yánsè de yàngpǐn kànkan zhìliàng.' },
      { hanzi: '先来五个样品，请问几天能发货？', pinyin: 'Xiān lái wǔ gè yàngpǐn, qǐngwèn jǐ tiān néng fāhuò?' },
    ],
  },
  {
    id: 'zr15', pack: 'travel', packLabel: '✈️ Du lịch & Công việc',
    coachAsk: '明天下午三点方便通话吗？',
    coachPinyin: 'Míngtiān xiàwǔ sān diǎn fāngbiàn tōnghuà ma?',
    coachVi: '3 giờ chiều mai chị có tiện gọi điện không?',
    models: [
      { hanzi: '方便，明天下午三点见！', pinyin: 'Fāngbiàn, míngtiān xiàwǔ sān diǎn jiàn!' },
      { hanzi: '没问题，到时候我们微信语音联系！', pinyin: 'Méi wèntí, dàoshíhou wǒmen Wēixìn yǔyīn liánxì!' },
    ],
  },
];
