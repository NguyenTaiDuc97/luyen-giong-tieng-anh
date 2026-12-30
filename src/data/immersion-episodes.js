// Immersion Studio v52 — Continuous Infinite Daily Episodes Engine (EN, ZH & RU)
// Each episode is a complete 5-minute 4-stage journey:
//   1. 2-Voice Dialogue Podcast (Male A + Female B + Optional Ambience)
//   2. 3 Golden Chunks (phrase breakdown + Vietnamese pronunciation tip)
//   3. Roleplay Response (Coach A speaks -> User replies as B)
//   4. Final Shadowing Lock-In (3-2-1 countdown + Karaoke + Live Voice Orb)
// Zero external dependencies — safe in both Browser and Node.js.
import { getVnDateKey, getVnDayNumber } from '../engine/daily-rotation.js';
import {
  EXTRA_EN_EPISODES,
  EXTRA_ZH_EPISODES,
  EXTRA_RU_EPISODES,
} from './daily-content-drops.js';
import {
  IMMERSION_EN_V67_EXTRA,
  IMMERSION_ZH_V67_EXTRA,
} from './immersion-episodes-expansion.js';

const STORAGE_KEYS = {
  en: 'uspeak_immersion_ep_v1',
  zh: 'huaspeak_immersion_ep_v1',
  ru: 'ruspeak_immersion_ep_v1',
};

