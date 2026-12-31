// USpeak / HuaSpeak / RuSpeak — Daily Evolving Speaking Sentences & Extra 2-Voice Dialogue Episodes (v55)
// Content rotates automatically each Vietnam calendar day AND advances when the 08:00 AM VN
// GitHub Actions workflow increments DAILY_CONTENT_STATE.contentDropDay!
import { getVnDayNumber, getVnShortDateLabel } from '../engine/daily-rotation.js';

export const DAILY_CONTENT_STATE = {
  contentDropDay: 4,
  lastContentEvolutionVN: '2026-12-31T14:39:10.904+07:00',
  totalDailySpeakingPacksEn: 6,
  totalDailySpeakingPacksZh: 4,
};

const SPEAKERS = {
  en: {
    A: { name: 'Andrew', gender: 'male' },
    B: { name: 'Ava', gender: 'female' },
  },
  zh: {
    A: { name: 'Vân Hy', gender: 'male' },
    B: { name: 'Tiểu Hiểu', gender: 'female' },
  },
  ru: {
    A: { name: 'Dmitry', gender: 'male' },
    B: { name: 'Svetlana', gender: 'female' },
  },
};

// ==================== 1. DAILY SPEAKING PACKS — EN (6 PACKS × 4 = 24 SENTENCES) ====================
export const DAILY_SPEAKING_PACKS_EN = [
  {
    id: 'daily-en-exec',
    symbol: '✨ Họp Mỹ',
    title: 'Chốt ý gọn kiểu Giám đốc Mỹ',
    subtitle: '4 câu nói thực chiến giúp cuộc họp sắc nét & tự tin',
    tip: 'Giọng họp kiểu Mỹ: mở câu ngắn, nhấn chắc động từ hành động (align, prioritize, lock in) và hạ giọng ở cuối câu.',
    color: 'navy',
    phrases: [
      {
        text: 'Let us zoom out for a second and focus on what moves the needle.',
        ipa: '/lets zuːm aʊt fɚ ə ˈsek.ənd ænd ˈfoʊ.kəs ɑːn wʌt muːvz ðə ˈniː.dəl/',
        vi: 'Mình lùi lại nhìn tổng thể một chút và tập trung vào việc tạo ra kết quả thật sự.',
        focus: 'zoom',
      },
      {
        text: 'I am happy to take the lead on this and circle back by noon.',
        ipa: '/aɪ æm ˈhæp.i tə teɪk ðə liːd ɑːn ðɪs ænd ˈsɝː.kəl bæk baɪ nuːn/',
        vi: 'Tôi sẵn sàng đứng ra phụ trách việc này và báo lại trước giờ trưa.',
        focus: 'circle',
      },
      {
        text: 'Before we wrap up, who owns the final sign-off on Friday?',
        ipa: '/bɪˈfɔːr wiː ræp ʌp huː oʊnz ðə ˈfaɪ.nəl saɪn ɔːf ɑːn ˈfraɪ.deɪ/',
        vi: 'Trước khi kết thúc họp, ai sẽ chịu trách nhiệm duyệt chốt vào thứ Sáu?',
        focus: 'sign-off',
      },
      {
        text: 'That trade-off makes sense as long as we protect the launch date.',
        ipa: '/ðæt treɪd ɔːf meɪks sens æz lɔːŋ æz wiː prəˈtekt ðə lɔːntʃ deɪt/',
        vi: 'Sự đánh đổi đó hợp lý miễn là chúng ta giữ vững ngày ra mắt.',
        focus: 'trade-off',
      },
    ],
  },
  {
    id: 'daily-en-smalltalk',
    symbol: '✨ Small Talk',
    title: 'Bắt chuyện tự nhiên không gượng',
    subtitle: '4 câu xã giao đời thường ấm áp như người bản xứ',
    tip: 'Đọc nối nhẹ và mỉm cười khi nói để giọng có độ sáng tự nhiên — người Mỹ cực thích năng lượng thoải mái này!',
    color: 'coral',
    phrases: [
      {
        text: 'How has your week been treating you so far?',
        ipa: '/haʊ hæz jʊr wiːk bɪn ˈtriː.t̬ɪŋ juː soʊ fɑːr/',
        vi: 'Tuần này của bạn tới giờ diễn ra thế nào rồi?',
        focus: 'treating',
      },
      {
        text: 'I just got back from a quick trip and I am still catching up.',
        ipa: '/aɪ dʒʌst ɡɑːt bæk frəm ə kwɪk trɪp ænd aɪ æm stɪl ˈkætʃ.ɪŋ ʌp/',
        vi: 'Tôi vừa đi công tác ngắn về nên vẫn đang xử lý dồn việc đây.',
        focus: 'catching',
      },
      {
        text: 'You have got to try that little coffee spot right around the corner.',
        ipa: '/juː hæv ɡɑːt tə traɪ ðæt ˈlɪt̬.əl ˈkɑː.fi spɑːt raɪt əˈraʊnd ðə ˈkɔːr.nɚ/',
        vi: 'Bạn nhất định phải thử quán cà phê nhỏ ngay góc phố đó nhé.',
        focus: 'corner',
      },
      {
        text: 'It has been way too long — let us grab lunch next week.',
        ipa: '/ɪt hæz bɪn weɪ tuː lɔːŋ lets ɡræb lʌntʃ nekst wiːk/',
        vi: 'Lâu quá rồi không gặp — tuần sau mình đi ăn trưa cùng nhau nhé.',
        focus: 'lunch',
      },
    ],
  },
  {
    id: 'daily-en-sales',
    symbol: '✨ Sales & EV',
    title: 'Thuyết phục & Xử lý từ chối êm ái',
    subtitle: '4 câu đàm phán khéo léo cho ngành xe điện & dịch vụ VIP',
    tip: 'Thay vì tranh luận trực diện, luôn bắt đầu bằng nhịp giọng trầm ấm để khách hàng thấy được lắng nghe trước.',
    color: 'emerald',
    phrases: [
      {
        text: 'Once you experience the instant torque, going back to gas feels slow.',
        ipa: '/wʌns juː ɪkˈspɪr.i.əns ði ˈɪn.stənt tɔːrk ˈɡoʊ.ɪŋ bæk tə ɡæs fiːlz sloʊ/',
        vi: 'Chỉ cần trải nghiệm lực tăng tốc tức thì một lần, quay lại xe xăng sẽ thấy chậm hẳn.',
        focus: 'torque',
      },
      {
        text: 'Let me tailor a side-by-side plan that fits your exact driving habits.',
        ipa: '/ˈlem.i ˈteɪ.lɚ ə saɪd baɪ saɪd plæn ðæt fɪts jʊr ɪɡˈzækt ˈdraɪ.vɪŋ ˈhæb.ɪts/',
        vi: 'Để tôi thiết kế bảng so sánh sát nhất với thói quen đi lại thực tế của anh.',
        focus: 'tailor',
      },
      {
        text: 'Most owners are surprised by how little maintenance an electric car needs.',
        ipa: '/moʊst ˈoʊ.nɚz ɑːr sɚˈpraɪzd baɪ haʊ ˈlɪt̬.əl ˈmeɪn.tə.nəns æn ɪˈlek.trɪk kɑːr niːdz/',
        vi: 'Đa số chủ xe đều bất ngờ vì xe điện cần bảo dưỡng ít đến mức nào.',
        focus: 'maintenance',
      },
      {
        text: 'Take your time thinking it over — I will hold that color for you until tomorrow.',
        ipa: '/teɪk jʊr taɪm ˈθɪŋ.kɪŋ ɪt ˈoʊ.vɚ aɪ wɪl hoʊld ðæt ˈkʌl.ɚ fɚ juː ənˈtɪl təˈmɑːr.oʊ/',
        vi: 'Anh cứ thoải mái suy nghĩ nhé — em sẽ giữ sẵn màu xe đó cho anh tới ngày mai.',
        focus: 'tomorrow',
      },
    ],
  },
  {
    id: 'daily-en-travel',
    symbol: '✨ Công tác',
    title: 'Sân bay, Khách sạn & Ẩm thực Mỹ',
    subtitle: '4 câu thực tế giúp chuyến công tác nước ngoài trôi chảy',
    tip: 'Nói lịch sự kiểu Mỹ với "Would there be any chance..." hoặc "Could we possibly..." — tỷ lệ được nâng hạng cực cao!',
    color: 'amber',
    phrases: [
      {
        text: 'Would there be any chance of moving to an aisle seat on this flight?',
        ipa: '/wʊd ðer biː ˈen.i tʃæns əv ˈmuː.vɪŋ tuː æn aɪl siːt ɑːn ðɪs flaɪt/',
        vi: 'Không biết có còn cơ hội đổi sang ghế lối đi trên chuyến bay này không ạ?',
        focus: 'aisle',
      },
      {
        text: 'Could we get a quiet room on a higher floor away from the elevator?',
        ipa: '/kʊd wiː ɡet ə ˈkwaɪ.ət ruːm ɑːn ə ˈhaɪ.ɚ flɔːr əˈweɪ frəm ði ˈel.ə.veɪ.t̬ɚ/',
        vi: 'Cho chúng tôi một phòng yên tĩnh trên tầng cao, xa thang máy được không?',
        focus: 'elevator',
      },
      {
        text: 'Everything looks amazing — what is the one dish you always recommend here?',
        ipa: '/ˈev.ri.θɪŋ lʊks əˈmeɪ.zɪŋ wʌts ðə wʌn dɪʃ juː ˈɔːl.weɪz ˌrek.əˈmend hɪr/',
        vi: 'Món nào nhìn cũng hấp dẫn — món tủ mà bạn luôn gợi ý ở quán này là gì?',
        focus: 'recommend',
      },
      {
        text: 'Could I grab the check whenever you have a minute? No rush at all.',
        ipa: '/kʊd aɪ ɡræb ðə tʃek wenˈev.ɚ juː hæv ə ˈmɪn.ɪt noʊ rʌʃ æt ɔːl/',
        vi: 'Cho tôi xin hóa đơn lúc nào bạn tiện nhé? Không vội chút nào đâu.',
        focus: 'whenever',
      },
    ],
  },
  {
    id: 'daily-en-tech',
    symbol: '✨ AI & Tech',
    title: 'Nói về Công nghệ, AI & Hiệu suất',
    subtitle: '4 câu cực hiện đại dùng ngay khi bàn sản phẩm & chuyển đổi số',
    tip: 'Giữ rõ trọng âm ở các từ khóa hiện đại: "AU-to-mate", "IN-sight", "STREAM-line", "DE-ploy".',
    color: 'navy',
    phrases: [
      {
        text: 'We automated the boring reporting work so the team can focus on strategy.',
        ipa: '/wiː ˈɔː.t̬ə.meɪ.t̬ɪd ðə ˈbɔːr.ɪŋ rɪˈpɔːr.t̬ɪŋ wɝːk soʊ ðə tiːm kæn ˈfoʊ.kəs ɑːn ˈstræt̬.ə.dʒi/',
        vi: 'Chúng tôi tự động hóa phần báo cáo nhàm chán để đội tập trung vào chiến lược.',
        focus: 'automated',
      },
      {
        text: 'The goal is to turn raw customer feedback into clear action within minutes.',
        ipa: '/ðə ɡoʊl ɪz tə tɝːn rɔː ˈkʌs.tə.mɚ ˈfiːd.bæk ˈɪn.tuː klɪr ˈæk.ʃən wɪˈðɪn ˈmɪn.ɪts/',
        vi: 'Mục tiêu là biến phản hồi thô của khách hàng thành hành động rõ ràng chỉ trong vài phút.',
        focus: 'feedback',
      },
      {
        text: 'AI works best when it handles the heavy lifting and humans make the final call.',
        ipa: '/eɪ aɪ wɝːks best wen ɪt ˈhæn.dəlz ðə ˈhev.i ˈlɪf.tɪŋ ænd ˈhjuː.mənz meɪk ðə ˈfaɪ.nəl kɔːl/',
        vi: 'AI hiệu quả nhất khi nó gánh việc nặng còn con người đưa ra quyết định cuối cùng.',
        focus: 'heavy',
      },
      {
        text: 'Let us pilot this workflow with five users first and track the real impact.',
        ipa: '/lets ˈpaɪ.lət ðɪs ˈwɝːk.floʊ wɪð faɪv ˈjuː.zɚz fɝːst ænd træk ðə riːl ˈɪm.pækt/',
        vi: 'Mình chạy thử quy trình này với 5 người dùng trước rồi đo tác động thực tế nhé.',
        focus: 'impact',
      },
    ],
  },
  {
    id: 'daily-en-mindset',
    symbol: '✨ Lãnh đạo',
    title: 'Phản hồi tinh tế & Truyền cảm hứng',
    subtitle: '4 câu coaching đội ngũ đầy tôn trọng và bản lĩnh',
    tip: 'Giọng chậm vừa, ấm và vững vàng ở từ "appreciate", "ownership", "momentum".',
    color: 'emerald',
    phrases: [
      {
        text: 'I really appreciate how calmly you handled that tough client call yesterday.',
        ipa: '/aɪ ˈrɪə.li əˈpriː.ʃi.eɪt haʊ ˈkɑːm.li juː ˈhæn.dəld ðæt tʌf ˈklaɪ.ənt kɔːl ˈjes.tɚ.deɪ/',
        vi: 'Tôi rất trân trọng cách bạn giữ bình tĩnh xử lý cuộc gọi khó hôm qua.',
        focus: 'appreciate',
      },
      {
        text: 'Progress beats perfection — let us keep the momentum going this week.',
        ipa: '/ˈprɑː.ɡres biːts pɚˈfek.ʃən lets kiːp ðə moʊˈmen.təm ˈɡoʊ.ɪŋ ðɪs wiːk/',
        vi: 'Tiến bộ quan trọng hơn hoàn hảo — tuần này hãy giữ vững đà nhé.',
        focus: 'momentum',
      },
      {
        text: 'If you ever feel blocked early, flag it right away so we can solve it together.',
        ipa: '/ɪf juː ˈev.ɚ fiːl blɑːkt ˈɝː.li flæɡ ɪt raɪt əˈweɪ soʊ wiː kæn sɑːlv ɪt təˈɡeð.ɚ/',
        vi: 'Nếu lúc nào thấy vướng sớm, cứ báo ngay để tụi mình cùng tháo gỡ nhé.',
        focus: 'blocked',
      },
      {
        text: 'What is one small win from this sprint that we should double down on?',
        ipa: '/wʌts wʌn smɔːl wɪn frəm ðɪs sprɪnt ðæt wiː ʃʊd ˈdʌb.əl daʊn ɑːn/',
        vi: 'Đâu là một thắng lợi nhỏ từ đợt vừa rồi mà chúng ta nên phát huy mạnh hơn?',
        focus: 'double',
      },
    ],
  },
];