const DEFAULT_SPEAKERS = {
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

// ==================== 1. ENGLISH IMMERSION EPISODES (8 EPISODES) ====================
export const EN_IMMERSION_EPISODES = [
  {
    id: 'ep-en-1',
    icon: '☕',
    title: 'Morning Coffee Pitch',
    subtitle: 'Giới thiệu ngắn gọn ý tưởng xe điện bên ly cà phê sáng',
    level: 'B1–B2',
    ambience: 'cafe',
    accent: 'aurora',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'Morning! Grab a seat. So what makes your new electric SUV stand out this year?',
        phonetic: '/ˈmɔːrnɪŋ · ɡræb ə siːt · soʊ wʌt meɪks jʊr nuː ɪˈlɛktrɪk ɛs-juː-ˈviː stænd aʊt ðɪs jɪr/',
        vi: 'Chào buổi sáng! Ngồi đi. Năm nay điều gì giúp mẫu SUV điện mới của bên anh nổi bật nhất?',
      },
      {
        speaker: 'B',
        text: 'Honestly, it comes down to range and real peace of mind. You can charge fast and drive all week.',
        phonetic: '/ˈɑːnɪstli ɪt kʌmz daʊn tuː reɪndʒ ænd riːl piːs ʌv maɪnd · ju kæn tʃɑːrdʒ fæst ænd draɪv ɔːl wiːk/',
        vi: 'Thật lòng mà nói, mấu chốt nằm ở tầm di chuyển và sự an tâm. Sạc nhanh là chạy cả tuần.',
      },
      {
        speaker: 'A',
        text: 'I like that phrasing. Drivers always worry about charging stops on long weekend trips.',
        phonetic: '/aɪ laɪk ðæt ˈfreɪzɪŋ · ˈdraɪvərz ˈɔːlweɪz ˈwɜːri əˈbaʊt ˈtʃɑːrdʒɪŋ stɑːps ɑːn lɔːŋ ˈwiːkɛnd trɪps/',
        vi: 'Tôi thích cách diễn đạt đó. Tài xế luôn lo ngại vụ dừng sạc khi đi chơi xa cuối tuần.',
      },
      {
        speaker: 'B',
        text: 'Exactly. Let me send you the quick comparison sheet right after we finish our coffee.',
        phonetic: '/ɪɡˈzæktli · lɛt mi sɛnd ju ðə kwɪk kəmˈpærɪsən ʃiːt raɪt ˈæftər wi ˈfɪnɪʃ ˈaʊər ˈkɑːfi/',
        vi: 'Chuẩn luôn ạ. Để em gửi anh bảng so sánh nhanh ngay sau khi mình uống xong cà phê nhé.',
      },
    ],
    chunks: [
      {
        phrase: 'It comes down to range and peace of mind.',
        phonetic: '/ɪt kʌmz daʊn tuː reɪndʒ ænd piːs ʌv maɪnd/',
        vi: 'Mấu chốt nằm ở tầm di chuyển và sự an tâm.',
        tip: 'Nối "comes down to" mượt thành 1 hơi, bật rõ /dʒ/ cuối từ "range".',
      },
      {
        phrase: 'What makes it stand out this year?',
        phonetic: '/wʌt meɪks ɪt stænd aʊt ðɪs jɪr/',
        vi: 'Điều gì khiến nó nổi bật trong năm nay?',
        tip: 'Nối "makes-it" và "stand-out", hạ nhẹ giọng ở cuối câu hỏi Wh-.',
      },
      {
        phrase: 'Let me send you a quick comparison sheet.',
        phonetic: '/lɛt mi sɛnd ju ə kwɪk kəmˈpærɪsən ʃiːt/',
        vi: 'Để em gửi anh bảng so sánh nhanh.',
        tip: 'Đọc lướt "Let me" rất nhẹ, nhấn mạnh vào "QUICK comPArison".',
      },
    ],
    roleplay: {
      coachPrompt: 'So what makes your new electric SUV stand out this year?',
      coachPhonetic: '/soʊ wʌt meɪks jʊr nuː ɪˈlɛktrɪk ɛs-juː-ˈviː stænd aʊt ðɪs jɪr/',
      coachVi: 'Vậy điều gì khiến mẫu SUV điện mới bên anh nổi bật nhất năm nay?',
      targetReply: 'Honestly, it comes down to range and real peace of mind.',
      targetPhonetic: '/ˈɑːnɪstli ɪt kʌmz daʊn tuː reɪndʒ ænd riːl piːs ʌv maɪnd/',
      targetVi: 'Thật lòng thì mấu chốt nằm ở tầm di chuyển và sự an tâm thực sự.',
      hintVi: 'Gợi ý: Mở đầu bằng "Honestly, it comes down to..." rồi nhắc tới range & peace of mind.',
    },
    shadowing: {
      text: 'Honestly, it comes down to range and real peace of mind.',
      phonetic: '/ˈɑːnɪstli ɪt kʌmz daʊn tuː reɪndʒ ænd riːl piːs ʌv maɪnd/',
      vi: 'Thật lòng mà nói, mấu chốt nằm ở tầm di chuyển và sự an tâm.',
      focus: 'Ngắt nhẹ sau "Honestly" · Nối "peace-of-mind" · Rõ /d/ cuối "mind"',
    },
  },
  {
    id: 'ep-en-2',
    icon: '🏢',
    title: 'Executive Alignment',
    subtitle: 'Từ chối khéo và thương lượng lại deadline trong phòng họp',
    level: 'B2–C1',
    ambience: 'meeting',
    accent: 'indigo',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'Can your team ship the full dashboard redesign before Friday afternoon?',
        phonetic: '/kæn jʊr tiːm ʃɪp ðə fʊl ˈdæʃbɔːrd ˌriːdɪˈzaɪn bɪˈfɔːr ˈfraɪdeɪ ˌæftərˈnuːn/',
        vi: 'Đội của bạn có thể tung toàn bộ bản thiết kế dashboard mới trước chiều thứ Sáu không?',
      },
      {
        speaker: 'B',
        text: 'To keep quality high, I would suggest splitting it into two clean phases instead.',
        phonetic: '/tuː kiːp ˈkwɑːləti haɪ · aɪ wʊd səˈdʒɛst ˈsplɪtɪŋ ɪt ˈɪntuː tuː kliːn ˈfeɪzɪz ɪnˈstɛd/',
        vi: 'Để giữ chất lượng cao, tôi đề xuất chia thành hai giai đoạn gọn gàng thay vì dồn một lần.',
      },
      {
        speaker: 'A',
        text: 'Fair enough. What would be live in phase one so leadership can review early?',
        phonetic: '/fɛr ɪˈnʌf · wʌt wʊd bi laɪv ɪn feɪz wʌn soʊ ˈliːdərʃɪp kæn rɪˈvjuː ˈɜːrli/',
        vi: 'Hợp lý đấy. Giai đoạn một sẽ có những gì để ban lãnh đạo duyệt sớm?',
      },
      {
        speaker: 'B',
        text: 'Core metrics go live Friday, and the custom reports follow right next Tuesday.',
        phonetic: '/kɔːr ˈmɛtrɪks ɡoʊ laɪv ˈfraɪdeɪ · ænd ðə ˈkʌstəm rɪˈpɔːrts ˈfɑːloʊ raɪt nɛkst ˈtuːzdeɪ/',
        vi: 'Các chỉ số cốt lõi lên sóng thứ Sáu, còn báo cáo tùy chỉnh nối tiếp ngay thứ Ba tuần sau.',
      },
    ],
    chunks: [
      {
        phrase: 'To keep quality high, I would suggest...',
        phonetic: '/tuː kiːp ˈkwɑːləti haɪ · aɪ wʊd səˈdʒɛst/',
        vi: 'Để giữ chất lượng cao, tôi đề xuất...',
        tip: 'Mở đầu kiểu lãnh đạo: không nói "No" thẳng mà lấy chất lượng làm lý do.',
      },
      {
        phrase: 'Let us split it into two clean phases.',
        phonetic: '/lɛt ʌs splɪt ɪt ˈɪntuː tuː kliːn ˈfeɪzɪz/',
        vi: 'Hãy chia nhỏ nó thành hai giai đoạn gọn gàng.',
        tip: 'Nối "split-it-into" và giữ âm cuối /zɪz/ của "phases".',
      },
      {
        phrase: 'Fair enough, let us align on Friday.',
        phonetic: '/fɛr ɪˈnʌf · lɛt ʌs əˈlaɪn ɑːn ˈfraɪdeɪ/',
        vi: 'Hợp lý đấy, thống nhất chốt mốc thứ Sáu nhé.',
        tip: 'Nối "fair-enough", đọc chữ "align" nhấn vào "-LIGN".',
      },
    ],
    roleplay: {
      coachPrompt: 'Can your team ship the full redesign before Friday afternoon?',
      coachPhonetic: '/kæn jʊr tiːm ʃɪp ðə fʊl ˌriːdɪˈzaɪn bɪˈfɔːr ˈfraɪdeɪ ˌæftərˈnuːn/',
      coachVi: 'Đội bạn có kịp bàn giao toàn bộ thiết kế mới trước chiều thứ Sáu không?',
      targetReply: 'To keep quality high, I would suggest splitting it into two clean phases.',
      targetPhonetic: '/tuː kiːp ˈkwɑːləti haɪ · aɪ wʊd səˈdʒɛst ˈsplɪtɪŋ ɪt ˈɪntuː tuː kliːn ˈfeɪzɪz/',
      targetVi: 'Để giữ chất lượng cao, em đề xuất chia nó thành hai giai đoạn rõ ràng.',
      hintVi: 'Gợi ý: "To keep quality high, I would suggest..."',
    },
    shadowing: {
      text: 'To keep quality high, I would suggest splitting it into two clean phases instead.',
      phonetic: '/tuː kiːp ˈkwɑːləti haɪ · aɪ wʊd səˈdʒɛst ˈsplɪtɪŋ ɪt ˈɪntuː tuː kliːn ˈfeɪzɪz ɪnˈstɛd/',
      vi: 'Để giữ chất lượng cao, tôi đề xuất chia thành hai giai đoạn gọn gàng thay vào đó.',
      focus: 'Nhịp lên nhẹ ở "high" · Nối "splitting-it-into" · Rõ /d/ cuối "instead"',
    },
  },
  {
    id: 'ep-en-3',
    icon: '✈️',
    title: 'Airport Lounge Connection',
    subtitle: 'Giao tiếp tự nhiên tại sân bay và bắt chuyện với đối tác',
    level: 'B1–B2',
    ambience: 'airport',
    accent: 'sky',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'Excuse me, is this seat taken? My flight to Singapore just got pushed back an hour.',
        phonetic: '/ɪkˈskjuːz mi ɪz ðɪs siːt ˈteɪkən · maɪ flaɪt tuː ˈsɪŋəpɔːr dʒʌst ɡɑːt pʊʃt bæk æn ˈaʊər/',
        vi: 'Xin lỗi, ghế này có ai ngồi chưa ạ? Chuyến bay đi Singapore của tôi vừa bị lùi 1 tiếng.',
      },
      {
        speaker: 'B',
        text: 'Not at all, go right ahead. Delays like that are the worst when you have meetings waiting.',
        phonetic: '/nɑːt æt ɔːl ɡoʊ raɪt əˈhɛd · dɪˈleɪz laɪk ðæt ɑːr ðə wɜːrst wɛn ju hæv ˈmiːtɪŋz ˈweɪtɪŋ/',
        vi: 'Chưa có ai đâu, anh ngồi tự nhiên nhé. Bị trễ giờ kiểu đó mệt nhất lúc đang có lịch họp chờ sẵn.',
      },
      {
        speaker: 'A',
        text: 'Exactly! Are you heading out for work or finally taking a short break?',
        phonetic: '/ɪɡˈzæktli · ɑːr ju ˈhɛdɪŋ aʊt fɔːr wɜːrk ɔːr ˈfaɪnəli ˈteɪkɪŋ ə ʃɔːrt breɪk/',
        vi: 'Đúng thế! Chị đang đi công tác hay tranh thủ nghỉ ngơi chút vậy?',
      },
      {
        speaker: 'B',
        text: 'A bit of both, actually. Two days of conferences, then one quiet day by the coast.',
        phonetic: '/ə bɪt ʌv boʊθ ˈæktʃuəli · tuː deɪz ʌv ˈkɑːnfərənsɪz ðɛn wʌn ˈkwaɪət deɪ baɪ ðə koʊst/',
        vi: 'Thật ra là cả hai đấy. Hai ngày hội thảo rồi một ngày thư giãn bên biển.',
      },
    ],
    chunks: [
      {
        phrase: 'Not at all, go right ahead.',
        phonetic: '/nɑːt æt ɔːl · ɡoʊ raɪt əˈhɛd/',
        vi: 'Không có gì đâu, cứ tự nhiên đi.',
        tip: 'Flap T liên hoàn: "Not-at-all" đọc nhanh nghe gần giống "no-da-dall".',
      },
      {
        phrase: 'My flight just got pushed back an hour.',
        phonetic: '/maɪ flaɪt dʒʌst ɡɑːt pʊʃt bæk æn ˈaʊər/',
        vi: 'Chuyến bay của tôi vừa bị lùi một tiếng.',
        tip: 'Cụm "pushed back" cực tự nhiên hơn nhiều so với "delayed".',
      },
      {
        phrase: 'A bit of both, actually.',
        phonetic: '/ə bɪt ʌv boʊθ ˈæktʃuəli/',
        vi: 'Thật ra là cả hai luôn đấy.',
        tip: 'Nối "bit-of-both", giữ nhẹ âm /θ/ ở cuối "both".',
      },
    ],
    roleplay: {
      coachPrompt: 'Excuse me, is this seat taken? My flight just got pushed back an hour.',
      coachPhonetic: '/ɪkˈskjuːz mi ɪz ðɪs siːt ˈteɪkən · maɪ flaɪt dʒʌst ɡɑːt pʊʃt bæk æn ˈaʊər/',
      coachVi: 'Xin lỗi ghế này có ai ngồi chưa? Chuyến bay tôi vừa bị lùi 1 tiếng.',
      targetReply: 'Not at all, go right ahead. Delays like that are really frustrating.',
      targetPhonetic: '/nɑːt æt ɔːl ɡoʊ raɪt əˈhɛd · dɪˈleɪz laɪk ðæt ɑːr ˈrɪəli ˈfrʌstreɪtɪŋ/',
      targetVi: 'Không hề có ai, mời anh ngồi tự nhiên. Bị hoãn chuyến kiểu đó khó chịu thật sự.',
      hintVi: 'Gợi ý: "Not at all, go right ahead..." rồi đồng cảm về việc delay.',
    },
    shadowing: {
      text: 'Not at all, go right ahead. Delays like that are the worst when you have meetings waiting.',
      phonetic: '/nɑːt æt ɔːl ɡoʊ raɪt əˈhɛd · dɪˈleɪz laɪk ðæt ɑːr ðə wɜːrst wɛn ju hæv ˈmiːtɪŋz ˈweɪtɪŋ/',
      vi: 'Không có ai đâu, cứ tự nhiên ngồi đi. Bị trễ giờ kiểu đó mệt nhất là khi đang có lịch họp chờ.',
      focus: 'Nối "not-at-all" và "right-ahead" · Nhấn mạnh "WORST" và "MEETings"',
    },
  },
  {
    id: 'ep-en-4',
    icon: '🤝',
    title: 'Closing With Confidence',
    subtitle: 'Xử lý băn khoăn về giá và chốt đơn cực tinh tế',
    level: 'B2–C1',
    ambience: 'meeting',
    accent: 'emerald',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'We love the product, though the upfront price is slightly above our budget.',
        phonetic: '/wi lʌv ðə ˈprɑːdʌkt ðoʊ ði ˈʌpfrʌnt praɪs ɪz ˈslaɪtli əˈbʌv ˈaʊər ˈbʌdʒɪt/',
        vi: 'Bên tôi rất thích sản phẩm, nhưng chi phí trả trước hơi vượt ngân sách một chút.',
      },
      {
        speaker: 'B',
        text: 'I totally hear you. If we spread it across twelve months, it pays for itself quickly.',
        phonetic: '/aɪ ˈtoʊtəli hɪr ju · ɪf wi sprɛd ɪt əˈkrɔːs twɛlv mʌnθs ɪt peɪz fɔːr ɪtˈsɛlf ˈkwɪkli/',
        vi: 'Tôi hoàn toàn hiểu băn khoăn của anh. Nếu chia đều 12 tháng, nó tự hoàn vốn rất nhanh.',
      },
      {
        speaker: 'A',
        text: 'That actually makes the numbers much easier to present to our CFO.',
        phonetic: '/ðæt ˈæktʃuəli meɪks ðə ˈnʌmbərz mʌtʃ ˈiːziər tuː prɪˈzɛnt tuː ˈaʊər ˌsiː-ɛf-ˈoʊ/',
        vi: 'Cách đó thực sự giúp các con số dễ trình bày với Giám đốc tài chính hơn hẳn.',
      },
      {
        speaker: 'B',
        text: 'Awesome. Let me draft a flexible payment option for your review before five.',
        phonetic: '/ˈɔːsəm · lɛt mi dræft ə ˈflɛksəbl ˈpeɪmənt ˈɑːpʃən fɔːr jʊr rɪˈvjuː bɪˈfɔːr faɪv/',
        vi: 'Tuyệt vời. Để tôi soạn phương án thanh toán linh hoạt gửi anh xem trước 5 giờ chiều nhé.',
      },
    ],
    chunks: [
      {
        phrase: 'I totally hear you on that point.',
        phonetic: '/aɪ ˈtoʊtəli hɪr ju ɑːn ðæt pɔɪnt/',
        vi: 'Tôi hoàn toàn hiểu ý anh ở điểm đó.',
        tip: 'Dùng "totally hear you" nghe đồng cảm và tự nhiên hơn "I understand".',
      },
      {
        phrase: 'It pays for itself in just a few months.',
        phonetic: '/ɪt peɪz fɔːr ɪtˈsɛlf ɪn dʒʌst ə fjuː mʌnθs/',
        vi: 'Nó sẽ tự hoàn vốn chỉ sau vài tháng.',
        tip: 'Nhấn mạnh "PAYS for itSELF" và nối "just-a".',
      },
      {
        phrase: 'Let me draft a flexible payment option.',
        phonetic: '/lɛt mi dræft ə ˈflɛksəbl ˈpeɪmənt ˈɑːpʃən/',
        vi: 'Để tôi soạn một phương án thanh toán linh hoạt.',
        tip: 'Giữ rõ đuôi /ft/ của "draft" trước âm /ə/.',
      },
    ],
    roleplay: {
      coachPrompt: 'The upfront price is slightly above our budget this quarter.',
      coachPhonetic: '/ði ˈʌpfrʌnt praɪs ɪz ˈslaɪtli əˈbʌv ˈaʊər ˈbʌdʒɪt ðɪs ˈkwɔːrtər/',
      coachVi: 'Chi phí ban đầu hơi vượt ngân sách quý này của bên tôi.',
      targetReply: 'I totally hear you. If we spread it out, it pays for itself quickly.',
      targetPhonetic: '/aɪ ˈtoʊtəli hɪr ju · ɪf wi sprɛd ɪt aʊt ɪt peɪz fɔːr ɪtˈsɛlf ˈkwɪkli/',
      targetVi: 'Tôi hoàn toàn hiểu. Nếu mình chia nhỏ kỳ hạn, nó sẽ tự hoàn vốn rất nhanh.',
      hintVi: 'Gợi ý: Đồng cảm "I totally hear you" + giải thích "pays for itself".',
    },
    shadowing: {
      text: 'I totally hear you. If we spread it across twelve months, it pays for itself quickly.',
      phonetic: '/aɪ ˈtoʊtəli hɪr ju · ɪf wi sprɛd ɪt əˈkrɔːs twɛlv mʌnθs ɪt peɪz fɔːr ɪtˈsɛlf ˈkwɪkli/',
      vi: 'Tôi hoàn toàn hiểu. Nếu chia đều qua 12 tháng, nó tự hoàn vốn rất nhanh.',
      focus: 'Flap T trong "totally" · Nối "spread-it across" · Nhấn "PAYS for itSELF"',
    },
  },
  {
    id: 'ep-en-5',
    icon: '🍽️',
    title: 'Client Dinner in SF',
    subtitle: 'Gọi món như người bản địa và trò chuyện ấm áp với khách',
    level: 'B1–B2',
    ambience: 'cafe',
    accent: 'amber',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'Have you been to this place before? I heard their seafood pasta is unreal.',
        phonetic: '/hæv ju bɪn tuː ðɪs pleɪs bɪˈfɔːr · aɪ hɜːrd ðɛr ˈsiːfuːd ˈpɑːstə ɪz ˌʌnˈrɪəl/',
        vi: 'Chị từng ghé quán này chưa? Nghe nói mì hải sản ở đây ngon đỉnh lắm.',
      },
      {
        speaker: 'B',
        text: 'Yes, it is one of my favorites. Let us order a couple of starters to share first.',
        phonetic: '/jɛs ɪt ɪz wʌn ʌv maɪ ˈfeɪvərɪts · lɛt ʌs ˈɔːrdər ə ˈkʌpl ʌv ˈstɑːrtərz tuː ʃɛr fɜːrst/',
        vi: 'Rồi ạ, đây là một trong những quán ruột của em. Mình gọi vài món khai vị ăn chung trước nhé.',
      },
      {
        speaker: 'A',
        text: 'Sounds great. Tonight is on me, by the way, so pick whatever catches your eye.',
        phonetic: '/saʊndz ɡreɪt · təˈnaɪt ɪz ɑːn mi baɪ ðə weɪ soʊ pɪk wʌtˈɛvər ˈkætʃɪz jʊr aɪ/',
        vi: 'Tuyệt luôn. Tối nay tôi mời nhé, nên cứ chọn bất cứ món nào chị thấy thích.',
      },
      {
        speaker: 'B',
        text: 'That is so generous of you. Next time you visit Hanoi, dinner is definitely on me.',
        phonetic: '/ðæt ɪz soʊ ˈdʒɛnərəs ʌv ju · nɛkst taɪm ju ˈvɪzɪt hɑːˈnɔɪ ˈdɪnər ɪz ˈdɛfɪnətli ɑːn mi/',
        vi: 'Anh hào phóng quá. Lần tới anh ghé Hà Nội thì bữa tối chắc chắn để em mời nhé.',
      },
    ],
    chunks: [
      {
        phrase: 'Tonight is on me, pick whatever you like.',
        phonetic: '/təˈnaɪt ɪz ɑːn mi · pɪk wʌtˈɛvər ju laɪk/',
        vi: 'Tối nay tôi mời, cứ chọn món nào bạn thích.',
        tip: 'Nối "Tonight-is on me" gọn gàng, nghe cực ga-lăng và bản xứ.',
      },
      {
        phrase: 'Let us order a couple of starters to share.',
        phonetic: '/lɛt ʌs ˈɔːrdər ə ˈkʌpl ʌv ˈstɑːrtərz tuː ʃɛr/',
        vi: 'Gọi vài món khai vị dùng chung nhé.',
        tip: 'Đọc nối "couple-of" thành /ˈkʌpləv/ thay vì đọc tách từng chữ.',
      },
      {
        phrase: 'Next time, dinner is definitely on me.',
        phonetic: '/nɛkst taɪm ˈdɪnər ɪz ˈdɛfɪnətli ɑːn mi/',
        vi: 'Lần sau bữa tối chắc chắn để tôi mời.',
        tip: 'Trọng âm "DEF-initely", nhấn nhẹ vào "ME" ở cuối câu.',
      },
    ],
    roleplay: {
      coachPrompt: 'Have you been to this place before? What should we order?',
      coachPhonetic: '/hæv ju bɪn tuː ðɪs pleɪs bɪˈfɔːr · wʌt ʃʊd wi ˈɔːrdər/',
      coachVi: 'Chị từng tới quán này chưa? Mình nên gọi món gì nhỉ?',
      targetReply: 'It is one of my favorites. Let us order a couple of starters to share first.',
      targetPhonetic: '/ɪt ɪz wʌn ʌv maɪ ˈfeɪvərɪts · lɛt ʌs ˈɔːrdər ə ˈkʌpl ʌv ˈstɑːrtərz tuː ʃɛr fɜːrst/',
      targetVi: 'Đây là một trong những quán tủ của em. Mình gọi vài món khai vị chia chung trước nhé.',
      hintVi: 'Gợi ý: "It is one of my favorites. Let us order..."',
    },
    shadowing: {
      text: 'That is so generous of you. Next time you visit Hanoi, dinner is definitely on me.',
      phonetic: '/ðæt ɪz soʊ ˈdɛnərəs ʌv ju · nɛkst taɪm ju ˈvɪzɪt hɑːˈnɔɪ ˈdɪnər ɪz ˈdɛfɪnətli ɑːn mi/',
      vi: 'Anh thật hào phóng. Lần tới anh ghé Hà Nội, bữa tối chắc chắn để em mời.',
      focus: 'Nối "generous-of you" · Đọc "definitely" tự nhiên 3 âm tiết',
    },
  },
  {
    id: 'ep-en-6',
    icon: '🤖',
    title: 'AI Product Demo',
    subtitle: 'Trình bày tính năng mới rõ ràng, cuốn hút cho khách hàng',
    level: 'B2–C1',
    ambience: 'meeting',
    accent: 'violet',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'How long does it normally take a new user to see real value from this tool?',
        phonetic: '/haʊ lɔːŋ dʌz ɪt ˈnɔːrməli teɪk ə nuː ˈjuːzər tuː siː riːl ˈvæljuː frʌm ðɪs tuːl/',
        vi: 'Thông thường người dùng mới mất bao lâu để thấy giá trị thật sự từ công cụ này?',
      },
      {
        speaker: 'B',
        text: 'Under three minutes. You just speak naturally, and it builds your action plan on the spot.',
        phonetic: '/ˈʌndər θriː ˈmɪnɪts · ju dʒʌst spiːk ˈnætʃərəli ænd ɪt bɪldz jʊr ˈækʃən plæn ɑːn ðə spɑːt/',
        vi: 'Dưới 3 phút thôi. Bạn chỉ cần nói tự nhiên, hệ thống sẽ lập ngay kế hoạch hành động tại chỗ.',
      },
      {
        speaker: 'A',
        text: 'Whoa, that saves hours every week. Does it work smoothly on mobile too?',
        phonetic: '/woʊ ðæt seɪvz ˈaʊərz ˈɛvri wiːk · dʌz ɪt wɜːrk ˈsmuːðli ɑːn ˈmoʊbl tuː/',
        vi: 'Ồ, thế thì tiết kiệm cả khối giờ mỗi tuần. Trên điện thoại chạy có mượt không?',
      },
      {
        speaker: 'B',
        text: 'It was designed mobile-first from day one, so your team can jump in anywhere.',
        phonetic: '/ɪt wʌz dɪˈzaɪnd ˈmoʊbl fɜːrst frʌm deɪ wʌn soʊ jʊr tiːm kæn dʒʌmp ɪn ˈɛniwɛr/',
        vi: 'Nó được thiết kế ưu tiên di động ngay từ ngày đầu, nên đội anh dùng ở đâu cũng tiện.',
      },
    ],
    chunks: [
      {
        phrase: 'It builds your plan right on the spot.',
        phonetic: '/ɪt bɪldz jʊr plæn raɪt ɑːn ðə spɑːt/',
        vi: 'Nó xây kế hoạch ngay tại chỗ luôn.',
        tip: 'Cụm "on the spot" rất đắt giá khi demo tính năng thời gian thực.',
      },
      {
        phrase: 'Designed mobile-first from day one.',
        phonetic: '/dɪˈzaɪnd ˈmoʊbl fɜːrst frʌm deɪ wʌn/',
        vi: 'Thiết kế ưu tiên điện thoại ngay từ ngày đầu.',
        tip: 'Phát âm rõ đuôi /st/ trong "first" và nhấn chắc "day ONE".',
      },
      {
        phrase: 'Your team can jump in anywhere.',
        phonetic: '/jʊr tiːm kæn dʒʌmp ɪn ˈɛniwɛr/',
        vi: 'Đội của bạn có thể vào dùng ở bất kỳ đâu.',
        tip: 'Nối "jump-in" gọn và hạ giọng tự tin ở "anywhere".',
      },
    ],
    roleplay: {
      coachPrompt: 'How long does it take a new user to see real value here?',
      coachPhonetic: '/haʊ lɔːŋ dʌz ɪt teɪk ə nuː ˈjuːzər tuː siː riːl ˈvæljuː hɪr/',
      coachVi: 'Người dùng mới mất bao lâu để thấy giá trị thật sự ở đây?',
      targetReply: 'Under three minutes. You just speak naturally and get results on the spot.',
      targetPhonetic: '/ˈʌndər θriː ˈmɪnɪts · ju dʒʌst spiːk ˈnætʃərəli ænd ɡɛt rɪˈzʌlts ɑːn ðə spɑːt/',
      targetVi: 'Chưa đầy 3 phút. Bạn chỉ cần nói tự nhiên là có kết quả ngay tại chỗ.',
      hintVi: 'Gợi ý: "Under three minutes... on the spot."',
    },
    shadowing: {
      text: 'It was designed mobile-first from day one, so your team can jump in anywhere.',
      phonetic: '/ɪt wʌz dɪˈzaɪnd ˈmoʊbl fɜːrst frʌm deɪ wʌn soʊ jʊr tiːm kæn dʒʌmp ɪn ˈɛniwɛr/',
      vi: 'Nó được thiết kế ưu tiên di động từ ngày đầu, nên đội anh dùng ở đâu cũng mượt.',
      focus: 'Nhấn mạnh "MOBILE-first" & "DAY one" · Nối "jump-in"',
    },
  },
  {
    id: 'ep-en-7',
    icon: '🛡️',
    title: 'Calm Under Escalation',
    subtitle: 'Giữ bình tĩnh, xoa dịu khách hàng khi có sự cố phát sinh',
    level: 'B2–C1',
    ambience: 'meeting',
    accent: 'rose',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'We expected this shipment yesterday, and nobody sent us an update until now.',
        phonetic: '/wi ɪkˈspɛktɪd ðɪs ˈʃɪpmənt ˈjɛstərdeɪ ænd ˈnoʊbɑːdi sɛnt ʌs æn ˈʌpdeɪt ənˈtɪl naʊ/',
        vi: 'Bên tôi mong đợi lô hàng này từ hôm qua mà không ai cập nhật cho đến tận bây giờ.',
      },
      {
        speaker: 'B',
        text: 'You have every right to be frustrated. I am taking personal ownership of this right now.',
        phonetic: '/ju hæv ˈɛvri raɪt tuː bi ˈfrʌstreɪtɪd · aɪ æm ˈteɪkɪŋ ˈpɜːrsənl ˈoʊnərʃɪp ʌv ðɪs raɪt naʊ/',
        vi: 'Anh có đầy đủ lý do để bực mình. Ngay lúc này tôi xin trực tiếp chịu trách nhiệm xử lý việc này.',
      },
      {
        speaker: 'A',
        text: 'I appreciate that. All I need is a clear timeline I can trust.',
        phonetic: '/aɪ əˈpriːʃieɪt ðæt · ɔːl aɪ niːd ɪz ə klɪr ˈtaɪmlaɪn aɪ kæn trʌst/',
        vi: 'Tôi trân trọng điều đó. Thứ tôi cần lúc này chỉ là một mốc thời gian rõ ràng đáng tin cậy.',
      },
      {
        speaker: 'B',
        text: 'You will have a confirmed delivery window from me within the next thirty minutes.',
        phonetic: '/ju wɪl hæv ə kənˈfɜːrmd dɪˈlɪvəri ˈwɪndoʊ frʌm mi wɪˈðɪn ðə nɛkst ˈθɜːrti ˈmɪnɪts/',
        vi: 'Anh sẽ nhận được khung giờ giao hàng xác nhận từ chính tôi trong vòng 30 phút tới.',
      },
    ],
    chunks: [
      {
        phrase: 'You have every right to be frustrated.',
        phonetic: '/ju hæv ˈɛvri raɪt tuː bi ˈfrʌstreɪtɪd/',
        vi: 'Anh hoàn toàn có lý do để khó chịu.',
        tip: 'Câu vàng dập lửa: công nhận cảm xúc trước, giải thích sau.',
      },
      {
        phrase: 'I am taking personal ownership of this.',
        phonetic: '/aɪ æm ˈteɪkɪŋ ˈpɜːrsənl ˈoʊnərʃɪp ʌv ðɪs/',
        vi: 'Tôi xin trực tiếp đứng ra chịu trách nhiệm việc này.',
        tip: 'Nhấn chắc vào "PERsonal OWNership", giọng đi xuống bình tĩnh.',
      },
      {
        phrase: 'Within the next thirty minutes.',
        phonetic: '/wɪˈðɪn ðə nɛkst ˈθɜːrti ˈmɪnɪts/',
        vi: 'Trong vòng 30 phút tới.',
        tip: 'Rõ âm /θ/ của "thirty" và /ts/ cuối "minutes".',
      },
    ],
    roleplay: {
      coachPrompt: 'We expected this yesterday and nobody sent us an update.',
      coachPhonetic: '/wi ɪkˈspɛktɪd ðɪs ˈjɛstərdeɪ ænd ˈnoʊbɑːdi sɛnt ʌs æn ˈʌpdeɪt/',
      coachVi: 'Bên tôi chờ hàng từ hôm qua mà không ai báo cập nhật gì cả.',
      targetReply: 'You have every right to be frustrated. I am taking personal ownership of this.',
      targetPhonetic: '/ju hæv ˈɛvri raɪt tuː bi ˈfrʌstreɪtɪd · aɪ æm ˈteɪkɪŋ ˈpɜːrsənl ˈoʊnərʃɪp ʌv ðɪs/',
      targetVi: 'Anh hoàn toàn có quyền bức xúc. Tôi xin trực tiếp nhận trách nhiệm xử lý việc này.',
      hintVi: 'Gợi ý: "You have every right..." rồi "taking personal ownership".',
    },
    shadowing: {
      text: 'You have every right to be frustrated. I am taking personal ownership of this right now.',
      phonetic: '/ju hæv ˈɛvri raɪt tuː bi ˈfrʌstreɪtɪd · aɪ æm ˈteɪkɪŋ ˈpɜːrsənl ˈoʊnərʃɪp ʌv ðɪs raɪt naʊ/',
      vi: 'Anh có đầy đủ lý do để khó chịu. Tôi xin trực tiếp chịu trách nhiệm việc này ngay bây giờ.',
      focus: 'Giữ nhịp chậm rãi, trầm ấm · Không lên giọng ở cuối câu',
    },
  },
  {
    id: 'ep-en-8',
    icon: '🌅',
    title: 'Weekend Recharge & Habits',
    subtitle: 'Trò chuyện đời thường về thói quen năng lượng và sức khỏe',
    level: 'B1–B2',
    ambience: 'cafe',
    accent: 'teal',
    speakers: DEFAULT_SPEAKERS.en,
    dialogue: [
      {
        speaker: 'A',
        text: 'You seem full of energy lately. Did you change something in your morning routine?',
        phonetic: '/ju siːm fʊl ʌv ˈɛnərdʒi ˈleɪtli · dɪd ju tʃeɪndʒ ˈsʌmθɪŋ ɪn jʊr ˈmɔːrnɪŋ ruːˈtiːn/',
        vi: 'Dạo này nhìn anh tràn đầy năng lượng quá. Có đổi gì trong thói quen buổi sáng không?',
      },
      {
        speaker: 'B',
        text: 'Yeah, I started going for a quick walk before checking any messages on my phone.',
        phonetic: '/jæ aɪ ˈstɑːrtɪd ˈɡoʊɪŋ fɔːr ə kwɪk wɔːk bɪˈfɔːr ˈtʃɛkɪŋ ˈɛni ˈmɛsɪdʒɪz ɑːn maɪ foʊn/',
        vi: 'Ừ, tôi bắt đầu đi bộ nhanh một chút trước khi mở bất kỳ tin nhắn nào trên điện thoại.',
      },
      {
        speaker: 'A',
        text: 'Honestly, that sounds like a game changer. I usually scroll right out of bed.',
        phonetic: '/ˈɑːnɪstli ðæt saʊndz laɪk ə ɡeɪm ˈtʃeɪndʒər · aɪ ˈjuːʒuəli skroʊl raɪt aʊt ʌv bɛd/',
        vi: 'Thật sự nghe như một bước ngoặt luôn. Tôi toàn vừa mở mắt là lướt điện thoại.',
      },
      {
        speaker: 'B',
        text: 'Try it for just five days. Even ten minutes of fresh air clears your head completely.',
        phonetic: '/traɪ ɪt fɔːr dʒʌst faɪv deɪz · ˈiːvən tɛn ˈmɪnɪts ʌv frɛʃ ɛr klɪrz jʊr hɛd kəmˈpliːtli/',
        vi: 'Thử đúng 5 ngày đi. Chỉ cần 10 phút hít thở khí trời cũng giúp đầu óc thông thoáng hẳn.',
      },
    ],
    chunks: [
      {
        phrase: 'That sounds like a game changer.',
        phonetic: '/ðæt saʊndz laɪk ə ɡeɪm ˈtʃeɪndʒər/',
        vi: 'Nghe như một bước ngoặt thay đổi cuộc chơi vậy.',
        tip: 'Nối "sounds like-a" siêu mượt, nhấn vào "GAME changer".',
      },
      {
        phrase: 'Before checking any messages on my phone.',
        phonetic: '/bɪˈfɔːr ˈtʃɛkɪŋ ˈɛni ˈmɛsɪdʒɪz ɑːn maɪ foʊn/',
        vi: 'Trước khi xem bất kỳ tin nhắn nào trên điện thoại.',
        tip: 'Giữ nhịp nhẹ nhàng và rõ /ɪz/ cuối "messages".',
      },
      {
        phrase: 'Fresh air clears your head completely.',
        phonetic: '/frɛʃ ɛr klɪrz jʊr hɛd kəmˈpliːtli/',
        vi: 'Không khí trong lành giúp đầu óc tỉnh táo hẳn.',
        tip: 'Nối "fresh-air", bật rõ /z/ cuối "clears".',
      },
    ],
    roleplay: {
      coachPrompt: 'You seem full of energy lately. What is your secret?',
      coachPhonetic: '/ju siːm fʊl ʌv ˈɛnərdʒi ˈleɪtli · wʌt ɪz jʊr ˈsiːkrət/',
      coachVi: 'Dạo này nhìn anh đầy năng lượng quá. Bí quyết là gì vậy?',
      targetReply: 'I go for a quick walk before checking any messages on my phone.',
      targetPhonetic: '/aɪ ɡoʊ fɔːr ə kwɪk wɔːk bɪˈfɔːr ˈtʃɛkɪŋ ˈɛni ˈmɛsɪdʒɪz ɑːn maɪ foʊn/',
      targetVi: 'Tôi đi bộ nhanh một vòng trước khi kiểm tra bất kỳ tin nhắn nào.',
      hintVi: 'Gợi ý: "I go for a quick walk before..."',
    },
    shadowing: {
      text: 'Try it for just five days. Even ten minutes of fresh air clears your head completely.',
      phonetic: '/traɪ ɪt fɔːr dʒʌst faɪv deɪz · ˈiːvən tɛn ˈmɪnɪts ʌv frɛʃ ɛr klɪrz jʊr hɛd kəmˈpliːtli/',
      vi: 'Thử đúng 5 ngày đi. Ngay cả 10 phút khí trời cũng làm đầu óc nhẹ nhõm hoàn toàn.',
      focus: 'Nối "try-it", "fresh-air" · Nhấn "FIVE days" và "comPLETEly"',
    },
  },
  ...EXTRA_EN_EPISODES,
  ...IMMERSION_EN_V67_EXTRA,
];

// ==================== 2. CHINESE IMMERSION EPISODES (6 EPISODES FOR VI) ====================
export const ZH_IMMERSION_EPISODES = [
  {
    id: 'ep-zh-1',
    icon: '🧋',
    title: 'Trà Sữa & Tám Chuyện Bắc Kinh',
    subtitle: 'Gọi đồ uống chuẩn bản địa và trò chuyện vui cùng bạn mới',
    level: 'HSK 3',
    ambience: 'cafe',
    accent: 'amber',
    speakers: DEFAULT_SPEAKERS.zh,
    dialogue: [
      {
        speaker: 'A',
        text: '你今天想喝什么？这家店的奶茶特别好喝。',
        phonetic: 'Nǐ jīntiān xiǎng hē shénme? Zhè jiā diàn de nǎichá tèbié hǎohē.',
        vi: 'Hôm nay cậu muốn uống gì? Trà sữa quán này ngon lắm luôn.',
      },
      {
        speaker: 'B',
        text: '我要一杯半糖去冰的珍珠奶茶，谢谢！',
        phonetic: 'Wǒ yào yì bēi bàntáng qùbīng de zhēnzhū nǎichá, xièxie!',
        vi: 'Cho mình một ly trà sữa trân châu nửa đường bỏ đá, cảm ơn nha!',
      },
      {
        speaker: 'A',
        text: '你真会点！我们找个靠窗的位置坐一会儿吧。',
        phonetic: 'Nǐ zhēn huì diǎn! Wǒmen zhǎo gè kàochuāng de wèizhi zuò yíhuìr ba.',
        vi: 'Cậu khéo chọn thật! Mình tìm chỗ cạnh cửa sổ ngồi chơi một chút nhé.',
      },
      {
        speaker: 'B',
        text: '太好了，我正好想跟你聊聊最近的计划。',
        phonetic: 'Tài hǎo le, wǒ zhènghǎo xiǎng gēn nǐ liáoliao zuìjìn de jìhuà.',
        vi: 'Hay quá, mình cũng đang muốn kể cậu nghe kế hoạch dạo gần đây.',
      },
    ],
    chunks: [
      {
        phrase: '我要一杯半糖去冰的奶茶',
        phonetic: 'Wǒ yào yì bēi bàntáng qùbīng de nǎichá',
        vi: 'Mình lấy một ly trà sữa nửa đường bỏ đá.',
        tip: 'Chú ý biến điệu 一 (yì bēi) và giữ chắc thanh 4 ở 半糖 (bàntáng), 去冰 (qùbīng).',
      },
      {
        phrase: '靠窗的位置',
        phonetic: 'kàochuāng de wèizhi',
        vi: 'Chỗ ngồi gần cửa sổ.',
        tip: 'Bật hơi nhẹ ở 窗 (chuāng), đọc thanh nhẹ ở 字 (zhi).',
      },
      {
        phrase: '我正好想跟你聊聊',
        phonetic: 'Wǒ zhènghǎo xiǎng gēn nǐ liáoliao',
        vi: 'Mình đúng lúc muốn trò chuyện với cậu.',
        tip: 'Đổi thanh điệu 3–3 tự nhiên ở 想 (xiǎng) và lặp nhẹ 聊聊 (liáoliao).',
      },
    ],
    roleplay: {
      coachPrompt: '你今天想喝什么？这家店的奶茶特别好喝。',
      coachPhonetic: 'Nǐ jīntiān xiǎng hē shénme? Zhè jiā diàn de nǎichá tèbié hǎohē.',
      coachVi: 'Hôm nay cậu muốn uống gì? Trà sữa quán này ngon lắm.',
      targetReply: '我要一杯半糖去冰的珍珠奶茶，谢谢！',
      targetPhonetic: 'Wǒ yào yì bēi bàntáng qùbīng de zhēnzhū nǎichá, xièxie!',
      targetVi: 'Mình muốn một ly trà sữa trân châu nửa đường bỏ đá, cảm ơn!',
      hintVi: 'Gợi ý: Dùng mẫu "我要一杯... 珍珠奶茶，谢谢！"',
    },
    shadowing: {
      text: '我要一杯半糖去冰的珍珠奶茶，谢谢！',
      phonetic: 'Wǒ yào yì bēi bàntáng qùbīng de zhēnzhū nǎichá, xièxie!',
      vi: 'Cho mình một ly trà sữa trân châu nửa đường không đá, cảm ơn!',
      focus: 'Tách nhịp sau 一杯 · Cong lưỡi zh trong 珍珠 (zhēnzhū)',
    },
  },
  {
    id: 'ep-zh-2',
    icon: '🛍️',
    title: 'Mua Sắm & Mặc Cả Khéo',
    subtitle: 'Hỏi size, thử đồ và xin ưu đãi thật dễ thương',
    level: 'HSK 3–4',
    ambience: 'cafe',
    accent: 'rose',
    speakers: DEFAULT_SPEAKERS.zh,
    dialogue: [
      {
        speaker: 'A',
        text: '您好！这件外套是今年的新款，可以试穿一下。',
        phonetic: 'Nín hǎo! Zhè jiàn wàitào shì jīnnián de xīnkuǎn, kěyǐ shìchuān yíxià.',
        vi: 'Chào chị! Chiếc áo khoác này là mẫu mới năm nay, chị có thể mặc thử ạ.',
      },
      {
        speaker: 'B',
        text: '颜色很好看，请问有没有大一号的？',
        phonetic: 'Yánsè hěn hǎokàn, qǐngwèn yǒu méiyǒu dà yí hào de?',
        vi: 'Màu đẹp quá, cho mình hỏi có size lớn hơn một cỡ không?',
      },
      {
        speaker: 'A',
        text: '有呢，我马上给您拿。今天满五百还有折扣。',
        phonetic: 'Yǒu ne, wǒ mǎshàng gěi nín ná. Jīntiān mǎn wǔbǎi hái yǒu zhékòu.',
        vi: 'Có ạ, em lấy cho chị ngay. Hôm nay hóa đơn đủ 500 còn được giảm giá.',
      },
      {
        speaker: 'B',
        text: '太好了，那如果合适我就直接买两件。',
        phonetic: 'Tài hǎo le, nà rúguǒ héshì wǒ jiù zhíjiē mǎi liǎng jiàn.',
        vi: 'Tuyệt quá, vậy nếu vừa thì mình lấy luôn hai chiếc nhé.',
      },
    ],
    chunks: [
      {
        phrase: '请问有没有大一号的？',
        phonetic: 'Qǐngwèn yǒu méiyǒu dà yí hào de?',
        vi: 'Cho hỏi có size lớn hơn một cỡ không?',
        tip: 'Câu cửa miệng khi đi mua sắm tại Trung Quốc — ngắn gọn, lịch sự.',
      },
      {
        phrase: '今天满五百还有折扣',
        phonetic: 'Jīntiān mǎn wǔbǎi hái yǒu zhékòu',
        vi: 'Hôm nay đủ 500 tệ còn được giảm giá.',
        tip: 'Lưu ý hai thanh 3 liền nhau: 满五百 (mǎn wǔ bǎi).',
      },
      {
        phrase: '合适我就直接买两件',
        phonetic: 'Héshì wǒ jiù zhíjiē mǎi liǎng jiàn',
        vi: 'Nếu vừa thì tôi mua luôn hai cái.',
        tip: 'Âm cong lưỡi sh trong 合适 (héshì) và zh trong 直接 (zhíjiē).',
      },
    ],
    roleplay: {
      coachPrompt: '这件外套是今年的新款，您觉得怎么样？',
      coachPhonetic: 'Zhè jiàn wàitào shì jīnnián de xīnkuǎn, nín juéde zěnmeyàng?',
      coachVi: 'Chiếc áo khoác này là mẫu mới năm nay, chị thấy sao ạ?',
      targetReply: '颜色很好看，请问有没有大一号的？',
      targetPhonetic: 'Yánsè hěn hǎokàn, qǐngwèn yǒu méiyǒu dà yí hào de?',
      targetVi: 'Màu đẹp lắm, cho hỏi có cỡ lớn hơn 1 số không?',
      hintVi: 'Gợi ý: Khen màu đẹp rồi hỏi "请问有没有大一号的？"',
    },
    shadowing: {
      text: '颜色很好看，请问有没有大一号的？',
      phonetic: 'Yánsè hěn hǎokàn, qǐngwèn yǒu méiyǒu dà yí hào de?',
      vi: 'Màu sắc đẹp lắm, cho hỏi có size lớn hơn một cỡ không?',
      focus: 'Lên nhẹ ngữ điệu câu hỏi · Rõ âm q ở 请问 (qǐngwèn)',
    },
  },
  {
    id: 'ep-zh-3',
    icon: '✈️',
    title: 'Nhận Phòng Khách Sạn Thượng Hải',
    subtitle: 'Check-in nhanh gọn, hỏi bữa sáng và giờ trả phòng',
    level: 'HSK 3–4',
    ambience: 'airport',
    accent: 'sky',
    speakers: DEFAULT_SPEAKERS.zh,
    dialogue: [
      {
        speaker: 'A',
        text: '您好，欢迎光临！请问您有预订房间吗？',
        phonetic: 'Nín hǎo, huānyíng guānglín! Qǐngwèn nín yǒu yùdìng fángjiān ma?',
        vi: 'Chào chị, chào mừng quý khách! Cho hỏi chị đã đặt phòng trước chưa ạ?',
      },
      {
        speaker: 'B',
        text: '有的，我订了一间大床房，住三个晚上。',
        phonetic: 'Yǒu de, wǒ dìng le yì jiān dàchuángfáng, zhù sān gè wǎnshang.',
        vi: 'Có rồi ạ, mình đặt một phòng giường đôi lớn, ở ba đêm.',
      },
      {
        speaker: 'A',
        text: '好的，请出示一下护照。早餐在二楼，七点开始。',
        phonetic: 'Hǎo de, qǐng chūshì yíxià hùzhào. Zǎocān zài èrlóu, qī diǎn kāishǐ.',
        vi: 'Vâng ạ, vui lòng xuất trình hộ chiếu. Bữa sáng ở tầng 2, bắt đầu lúc 7 giờ.',
      },
      {
        speaker: 'B',
        text: '请问明天可以帮我安排延迟退房吗？',
        phonetic: 'Qǐngwèn míngtiān kěyǐ bāng wǒ ānpái yánchí tuìfáng ma?',
        vi: 'Cho hỏi ngày mai khách sạn có thể hỗ trợ mình trả phòng muộn không?',
      },
    ],
    chunks: [
      {
        phrase: '我订了一间大床房',
        phonetic: 'Wǒ dìng le yì jiān dàchuángfáng',
        vi: 'Mình đã đặt một phòng giường đôi lớn.',
        tip: 'Lượng từ phòng là 间 (jiān), biến điệu 一 thành yì jiān.',
      },
      {
        phrase: '早餐在二楼七点开始',
        phonetic: 'Zǎocān zài èrlóu qī diǎn kāishǐ',
        vi: 'Bữa sáng ở tầng 2 bắt đầu lúc 7 giờ.',
        tip: 'Tách rõ 早 (zǎo - thanh 3 sâu) và 餐 (cān - thanh 1 ngang).',
      },
      {
        phrase: '安排延迟退房',
        phonetic: 'ānpái yánchí tuìfáng',
        vi: 'Sắp xếp trả phòng muộn (late checkout).',
        tip: 'Cụm cực hữu ích khi đi du lịch công tác.',
      },
    ],
    roleplay: {
      coachPrompt: '您好！请问您有预订房间吗？',
      coachPhonetic: 'Nín hǎo! Qǐngwèn nín yǒu yùdìng fángjiān ma?',
      coachVi: 'Chào chị! Chị đã đặt phòng trước chưa ạ?',
      targetReply: '有的，我订了一间大床房，住三个晚上。',
      targetPhonetic: 'Yǒu de, wǒ dìng le yì jiān dàchuángfáng, zhù sān gè wǎnshang.',
      targetVi: 'Có rồi, mình đặt một phòng giường lớn, ở ba đêm.',
      hintVi: 'Gợi ý: "有的，我订了一间大床房..."',
    },
    shadowing: {
      text: '请问明天可以帮我安排延迟退房吗？',
      phonetic: 'Qǐngwèn míngtiān kěyǐ bāng wǒ ānpái yánchí tuìfáng ma?',
      vi: 'Cho hỏi ngày mai có thể sắp xếp giúp tôi trả phòng muộn được không?',
      focus: 'Nhấn nhẹ 延迟 (yánchí) và 退房 (tuìfáng) rõ 4 thanh',
    },
  },
  {
    id: 'ep-zh-4',
    icon: '💼',
    title: 'Họp Nhóm Văn Phòng',
    subtitle: 'Báo cáo tiến độ và đề xuất giải pháp mượt mà',
    level: 'HSK 4–5',
    ambience: 'meeting',
    accent: 'indigo',
    speakers: DEFAULT_SPEAKERS.zh,
    dialogue: [
      {
        speaker: 'A',
        text: '这个项目的进度怎么样？能按时完成吗？',
        phonetic: 'Zhège xiàngmù de jìndù zěnmeyàng? Néng ànshí wánchéng ma?',
        vi: 'Tiến độ dự án này thế nào rồi? Có hoàn thành đúng hạn được không?',
      },
      {
        speaker: 'B',
        text: '总体很顺利，目前只剩最后一部分在确认。',
        phonetic: 'Zǒngtǐ hěn shùnlì, mùqián zhǐ shèng zuìhòu yí bùfen zài quèrèn.',
        vi: 'Nhìn chung rất thuận lợi, hiện chỉ còn phần cuối cùng đang chờ xác nhận.',
      },
      {
        speaker: 'A',
        text: '太棒了！有什么需要团队配合的地方吗？',
        phonetic: 'Tài bàng le! Yǒu shénme xūyào tuánduì pèihé de dìfang ma?',
        vi: 'Tuyệt lắm! Có điểm nào cần cả nhóm phối hợp thêm không?',
      },
      {
        speaker: 'B',
        text: '如果大家周三前反馈意见，我们就能提前上线。',
        phonetic: 'Rúguǒ dàjiā zhōusān qián fǎnkuì yìjiàn, wǒmen jiù néng tíqián shàngxiàn.',
        vi: 'Nếu mọi người góp ý trước thứ Tư thì tụi mình có thể ra mắt sớm luôn.',
      },
    ],
    chunks: [
      {
        phrase: '总体很顺利',
        phonetic: 'Zǒngtǐ hěn shùnlì',
        vi: 'Nhìn chung rất thuận lợi.',
        tip: 'Mở đầu báo cáo ngắn gọn chuẩn sếp Trung.',
      },
      {
        phrase: '只剩最后一部分在确认',
        phonetic: 'Zhǐ shèng zuìhòu yí bùfen zài quèrèn',
        vi: 'Chỉ còn phần cuối cùng đang xác nhận.',
        tip: 'Giữ rõ âm cong lưỡi sh trong 剩 (shèng).',
      },
      {
        phrase: '提前上线',
        phonetic: 'tíqián shàngxiàn',
        vi: 'Đưa lên sóng / triển khai sớm hơn kế hoạch.',
        tip: 'Thanh 2 đi lên ở 提前 (tíqián) rồi thanh 4 dứt khoát ở 上线 (shàngxiàn).',
      },
    ],
    roleplay: {
      coachPrompt: '这个项目的进度怎么样？能按时完成吗？',
      coachPhonetic: 'Zhège xiàngmù de jìndù zěnmeyàng? Néng ànshí wánchéng ma?',
      coachVi: 'Tiến độ dự án này thế nào rồi? Kịp tiến độ không?',
      targetReply: '总体很顺利，目前只剩最后一部分在确认。',
      targetPhonetic: 'Zǒngtǐ hěn shùnlì, mùqián zhǐ shèng zuìhòu yí bùfen zài quèrèn.',
      targetVi: 'Nhìn chung rất suôn sẻ, hiện chỉ còn phần cuối đang xác nhận.',
      hintVi: 'Gợi ý: "总体很顺利，目前只剩..."',
    },
    shadowing: {
      text: '如果大家周三前反馈意见，我们就能提前上线。',
      phonetic: 'Rúguǒ dàjiā zhōusān qián fǎnkuì yìjiàn, wǒmen jiù néng tíqián shàngxiàn.',
      vi: 'Nếu mọi người phản hồi ý kiến trước thứ Tư, chúng ta có thể ra mắt sớm.',
      focus: 'Ngắt tự nhiên sau 意见 · Rõ thanh 4 ở 上线 (shàngxiàn)',
    },
  },
  {
    id: 'ep-zh-5',
    icon: '🍜',
    title: 'Đi Ăn Lẩu Tứ Xuyên',
    subtitle: 'Chọn vị nước lẩu, độ cay và cụng ly thật tự nhiên',
    level: 'HSK 4',
    ambience: 'cafe',
    accent: 'emerald',
    speakers: DEFAULT_SPEAKERS.zh,
    dialogue: [
      {
        speaker: 'A',
        text: '你能不能吃辣？要不要点一个鸳鸯锅？',
        phonetic: 'Nǐ néng bu néng chī là? Yào bu yào diǎn yí gè yuānyāngguō?',
        vi: 'Cậu ăn cay được không? Có muốn gọi nồi lẩu uyên ương hai ngăn không?',
      },
      {
        speaker: 'B',
        text: '太好了！我能吃微辣，这样大家都能吃得开心。',
        phonetic: 'Tài hǎo le! Wǒ néng chī wēilà, zhèyàng dàjiā dōu néng chī de kāixīn.',
        vi: 'Hay quá! Mình ăn được cay nhẹ, vậy là ai cũng ăn ngon miệng hết.',
      },
      {
        speaker: 'A',
        text: '那再点两盘牛肉和一份蔬菜拼盘吧！',
        phonetic: 'Nà zài diǎn liǎng pán niúròu hé yí fèn shūcài pīnpán ba!',
        vi: 'Thế gọi thêm hai đĩa thịt bò và một đĩa rau tổng hợp nhé!',
      },
      {
        speaker: 'B',
        text: '没问题，今晚辛苦大家了，干杯！',
        phonetic: 'Méi wèntí, jīnwǎn xīnkǔ dàjiā le, gānbēi!',
        vi: 'Không vấn đề gì, tối nay mọi người vất vả rồi, cụng ly nào!',
      },
    ],
    chunks: [
      {
        phrase: '点一个鸳鸯锅',
        phonetic: 'Diǎn yí gè yuānyāngguō',
        vi: 'Gọi một nồi lẩu uyên ương (nửa cay nửa thanh).',
        tip: 'Thanh 1 giữ đều ở 鸳鸯锅 (yuānyāngguō).',
      },
      {
        phrase: '我能吃微辣',
        phonetic: 'Wǒ néng chī wēilà',
        vi: 'Mình ăn được cay nhẹ.',
        tip: 'Hữu ích khi gọi món ở bất kỳ nhà hàng Trung Hoa nào.',
      },
      {
        phrase: '大家都能吃得开心',
        phonetic: 'Dàjiā dōu néng chī de kāixīn',
        vi: 'Mọi người đều ăn uống vui vẻ.',
        tip: 'Đọc nhẹ bổ ngữ trạng thái 得 (de).',
      },
    ],
    roleplay: {
      coachPrompt: '你能不能吃辣？要不要点一个鸳鸯锅？',
      coachPhonetic: 'Nǐ néng bu néng chī là? Yào bu yào diǎn yí gè yuānyāngguō?',
      coachVi: 'Cậu ăn cay được không? Có gọi lẩu hai ngăn không?',
      targetReply: '太好了！我能吃微辣，这样大家都能吃得开心。',
      targetPhonetic: 'Tài hǎo le! Wǒ néng chī wēilà, zhèyàng dàjiā dōu néng chī de kāixīn.',
      targetVi: 'Hay quá! Mình ăn cay nhẹ, vậy là ai cũng ăn vui vẻ.',
      hintVi: 'Gợi ý: "太好了！我能吃微辣..."',
    },
    shadowing: {
      text: '太好了！我能吃微辣，这样大家都能吃得开心。',
      phonetic: 'Tài hǎo le! Wǒ néng chī wēilà, zhèyàng dàjiā dōu néng chī de kāixīn.',
      vi: 'Tuyệt quá! Mình ăn được cay nhẹ, như vậy mọi người đều ăn vui vẻ.',
      focus: 'Bật nhẹ cảm xúc vui ở 太好了 · Nối nhịp mượt 吃得开心',
    },
  },
  {
    id: 'ep-zh-6',
    icon: '🎯',
    title: 'Thảo Luận Xu Hướng AI & Công Việc',
    subtitle: 'Trình bày quan điểm sắc bén bằng tiếng Trung cao cấp',
    level: 'HSK 5–6',
    ambience: 'meeting',
    accent: 'violet',
    speakers: DEFAULT_SPEAKERS.zh,
    dialogue: [
      {
        speaker: 'A',
        text: '你觉得人工智能会不会取代大多数人的工作？',
        phonetic: 'Nǐ juéde réngōng zhìnéng huì bu huì qǔdài dàduōshù rén de gōngzuò?',
        vi: 'Chị nghĩ trí tuệ nhân tạo có thay thế công việc của phần lớn mọi người không?',
      },
      {
        speaker: 'B',
        text: '与其说是取代，不如说它会大大提升我们的效率。',
        phonetic: 'Yǔqí shuō shì qǔdài, bùrú shuō tā huì dàdà tíshēng wǒmen de xiàolǜ.',
        vi: 'Thay vì nói là thay thế, chi bằng nói nó giúp nâng cao hiệu suất của chúng ta vượt bậc.',
      },
      {
        speaker: 'A',
        text: '说得很有道理，关键还是看怎么灵活运用工具。',
        phonetic: 'Shuō de hěn yǒu dàolǐ, guānjiàn háishi kàn zěnme línghuó yùnyòng gōngjù.',
        vi: 'Nói có lý lắm, mấu chốt vẫn là biết cách vận dụng công cụ linh hoạt thế nào.',
      },
      {
        speaker: 'B',
        text: '没错，保持学习和适应变化才是最核心的竞争力。',
        phonetic: 'Méicuò, bǎochí xuéxí hé shìyìng biànhuà cái shì zuì héxīn de jìngzhēnglì.',
        vi: 'Đúng vậy, giữ tinh thần học hỏi và thích nghi mới là năng lực cạnh tranh cốt lõi nhất.',
      },
    ],
    chunks: [
      {
        phrase: '与其说是…，不如说…',
        phonetic: 'Yǔqí shuō shì..., bùrú shuō...',
        vi: 'Thay vì nói là..., chi bằng nói là...',
        tip: 'Cấu trúc vàng HSK 5–6 giúp câu nói nghe thông minh và thuyết phục.',
      },
      {
        phrase: '关键还是看怎么灵活运用',
        phonetic: 'Guānjiàn háishi kàn zěnme línghuó yùnyòng',
        vi: 'Mấu chốt vẫn là xem cách vận dụng linh hoạt thế nào.',
        tip: 'Nhấn mạnh 关键 (guānjiàn) ở đầu vế câu.',
      },
      {
        phrase: '最核心的竞争力',
        phonetic: 'zuì héxīn de jìngzhēnglì',
        vi: 'Năng lực cạnh tranh cốt lõi nhất.',
        tip: 'Thanh 4 sắc nét ở 竞 (jìng) và 力 (lì).',
      },
    ],
    roleplay: {
      coachPrompt: '你觉得人工智能会不会取代大多数人的工作？',
      coachPhonetic: 'Nǐ juéde réngōng zhìnéng huì bu huì qǔdài dàduōshù rén de gōngzuò?',
      coachVi: 'Chị có nghĩ AI sẽ thay thế công việc của đa số mọi người không?',
      targetReply: '与其说是取代，不如说它会大大提升我们的效率。',
      targetPhonetic: 'Yǔqí shuō shì qǔdài, bùrú shuō tā huì dàdà tíshēng wǒmen de xiàolǜ.',
      targetVi: 'Thay vì nói thay thế, chi bằng nói nó tăng mạnh hiệu suất cho chúng ta.',
      hintVi: 'Gợi ý: Dùng mẫu "与其说是取代，不如说..."',
    },
    shadowing: {
      text: '与其说是取代，不如说它会大大提升我们的效率。',
      phonetic: 'Yǔqí shuō shì qǔdài, bùrú shuō tā huì dàdà tíshēng wǒmen de xiàolǜ.',
      vi: 'Thay vì nói là thay thế, chi bằng nói nó giúp nâng cao hiệu suất vượt bậc.',
      focus: 'Ngắt nhịp cân xứng 2 vế · Rõ âm ü ở 效率 (xiàolǜ)',
    },
  },
  ...EXTRA_ZH_EPISODES,
  ...IMMERSION_ZH_V67_EXTRA,
];