// ==================== 2. DAILY SPEAKING PACKS — ZH (4 PACKS × 4 = 16 SENTENCES FOR VI) ====================
export const DAILY_SPEAKING_PACKS_ZH = [
  {
    id: 'daily-zh-life',
    symbol: '✨ Đời thường',
    name: 'Khẩu ngữ Bắc Kinh cực tự nhiên',
    tagline: '4 câu nói vui tai dùng hàng ngày với bạn bè Trung Quốc',
    tipVi: 'Đọc nhẹ các trợ từ cuối câu (呢, 吧, 呀) để câu nghe mềm mại và thân thiện như người bản địa.',
    phrases: [
      { hanzi: '周末终于到了，咱们出去放松一下吧！', pinyin: 'Zhōumò zhōngyú dào le, zánmen chūqù fàngsōng yíxià ba!', vi: 'Cuối tuần cuối cùng cũng đến rồi, tụi mình ra ngoài thư giãn chút đi!' },
      { hanzi: '你今天气色真好，是不是休息得很不错？', pinyin: 'Nǐ jīntiān qìsè zhēn hǎo, shì bu shì xiūxi de hěn búcuò?', vi: 'Hôm nay thần sắc cậu tươi quá, có phải nghỉ ngơi rất ổn không?' },
      { hanzi: '没关系，慢慢来，最重要的是保持好心情。', pinyin: 'Méi guānxi, mànmàn lái, zuì zhòngyào de shì bǎochí hǎo xīnqíng.', vi: 'Không sao đâu, cứ từ từ thôi, quan trọng nhất là giữ tâm trạng vui vẻ.' },
      { hanzi: '这家店的氛围特别舒服，下次再一起来吧。', pinyin: 'Zhè jiā diàn de fēnwéi tèbié shūfu, xiàcì zài yìqǐ lái ba.', vi: 'Không gian quán này dễ chịu lắm luôn, lần sau lại đi cùng nhau nhé.' },
    ],
  },
  {
    id: 'daily-zh-shop',
    symbol: '✨ Mua sắm',
    name: 'Làm đẹp, Trà sữa & Ăn uống sành điệu',
    tagline: '4 câu cực thực tế khi shopping và đi cafe cho Vi',
    tipVi: 'Chú ý bật hơi ở 拍 (pāi), 透 (tòu), 推 (tuī) và biến điệu thanh 3 liền nhau ở 口红 (kǒuhóng) / 好用 (hǎoyòng).',
    phrases: [
      { hanzi: '请问这款防晒霜清爽吗？适合日常通勤吗？', pinyin: 'Qǐngwèn zhè kuǎn fángshàishuāng qīngshuǎng ma? Shìhé rìcháng tōngqín ma?', vi: 'Cho hỏi kem chống nắng này có mỏng nhẹ không? Hợp dùng đi làm hàng ngày không?' },
      { hanzi: '老板，这个颜色很显白，我想先试一下。', pinyin: 'Lǎobǎn, zhège yánsè hěn xiǎnbái, wǒ xiǎng xiān shì yíxià.', vi: 'Chủ quán ơi, màu này tôn da lắm, mình muốn thử trước một chút.' },
      { hanzi: '帮我做少冰三分糖，加一份椰果谢谢！', pinyin: 'Bāng wǒ zuò shǎobīng sānfēntáng, jiā yí fèn yēguǒ xièxie!', vi: 'Làm giúp mình ít đá 30% đường, thêm một phần thạch dừa nhé, cảm ơn!' },
      { hanzi: '你们这边支持扫码支付或者刷卡吗？', pinyin: 'Nǐmen zhèbiān zhīchí sǎomǎ zhīfù huòzhě shuākǎ ma?', vi: 'Bên mình có hỗ trợ quét mã thanh toán hay quẹt thẻ không ạ?' },
    ],
  },
  {
    id: 'daily-zh-office',
    symbol: '✨ Công sở',
    name: 'Họp nhóm & Phối hợp công việc khéo',
    tagline: '4 câu chuyên nghiệp, nhẹ nhàng nhưng rõ ràng ý',
    tipVi: 'Tách nhịp rõ giữa các vế câu: 先… (nghỉ nhẹ) 再… để người nghe dễ theo dõi.',
    phrases: [
      { hanzi: '辛苦大家了，我们先把最紧急的部分确认好。', pinyin: 'Xīnkǔ dàjiā le, wǒmen xiān bǎ zuì jǐnjí de bùfen quèrèn hǎo.', vi: 'Mọi người vất vả rồi, mình chốt xong phần gấp nhất trước nhé.' },
      { hanzi: '我把整理好的资料发群里了，有空麻烦看一下。', pinyin: 'Wǒ bǎ zhěnglǐ hǎo de zīliào fā qún lǐ le, yǒukòng máfan kàn yíxià.', vi: 'Mình gửi tài liệu đã tổng hợp vào nhóm rồi, lúc rảnh nhờ mọi người xem giúp.' },
      { hanzi: '这个想法挺不错的，我们可以在预算内试试看。', pinyin: 'Zhège xiǎngfǎ tǐng búcuò de, wǒmen kěyǐ zài yùsuàn nèi shìshì kàn.', vi: 'Ý tưởng này khá hay đấy, tụi mình có thể thử trong phạm vi ngân sách.' },
      { hanzi: '如果有需要调整的地方，随时跟我沟通就行。', pinyin: 'Rúguǒ yǒu xūyào tiáozhěng de dìfang, suíshí gēn wǒ gōutōng jiù xíng.', vi: 'Nếu có chỗ nào cần chỉnh sửa thì cứ nhắn trao đổi với mình bất cứ lúc nào.' },
    ],
  },
  {
    id: 'daily-zh-hsk',
    symbol: '✨ Quan điểm',
    name: 'Du lịch tàu cao tốc & Giao tiếp HSK 4–6',
    tagline: '4 câu sắc sảo giúp bật khẩu ngữ tự tin hơn hẳn',
    tipVi: 'Nhấn mạnh các liên từ 不仅…而且, 既然…就 để tạo ngữ điệu cao thấp tự nhiên chuẩn HSKK.',
    phrases: [
      { hanzi: '坐高铁又快又准时，比坐飞机方便多了。', pinyin: 'Zuò gāotiě yòu kuài yòu zhǔnshí, bǐ zuò fēijī fāngbiàn duō le.', vi: 'Đi tàu cao tốc vừa nhanh vừa đúng giờ, tiện hơn đi máy bay nhiều luôn.' },
      { hanzi: '不管去哪个城市旅行，我都喜欢先逛当地的早市。', pinyin: 'Bùguǎn qù nǎge chéngshì lǚxíng, wǒ dōu xǐhuan xiān guàng dāngdì de zǎoshì.', vi: 'Dù đi du lịch thành phố nào, mình cũng thích ghé chợ sáng địa phương đầu tiên.' },
      { hanzi: '只要愿意每天开口说五分钟，进步就会特别明显。', pinyin: 'Zhǐyào yuànyì měitiān kāikǒu shuō wǔ fēnzhōng, jìnbù jiù huì tèbié míngxiǎn.', vi: 'Chỉ cần chịu khó mở miệng nói 5 phút mỗi ngày là tiến bộ thấy rõ ngay.' },
      { hanzi: '比起追求完美，养成轻松坚持的习惯更重要。', pinyin: 'Bǐqǐ zhuīqiú wánměi, yǎngchéng qīngsōng jiānchí de xíguàn gèng zhòngyào.', vi: 'So với việc cầu toàn, xây dựng thói quen kiên trì nhẹ nhàng quan trọng hơn nhiều.' },
    ],
  },
];