// ==================== 3. RUSSIAN IMMERSION EPISODES (5 EPISODES) ====================
export const RU_IMMERSION_EPISODES = [
  {
    id: 'ep-ru-1',
    icon: '☕',
    title: 'Quán Cà Phê Giữa Lòng Moskva',
    subtitle: 'Chào hỏi ấm áp và gọi cà phê tự nhiên bằng tiếng Nga',
    level: 'A1–A2',
    ambience: 'cafe',
    accent: 'amber',
    speakers: DEFAULT_SPEAKERS.ru,
    dialogue: [
      {
        speaker: 'A',
        text: 'Доброе утро! Что вы будете заказывать сегодня?',
        phonetic: 'Dóbroye útro! Shto vy búdete zakázyvat segódnya?',
        vi: 'Chào buổi sáng! Hôm nay anh/chị muốn gọi món gì ạ?',
      },
      {
        speaker: 'B',
        text: 'Здравствуйте! Можно, пожалуйста, один капучино без сахара?',
        phonetic: 'Zdrávstvuyte! Mózhno, pozháluysta, odín kapuchíno bez sákhara?',
        vi: 'Xin chào! Làm ơn cho tôi một ly cappuccino không đường nhé?',
      },
      {
        speaker: 'A',
        text: 'Конечно! Хотите свежий круассан к кофе?',
        phonetic: 'Konéchno! Khotíte svézhiy kruassán k kófe?',
        vi: 'Dĩ nhiên rồi! Anh/chị có muốn thêm bánh sừng bò nóng kèm cà phê không?',
      },
      {
        speaker: 'B',
        text: 'Да, с удовольствием! Сколько с меня?',
        phonetic: 'Da, s udovólstviyem! Skólko s menyá?',
        vi: 'Có, vui vẻ quá! Tổng của tôi hết bao nhiêu ạ?',
      },
    ],
    chunks: [
      {
        phrase: 'Можно, пожалуйста, один капучино?',
        phonetic: 'Mózhno, pozháluysta, odín kapuchíno?',
        vi: 'Cho tôi một ly cappuccino được không ạ?',
        tip: 'Câu thần chú lịch sự nhất khi gọi món ở Nga.',
      },
      {
        phrase: 'Да, с удовольствием!',
        phonetic: 'Da, s udovólstviyem!',
        vi: 'Vâng, rất sẵn lòng / tuyệt quá!',
        tip: 'Nhấn mạnh vào âm "-vól-" trong удовольствием.',
      },
      {
        phrase: 'Сколько с меня?',
        phonetic: 'Skólko s menyá?',
        vi: 'Của tôi hết bao nhiêu tiền?',
        tip: 'Ngắn gọn, cực chuẩn giao tiếp người bản xứ Moskva.',
      },
    ],
    roleplay: {
      coachPrompt: 'Доброе утро! Что вы будете заказывать сегодня?',
      coachPhonetic: 'Dóbroye útro! Shto vy búdete zakázyvat segódnya?',
      coachVi: 'Chào buổi sáng! Hôm nay anh/chị gọi món gì ạ?',
      targetReply: 'Здравствуйте! Можно, пожалуйста, один капучино без сахара?',
      targetPhonetic: 'Zdrávstvuyte! Mózhno, pozháluysta, odín kapuchíno bez sákhara?',
      targetVi: 'Xin chào! Cho tôi một ly cappuccino không đường nhé?',
      hintVi: 'Gợi ý: "Можно, пожалуйста, один капучино..."',
    },
    shadowing: {
      text: 'Здравствуйте! Можно, пожалуйста, один капучино без сахара?',
      phonetic: 'Zdrávstvuyte! Mózhno, pozháluysta, odín kapuchíno bez sákhara?',
      vi: 'Xin chào! Làm ơn cho tôi một ly cappuccino không đường nhé?',
      focus: 'Đọc nhẹ "пожалуйста" · Nhấn trọng âm "капуЧИно" & "САхара"',
    },
  },
  {
    id: 'ep-ru-2',
    icon: '🚇',
    title: 'Đi Tàu Điện Ngầm & Hỏi Đường',
    subtitle: 'Hỏi hướng tới Quảng trường Đỏ cực nhanh gọn',
    level: 'A1–A2',
    ambience: 'airport',
    accent: 'sky',
    speakers: DEFAULT_SPEAKERS.ru,
    dialogue: [
      {
        speaker: 'A',
        text: 'Извините, вы не подскажете, где ближайшая станция метро?',
        phonetic: 'Izviníte, vy ne podskázhete, gde blizháishaya stántsiya metró?',
        vi: 'Xin lỗi, anh/chị chỉ giúp tôi ga tàu điện ngầm gần nhất ở đâu được không?',
      },
      {
        speaker: 'B',
        text: 'Идите прямо, потом поверните направо. Это пять минут пешком.',
        phonetic: 'Idíte pryámo, potóm poverníte naprávo. Éto pyat minút peshkóm.',
        vi: 'Anh cứ đi thẳng rồi rẽ phải. Chỉ mất 5 phút đi bộ thôi.',
      },
      {
        speaker: 'A',
        text: 'Большое спасибо! А какая линия идёт до Красной площади?',
        phonetic: 'Bolshóye spasíbo! A kakáya líniya idyót do Krásnoy plóshchadi?',
        vi: 'Cảm ơn nhiều ạ! Tuyến nào đi tới Quảng trường Đỏ nhỉ?',
      },
      {
        speaker: 'B',
        text: 'Красная линия. Выходите на станции Охотный ряд.',
        phonetic: 'Krásnaya líniya. Vykhodíte na stántsii Okhótnyy ryad.',
        vi: 'Tuyến đỏ nhé. Xuống ở ga Okhotny Ryad ạ.',
      },
    ],
    chunks: [
      {
        phrase: 'Вы не подскажете, где метро?',
        phonetic: 'Vy ne podskázhete, gde metró?',
        vi: 'Bạn chỉ giúp mình ga tàu điện ngầm ở đâu nhé?',
        tip: 'Mở đầu "Вы не подскажете" lịch sự hơn nhiều so với "Скажите".',
      },
      {
        phrase: 'Идите прямо, потом направо.',
        phonetic: 'Idíte pryámo, potóm naprávo.',
        vi: 'Đi thẳng rồi rẽ phải.',
        tip: 'Nhấn chắc trọng âm ở PRYÁmo và naPRÁvo.',
      },
      {
        phrase: 'Это пять минут пешком.',
        phonetic: 'Éto pyat minút peshkóm.',
        vi: 'Mất khoảng 5 phút đi bộ thôi.',
        tip: 'Đọc chữ o không mang trọng âm thành âm "a" nhẹ (akanye).',
      },
    ],
    roleplay: {
      coachPrompt: 'Извините, где ближайшая станция метро?',
      coachPhonetic: 'Izviníte, gde blizháishaya stántsiya metró?',
      coachVi: 'Xin lỗi, ga tàu điện ngầm gần nhất ở đâu ạ?',
      targetReply: 'Идите прямо, потом направо. Это пять минут пешком.',
      targetPhonetic: 'Idíte pryámo, potóm naprávo. Éto pyat minút peshkóm.',
      targetVi: 'Đi thẳng rồi rẽ phải. Mất 5 phút đi bộ thôi ạ.',
      hintVi: 'Gợi ý: "Идите прямо, потом направо..."',
    },
    shadowing: {
      text: 'Идите прямо, потом поверните направо. Это пять минут пешком.',
      phonetic: 'Idíte pryámo, potóm poverníte naprávo. Éto pyat minút peshkóm.',
      vi: 'Đi thẳng, sau đó rẽ phải. Chỉ mất 5 phút đi bộ.',
      focus: 'Ngắt nhẹ sau прямо · Chú ý âm мягкий знак (ь) ở пять',
    },
  },
  {
    id: 'ep-ru-3',
    icon: '🏢',
    title: 'Gặp Gỡ Đối Tác Tại Văn Phòng',
    subtitle: 'Giới thiệu bản thân và thống nhất lịch họp chuyên nghiệp',
    level: 'B1',
    ambience: 'meeting',
    accent: 'indigo',
    speakers: DEFAULT_SPEAKERS.ru,
    dialogue: [
      {
        speaker: 'A',
        text: 'Очень приятно познакомиться! Как прошёл ваш перелёт?',
        phonetic: 'Óchen priyátno poznakómitsya! Kak proshól vash perelyót?',
        vi: 'Rất vui được làm quen! Chuyến bay của anh/chị vừa rồi thế nào?',
      },
      {
        speaker: 'B',
        text: 'Спасибо, всё отлично. Я рад обсудить наш новый проект.',
        phonetic: 'Spasíbo, vsyo otlíchno. Ya rad obsudít nash nóvyy proyékt.',
        vi: 'Cảm ơn, mọi thứ rất tuyệt. Tôi rất vui được bàn về dự án mới của chúng ta.',
      },
      {
        speaker: 'A',
        text: 'Давайте начнём с основных целей на этот квартал.',
        phonetic: 'Daváyte nachnyóm s osnovnýkh tséley na étot kvartál.',
        vi: 'Mình bắt đầu từ các mục tiêu chính cho quý này nhé.',
      },
      {
        speaker: 'B',
        text: 'Отличная идея. Я подготовил короткую презентацию.',
        phonetic: 'Otlíchnaya idéya. Ya podgotóvil korótkuyu prezentátsiyu.',
        vi: 'Ý kiến hay quá. Tôi đã chuẩn bị sẵn một bài trình bày ngắn gọn.',
      },
    ],
    chunks: [
      {
        phrase: 'Очень приятно познакомиться!',
        phonetic: 'Óchen priyátno poznakómitsya!',
        vi: 'Rất vui được làm quen!',
        tip: 'Nối mượt -тся thành âm /tsa/.',
      },
      {
        phrase: 'Давайте начнём с основных целей.',
        phonetic: 'Daváyte nachnyóm s osnovnýkh tséley.',
        vi: 'Hãy bắt đầu từ những mục tiêu chính.',
        tip: 'Trọng âm rơi vào "naCHNYÓM" (chữ ё luôn mang trọng âm).',
      },
      {
        phrase: 'Отличная идея!',
        phonetic: 'Otlíchnaya idéya!',
        vi: 'Một ý tưởng tuyệt vời!',
        tip: 'Nhấn mạnh âm "LÍCH" và "DÉ".',
      },
    ],
    roleplay: {
      coachPrompt: 'Очень приятно познакомиться! Как прошёл ваш перелёт?',
      coachPhonetic: 'Óchen priyátno poznakómitsya! Kak proshól vash perelyót?',
      coachVi: 'Rất vui được gặp anh/chị! Chuyến bay thế nào ạ?',
      targetReply: 'Спасибо, всё отлично. Я рад обсудить наш новый проект.',
      targetPhonetic: 'Spasíbo, vsyo otlíchno. Ya rad obsudít nash nóvyy proyékt.',
      targetVi: 'Cảm ơn, rất suôn sẻ. Tôi rất mong bàn về dự án mới.',
      hintVi: 'Gợi ý: "Спасибо, всё отлично. Я рад..."',
    },
    shadowing: {
      text: 'Спасибо, всё отлично. Я рад обсудить наш новый проект.',
      phonetic: 'Spasíbo, vsyo otlíchno. Ya rad obsudít nash nóvyy proyékt.',
      vi: 'Cảm ơn, mọi thứ tuyệt vời. Tôi rất vui được bàn về dự án mới.',
      focus: 'Đọc rõ "всё" (vsyo) và trọng âm "проЕКТ"',
    },
  },
  {
    id: 'ep-ru-4',
    icon: '🏨',
    title: 'Khách Sạn Saint Petersburg',
    subtitle: 'Nhận phòng êm ái và hỏi gợi ý chỗ dạo phố buổi tối',
    level: 'A2–B1',
    ambience: 'airport',
    accent: 'teal',
    speakers: DEFAULT_SPEAKERS.ru,
    dialogue: [
      {
        speaker: 'A',
        text: 'Добрый вечер! У меня забронирован номер на две ночи.',
        phonetic: 'Dóbryy vécher! U menyá zabronírovan nómer na dve nóchi.',
        vi: 'Chào buổi tối! Tôi có đặt một phòng cho hai đêm.',
      },
      {
        speaker: 'B',
        text: 'Пожалуйста, ваш паспорт. Вот ключ от номера четыреста пять.',
        phonetic: 'Pozháluysta, vash pásport. Vot klyuch ot nómera chetýresta pyat.',
        vi: 'Xin vui lòng cho xem hộ chiếu. Đây là chìa khóa phòng 405 ạ.',
      },
      {
        speaker: 'A',
        text: 'Скажите, где можно вкусно поужинать рядом?',
        phonetic: 'Skazhíte, gde mózhno vkúsno poúzhinat ryádom?',
        vi: 'Cho hỏi gần đây có chỗ nào ăn tối ngon không ạ?',
      },
      {
        speaker: 'B',
        text: 'На соседней улице есть уютный ресторан с русской кухней.',
        phonetic: 'Na sosédney úlitse yest uyútnyy restorán s rússkoy kúkhney.',
        vi: 'Ở phố bên cạnh có một nhà hàng ấm cúng phục vụ món Nga truyền thống.',
      },
    ],
    chunks: [
      {
        phrase: 'У меня забронирован номер.',
        phonetic: 'U menyá zabronírovan nómer.',
        vi: 'Tôi đã đặt trước phòng rồi.',
        tip: 'Nhấn chắc "-NÍ-" trong забронирован.',
      },
      {
        phrase: 'Где можно вкусно поужинать?',
        phonetic: 'Gde mózhno vkúsno poúzhinat?',
        vi: 'Có thể ăn tối ngon ở đâu nhỉ?',
        tip: 'Chữ "в" trong вкусно đọc nhẹ giống /f/.',
      },
      {
        phrase: 'Уютный ресторан рядом.',
        phonetic: 'Uyútnyy restorán ryádom.',
        vi: 'Nhà hàng ấm cúng ngay gần đây.',
        tip: 'Rung nhẹ chữ р trong ресторан & рядом.',
      },
    ],
    roleplay: {
      coachPrompt: 'Добрый вечер! Чем я могу вам помочь?',
      coachPhonetic: 'Dóbryy vécher! Chem ya mogú vam pomóch?',
      coachVi: 'Chào buổi tối! Tôi có thể giúp gì cho anh/chị ạ?',
      targetReply: 'Добрый вечер! У меня забронирован номер на две ночи.',
      targetPhonetic: 'Dóbryy vécher! U menyá zabronírovan nómer na dve nóchi.',
      targetVi: 'Chào buổi tối! Tôi có đặt một phòng cho hai đêm.',
      hintVi: 'Gợi ý: "У меня забронирован номер..."',
    },
    shadowing: {
      text: 'Скажите, где можно вкусно поужинать рядом?',
      phonetic: 'Skazhíte, gde mózhno vkúsno poúzhinat ryádom?',
      vi: 'Cho tôi hỏi gần đây có thể ăn tối ngon ở đâu?',
      focus: 'Lên nhẹ giọng ở từ hỏi "где" · Rõ trọng âm "поУжинать"',
    },
  },
  {
    id: 'ep-ru-5',
    icon: '🎭',
    title: 'Cuối Tuần Văn Hóa & Ẩm Thực Nga',
    subtitle: 'Chia sẻ sở thích đi nhà hát, công viên và ăn bánh blini',
    level: 'B1–B2',
    ambience: 'cafe',
    accent: 'violet',
    speakers: DEFAULT_SPEAKERS.ru,
    dialogue: [
      {
        speaker: 'A',
        text: 'Какие у вас планы на выходные? Пойдём в парк Горького?',
        phonetic: 'Kakíye u vas plány na vykhodnýye? Poidyóm v park Górkogo?',
        vi: 'Cuối tuần anh/chị có kế hoạch gì chưa? Mình ra công viên Gorky dạo nhé?',
      },
      {
        speaker: 'B',
        text: 'С удовольствием! А вечером можно зайти в кафе на блины и чай.',
        phonetic: 'S udovólstviyem! A vécherom mózhno zaytí v kafé na bliný i chay.',
        vi: 'Thích quá! Tối thì mình ghé quán thưởng thức bánh blini và uống trà nóng.',
      },
      {
        speaker: 'A',
        text: 'Звучит просто прекрасно. Погода на субботу будет солнечной!',
        phonetic: 'Zvuchít prósto prekrásno. Pogóda na subbótu búdet sólnechnoy!',
        vi: 'Nghe tuyệt vời làm sao. Dự báo thứ Bảy trời sẽ nắng đẹp đấy!',
      },
      {
        speaker: 'B',
        text: 'Тогда встречаемся в одиннадцать у главного входа.',
        phonetic: 'Togdá vstrecháyemsya v odínnadtsat u glávnogo vkhóda.',
        vi: 'Vậy hẹn gặp nhau lúc 11 giờ ngay cổng chính nhé!',
      },
    ],
    chunks: [
      {
        phrase: 'Какие у вас планы на выходные?',
        phonetic: 'Kakíye u vas plány na vykhodnýye?',
        vi: 'Cuối tuần bạn có kế hoạch gì?',
        tip: 'Câu mở lời kết bạn cực ấm áp với đồng nghiệp Nga.',
      },
      {
        phrase: 'Звучит просто прекрасно!',
        phonetic: 'Zvuchít prósto prekrásno!',
        vi: 'Nghe tuyệt vời luôn ấy!',
        tip: 'Nhấn mạnh PRÓsto và preKRÁsno.',
      },
      {
        phrase: 'Встречаемся у главного входа.',
        phonetic: 'Vstrecháyemsya u glávnogo vkhóda.',
        vi: 'Hẹn gặp ở cổng chính nhé.',
        tip: 'Âm -ого trong главного đọc thành /əvə/ tự nhiên.',
      },
    ],
    roleplay: {
      coachPrompt: 'Какие у вас планы на выходные?',
      coachPhonetic: 'Kakíye u vas plány na vykhodnýye?',
      coachVi: 'Cuối tuần này bạn có dự định gì chưa?',
      targetReply: 'Пойдём в парк, а вечером зайдём в кафе на блины и чай.',
      targetPhonetic: 'Poidyóm v park, a vécherom zaydyóm v kafé na bliný i chay.',
      targetVi: 'Mình đi công viên, tối ghé quán ăn bánh blini và uống trà nhé.',
      hintVi: 'Gợi ý: "Пойдём в парк, а вечером..."',
    },
    shadowing: {
      text: 'Звучит просто прекрасно. Погода на субботу будет солнечной!',
      phonetic: 'Zvuchít prósto prekrásno. Pogóda na subbótu búdet sólnechnoy!',
      vi: 'Nghe tuyệt vời quá! Thời tiết thứ Bảy sẽ nắng đẹp lắm!',
      focus: 'Lên giọng hứng khởi · Chữ "л" mềm nhẹ trong солнечной',
    },
  },
  ...EXTRA_RU_EPISODES,
];

// ==================== 4. INFINITE EPISODE THEME SEEDS ====================
const INFINITE_THEMES = {
  en: [
    { icon: '🏎️', title: 'Test Drive Experience', level: 'B2', ambience: 'meeting', accent: 'aurora' },
    { icon: '🌍', title: 'Global Remote Standup', level: 'B2–C1', ambience: 'meeting', accent: 'indigo' },
    { icon: '🏨', title: 'Boutique Hotel Check-in', level: 'B1–B2', ambience: 'airport', accent: 'sky' },
    { icon: '📈', title: 'Quarterly Growth Review', level: 'C1', ambience: 'meeting', accent: 'emerald' },
    { icon: '🎬', title: 'Movie Night Small Talk', level: 'B1', ambience: 'cafe', accent: 'violet' },
    { icon: '🏌️', title: 'Golf Course Networking', level: 'B2', ambience: 'cafe', accent: 'teal' },
  ],
  zh: [
    { icon: '🚄', title: 'Đi Tàu Cao Tốc Trung Quốc', level: 'HSK 3–4', ambience: 'airport', accent: 'sky' },
    { icon: '🏥', title: 'Đi Khám Bệnh & Mua Thuốc', level: 'HSK 4', ambience: 'meeting', accent: 'emerald' },
    { icon: '🎁', title: 'Chọn Quà Tặng Đối Tác', level: 'HSK 4–5', ambience: 'cafe', accent: 'rose' },
    { icon: '📊', title: 'Báo Cáo Doanh Thu Quý', level: 'HSK 5', ambience: 'meeting', accent: 'indigo' },
  ],
  ru: [
    { icon: '🛍️', title: 'Đi Mua Sắm Tại Arbat', level: 'A2', ambience: 'cafe', accent: 'rose' },
    { icon: '🚂', title: 'Tàu Đêm Đi Kazan', level: 'B1', ambience: 'airport', accent: 'indigo' },
    { icon: '🏥', title: 'Hiệu Thuốc & Sức Khỏe', level: 'A2–B1', ambience: 'meeting', accent: 'emerald' },
  ],
};