// ==================== 3. +13 NEW 2-VOICE DIALOGUE EPISODES (EN +6, ZH +4, RU +3) ====================
export const EXTRA_EN_EPISODES = [
  {
    id: 'ep-en-9',
    icon: '🚗',
    title: 'Showroom VIP Test Drive',
    subtitle: 'Dẫn khách VIP lái thử xe điện và chốt cảm giác lái cực mượt',
    level: 'B2',
    ambience: 'cafe',
    accent: 'emerald',
    speakers: SPEAKERS.en,
    dialogue: [
      { speaker: 'A', text: 'Welcome in! Are you ready to take the new electric SUV out for a spin?', phonetic: '/ˈwel.kəm ɪn · ɑːr juː ˈred.i tə teɪk ðə nuː ɪˈlek.trɪk ɛs-juː-ˈviː aʊt fɚ ə spɪn/', vi: 'Chào mừng anh! Sẵn sàng lái thử mẫu SUV điện mới một vòng chưa ạ?' },
      { speaker: 'B', text: 'Absolutely. I am especially curious about how quiet the cabin feels at highway speed.', phonetic: '/ˌæb.səˈluːt.li · aɪ æm ɪˈspeʃ.əl.i ˈkjʊr.i.əs əˈbaʊt haʊ ˈkwaɪ.ət ðə ˈkæb.ɪn fiːlz æt ˈhaɪ.weɪ spiːd/', vi: 'Chắc chắn rồi. Tôi đặc biệt tò mò xem khoang lái êm đến mức nào khi chạy cao tốc.' },
      { speaker: 'A', text: 'Try accelerating smoothly right after this turn — notice there is zero engine vibration.', phonetic: '/traɪ ækˈsel.ɚ.eɪ.t̬ɪŋ ˈsmuːð.li raɪt ˈæf.tɚ ðɪs tɝːn · ˈnoʊ.t̬ɪs ðer ɪz ˈzɪr.oʊ ˈen.dʒɪn vaɪˈbreɪ.ʃən/', vi: 'Anh thử tăng tốc nhẹ ngay sau khúc cua này nhé — hoàn toàn không có độ rung động cơ luôn.' },
      { speaker: 'B', text: 'Wow, that is impressively smooth. My family is going to love this ride.', phonetic: '/waʊ ðæt ɪz ɪmˈpres.ɪv.li smuːð · maɪ ˈfæm.ə.li ɪz ˈɡʌn.ə lʌv ðɪs raɪd/', vi: 'Ồ, êm bất ngờ luôn. Gia đình tôi chắc chắn sẽ mê chiếc xe này.' },
    ],
    chunks: [
      { phrase: 'Take it out for a spin.', phonetic: '/teɪk ɪt aʊt fɚ ə spɪn/', vi: 'Lái thử một vòng.', tip: 'Thành ngữ Mỹ siêu tự nhiên thay cho "test drive it".' },
      { phrase: 'Zero engine vibration.', phonetic: '/ˈzɪr.oʊ ˈen.dʒɪn vaɪˈbreɪ.ʃən/', vi: 'Hoàn toàn không rung lắc động cơ.', tip: 'Nhấn chắc "ZERO" và "viBRAtion".' },
      { phrase: 'That is impressively smooth.', phonetic: '/ðæt ɪz ɪmˈpres.ɪv.li smuːð/', vi: 'Êm ái một cách ấn tượng thật đấy.', tip: 'Giữ rõ âm /ð/ ở cuối "smooth".' },
    ],
    roleplay: {
      coachPrompt: 'Are you ready to take the new electric SUV out for a spin?',
      coachPhonetic: '/ɑːr juː ˈred.i tə teɪk ðə nuː ɪˈlek.trɪk ɛs-juː-ˈviː aʊt fɚ ə spɪn/',
      coachVi: 'Anh sẵn sàng lái thử mẫu SUV điện mới một vòng chưa?',
      targetReply: 'Absolutely. I am curious how quiet the cabin feels at highway speed.',
      targetPhonetic: '/ˌæb.səˈluːt.li · aɪ æm ˈkjʊr.i.əs haʊ ˈkwaɪ.ət ðə ˈkæb.ɪn fiːlz æt ˈhaɪ.weɪ spiːd/',
      targetVi: 'Chắc chắn rồi. Tôi tò mò khoang lái êm thế nào trên cao tốc.',
      hintVi: 'Gợi ý: "Absolutely. I am curious how quiet..."',
    },
    shadowing: {
      text: 'Wow, that is impressively smooth. My family is going to love this ride.',
      phonetic: '/waʊ ðæt ɪz ɪmˈpres.ɪv.li smuːð · maɪ ˈfæm.ə.li ɪz ˈɡʌn.ə lʌv ðɪs raɪd/',
      vi: 'Ồ, êm ấn tượng thật sự. Gia đình tôi sẽ thích chiếc xe này lắm.',
      focus: 'Đọc mượt "going to" → "gonna" · Rõ /d/ cuối "ride"',
    },
  },
  {
    id: 'ep-en-10',
    icon: '📱',
    title: 'Quick Remote Standup',
    subtitle: 'Cập nhật tiến độ công việc ngắn gọn trong cuộc họp Zoom 10 phút',
    level: 'B1–B2',
    ambience: 'meeting',
    accent: 'sky',
    speakers: SPEAKERS.en,
    dialogue: [
      { speaker: 'A', text: 'Hey everyone, quick check-in — any blockers slowing your sprint down today?', phonetic: '/heɪ ˈev.ri.wʌn kwɪk tʃek ɪn · ˈen.i ˈblɑː.kɚz ˈsloʊ.ɪŋ jʊr sprɪnt daʊn təˈdeɪ/', vi: 'Chào mọi người, họp nhanh chút — hôm nay có vướng mắc nào làm chậm tiến độ không?' },
      { speaker: 'B', text: 'We are mostly on track. I just need a quick approval on the Q4 budget slide.', phonetic: '/wɪr ˈmoʊst.li ɑːn træk · aɪ dʒʌst niːd ə kwɪk əˈpruː.vəl ɑːn ðə kjuː fɔːr ˈbʌdʒ.ɪt slaɪd/', vi: 'Tụi mình gần như đúng tiến độ. Tôi chỉ cần duyệt nhanh slide ngân sách Q4 thôi.' },
      { speaker: 'A', text: 'Got it, I will review it right after this call and leave notes in the doc.', phonetic: '/ˈɡɑːt̬.ɪt aɪl rɪˈvjuː ɪt raɪt ˈæf.tɚ ðɪs kɔːl ænd liːv noʊts ɪn ðə dɑːk/', vi: 'Ok luôn, tôi xem ngay sau cuộc họp này rồi ghi chú thẳng vào file nhé.' },
      { speaker: 'B', text: 'Awesome, appreciate the fast turnaround! Talk later this afternoon.', phonetic: '/ˈɔː.səm əˈpriː.ʃi.eɪt ðə fæst ˈtɝːn.ə.raʊnd · tɔːk ˈleɪ.t̬ɚ ðɪs ˌæf.tɚˈnuːn/', vi: 'Tuyệt vời, cảm ơn đã phản hồi siêu nhanh! Chiều nay trao đổi tiếp nhé.' },
    ],
    chunks: [
      { phrase: 'We are mostly on track.', phonetic: '/wɪr ˈmoʊst.li ɑːn træk/', vi: 'Tụi mình cơ bản đang đúng tiến độ.', tip: 'Đọc nối "mostly-on-track", giọng tự tin.' },
      { phrase: 'Appreciate the fast turnaround.', phonetic: '/əˈpriː.ʃi.eɪt ðə fæst ˈtɝːn.ə.raʊnd/', vi: 'Cảm ơn vì đã xử lý nhanh gọn.', tip: 'Cụm cực chuyên nghiệp trong email & Zoom Mỹ.' },
      { phrase: 'Any blockers slowing you down?', phonetic: '/ˈen.i ˈblɑː.kɚz ˈsloʊ.ɪŋ juː daʊn/', vi: 'Có vướng mắc gì làm chậm bạn không?', tip: 'Nhấn mạnh "BLOCKers".' },
    ],
    roleplay: {
      coachPrompt: 'Quick check-in — any blockers slowing your sprint down today?',
      coachPhonetic: '/kwɪk tʃek ɪn · ˈen.i ˈblɑː.kɚz ˈsloʊ.ɪŋ jʊr sprɪnt daʊn təˈdeɪ/',
      coachVi: 'Họp nhanh nào — hôm nay có vướng mắc nào làm chậm tiến độ không?',
      targetReply: 'We are mostly on track. I just need a quick approval on the budget slide.',
      targetPhonetic: '/wɪr ˈmoʊst.li ɑːn træk · aɪ dʒʌst niːd ə kwɪk əˈpruː.vəl ɑːn ðə ˈbʌdʒ.ɪt slaɪd/',
      targetVi: 'Cơ bản đúng tiến độ rồi. Tôi chỉ cần duyệt nhanh slide ngân sách thôi.',
      hintVi: 'Gợi ý: "We are mostly on track. I just need..."',
    },
    shadowing: {
      text: 'Awesome, appreciate the fast turnaround! Talk later this afternoon.',
      phonetic: '/ˈɔː.səm əˈpriː.ʃi.eɪt ðə fæst ˈtɝːn.ə.raʊnd · tɔːk ˈleɪ.t̬ɚ ðɪs ˌæf.tɚˈnuːn/',
      vi: 'Tuyệt vời, cảm ơn vì phản hồi nhanh! Chiều nay nói chuyện tiếp nhé.',
      focus: 'Flap-T trong "later" · Nhấn "TURN-around"',
    },
  },
  {
    id: 'ep-en-11',
    icon: '🏋️',
    title: 'Energy & Focus Routine',
    subtitle: 'Chia sẻ bí quyết giữ đầu óc tỉnh táo cả ngày bận rộn',
    level: 'B1–B2',
    ambience: 'cafe',
    accent: 'teal',
    speakers: SPEAKERS.en,
    dialogue: [
      { speaker: 'A', text: 'How do you stay sharp during back-to-back meetings all afternoon?', phonetic: '/haʊ də juː steɪ ʃɑːrp ˈdʊr.ɪŋ bæk tə bæk ˈmiː.t̬ɪŋz ɔːl ˌæf.tɚˈnuːn/', vi: 'Làm sao bạn giữ đầu óc tỉnh táo suốt loạt cuộc họp liên miên buổi chiều vậy?' },
      { speaker: 'B', text: 'I block fifteen minutes for a short walk and skip the second cup of coffee.', phonetic: '/aɪ blɑːk ˌfɪfˈtiːn ˈmɪn.ɪts fɚ ə ʃɔːrt wɔːk ænd skɪp ðə ˈsek.ənd kʌp əv ˈkɑː.fi/', vi: 'Tôi dành riêng 15 phút đi bộ ngắn và bỏ cữ cà phê thứ hai.' },
      { speaker: 'A', text: 'Smart move! Afternoon caffeine always wrecks my sleep at night.', phonetic: '/smɑːrt muːv · ˌæf.tɚˈnuːn kæˈfiːn ˈɔːl.weɪz reks maɪ sliːp æt naɪt/', vi: 'Thông minh đấy! Uống cà phê chiều luôn làm tôi mất ngủ buổi tối.' },
      { speaker: 'B', text: 'Same here. A quick reset beats pushing through tired every single time.', phonetic: '/seɪm hɪr · ə kwɪk ˈriː.set biːts ˈpʊʃ.ɪŋ θruː taɪrd ˈev.ri ˈsɪŋ.ɡəl taɪm/', vi: 'Tôi cũng vậy. Nghỉ reset nhanh luôn hiệu quả hơn cố gồng lúc mệt.' },
    ],
    chunks: [
      { phrase: 'Back-to-back meetings all afternoon.', phonetic: '/bæk tə bæk ˈmiː.t̬ɪŋz ɔːl ˌæf.tɚˈnuːn/', vi: 'Họp nối tiếp nhau kín cả buổi chiều.', tip: 'Đọc nối "back-tə-back" nhanh gọn.' },
      { phrase: 'A quick reset beats pushing through tired.', phonetic: '/ə kwɪk ˈriː.set biːts ˈpʊʃ.ɪŋ θruː taɪrd/', vi: 'Reset nhanh luôn ăn đứt việc cố gồng khi mệt.', tip: 'Rõ âm /θ/ trong "through".' },
      { phrase: 'Smart move, I should try that.', phonetic: '/smɑːrt muːv aɪ ʃʊd traɪ ðæt/', vi: 'Nước đi thông minh đấy, tôi cũng nên thử.', tip: 'Câu khen cực tự nhiên của người Mỹ.' },
    ],
    roleplay: {
      coachPrompt: 'How do you stay sharp during back-to-back meetings?',
      coachPhonetic: '/haʊ də juː steɪ ʃɑːrp ˈdʊr.ɪŋ bæk tə bæk ˈmiː.t̬ɪŋz/',
      coachVi: 'Làm sao anh giữ tỉnh táo khi họp liên tục cả ngày?',
      targetReply: 'I take a short walk and skip the second cup of coffee.',
      targetPhonetic: '/aɪ teɪk ə ʃɔːrt wɔːk ænd skɪp ðə ˈsek.ənd kʌp əv ˈkɑː.fi/',
      targetVi: 'Tôi đi bộ ngắn và bỏ ly cà phê thứ hai.',
      hintVi: 'Gợi ý: "I take a short walk and skip..."',
    },
    shadowing: {
      text: 'Same here. A quick reset beats pushing through tired every single time.',
      phonetic: '/seɪm hɪr · ə kwɪk ˈriː.set biːts ˈpʊʃ.ɪŋ θruː taɪrd ˈev.ri ˈsɪŋ.ɡəl taɪm/',
      vi: 'Tôi cũng thế. Nghỉ reset nhanh luôn tốt hơn cố gắng gồng khi đã mệt.',
      focus: 'Nhấn mạnh "RE-set" & "BEATS" · Rõ /θ/ trong "through"',
    },
  },
  {
    id: 'ep-en-12',
    icon: '💼',
    title: 'Partner Terms Negotiation',
    subtitle: 'Đàm phán điều khoản win-win đầy bản lĩnh với đối tác lớn',
    level: 'C1',
    ambience: 'meeting',
    accent: 'indigo',
    speakers: SPEAKERS.en,
    dialogue: [
      { speaker: 'A', text: 'If we commit to higher volume, what kind of exclusivity can you offer?', phonetic: '/ɪf wiː kəˈmɪt tə ˈhaɪ.ɚ ˈvɑːl.juːm wʌt kaɪnd əv ˌek.skluːˈsɪv.ə.t̬i kæn juː ˈɔː.fɚ/', vi: 'Nếu bên tôi cam kết sản lượng lớn hơn, bên anh có thể trao quyền độc quyền thế nào?' },
      { speaker: 'B', text: 'Let us meet halfway — six months regional exclusivity tied to clear quarterly milestones.', phonetic: '/lets miːt hæfˈweɪ · sɪks mʌnθs ˈriː.dʒən.əl ˌek.skluːˈsɪv.ə.t̬i taɪd tə klɪr ˈkwɔːr.t̬ɚ.li ˈmaɪl.stoʊnz/', vi: 'Mình gặp nhau ở giữa nhé — độc quyền khu vực 6 tháng gắn với các mốc quý rõ ràng.' },
      { speaker: 'A', text: 'That feels balanced for both sides. Can we include co-marketing support?', phonetic: '/ðæt fiːlz ˈbæl.ənst fɚ boʊθ saɪdz · kæn wiː ɪnˈkluːd koʊ ˈmɑːr.kə.t̬ɪŋ səˈpɔːrt/', vi: 'Điều đó khá cân bằng cho cả hai bên. Mình có thể kèm hỗ trợ đồng marketing không?' },
      { speaker: 'B', text: 'Deal, as long as we share campaign performance data every two weeks.', phonetic: '/diːl æz lɔːŋ æz wiː ʃer kæmˈpeɪn pɚˈfɔːr.məns ˈdeɪ.t̬ə ˈev.ri tuː wiːks/', vi: 'Chốt luôn, miễn là hai bên chia sẻ số liệu hiệu quả chiến dịch mỗi 2 tuần.' },
    ],
    chunks: [
      { phrase: 'Let us meet halfway on the terms.', phonetic: '/lets miːt hæfˈweɪ ɑːn ðə tɝːmz/', vi: 'Hãy nhượng bộ gặp nhau ở giữa về điều khoản.', tip: 'Nhấn mạnh "HALF-way".' },
      { phrase: 'Tied to clear quarterly milestones.', phonetic: '/taɪd tə klɪr ˈkwɔːr.t̬ɚ.li ˈmaɪl.stoʊnz/', vi: 'Gắn liền với các cột mốc hàng quý rõ ràng.', tip: 'Rõ /d/ cuối "tied" và /z/ cuối "milestones".' },
      { phrase: 'That feels balanced for both sides.', phonetic: '/ðæt fiːlz ˈbæl.ənst fɚ boʊθ saɪdz/', vi: 'Nghe cân bằng cho cả hai bên.', tip: 'Rõ âm /θ/ trong "both" và /dz/ trong "sides".' },
    ],
    roleplay: {
      coachPrompt: 'If we commit to higher volume, what exclusivity can you offer?',
      coachPhonetic: '/ɪf wiː kəˈmɪt tə ˈhaɪ.ɚ ˈvɑːl.juːm wʌt ˌek.skluːˈsɪv.ə.t̬i kæn juː ˈɔː.fɚ/',
      coachVi: 'Nếu bên tôi cam kết sản lượng cao hơn, anh đề xuất gì?',
      targetReply: 'Let us meet halfway — six months exclusivity tied to clear milestones.',
      targetPhonetic: '/lets miːt hæfˈweɪ · sɪks mʌnθs ˌek.skluːˈsɪv.ə.t̬i taɪd tə klɪr ˈmaɪl.stoʊnz/',
      targetVi: 'Mình gặp nhau ở giữa nhé — độc quyền 6 tháng gắn với cột mốc rõ ràng.',
      hintVi: 'Gợi ý: "Let us meet halfway — six months..."',
    },
    shadowing: {
      text: 'Deal, as long as we share campaign performance data every two weeks.',
      phonetic: '/diːl æz lɔːŋ æz wiː ʃer kæmˈpeɪn pɚˈfɔːr.məns ˈdeɪ.t̬ə ˈev.ri tuː wiːks/',
      vi: 'Chốt nhé, miễn là hai bên chia sẻ số liệu chiến dịch mỗi hai tuần.',
      focus: 'Nối "as-long-as" · Flap-T Mỹ trong "data"',
    },
  },
  {
    id: 'ep-en-13',
    icon: '🛫',
    title: 'Business Trip Upgrade',
    subtitle: 'Xử lý đổi chuyến bay và nâng hạng phòng cực khéo léo',
    level: 'B2',
    ambience: 'airport',
    accent: 'amber',
    speakers: SPEAKERS.en,
    dialogue: [
      { speaker: 'A', text: 'Hi, I have a tight connection in Tokyo. Is there any earlier flight available?', phonetic: '/haɪ aɪ hæv ə taɪt kəˈnek.ʃən ɪn ˈtoʊ.ki.oʊ · ɪz ðer ˈen.i ˈɝː.li.ɚ flaɪt əˈveɪ.lə.bəl/', vi: 'Chào bạn, tôi có chặng nối chuyến gấp ở Tokyo. Có chuyến nào sớm hơn không ạ?' },
      { speaker: 'B', text: 'Let me check — lucky you, there is one seat left leaving in fifty minutes.', phonetic: '/ˈlem.i tʃek · ˈlʌk.i juː ðer ɪz wʌn siːt left ˈliː.vɪŋ ɪn ˈfɪf.ti ˈmɪn.ɪts/', vi: 'Để tôi kiểm tra nhé — may quá, còn đúng 1 ghế cất cánh sau 50 phút nữa.' },
      { speaker: 'A', text: 'Oh, you are a lifesaver! Can my checked bag make it onto that flight too?', phonetic: '/oʊ jʊr ə ˈlaɪfˌseɪ.vɚ · kæn maɪ tʃekt bæɡ meɪk ɪt ˈɑːn.tuː ðæt flaɪt tuː/', vi: 'Ồ, bạn đúng là cứu tinh! Hành lý ký gửi của tôi có kịp sang chuyến đó không?' },
      { speaker: 'B', text: 'Yes, I am tagging it priority right now. Head straight to Gate Twelve.', phonetic: '/jes aɪm ˈtæɡ.ɪŋ ɪt praɪˈɔːr.ə.t̬i raɪt naʊ · hed streɪt tə ɡeɪt twelv/', vi: 'Kịp nhé, tôi đang dán nhãn ưu tiên ngay đây. Anh đi thẳng ra cửa 12 nhé.' },
    ],
    chunks: [
      { phrase: 'I have a tight connection.', phonetic: '/aɪ hæv ə taɪt kəˈnek.ʃən/', vi: 'Tôi có chặng nối chuyến rất gấp.', tip: 'Đọc rõ /t/ trong "tight".' },
      { phrase: 'You are a lifesaver!', phonetic: '/jʊr ə ˈlaɪfˌseɪ.vɚ/', vi: 'Bạn đúng là cứu tinh của tôi!', tip: 'Nhấn cao giọng biết ơn, cực thân thiện.' },
      { phrase: 'Head straight to Gate Twelve.', phonetic: '/hed streɪt tə ɡeɪt twelv/', vi: 'Đi thẳng ra cửa số 12 nhé.', tip: 'Rõ cụm âm /str/ trong "straight".' },
    ],
    roleplay: {
      coachPrompt: 'Lucky you, there is one earlier seat leaving in fifty minutes!',
      coachPhonetic: '/ˈlʌk.i juː ðer ɪz wʌn ˈɝː.li.ɚ siːt ˈliː.vɪŋ ɪn ˈfɪf.ti ˈmɪn.ɪts/',
      coachVi: 'May quá, còn đúng 1 ghế bay sớm sau 50 phút nữa!',
      targetReply: 'You are a lifesaver! Can my checked bag make it onto that flight too?',
      targetPhonetic: '/jʊr ə ˈlaɪfˌseɪ.vɚ · kæn maɪ tʃekt bæɡ meɪk ɪt ˈɑːn.tuː ðæt flaɪt tuː/',
      targetVi: 'Bạn đúng là cứu tinh! Hành lý ký gửi của tôi có kịp lên chuyến đó không?',
      hintVi: 'Gợi ý: "You are a lifesaver! Can my checked bag..."',
    },
    shadowing: {
      text: 'Yes, I am tagging it priority right now. Head straight to Gate Twelve.',
      phonetic: '/jes aɪm ˈtæɡ.ɪŋ ɪt praɪˈɔːr.ə.t̬i raɪt naʊ · hed streɪt tə ɡeɪt twelv/',
      vi: 'Có chứ, tôi đang dán nhãn ưu tiên ngay đây. Anh đi thẳng ra cửa 12 nhé.',
      focus: 'Flap-T trong "priority" · Nối "tagging-it"',
    },
  },
  {
    id: 'ep-en-14',
    icon: '🥂',
    title: 'Networking at Tech Summit',
    subtitle: 'Kết nối tự nhiên và hẹn gặp tiếp với nhà đầu tư quốc tế',
    level: 'B2–C1',
    ambience: 'cafe',
    accent: 'violet',
    speakers: SPEAKERS.en,
    dialogue: [
      { speaker: 'A', text: 'What has been the highlight of the summit for you so far?', phonetic: '/wʌt hæz bɪn ðə ˈhaɪ.laɪt əv ðə ˈsʌm.ɪt fɚ juː soʊ fɑːr/', vi: 'Điểm nhấn ấn tượng nhất của hội nghị với bạn tới lúc này là gì?' },
      { speaker: 'B', text: 'Definitely the panel on battery innovation — tons of practical insights.', phonetic: '/ˈdef.ə.nət.li ðə ˈpæn.əl ɑːn ˈbæt̬.ɚ.i ˌɪn.əˈveɪ.ʃən · tʌnz əv ˈpræk.tɪ.kəl ˈɪn.saɪts/', vi: 'Chắc chắn là phiên thảo luận về công nghệ pin — nhiều góc nhìn cực thực tế.' },
      { speaker: 'A', text: 'Agreed! Would love to stay connected and swap notes after the event.', phonetic: '/əˈɡriːd · wʊd lʌv tə steɪ kəˈnek.tɪd ænd swɑːp noʊts ˈæf.tɚ ði ɪˈvent/', vi: 'Đồng ý! Rất mong giữ liên lạc để trao đổi thêm ghi chép sau sự kiện.' },
      { speaker: 'B', text: 'For sure — let us connect on LinkedIn right now before the next session starts.', phonetic: '/fɚ ʃʊr · lets kəˈnekt ɑːn lɪŋktˈɪn raɪt naʊ bɪˈfɔːr ðə nekst ˈseʃ.ən stɑːrts/', vi: 'Chắc chắn rồi — kết nối LinkedIn ngay bây giờ trước khi phiên sau bắt đầu nhé.' },
    ],
    chunks: [
      { phrase: 'What has been the highlight so far?', phonetic: '/wʌt hæz bɪn ðə ˈhaɪ.laɪt soʊ fɑːr/', vi: 'Điểm nhấn ấn tượng nhất tới giờ là gì?', tip: 'Câu mở lời cực đẳng cấp tại hội thảo quốc tế.' },
      { phrase: 'Tons of practical insights.', phonetic: '/tʌnz əv ˈpræk.tɪ.kəl ˈɪn.saɪts/', vi: 'Rất nhiều góc nhìn thực tế đắt giá.', tip: 'Nối "tons-of", rõ /ts/ cuối "insights".' },
      { phrase: 'Let us stay connected and swap notes.', phonetic: '/lets steɪ kəˈnek.tɪd ænd swɑːp noʊts/', vi: 'Giữ liên lạc và trao đổi thêm nhé.', tip: 'Tự nhiên hơn hẳn "give me your phone number".' },
    ],
    roleplay: {
      coachPrompt: 'Would love to stay connected and swap notes after the event!',
      coachPhonetic: '/wʊd lʌv tə steɪ kəˈnek.tɪd ænd swɑːp noʊts ˈæf.tɚ ði ɪˈvent/',
      coachVi: 'Rất mong giữ liên lạc để trao đổi thêm sau sự kiện!',
      targetReply: 'For sure — let us connect on LinkedIn right now before the next session.',
      targetPhonetic: '/fɚ ʃʊr · lets kəˈnekt ɑːn lɪŋktˈɪn raɪt naʊ bɪˈfɔːr ðə nekst ˈseʃ.ən/',
      targetVi: 'Chắc chắn rồi — mình kết nối LinkedIn ngay trước phiên tiếp theo nhé.',
      hintVi: 'Gợi ý: "For sure — let us connect..."',
    },
    shadowing: {
      text: 'Definitely the panel on battery innovation — tons of practical insights.',
      phonetic: '/ˈdef.ə.nət.li ðə ˈpæn.əl ɑːn ˈbæt̬.ɚ.i ˌɪn.əˈveɪ.ʃən · tʌnz əv ˈpræk.tɪ.kəl ˈɪn.saɪts/',
      vi: 'Chắc chắn là phiên thảo luận về đổi mới công nghệ pin — rất nhiều góc nhìn thực tế.',
      focus: 'Flap-T Mỹ ở "battery" · Nối "tons-of"',
    },
  },
];