function getLibrary(lang = 'en') {
  if (lang === 'zh') return ZH_IMMERSION_EPISODES;
  if (lang === 'ru') return RU_IMMERSION_EPISODES;
  return EN_IMMERSION_EPISODES;
}

function getDefaultState(lang = 'en') {
  const lib = getLibrary(lang);
  return {
    unlockedCount: Math.min(3, lib.length),
    activeEpisodeId: lib[0]?.id || '',
    completedEpisodeIds: [],
    comboStreak: 0,
    bestCombo: 0,
    customEpisodes: [],
    infiniteSeed: 0,
    focusMode: false,
    lastAutoDateKey: '',
  };
}

export function getImmersionState(lang = 'en', nowMs = Date.now()) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  const lib = getLibrary(lang);
  const fallback = getDefaultState(lang);
  let st = { ...fallback };
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        st = {
          ...fallback,
          ...parsed,
          unlockedCount: Math.max(1, Math.min(lib.length, Number(parsed.unlockedCount) || fallback.unlockedCount)),
          completedEpisodeIds: Array.isArray(parsed.completedEpisodeIds) ? parsed.completedEpisodeIds : [],
          customEpisodes: Array.isArray(parsed.customEpisodes) ? parsed.customEpisodes : [],
          comboStreak: Math.max(0, Number(parsed.comboStreak) || 0),
          bestCombo: Math.max(0, Number(parsed.bestCombo) || 0),
          infiniteSeed: Math.max(0, Number(parsed.infiniteSeed) || 0),
          focusMode: Boolean(parsed.focusMode),
          lastAutoDateKey: typeof parsed.lastAutoDateKey === 'string' ? parsed.lastAutoDateKey : '',
        };
      }
    }
  } catch {
    st = { ...fallback };
  }

  // Automatically pick a fresh episode on each new Vietnam calendar day (UTC+7)
  const todayKey = getVnDateKey(nowMs);
  if (st.lastAutoDateKey !== todayKey && lib.length > 0) {
    const dayNum = getVnDayNumber(nowMs);
    const langSalt = lang === 'zh' ? 2 : lang === 'ru' ? 4 : 0;
    const uncompleted = lib.filter((ep) => !st.completedEpisodeIds.includes(ep.id));
    let candidates = uncompleted.length ? uncompleted : lib;
    if (candidates.length > 1) {
      const filtered = candidates.filter((ep) => ep.id !== st.activeEpisodeId);
      if (filtered.length) candidates = filtered;
    }
    const picked = candidates[(((dayNum + langSalt) % candidates.length) + candidates.length) % candidates.length] || lib[0];
    const pickedLibIdx = lib.findIndex((ep) => ep.id === picked.id);
    if (pickedLibIdx >= 0) {
      st.unlockedCount = Math.max(st.unlockedCount, pickedLibIdx + 1);
    }
    st.activeEpisodeId = picked.id;
    st.lastAutoDateKey = todayKey;
    saveImmersionState(lang, st);
  }
  return st;
}

function saveImmersionState(lang, st) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(st));
  } catch {}
}

export function getVisibleEpisodes(lang = 'en', st = null) {
  const state = st || getImmersionState(lang);
  const lib = getLibrary(lang);
  const unlocked = lib.slice(0, Math.min(lib.length, Math.max(1, state.unlockedCount)));
  return [...unlocked, ...(state.customEpisodes || [])];
}

export function getActiveEpisode(lang = 'en', overrideId = null, nowMs = Date.now()) {
  const state = getImmersionState(lang, nowMs);
  const visibleEpisodes = getVisibleEpisodes(lang, state);
  const targetId = overrideId || state.activeEpisodeId;
  const episode = visibleEpisodes.find((ep) => ep.id === targetId) || visibleEpisodes[0] || getLibrary(lang)[0];
  return {
    episode,
    visibleEpisodes,
    totalLibraryCount: getLibrary(lang).length + (state.customEpisodes || []).length,
    state,
  };
}

export function selectEpisode(lang = 'en', episodeId, nowMs = Date.now()) {
  const st = getImmersionState(lang, nowMs);
  st.activeEpisodeId = episodeId;
  st.lastAutoDateKey = getVnDateKey(nowMs);
  saveImmersionState(lang, st);
  return st;
}

export function shuffleTodayEpisode(lang = 'en', currentId = null, nowMs = Date.now()) {
  const st = getImmersionState(lang, nowMs);
  const lib = getLibrary(lang);
  const pool = [...lib, ...(st.customEpisodes || [])];
  if (!pool.length) return { episode: lib[0], state: st };
  const refId = currentId || st.activeEpisodeId;
  const curIdx = pool.findIndex((ep) => ep.id === refId);
  const nextEp = pool[(curIdx + 1) % pool.length] || pool[0];
  const libIdx = lib.findIndex((ep) => ep.id === nextEp.id);
  if (libIdx >= 0) {
    st.unlockedCount = Math.max(st.unlockedCount, libIdx + 1);
  }
  st.activeEpisodeId = nextEp.id;
  st.lastAutoDateKey = getVnDateKey(nowMs);
  saveImmersionState(lang, st);
  return { episode: nextEp, state: st };
}

export function setFocusMode(lang = 'en', enabled) {
  const st = getImmersionState(lang);
  st.focusMode = Boolean(enabled);
  saveImmersionState(lang, st);
  return st;
}

export function recordComboHit(lang = 'en', score = 0) {
  const st = getImmersionState(lang);
  const n = Number(score) || 0;
  if (n >= 80) {
    st.comboStreak = (st.comboStreak || 0) + 1;
    if (st.comboStreak > (st.bestCombo || 0)) st.bestCombo = st.comboStreak;
  } else if (n < 65) {
    st.comboStreak = 0;
  }
  saveImmersionState(lang, st);
  return {
    comboStreak: st.comboStreak,
    bestCombo: st.bestCombo,
    isHot: st.comboStreak >= 2,
  };
}

export function completeEpisode(lang = 'en', episodeId) {
  const st = getImmersionState(lang);
  let justCompleted = false;
  if (episodeId && !st.completedEpisodeIds.includes(episodeId)) {
    st.completedEpisodeIds.push(episodeId);
    justCompleted = true;
  }
  saveImmersionState(lang, st);
  return { state: st, justCompleted };
}

function readSavedApiKeys(lang = 'en') {
  try {
    if (typeof localStorage === 'undefined') return { gemini: '', openai: '' };
    if (lang === 'zh') {
      const raw = localStorage.getItem('huaspeak_daily_state_v1');
      const p = raw ? JSON.parse(raw)?.profile : {};
      return { gemini: p?.geminiApiKey || '', openai: p?.openaiApiKey || '' };
    }
    const raw = localStorage.getItem('uspeak_daily_state_v1') || localStorage.getItem('uspeak_state_v1');
    const p = raw ? JSON.parse(raw)?.profile : {};
    return { gemini: p?.geminiApiKey || '', openai: p?.openaiApiKey || '' };
  } catch {
    return { gemini: '', openai: '' };
  }
}