export const EXTRA_ZH_EPISODES = [
  {
    id: 'ep-zh-7',
    icon: '💄',
    title: 'Chăm Sóc Da & Mỹ Phẩm',
    subtitle: 'Tư vấn skincare, hỏi thành phần dịu nhẹ và chọn màu son cho Vi',
    level: 'HSK 3–4',
    ambience: 'cafe',
    accent: 'rose',
    speakers: SPEAKERS.zh,
    dialogue: [
      { speaker: 'A', text: '欢迎光临！请问您今天想找什么样的护肤品？', phonetic: 'Huānyíng guānglín! Qǐngwèn nín jīntiān xiǎng zhǎo shénme yàng de hùfūpǐn?', vi: 'Chào chị! Hôm nay chị muốn tìm dòng sản phẩm dưỡng da như thế nào ạ?' },
      { speaker: 'B', text: '我的皮肤比较敏感，想找一款清爽保湿的面霜。', phonetic: 'Wǒ de pífū bǐjiào mǐngǎn, xiǎng zhǎo yì kuǎn qīngshuǎng bǎoshī de miànshuāng.', vi: 'Da mình hơi nhạy cảm, muốn tìm một loại kem dưỡng ẩm mỏng nhẹ.' },
      { speaker: 'A', text: '那这款特别适合您，不含酒精，早晚都能用。', phonetic: 'Nà zhè kuǎn tèbié shìhé nín, bù hán jiǔjīng, zǎowǎn dōu néng yòng.', vi: 'Vậy dòng này hợp chị lắm, không chứa cồn, dùng sáng tối đều được.' },
      { speaker: 'B', text: '太好了，那我先拿一瓶试试看效果吧！', phonetic: 'Tài hǎo le, nà wǒ xiān ná yì píng shìshì kàn xiàoguǒ ba!', vi: 'Hay quá, vậy mình lấy trước một lọ dùng thử xem hiệu quả nhé!' },
    ],
    chunks: [
      { phrase: '皮肤比较敏感', phonetic: 'pífū bǐjiào mǐngǎn', vi: 'Da hơi nhạy cảm.', tip: 'Chú ý hai thanh 3 liền nhau: 敏感 (mǐngǎn).' },
      { phrase: '清爽保湿的面霜', phonetic: 'qīngshuǎng bǎoshī de miànshuāng', vi: 'Kem dưỡng ẩm mỏng nhẹ.', tip: 'Rõ âm cong lưỡi sh ở 爽 và 湿.' },
      { phrase: '先拿一瓶试试看', phonetic: 'xiān ná yì píng shìshì kàn', vi: 'Lấy trước một chai dùng thử xem sao.', tip: 'Biến điệu 一 → yì trước thanh 2 píng.' },
    ],
    roleplay: {
      coachPrompt: '请问您今天想找什么样的护肤品？',
      coachPhonetic: 'Qǐngwèn nín jīntiān xiǎng zhǎo shénme yàng de hùfūpǐn?',
      coachVi: 'Hôm nay chị muốn tìm loại mỹ phẩm dưỡng da nào ạ?',
      targetReply: '我的皮肤比较敏感，想找一款清爽保湿的面霜。',
      targetPhonetic: 'Wǒ de pífū bǐjiào mǐngǎn, xiǎng zhǎo yì kuǎn qīngshuǎng bǎoshī de miànshuāng.',
      targetVi: 'Da mình hơi nhạy cảm, muốn tìm kem dưỡng ẩm mỏng nhẹ.',
      hintVi: 'Gợi ý: "我的皮肤比较敏感，想找..."',
    },
    shadowing: {
      text: '我的皮肤比较敏感，想找一款清爽保湿的面霜。',
      phonetic: 'Wǒ de pífū bǐjiào mǐngǎn, xiǎng zhǎo yì kuǎn qīngshuǎng bǎoshī de miànshuāng.',
      vi: 'Da mình hơi nhạy cảm, muốn tìm một loại kem dưỡng ẩm mỏng nhẹ.',
      focus: 'Ngắt nhịp sau 敏感 · Giữ chắc 4 thanh điệu ở 面霜',
    },
  },
  {
    id: 'ep-zh-8',
    icon: '🚄',
    title: 'Tàu Cao Tốc & Đổi Chuyến',
    subtitle: 'Mua vé, tìm cửa soát vé và đổi giờ tàu cực nhanh gọn',
    level: 'HSK 4',
    ambience: 'airport',
    accent: 'sky',
    speakers: SPEAKERS.zh,
    dialogue: [
      { speaker: 'A', text: '您好！请问下午三点去杭州的高铁还有票吗？', phonetic: 'Nín hǎo! Qǐngwèn xiàwǔ sān diǎn qù Hángzhōu de gāotiě hái yǒu piào ma?', vi: 'Xin chào! Cho hỏi chuyến tàu cao tốc đi Hàng Châu lúc 3 giờ chiều còn vé không ạ?' },
      { speaker: 'B', text: '二等座刚好还剩两张，需要靠窗的吗？', phonetic: 'Èrděngzuò gānghǎo hái shèng liǎng zhāng, xūyào kàochuāng de ma?', vi: 'Hạng phổ thông vừa hay còn 2 vé, chị có cần ghế cạnh cửa sổ không?' },
      { speaker: 'A', text: '太幸运了！请问我在哪个检票口进站？', phonetic: 'Tài xìngyùn le! Qǐngwèn wǒ zài nǎge jiǎnpiàokǒu jìnzhàn?', vi: 'May quá đi! Cho hỏi mình vào ga ở cổng soát vé nào ạ?' },
      { speaker: 'B', text: '从六号检票口进，开车前二十分钟开始检票。', phonetic: 'Cóng liù hào jiǎnpiàokǒu jìn, kāichē qián èrshí fēnzhōng kāishǐ jiǎnpiào.', vi: 'Vào ở cổng số 6, trước giờ tàu chạy 20 phút bắt đầu soát vé ạ.' },
    ],
    chunks: [
      { phrase: '刚好还剩两张', phonetic: 'gānghǎo hái shèng liǎng zhāng', vi: 'Vừa hay vẫn còn 2 vé.', tip: 'Đọc rõ âm cong lưỡi sh ở 剩 (shèng).' },
      { phrase: '在哪个检票口进站？', phonetic: 'zài nǎge jiǎnpiàokǒu jìnzhàn?', vi: 'Vào ga ở cổng soát vé nào?', tip: 'Rõ cụm mặt lưỡi j ở 检 và 进.' },
      { phrase: '开车前二十分钟', phonetic: 'kāichē qián èrshí fēnzhōng', vi: '20 phút trước khi tàu chạy.', tip: 'Thanh 1 cao đều ở 开车 (kāichē).' },
    ],
    roleplay: {
      coachPrompt: '二等座刚好还剩两张，需要靠窗的吗？',
      coachPhonetic: 'Èrděngzuò gānghǎo hái shèng liǎng zhāng, xūyào kàochuāng de ma?',
      coachVi: 'Hạng hai vừa hay còn 2 vé, chị muốn ghế cửa sổ không?',
      targetReply: '太幸运了！我要靠窗的，请问在哪个检票口进站？',
      targetPhonetic: 'Tài xìngyùn le! Wǒ yào kàochuāng de, qǐngwèn zài nǎge jiǎnpiàokǒu jìnzhàn?',
      targetVi: 'May quá! Cho mình ghế cửa sổ, hỏi vào cổng soát vé nào ạ?',
      hintVi: 'Gợi ý: "我要靠窗的，请问在哪个检票口..."',
    },
    shadowing: {
      text: '太幸运了！请问我在哪个检票口进站？',
      phonetic: 'Tài xìngyùn le! Qǐngwèn wǒ zài nǎge jiǎnpiàokǒu jìnzhàn?',
      vi: 'May mắn quá! Cho mình hỏi vào ga ở cổng soát vé nào?',
      focus: 'Lên nhẹ giọng vui ở 太幸运了 · Rõ q ở 请问',
    },
  },
  {
    id: 'ep-zh-9',
    icon: '📱',
    title: 'Mua Hàng Online & Đổi Trả',
    subtitle: 'Nhắn tin và gọi điện xử lý đơn hàng Taobao cực khéo',
    level: 'HSK 4–5',
    ambience: 'cafe',
    accent: 'amber',
    speakers: SPEAKERS.zh,
    dialogue: [
      { speaker: 'A', text: '您好，我昨天收到的包裹好像发错颜色了。', phonetic: 'Nín hǎo, wǒ zuótiān shōudào de bāoguǒ hǎoxiàng fācuò yánsè le.', vi: 'Chào shop, kiện hàng mình nhận hôm qua hình như bị giao nhầm màu rồi.' },
      { speaker: 'B', text: '非常抱歉给您带来不便！麻烦拍一张照片给我确认。', phonetic: 'Fēicháng bàoqiàn gěi nín dàilái búbiàn! Máfan pāi yì zhāng zhàopiàn gěi wǒ quèrèn.', vi: 'Rất xin lỗi vì sự bất tiện này! Nhờ chị chụp 1 tấm ảnh giúp em xác nhận nhé.' },
      { speaker: 'A', text: '我刚发过去了，请问可以免费换货吗？', phonetic: 'Wǒ gāng fā guòqù le, qǐngwèn kěyǐ miǎnfèi huànhuò ma?', vi: 'Mình vừa gửi qua rồi, hỏi có được đổi hàng miễn phí không?' },
      { speaker: 'B', text: '当然可以，今天马上给您补发正确的那款。', phonetic: 'Dāngrán kěyǐ, jīntiān mǎshàng gěi nín bǔfā zhèngquè de nà kuǎn.', vi: 'Tất nhiên được ạ, hôm nay bên em gửi bù ngay mẫu đúng cho chị.' },
    ],
    chunks: [
      { phrase: '好像发错颜色了', phonetic: 'hǎoxiàng fācuò yánsè le', vi: 'Hình như bị giao nhầm màu rồi.', tip: 'Đọc rõ thanh 4 chắc nịch ở 错 (cuò).' },
      { phrase: '可以免费换货吗？', phonetic: 'kěyǐ miǎnfèi huànhuò ma?', vi: 'Có thể đổi hàng miễn phí không?', tip: 'Từ vàng mua hàng online: 换货 (huànhuò).' },
      { phrase: '马上给您补发', phonetic: 'mǎshàng gěi nín bǔfā', vi: 'Gửi bù ngay cho chị.', tip: 'Biến điệu hai thanh 3: 给您 (gěi nín).' },
    ],
    roleplay: {
      coachPrompt: '非常抱歉给您带来不便！您想退款还是换货呢？',
      coachPhonetic: 'Fēicháng bàoqiàn gěi nín dàilái búbiàn! Nín xiǎng tuìkuǎn háishi huànhuò ne?',
      coachVi: 'Rất xin lỗi vì bất tiện này! Chị muốn hoàn tiền hay đổi hàng ạ?',
      targetReply: '我刚发照片了，请问可以免费帮我换货吗？',
      targetPhonetic: 'Wǒ gāng fā zhàopiàn le, qǐngwèn kěyǐ miǎnfèi bāng wǒ huànhuò ma?',
      targetVi: 'Mình vừa gửi ảnh rồi, nhờ shop đổi hàng miễn phí giúp mình nhé?',
      hintVi: 'Gợi ý: "请问可以免费帮我换货吗？"',
    },
    shadowing: {
      text: '我刚发过去了，请问可以免费换货吗？',
      phonetic: 'Wǒ gāng fā guòqù le, qǐngwèn kěyǐ miǎnfèi huànhuò ma?',
      vi: 'Mình vừa gửi qua rồi, cho hỏi có thể đổi hàng miễn phí không?',
      focus: 'Ngắt nhẹ trước 请问 · Bật nhẹ thanh 4 ở 换货',
    },
  },
  {
    id: 'ep-zh-10',
    icon: '🌸',
    title: 'Cân Bằng Công Việc & Gia Đình',
    subtitle: 'Tâm sự sâu sắc bằng tiếng Trung HSK 5–6 thật ấm áp',
    level: 'HSK 5–6',
    ambience: 'cafe',
    accent: 'teal',
    speakers: SPEAKERS.zh,
    dialogue: [
      { speaker: 'A', text: '最近工作这么忙，你怎么还能保持那么好的状态？', phonetic: 'Zuìjìn gōngzuò zhème máng, nǐ zěnme hái néng bǎochí nàme hǎo de zhuàngtài?', vi: 'Dạo này công việc bận thế mà sao chị vẫn giữ được phong độ tốt vậy?' },
      { speaker: 'B', text: '我学会了分清轻重缓急，下班后尽量把时间留给家人。', phonetic: 'Wǒ xuéhuì le fēnqīng qīngzhòng huǎnjí, xiàbān hòu jǐnliàng bǎ shíjiān liú gěi jiārén.', vi: 'Mình học được cách phân biệt việc ưu tiên, tan làm là cố gắng dành thời gian cho gia đình.' },
      { speaker: 'A', text: '这句话说得真好，效率高比单纯加班更重要。', phonetic: 'Zhè jù huà shuō de zhēn hǎo, xiàolǜ gāo bǐ dānchún jiābān gèng zhòngyào.', vi: 'Câu này hay quá, hiệu suất cao quan trọng hơn nhiều so với chỉ làm thêm giờ.' },
      { speaker: 'B', text: '对呀，照顾好自己才能更好地往前走。', phonetic: 'Duì ya, zhàogù hǎo zìjǐ cái néng gèng hǎo de wǎng qián zǒu.', vi: 'Đúng vậy, chăm sóc tốt bản thân mới có thể tiến xa hơn nữa.' },
    ],
    chunks: [
      { phrase: '分清轻重缓急', phonetic: 'fēnqīng qīngzhòng huǎnjí', vi: 'Phân biệt rõ việc nặng nhẹ, gấp hay chưa.', tip: 'Thành ngữ HSK 5–6 cực sang khi nói về quản lý thời gian.' },
      { phrase: '效率高比加班更重要', phonetic: 'xiàolǜ gāo bǐ jiābān gèng zhòngyào', vi: 'Hiệu suất cao quan trọng hơn tăng ca.', tip: 'Rõ âm ü trong 率 (lǜ).' },
      { phrase: '把时间留给家人', phonetic: 'bǎ shíjiān liú gěi jiārén', vi: 'Dành thời gian cho gia đình.', tip: 'Cấu trúc 把 mượt mà, nhấn nhẹ 留给.' },
    ],
    roleplay: {
      coachPrompt: '工作这么忙，你怎么还能保持那么好的状态？',
      coachPhonetic: 'Gōngzuò zhème máng, nǐ zěnme hái néng bǎochí nàme hǎo de zhuàngtài?',
      coachVi: 'Bận rộn thế mà làm sao chị vẫn giữ tinh thần tốt vậy?',
      targetReply: '下班后我会尽量把时间留给家人和自己。',
      targetPhonetic: 'Xiàbān hòu wǒ huì jǐnliàng bǎ shíjiān liú gěi jiārén hé zìjǐ.',
      targetVi: 'Tan làm mình cố gắng dành thời gian cho gia đình và bản thân.',
      hintVi: 'Gợi ý: "下班后我会尽量把时间留给..."',
    },
    shadowing: {
      text: '对呀，照顾好自己才能更好地往前走。',
      phonetic: 'Duì ya, zhàogù hǎo zìjǐ cái néng gèng hǎo de wǎng qián zǒu.',
      vi: 'Đúng vậy, chăm sóc tốt bản thân mới có thể bước tiếp vững vàng hơn.',
      focus: 'Nhịp dịu nhẹ, nhấn chắc 自己 và 往前走',
    },
  },
];