async function tryCloudGenerateEpisode(lang, topicTitle) {
  if (typeof fetch !== 'function') return null;
  const { gemini, openai } = readSavedApiKeys(lang);
  if (!gemini && !openai) return null;

  const langLabel = lang === 'zh' ? 'Mandarin Chinese (Simplified)' : lang === 'ru' ? 'Russian' : 'Natural American English';
  const prompt = `Create 1 short 5-minute language episode in ${langLabel} about "${topicTitle}" for Vietnamese learners. Return STRICT JSON ONLY: {"level":"B2","dialogue":[{"speaker":"A","text":"","phonetic":"","vi":""},{"speaker":"B","text":"","phonetic":"","vi":""},{"speaker":"A","text":"","phonetic":"","vi":""},{"speaker":"B","text":"","phonetic":"","vi":""}],"chunks":[{"phrase":"","phonetic":"","vi":"","tip":""},{"phrase":"","phonetic":"","vi":"","tip":""},{"phrase":"","phonetic":"","vi":"","tip":""}],"roleplay":{"coachPrompt":"","coachPhonetic":"","coachVi":"","targetReply":"","targetPhonetic":"","targetVi":"","hintVi":""},"shadowing":{"text":"","phonetic":"","vi":"","focus":""}}`;

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 9000);
    let rawText = '';
    if (gemini) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(gemini)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: ctrl.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.7 },
          }),
        }
      );
      if (res.ok) {
        const j = await res.json();
        rawText = j?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      }
    } else if (openai) {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${openai}` },
        signal: ctrl.signal,
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.7,
          response_format: { type: 'json_object' },
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      if (res.ok) {
        const j = await res.json();
        rawText = j?.choices?.[0]?.message?.content || '';
      }
    }
    clearTimeout(timer);
    if (!rawText) return null;
    const parsed = JSON.parse(rawText);
    if (!Array.isArray(parsed.dialogue) || parsed.dialogue.length < 4 || !Array.isArray(parsed.chunks) || parsed.chunks.length < 3 || !parsed.roleplay?.targetReply || !parsed.shadowing?.text) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function buildOfflineEpisode(lang, title, icon, level, ambience, accent, seed) {
  const speakers = DEFAULT_SPEAKERS[lang] || DEFAULT_SPEAKERS.en;
  const id = `ep-custom-${lang}-${seed}-${Date.now().toString(36).slice(-4)}`;
  const cleanTitle = String(title || '').trim() || (lang === 'zh' ? 'Tình huống mới' : lang === 'ru' ? 'Tình huống mới' : 'New Scenario');

  if (lang === 'zh') {
    const base = ZH_IMMERSION_EPISODES[seed % ZH_IMMERSION_EPISODES.length];
    return {
      id,
      icon: icon || '✨',
      title: cleanTitle,
      subtitle: `Tập luyện tự tạo: ${cleanTitle} (2 giọng Bắc Kinh)`,
      level: level || 'HSK 4',
      ambience: ambience || 'cafe',
      accent: accent || 'violet',
      isCustom: true,
      speakers,
      dialogue: [
        { speaker: 'A', text: `你今天想聊聊关于${cleanTitle}的事情吗？`, phonetic: 'Nǐ jīntiān xiǎng liáoliao guānyú zhège huàtí de shìqing ma?', vi: `Hôm nay bạn muốn trò chuyện về chủ đề "${cleanTitle}" không?` },
        { speaker: 'B', text: base.dialogue[1].text, phonetic: base.dialogue[1].phonetic, vi: base.dialogue[1].vi },
        { speaker: 'A', text: '太好了！你有什么特别实用的建议吗？', phonetic: 'Tài hǎo le! Nǐ yǒu shénme tèbié shíyòng de jiànyì ma?', vi: 'Hay quá! Bạn có gợi ý nào thật thực tế không?' },
        { speaker: 'B', text: base.dialogue[3].text, phonetic: base.dialogue[3].phonetic, vi: base.dialogue[3].vi },
      ],
      chunks: base.chunks.map((c) => ({ ...c })),
      roleplay: { ...base.roleplay },
      shadowing: { ...base.shadowing },
    };
  }

  if (lang === 'ru') {
    const base = RU_IMMERSION_EPISODES[seed % RU_IMMERSION_EPISODES.length];
    return {
      id,
      icon: icon || '✨',
      title: cleanTitle,
      subtitle: `Tập luyện tự tạo: ${cleanTitle} (Dmitry & Svetlana)`,
      level: level || 'B1',
      ambience: ambience || 'cafe',
      accent: accent || 'violet',
      isCustom: true,
      speakers,
      dialogue: base.dialogue.map((d) => ({ ...d })),
      chunks: base.chunks.map((c) => ({ ...c })),
      roleplay: { ...base.roleplay },
      shadowing: { ...base.shadowing },
    };
  }

  return {
    id,
    icon: icon || '✨',
    title: cleanTitle,
    subtitle: `Tập luyện tự tạo: ${cleanTitle} (2 giọng Anh–Mỹ)`,
    level: level || 'B2–C1',
    ambience: ambience || 'cafe',
    accent: accent || 'aurora',
    isCustom: true,
    speakers,
    dialogue: [
      {
        speaker: 'A',
        text: 'Hey! I would love to hear your quick take on how to handle this smoothly.',
        phonetic: '/heɪ · aɪ wʊd lʌv tuː hɪr jʊr kwɪk teɪk ɑːn haʊ tuː ˈhændl ðɪs ˈsmuːðli/',
        vi: `Này! Tôi rất muốn nghe góc nhìn nhanh của anh về cách xử lý "${cleanTitle}" thật mượt.`,
      },
      {
        speaker: 'B',
        text: 'Honestly, keeping things simple and clear makes the biggest difference every single time.',
        phonetic: '/ˈɑːnɪstli ˈkiːpɪŋ θɪŋz ˈsɪmpl ænd klɪr meɪks ðə ˈbɪɡɪst ˈdɪfrəns ˈɛvri ˈsɪŋɡl taɪm/',
        vi: 'Thật lòng thì giữ mọi thứ đơn giản và rõ ràng luôn tạo ra khác biệt lớn nhất.',
      },
      {
        speaker: 'A',
        text: 'Totally agree. What is the first step you always take when you start?',
        phonetic: '/ˈtoʊtəli əˈɡriː · wʌt ɪz ðə fɜːrst stɛp ju ˈɔːlweɪz teɪk wɛn ju stɑːrt/',
        vi: 'Hoàn toàn đồng ý. Bước đầu tiên anh luôn làm khi bắt đầu là gì?',
      },
      {
        speaker: 'B',
        text: 'I listen closely first, confirm the main goal, and then propose one crisp next step.',
        phonetic: '/aɪ ˈlɪsən ˈkloʊsli fɜːrst · kənˈfɜːrm ðə meɪn ɡoʊl · ænd ðɛn prəˈpoʊz wʌn krɪsp nɛkst stɛp/',
        vi: 'Tôi lắng nghe kỹ trước, chốt mục tiêu chính, rồi đề xuất một bước tiếp theo gọn gàng.',
      },
    ],
    chunks: [
      {
        phrase: 'I would love to hear your quick take.',
        phonetic: '/aɪ wʊd lʌv tuː hɪr jʊr kwɪk teɪk/',
        vi: 'Tôi rất muốn nghe góc nhìn nhanh của bạn.',
        tip: 'Nối "love-to", nhấn chắc vào "QUICK take".',
      },
      {
        phrase: 'Keeping things simple makes the biggest difference.',
        phonetic: '/ˈkiːpɪŋ θɪŋz ˈsɪmpl meɪks ðə ˈbɪɡɪst ˈdɪfrəns/',
        vi: 'Giữ mọi thứ đơn giản tạo ra khác biệt lớn nhất.',
        tip: 'Rõ /θ/ trong "things" và /s/ cuối "difference".',
      },
      {
        phrase: 'Let us propose one crisp next step.',
        phonetic: '/lɛt ʌs prəˈpoʊz wʌn krɪsp nɛkst stɛp/',
        vi: 'Hãy đề xuất một bước tiếp theo rõ ràng.',
        tip: 'Đọc chắc đuôi /sp/ ở "crisp" và /st/ ở "next".',
      },
    ],
    roleplay: {
      coachPrompt: 'What is the first step you always take to handle this smoothly?',
      coachPhonetic: '/wʌt ɪz ðə fɜːrst stɛp ju ˈɔːlweɪz teɪk tuː ˈhændl ðɪs ˈsmuːðli/',
      coachVi: 'Bước đầu tiên anh luôn làm để xử lý việc này thật mượt là gì?',
      targetReply: 'I listen closely first, confirm the goal, and propose one crisp next step.',
      targetPhonetic: '/aɪ ˈlɪsən ˈkloʊsli fɜːrst · kənˈfɜːrm ðə ɡoʊl · ænd prəˈpoʊz wʌn krɪsp nɛkst stɛp/',
      targetVi: 'Tôi lắng nghe kỹ trước, xác nhận mục tiêu, rồi đề xuất một bước tiếp theo rõ ràng.',
      hintVi: 'Gợi ý: "I listen closely first, confirm the goal..."',
    },
    shadowing: {
      text: 'Honestly, keeping things simple and clear makes the biggest difference every single time.',
      phonetic: '/ˈɑːnɪstli ˈkiːpɪŋ θɪŋz ˈsɪmpl ænd klɪr meɪks ðə ˈbɪɡɪst ˈdɪfrəns ˈɛvri ˈsɪŋɡl taɪm/',
      vi: 'Thật lòng mà nói, giữ mọi thứ đơn giản và rõ ràng luôn tạo nên khác biệt lớn nhất.',
      focus: 'Ngắt nhẹ sau "Honestly" · Rõ cụm "BIGgest DIFference"',
    },
  };
}

export async function generateCustomEpisode(lang = 'en', customTopic = '') {
  const st = getImmersionState(lang);
  const themes = INFINITE_THEMES[lang] || INFINITE_THEMES.en;
  const clean = String(customTopic || '').trim();
  const picked = clean
    ? { icon: '✨', title: clean.slice(0, 32), level: lang === 'zh' ? 'HSK 4' : lang === 'ru' ? 'B1' : 'B2–C1', ambience: 'cafe', accent: 'aurora' }
    : themes[st.infiniteSeed % themes.length];

  const cloud = await tryCloudGenerateEpisode(lang, picked.title);
  let newEp;
  if (cloud) {
    const id = `ep-ai-${lang}-${st.infiniteSeed}-${Date.now().toString(36).slice(-4)}`;
    newEp = {
      id,
      icon: picked.icon,
      title: picked.title,
      subtitle: `Tập AI mới tinh: ${picked.title}`,
      level: cloud.level || picked.level,
      ambience: picked.ambience,
      accent: picked.accent,
      isCustom: true,
      speakers: DEFAULT_SPEAKERS[lang] || DEFAULT_SPEAKERS.en,
      dialogue: cloud.dialogue.slice(0, 4).map((d, i) => ({
        speaker: i % 2 === 0 ? 'A' : 'B',
        text: String(d.text || ''),
        phonetic: String(d.phonetic || ''),
        vi: String(d.vi || ''),
      })),
      chunks: cloud.chunks.slice(0, 3).map((c) => ({
        phrase: String(c.phrase || ''),
        phonetic: String(c.phonetic || ''),
        vi: String(c.vi || ''),
        tip: String(c.tip || ''),
      })),
      roleplay: {
        coachPrompt: String(cloud.roleplay.coachPrompt || ''),
        coachPhonetic: String(cloud.roleplay.coachPhonetic || ''),
        coachVi: String(cloud.roleplay.coachVi || ''),
        targetReply: String(cloud.roleplay.targetReply || ''),
        targetPhonetic: String(cloud.roleplay.targetPhonetic || ''),
        targetVi: String(cloud.roleplay.targetVi || ''),
        hintVi: String(cloud.roleplay.hintVi || ''),
      },
      shadowing: {
        text: String(cloud.shadowing.text || ''),
        phonetic: String(cloud.shadowing.phonetic || ''),
        vi: String(cloud.shadowing.vi || ''),
        focus: String(cloud.shadowing.focus || ''),
      },
    };
  } else {
    newEp = buildOfflineEpisode(lang, picked.title, picked.icon, picked.level, picked.ambience, picked.accent, st.infiniteSeed);
  }

  st.infiniteSeed += 1;
  st.customEpisodes.push(newEp);
  if (st.customEpisodes.length > 14) st.customEpisodes = st.customEpisodes.slice(-14);
  st.activeEpisodeId = newEp.id;
  saveImmersionState(lang, st);
  return {
    episode: newEp,
    source: cloud ? 'cloud-ai' : 'offline-engine',
    state: st,
  };
}

export async function advanceOrCreateNextEpisode(lang = 'en', currentEpisodeId = null) {
  const st = getImmersionState(lang);
  const lib = getLibrary(lang);
  if (currentEpisodeId && !st.completedEpisodeIds.includes(currentEpisodeId)) {
    st.completedEpisodeIds.push(currentEpisodeId);
  }

  if (st.unlockedCount < lib.length) {
    const nextEp = lib[st.unlockedCount];
    st.unlockedCount += 1;
    st.activeEpisodeId = nextEp.id;
    saveImmersionState(lang, st);
    return {
      episode: nextEp,
      created: 'unlocked',
      message: `Đã mở tập mới: ${nextEp.icon} ${nextEp.title}!`,
      state: st,
    };
  }

  const visible = getVisibleEpisodes(lang, st);
  const nextUnfinished = visible.find((e) => !st.completedEpisodeIds.includes(e.id) && e.id !== currentEpisodeId);
  if (nextUnfinished) {
    st.activeEpisodeId = nextUnfinished.id;
    saveImmersionState(lang, st);
    return {
      episode: nextUnfinished,
      created: 'switched',
      message: `Chuyển sang tập tiếp theo: ${nextUnfinished.icon} ${nextUnfinished.title}!`,
      state: st,
    };
  }

  const gen = await generateCustomEpisode(lang, '');
  return {
    episode: gen.episode,
    created: 'generated',
    message: `Đã tạo tập phim mới tinh: ${gen.episode.icon} ${gen.episode.title}!`,
    state: gen.state,
  };
}