export const EXTRA_RU_EPISODES = [
  {
    id: 'ep-ru-6',
    icon: '🛍️',
    title: 'Mua Quà Trên Phố Arbat',
    subtitle: 'Chọn búp bê Matryoshka và hỏi giá thân thiện bằng tiếng Nga',
    level: 'A2',
    ambience: 'cafe',
    accent: 'rose',
    speakers: SPEAKERS.ru,
    dialogue: [
      { speaker: 'A', text: 'Здравствуйте! Покажите, пожалуйста, вот эту матрёшку.', phonetic: 'Zdrávstvuyte! Pokazhíte, pozháluysta, vot étu matryóshku.', vi: 'Xin chào! Cho tôi xem con búp bê Matryoshka này với ạ.' },
      { speaker: 'B', text: 'Конечно! Это ручная работа из Сергиева Посада.', phonetic: 'Konéchno! Éto ruchnáya rabóta iz Sérgiyeva Posáda.', vi: 'Dĩ nhiên rồi! Đây là hàng thủ công từ Sergiyev Posad đấy.' },
      { speaker: 'A', text: 'Очень красиво! Можно сделать небольшую скидку?', phonetic: 'Óchen krasívo! Mózhno sdélat nebolshúyu skídku?', vi: 'Đẹp quá! Anh/chị giảm giá chút xíu được không ạ?' },
      { speaker: 'B', text: 'Для вас сделаю скидку десять процентов! С удовольствием.', phonetic: 'Dlya vas sdélayu skídku désyat protséntov! S udovólstviyem.', vi: 'Riêng anh/chị tôi giảm 10% nhé! Rất vui lòng.' },
    ],
    chunks: [
      { phrase: 'Покажите, пожалуйста, вот это.', phonetic: 'Pokazhíte, pozháluysta, vot éto.', vi: 'Cho tôi xem món này nhé.', tip: 'Dùng được ở mọi cửa hàng tại Nga.' },
      { phrase: 'Это ручная работа.', phonetic: 'Éto ruchnáya rabóta.', vi: 'Đây là đồ thủ công.', tip: 'Trọng âm rơi vào "ruCHNÁya raBÓta".' },
      { phrase: 'Можно небольшую скидку?', phonetic: 'Mózhno nebolshúyu skídku?', vi: 'Giảm giá chút xíu được không ạ?', tip: 'Giọng mềm mại, lịch sự.' },
    ],
    roleplay: {
      coachPrompt: 'Это ручная работа! Вам нравится?',
      coachPhonetic: 'Éto ruchnáya rabóta! Vam nrávitsya?',
      coachVi: 'Đây là đồ thủ công đó! Bạn có thích không?',
      targetReply: 'Очень красиво! Можно сделать небольшую скидку?',
      targetPhonetic: 'Óchen krasívo! Mózhno sdélat nebolshúyu skídku?',
      targetVi: 'Đẹp lắm! Có thể giảm giá nhẹ chút không ạ?',
      hintVi: 'Gợi ý: "Очень красиво! Можно..."',
    },
    shadowing: {
      text: 'Очень красиво! Можно сделать небольшую скидку?',
      phonetic: 'Óchen krasívo! Mózhno sdélat nebolshúyu skídku?',
      vi: 'Đẹp quá! Có thể giảm giá một chút được không ạ?',
      focus: 'Nhấn chắc trọng âm "краСИво" và "СКИдку"',
    },
  },
  {
    id: 'ep-ru-7',
    icon: '🍽️',
    title: 'Đặt Bàn & Gọi Món Borsch',
    subtitle: 'Trải nghiệm ẩm thực truyền thống Nga thật tự nhiên',
    level: 'A2–B1',
    ambience: 'cafe',
    accent: 'amber',
    speakers: SPEAKERS.ru,
    dialogue: [
      { speaker: 'A', text: 'Добрый вечер! У вас есть свободный столик на двоих?', phonetic: 'Dóbryy vécher! U vas yest svobódnyy stólik na dvoíkh?', vi: 'Chào buổi tối! Quán còn bàn trống cho hai người không ạ?' },
      { speaker: 'B', text: 'Да, проходите к окну! Вот меню.', phonetic: 'Da, prokhodíte k oknú! Vot menyú.', vi: 'Còn ạ, mời anh/chị ra cạnh cửa sổ! Thực đơn đây ạ.' },
      { speaker: 'A', text: 'Нам, пожалуйста, два борща и пельмени со сметаной.', phonetic: 'Nam, pozháluysta, dva borshchá i pelméni so smetánoy.', vi: 'Cho chúng tôi 2 súp củ dền Borsch và bánh bao Pelmeni kèm kem chua nhé.' },
      { speaker: 'B', text: 'Прекрасный выбор! Всё будет готово через пятнадцать минут.', phonetic: 'Prekrásnyy výbor! Vsyo búdet gotóvo chérez pyatnádtsat minút.', vi: 'Lựa chọn tuyệt vời! Tất cả sẽ sẵn sàng sau 15 phút ạ.' },
    ],
    chunks: [
      { phrase: 'Свободный столик на двоих.', phonetic: 'Svobódnyy stólik na dvoíkh.', vi: 'Bàn trống cho 2 người.', tip: 'Đọc rõ "svoBÓDnyy".' },
      { phrase: 'Пельмени со сметаной.', phonetic: 'Pelméni so smetánoy.', vi: 'Pelmeni ăn kèm kem chua.', tip: 'Món ngon kinh điển của Nga.' },
      { phrase: 'Прекрасный выбор!', phonetic: 'Prekrásnyy výbor!', vi: 'Lựa chọn tuyệt vời!', tip: 'Nhấn mạnh "preKRÁSnyy".' },
    ],
    roleplay: {
      coachPrompt: 'Добрый вечер! Что вы будете заказывать?',
      coachPhonetic: 'Dóbryy vécher! Shto vy búdete zakázyvat?',
      coachVi: 'Chào buổi tối! Anh/chị muốn gọi món gì?',
      targetReply: 'Нам, пожалуйста, борщ и пельмени со сметаной.',
      targetPhonetic: 'Nam, pozháluysta, borshch i pelméni so smetánoy.',
      targetVi: 'Cho chúng tôi súp Borsch và Pelmeni với kem chua nhé.',
      hintVi: 'Gợi ý: "Нам, пожалуйста, борщ и..."',
    },
    shadowing: {
      text: 'Прекрасный выбор! Всё будет готово через пятнадцать минут.',
      phonetic: 'Prekrásnyy výbor! Vsyo búdet gotóvo chérez pyatnádtsat minút.',
      vi: 'Lựa chọn tuyệt vời! Mọi thứ sẽ sẵn sàng sau 15 phút.',
      focus: 'Đọc rõ âm "всё" (vsyo) và "гоТОво"',
    },
  },
  {
    id: 'ep-ru-8',
    icon: '💻',
    title: 'Họp Online Bằng Tiếng Nga',
    subtitle: 'Bắt đầu cuộc gọi công việc và chốt bước tiếp theo chuyên nghiệp',
    level: 'B1–B2',
    ambience: 'meeting',
    accent: 'indigo',
    speakers: SPEAKERS.ru,
    dialogue: [
      { speaker: 'A', text: 'Всем привет! Меня хорошо слышно и видно?', phonetic: 'Vsem privét! Menyá khoroshó slýshno i vídno?', vi: 'Chào mọi người! Mọi người nghe và thấy tôi rõ không?' },
      { speaker: 'B', text: 'Да, всё отлично! Давайте обсудим план на следующую неделю.', phonetic: 'Da, vsyo otlíchno! Daváyte obsúdim plan na sléduyushchuyu nedélyu.', vi: 'Rõ lắm ạ! Mình cùng bàn kế hoạch cho tuần tới nhé.' },
      { speaker: 'A', text: 'Я уже отправил обновлённую презентацию вам на почту.', phonetic: 'Ya uzhé otprávil obnovlyónnuyu prezentátsiyu vam na póchtu.', vi: 'Tôi đã gửi bản trình bày cập nhật vào email cho anh/chị rồi.' },
      { speaker: 'B', text: 'Спасибо большое! Посмотрим сегодня и дадим обратную связь.', phonetic: 'Spasíbo bolshóye! Posmótrim segódnya i dadím obrátnuyu svyaz.', vi: 'Cảm ơn nhiều! Hôm nay chúng tôi xem rồi phản hồi lại nhé.' },
    ],
    chunks: [
      { phrase: 'Меня хорошо слышно?', phonetic: 'Menyá khoroshó slýshno?', vi: 'Nghe tôi có rõ không?', tip: 'Câu mở đầu họp Zoom chuẩn Nga.' },
      { phrase: 'План на следующую неделю.', phonetic: 'Plan na sléduyushchuyu nedélyu.', vi: 'Kế hoạch cho tuần tới.', tip: 'Chú ý "неДЕлю" với dấu мягкий знак.' },
      { phrase: 'Дадим обратную связь.', phonetic: 'Dadím obrátnuyu svyaz.', vi: 'Sẽ gửi phản hồi lại.', tip: 'Cụm công sở cực chuẩn ("обратная связь" = feedback).' },
    ],
    roleplay: {
      coachPrompt: 'Я отправил обновлённую презентацию вам на почту.',
      coachPhonetic: 'Ya otprávil obnovlyónnuyu prezentátsiyu vam na póchtu.',
      coachVi: 'Tôi đã gửi bản trình bày cập nhật qua email cho bạn rồi.',
      targetReply: 'Спасибо большое! Посмотрим сегодня и дадим обратную связь.',
      targetPhonetic: 'Spasíbo bolshóye! Posmótrim segódnya i dadím obrátnuyu svyaz.',
      targetVi: 'Cảm ơn nhiều! Hôm nay tụi mình xem rồi phản hồi ngay nhé.',
      hintVi: 'Gợi ý: "Спасибо большое! Посмотрим сегодня..."',
    },
    shadowing: {
      text: 'Спасибо большое! Посмотрим сегодня и дадим обратную связь.',
      phonetic: 'Spasíbo bolshóye! Posmótrim segódnya i dadím obrátnuyu svyaz.',
      vi: 'Cảm ơn nhiều! Hôm nay chúng tôi sẽ xem và gửi phản hồi lại.',
      focus: 'Đọc rõ "сегодня" (/sɪˈvodnʲə/) và "обРАтную"',
    },
  },
];

// ==================== 4. EXPORTED DAILY ROTATION HELPERS ====================
export function getTodaySpeakingDrill(lang = 'en', nowMs = Date.now()) {
  const packs = lang === 'zh' ? DAILY_SPEAKING_PACKS_ZH : DAILY_SPEAKING_PACKS_EN;
  const dayNum = getVnDayNumber(nowMs);
  const dropOffset = Number(DAILY_CONTENT_STATE.contentDropDay) || 0;
  const idx = (((dayNum + dropOffset) % packs.length) + packs.length) % packs.length;
  const base = packs[idx] || packs[0];
  const dateLbl = getVnShortDateLabel(nowMs);
  if (lang === 'zh') {
    return {
      ...base,
      name: `Mới ${dateLbl}: ${base.name}`,
    };
  }
  return {
    ...base,
    title: `Mới ${dateLbl}: ${base.title}`,
    phrases: (base.phrases || []).map((ph) => ({
      ...ph,
      focus: Array.isArray(ph.focus) ? ph.focus : ph.focus ? [ph.focus] : [],
    })),
  };
}

export function getAllDailySpeakingSentences(lang = 'en') {
  if (lang === 'zh') {
    return DAILY_SPEAKING_PACKS_ZH.flatMap((p) => p.phrases.map((x) => x.hanzi));
  }
  return DAILY_SPEAKING_PACKS_EN.flatMap((p) => p.phrases.map((x) => x.text));
}
