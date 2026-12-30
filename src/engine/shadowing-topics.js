// USpeak & HuaSpeak — Continuous Infinite Shadowing Topics Engine (EN & ZH)
// Keeps topics changing continuously: finishing a topic automatically unlocks the next topic
// or generates a brand-new 6-sentence topic (via Cloud AI if configured, or instant rich offline pool).
import { getVnDateKey, getVnDayNumber } from './daily-rotation.js';
import {
  EN_SHADOWING_TOPICS_EXTRA,
  ZH_SHADOWING_TOPICS_EXTRA,
} from '../data/shadowing-topics-expansion.js';

const STORAGE_KEYS = {
  en: 'uspeak_shadow_topics_state_v1',
  zh: 'huaspeak_shadow_topics_state_v1',
};

// ==================== 1. ENGLISH SHADOWING TOPICS (10 TOPICS × 6 = 60 SENTENCES) ====================
export const EN_SHADOWING_TOPICS = [
  {
    id: 'ev-exec',
    icon: '🚗',
    title: 'EV & Điều hành',
    level: 'B1–C1',
    sentences: [
      {
        id: 'sh-1',
        level: 'B1',
        tag: 'Giao tiếp hàng ngày',
        text: 'Thanks for making time today. Let us dive right into the key updates.',
        ipa: '/θæŋks fɔːr ˈmeɪkɪŋ taɪm təˈdeɪ · lɛt ʌs daɪv raɪt ˈɪntuː ðə kiː ˈʌpdeɪts/',
        vi: 'Cảm ơn đã dành thời gian hôm nay. Hãy đi thẳng vào các cập nhật chính nhé.',
        focus: 'Nối âm "dive right-into" · Nhấn "making time" & "key updates"',
      },
      {
        id: 'sh-2',
        level: 'B2',
        tag: 'EV Executive',
        text: 'Our electric SUV delivers both impressive range and an ultra-quiet ride.',
        ipa: '/ˈaʊər ɪˈlɛktrɪk ɛs-juː-ˈviː dɪˈlɪvərz boʊθ ɪmˈprɛsɪv reɪndʒ ænd æn ˈʌltrə ˈkwaɪət raɪd/',
        vi: 'Mẫu SUV điện của chúng tôi mang lại cả tầm di chuyển ấn tượng lẫn độ êm vượt trội.',
        focus: 'Phát âm rõ /dʒ/ cuối từ "range" và âm /r/ cong lưỡi trong "ride"',
      },
      {
        id: 'sh-3',
        level: 'B2',
        tag: 'Đàm phán & Sales',
        text: 'If we look at the total cost of ownership, switching to electric saves a lot.',
        ipa: '/ɪf wiː lʊk æt ðə ˈtoʊtəl kɑːst ʌv ˈoʊnərʃɪp · ˈswɪtʃɪŋ tuː ɪˈlɛktrɪk seɪvz ə lɑːt/',
        vi: 'Nếu xét tổng chi phí sở hữu, chuyển sang xe điện tiết kiệm rất đáng kể.',
        focus: 'Flap T trong "total" (/ˈtoʊɾəl/) · Ngắt nhịp tự nhiên sau "ownership"',
      },
      {
        id: 'sh-4',
        level: 'B2',
        tag: 'Lãnh đạo đội ngũ',
        text: 'Great job hitting the monthly target. Now let us focus on customer retention.',
        ipa: '/ɡreɪt dʒɑːb ˈhɪtɪŋ ðə ˈmʌnθli ˈtɑːrɡɪt · naʊ lɛt ʌs ˈfoʊkəs ɑːn ˈkʌstəmər rɪˈtɛnʃən/',
        vi: 'Làm tốt lắm khi đã đạt chỉ tiêu tháng. Giờ hãy tập trung vào giữ chân khách hàng.',
        focus: 'Âm /θ/ trong "monthly" · Trọng âm rơi vào "-ten-" trong "retention"',
      },
      {
        id: 'sh-5',
        level: 'C1',
        tag: 'Tốc độ bản xứ',
        text: 'Honestly, what sets us apart is our fast charging network and after-sales service.',
        ipa: '/ˈɑːnɪstli wʌt sɛts ʌs əˈpɑːrt ɪz ˈaʊər fæst ˈtʃɑːrdʒɪŋ ˈnɛtwɜːrk ænd ˈæftər seɪlz ˈsɜːrvɪs/',
        vi: 'Thật lòng mà nói, điều tạo nên khác biệt của chúng tôi là mạng lưới sạc nhanh và hậu mãi.',
        focus: 'Đọc lướt "sets-us apart" · Rõ đuôi /s/ trong "sales service"',
      },
      {
        id: 'sh-6',
        level: 'C1',
        tag: 'Chốt cuộc họp',
        text: 'That sounds like a solid plan. Keep me posted if any blockers come up.',
        ipa: '/ðæt saʊndz laɪk ə ˈsɑːlɪd plæn · kiːp miː ˈpoʊstɪd ɪf ˈɛni ˈblɑːkərz kʌm ʌp/',
        vi: 'Nghe như một kế hoạch rất chắc chắn đấy. Cứ cập nhật cho tôi nếu có vướng mắc gì nhé.',
        focus: 'Nối "sounds like-a" · Giọng đi xuống dứt khoát ở "come up"',
      },
    ],
  },
  {
    id: 'sales-neg',
    icon: '🤝',
    title: 'Đàm phán & Sales',
    level: 'B2–C1',
    sentences: [
      {
        id: 'sn-1',
        level: 'B2',
        tag: 'Xử lý giá',
        text: 'I hear your point on pricing, so let me break down the real value you get.',
        ipa: '/aɪ hɪr jʊr pɔɪnt ɑːn ˈpraɪsɪŋ · soʊ lɛt mi breɪk daʊn ðə riːl ˈvæljuː ju ɡɛt/',
        vi: 'Tôi hiểu băn khoăn về giá của anh/chị, để tôi phân tích rõ giá trị thực anh/chị nhận được.',
        focus: 'Nối "break down" · Nhấn mạnh "real VALUE" và bật nhẹ /t/ cuối "get"',
      },
      {
        id: 'sn-2',
        level: 'B2',
        tag: 'Chốt quyền lợi',
        text: 'If you lock in the order this week, I can include priority delivery at no extra cost.',
        ipa: '/ɪf ju lɑːk ɪn ði ˈɔːrdər ðɪs wiːk · aɪ kæn ɪnˈkluːd praɪˈɔːrəti dɪˈlɪvəri æt noʊ ˈɛkstrə kɑːst/',
        vi: 'Nếu chốt đơn tuần này, bên em sẽ ưu tiên giao xe sớm không tính thêm phí.',
        focus: 'Nối "lock-in" và "at no extra" · Giữ rõ âm cuối /st/ ở "cost"',
      },
      {
        id: 'sn-3',
        level: 'B2',
        tag: 'Đôi bên cùng thắng',
        text: 'Let us find a flexible structure that protects both your budget and your timeline.',
        ipa: '/lɛt ʌs faɪnd ə ˈflɛksəbl ˈstrʌktʃər ðæt prəˈtɛkts boʊθ jʊr ˈbʌdʒɪt ænd jʊr ˈtaɪmlaɪn/',
        vi: 'Hãy cùng tìm phương án linh hoạt đảm bảo cả ngân sách lẫn tiến độ của anh/chị.',
        focus: 'Bật rõ /tʃ/ ở "structure" và /ts/ ở "protects" · Hạ giọng ở "timeline"',
      },
      {
        id: 'sn-4',
        level: 'C1',
        tag: 'Tạo niềm tin',
        text: 'Most of our corporate clients recover their upfront investment within the first two years.',
        ipa: '/moʊst ʌv aʊər ˈkɔːrpərɪt ˈklaɪənts rɪˈkʌvər ðɛr ˈʌpfrʌnt ɪnˈvɛstmənt wɪˈðɪn ðə fɜːrst tuː jɪrz/',
        vi: 'Đa số khách doanh nghiệp của chúng tôi hoàn vốn ban đầu chỉ trong 2 năm đầu tiên.',
        focus: 'Nối "most-of our" · Rõ đuôi /z/ ở "years" và trọng âm "in-VEST-ment"',
      },
      {
        id: 'sn-5',
        level: 'B2',
        tag: 'Mời lái thử',
        text: 'Numbers look good on paper, but ten minutes behind the wheel tells the whole story.',
        ipa: '/ˈnʌmbərz lʊk ɡʊd ɑːn ˈpeɪpər · bʌt tɛn ˈmɪnɪts bɪˈhaɪnd ðə wiːl tɛlz ðə hoʊl ˈstɔːri/',
        vi: 'Con số trên giấy rất đẹp, nhưng 10 phút cầm lái mới nói lên tất cả.',
        focus: 'Dừng nhịp ngắn sau "paper" · Giữ âm /l/ rõ ở "wheel" và "whole"',
      },
      {
        id: 'sn-6',
        level: 'C1',
        tag: 'Chốt bước tiếp',
        text: 'Would you be comfortable signing off once we confirm the warranty terms in writing?',
        ipa: '/wʊd ju bi ˈkʌmftərbl ˈsaɪnɪŋ ɔːf wʌns wi kənˈfɜːrm ðə ˈwɔːrənti tɜːrmz ɪn ˈraɪtɪŋ/',
        vi: 'Anh/chị có yên tâm ký duyệt ngay khi bên em xác nhận điều khoản bảo hành bằng văn bản không?',
        focus: 'Nối "Would-you" thành /wʊ-dʒu/ · Lên giọng nhẹ ở cuối câu hỏi',
      },
    ],
  },
  {
    id: 'daily-us',
    icon: '☕',
    title: 'Giao tiếp Mỹ',
    level: 'B1–B2',
    sentences: [
      {
        id: 'du-1',
        level: 'B1',
        tag: 'Mở lời sáng sớm',
        text: 'Morning! Grabbed a quick coffee on my way here, how is your day going so far?',
        ipa: '/ˈmɔːrnɪŋ · ɡræbd ə kwɪk ˈkɔːfi ɑːn maɪ weɪ hɪr · haʊ ɪz jʊr deɪ ˈɡoʊɪŋ soʊ fɑːr/',
        vi: 'Chào buổi sáng! Tôi vừa ghé mua ly cà phê nhanh trên đường tới đây, hôm nay bạn thế nào?',
        focus: 'Đọc nối "Grabbed-a" và "how-is" (/haʊz/) thật nhẹ nhàng tự nhiên',
      },
      {
        id: 'du-2',
        level: 'B1',
        tag: 'Kể chuyện cuối tuần',
        text: 'We ended up taking a spontaneous drive down the coast and loved every minute of it.',
        ipa: '/wi ˈɛndɪd ʌp ˈteɪkɪŋ ə spɑːnˈteɪniəs draɪv daʊn ðə koʊst ænd lʌvd ˈɛvri ˈmɪnɪt ʌv ɪt/',
        vi: 'Cuối cùng tụi tôi ngẫu hứng lái xe dọc bờ biển và tận hưởng từng phút giây.',
        focus: 'Nối "ended-up" và "minute-of-it" · Trọng âm "spon-TA-neous"',
      },
      {
        id: 'du-3',
        level: 'B2',
        tag: 'Hẹn giờ ăn trưa',
        text: 'I am starving! Do you feel like trying that new pho place around the corner?',
        ipa: '/aɪ æm ˈstɑːrvɪŋ · duː ju fiːl laɪk ˈtraɪɪŋ ðæt nuː fʌ pleɪs əˈraʊnd ðə ˈkɔːrnər/',
        vi: 'Tôi đói lắm rồi! Bạn có muốn thử quán phở mới mở ngay góc phố không?',
        focus: 'Cảm xúc hào hứng ở "STAR-ving!" · Nối "around the corner" mượt 1 hơi',
      },
      {
        id: 'du-4',
        level: 'B1',
        tag: 'Xin lặp lại lịch sự',
        text: 'Sorry, I missed that last part. Could you say it one more time a bit slower?',
        ipa: '/ˈsɑːri aɪ mɪst ðæt læst pɑːrt · kʊd ju seɪ ɪt wʌn mɔːr taɪm ə bɪt ˈsloʊər/',
        vi: 'Xin lỗi tôi lỡ nghe sót khúc cuối. Bạn nói lại chậm hơn một chút được không?',
        focus: 'Nối "Could-you" (/ˈkʊ-dʒu/) và "say-it" · Nhấn "bit SLOWER"',
      },
      {
        id: 'du-5',
        level: 'B2',
        tag: 'Khen đồng nghiệp',
        text: 'You really nailed that presentation — the whole room stayed hooked until the end.',
        ipa: '/ju ˈrɪəli neɪld ðæt ˌprɛzənˈteɪʃən · ðə hoʊl ruːm steɪd hʊkt ənˈtɪl ði ɛnd/',
        vi: 'Bạn thuyết trình xuất sắc thật — cả phòng bị cuốn hút từ đầu đến cuối luôn.',
        focus: 'Từ bản xứ "nailed it" · Rõ đuôi /d/ ở "nailed" và /kt/ ở "hooked"',
      },
      {
        id: 'du-6',
        level: 'B2',
        tag: 'Chào kết ấm áp',
        text: 'I gotta run to my next call, but let us definitely catch up later this week.',
        ipa: '/aɪ ˈɡɑːɾə rʌn tu maɪ nɛkst kɔːl · bʌt lɛt ʌs ˈdɛfənɪtli kætʃ ʌp ˈleɪɾər ðɪs wiːk/',
        vi: 'Tôi phải chạy sang cuộc gọi tiếp rồi, nhưng nhất định cuối tuần này anh em mình hàn huyên nhé.',
        focus: 'Cụm nói nhanh kiểu Mỹ "gotta run" & "catch-up" · Flap T ở "later"',
      },
    ],
  },
  {
    id: 'travel-air',
    icon: '✈️',
    title: 'Du lịch & Sân bay',
    level: 'B1–B2',
    sentences: [
      {
        id: 'ta-1',
        level: 'B1',
        tag: 'Check-in sân bay',
        text: 'Good morning, I am checking in for the ten thirty flight to San Francisco.',
        ipa: '/ɡʊd ˈmɔːrnɪŋ aɪ æm ˈtʃɛkɪŋ ɪn fɔːr ðə tɛn ˈθɜːrti flaɪt tu sæn frænˈsɪskoʊ/',
        vi: 'Chào buổi sáng, tôi làm thủ tục chuyến bay 10 giờ 30 đi San Francisco.',
        focus: 'Nối "check-in" · Rõ âm /θ/ trong "thirty" và /fl/ trong "flight"',
      },
      {
        id: 'ta-2',
        level: 'B1',
        tag: 'Chọn ghế ngồi',
        text: 'If there is a window seat available near the front, I would really appreciate it.',
        ipa: '/ɪf ðɛr ɪz ə ˈwɪndoʊ siːt əˈveɪləbl nɪr ðə frʌnt · aɪ wʊd ˈrɪəli əˈpriːʃieɪt ɪt/',
        vi: 'Nếu còn ghế cửa sổ gần phía đầu thì cho tôi xin nhé, tôi cảm ơn nhiều.',
        focus: 'Trọng âm "a-VAI-lable" & "ap-PRE-ciate" · Nối "appreciate-it"',
      },
      {
        id: 'ta-3',
        level: 'B2',
        tag: 'Nhận phòng khách sạn',
        text: 'We have a reservation under Duc Nguyen, and we requested a quiet room on a high floor.',
        ipa: '/wi hæv ə ˌrɛzərˈveɪʃən ˈʌndər dʊk nʊˈjɛn · ænd wi rɪˈkwɛstɪd ə ˈkwaɪət ruːm ɑːn ə haɪ flɔːr/',
        vi: 'Chúng tôi có đặt phòng dưới tên Đức Nguyễn và đã yêu cầu phòng yên tĩnh tầng cao.',
        focus: 'Nối "on-a high floor" · Nhấn nhẹ "QUIET room"',
      },
      {
        id: 'ta-4',
        level: 'B1',
        tag: 'Gọi món nhà hàng',
        text: 'Could you recommend your most popular dish? We love trying local specialties.',
        ipa: '/kʊd ju ˌrɛkəˈmɛnd jʊr moʊst ˈpɑːpjələr dɪʃ · wi lʌv ˈtraɪɪŋ ˈloʊkəl ˈspɛʃəltiz/',
        vi: 'Bạn gợi ý giúp món nổi tiếng nhất được không? Chúng tôi rất thích thử đặc sản địa phương.',
        focus: 'Nối "Could-you" · Rõ âm /ʃ/ cuối "dish" và trọng âm "SPE-cialties"',
      },
      {
        id: 'ta-5',
        level: 'B2',
        tag: 'Xử lý hành lý',
        text: 'My suitcase has not come out on the carousel yet. Where should I file a report?',
        ipa: '/maɪ ˈsuːtkeɪs hæz nɑːt kʌm aʊt ɑːn ðə ˌkærəˈsɛl jɛt · wɛr ʃʊd aɪ faɪl ə rɪˈpɔːrt/',
        vi: 'Vali của tôi vẫn chưa chạy ra băng chuyền. Tôi nên làm biên bản báo thất lạc ở đâu?',
        focus: 'Đọc rõ "come-out on" và trọng âm "car-ou-SEL" (âm 3)',
      },
      {
        id: 'ta-6',
        level: 'B1',
        tag: 'Hỏi giờ trả phòng',
        text: 'Any chance we could arrange a late checkout around two PM tomorrow afternoon?',
        ipa: '/ˈɛni tʃæns wi kʊd əˈreɪndʒ ə leɪt ˈtʃɛkaʊt əˈraʊnd tuː piː-ɛm təˈmɑːroʊ ˌæftərˈnuːn/',
        vi: 'Không biết bên mình có hỗ trợ trả phòng muộn tầm 2 giờ chiều mai không ạ?',
        focus: 'Mẫu hỏi lịch sự cực hay "Any chance we could..." · Rõ âm /tʃ/ ở "chance"',
      },
    ],
  },
  {
    id: 'meetings',
    icon: '🎤',
    title: 'Họp & Thuyết trình',
    level: 'B2–C1',
    sentences: [
      {
        id: 'mt-1',
        level: 'B2',
        tag: 'Mở đầu cuộc họp',
        text: 'Before we jump into the slides, let us quickly align on our top goal for this hour.',
        ipa: '/bɪˈfɔːr wi dʒʌmp ˈɪntu ðə slaɪdz · lɛt ʌs ˈkwɪkli əˈlaɪn ɑːn aʊər tɑːp ɡoʊl fɔːr ðɪs aʊər/',
        vi: 'Trước khi đi vào slide, hãy thống nhất nhanh mục tiêu số 1 của buổi họp này.',
        focus: 'Nối "jump-into" và "align-on" · Chữ "h" trong "hour" câm hoàn toàn',
      },
      {
        id: 'mt-2',
        level: 'B2',
        tag: 'Chuyển slide mượt',
        text: 'If you take a closer look at this chart, the upward trend becomes crystal clear.',
        ipa: '/ɪf ju teɪk ə ˈkloʊsər lʊk æt ðɪs tʃɑːrt · ði ˈʌpwərd trɛnd bɪˈkʌmz ˈkrɪstəl klɪr/',
        vi: 'Nếu nhìn kỹ biểu đồ này, xu hướng tăng trưởng hiện ra rõ mồn một.',
        focus: 'Nối "take-a closer look-at" · Bật nhẹ /t/ ở "chart" và /d/ ở "trend"',
      },
      {
        id: 'mt-3',
        level: 'C1',
        tag: 'Xin phép bổ sung',
        text: 'Sorry to jump in here, but I want to share one critical insight from the showroom floor.',
        ipa: '/ˈsɑːri tu dʒʌmp ɪn hɪr · bʌt aɪ wɑːnt tu ʃɛr wʌn ˈkrɪtɪkəl ˈɪnsaɪt frʌm ðə ˈʃoʊruːm flɔːr/',
        vi: 'Xin phép ngắt lời một chút, tôi muốn chia sẻ 1 góc nhìn quan trọng từ thực tế showroom.',
        focus: 'Flap T trong "critical" · Ngắt nhịp nhẹ sau "jump in here"',
      },
      {
        id: 'mt-4',
        level: 'B2',
        tag: 'Đặt câu hỏi ngược',
        text: 'What would it take to shorten that approval cycle from two weeks down to three days?',
        ipa: '/wʌt wʊd ɪt teɪk tu ˈʃɔːrtən ðæt əˈpruːvəl ˈsaɪkl frʌm tuː wiːks daʊn tu θriː deɪz/',
        vi: 'Cần điều kiện gì để rút ngắn quy trình duyệt từ 2 tuần xuống còn 3 ngày?',
        focus: 'Nối "would-it take" · Nhấn mạnh "SHORT-en", "two weeks" & "three days"',
      },
      {
        id: 'mt-5',
        level: 'C1',
        tag: 'Giữ cuộc họp đúng giờ',
        text: 'Let us park that topic for our follow-up session so we finish on schedule today.',
        ipa: '/lɛt ʌs pɑːrk ðæt ˈtɑːpɪk fɔːr aʊər ˈfɑːloʊ ʌp ˈsɛʃən soʊ wi ˈfɪnɪʃ ɑːn ˈskɛdʒuːl təˈdeɪ/',
        vi: 'Hãy tạm gác chủ đề đó sang buổi sau để hôm nay mình kết thúc đúng giờ nhé.',
        focus: 'Thành ngữ công sở Mỹ "park that topic" · Rõ "SKED-ule" kiểu Mỹ',
      },
      {
        id: 'mt-6',
        level: 'B2',
        tag: 'Giao việc rõ người',
        text: 'Just to recap our action items, Minh owns the deck and I will brief the regional lead.',
        ipa: '/dʒʌst tu ˈriːkæp aʊər ˈækʃən ˈaɪtəmz · mɪn oʊnz ðə dɛk ænd aɪ wɪl briːf ðə ˈriːdʒənəl liːd/',
        vi: 'Tóm lại đầu việc nhé: Minh phụ trách tài liệu và tôi sẽ báo cáo trưởng vùng.',
        focus: 'Giữ âm /z/ cuối "owns" và "items" · Giọng dứt khoát ở "brief the regional lead"',
      },
    ],
  },
  {
    id: 'smalltalk',
    icon: '🌆',
    title: 'Small Talk Đối tác',
    level: 'B1–B2',
    sentences: [
      {
        id: 'st-1',
        level: 'B1',
        tag: 'Đón khách quốc tế',
        text: 'Welcome to Vietnam! Was this your first time flying directly into Hanoi?',
        ipa: '/ˈwɛlkəm tu ˌvjɛtˈnɑːm · wʌz ðɪs jʊr fɜːrst taɪm ˈflaɪɪŋ dəˈrɛktli ˈɪntu hæˈnɔɪ/',
        vi: 'Chào mừng tới Việt Nam! Đây có phải lần đầu anh/chị bay thẳng tới Hà Nội không?',
        focus: 'Ngữ điệu ấm áp đón tiếp · Nối "first time" và lên giọng nhẹ cuối câu hỏi',
      },
      {
        id: 'st-2',
        level: 'B1',
        tag: 'Hỏi thăm chuyến đi',
        text: 'Have you had a chance to try any street food or egg coffee since you arrived?',
        ipa: '/hæv ju hæd ə tʃæns tu traɪ ˈɛni striːt fuːd ɔːr ɛɡ ˈkɔːfi sɪns ju əˈraɪvd/',
        vi: 'Từ lúc sang đây anh/chị đã kịp thử ẩm thực đường phố hay cà phê trứng chưa?',
        focus: 'Nối "had-a chance" và "egg coffee" · Giữ rõ đuôi /d/ ở "arrived"',
      },
      {
        id: 'st-3',
        level: 'B2',
        tag: 'Chia sẻ sở thích',
        text: 'Outside of work, I love early morning drives and spending quality time with my family.',
        ipa: '/ˌaʊtˈsaɪd ʌv wɜːrk · aɪ lʌv ˈɜːrli ˈmɔːrnɪŋ draɪvz ænd ˈspɛndɪŋ ˈkwɑːləti taɪm wɪð maɪ ˈfæməli/',
        vi: 'Ngoài công việc, tôi thích lái xe sáng sớm và dành thời gian chất lượng bên gia đình.',
        focus: 'Nối "outside-of work" · Trọng âm "QUA-lity" (Flap T mềm kiểu Mỹ)',
      },
      {
        id: 'st-4',
        level: 'B2',
        tag: 'Mời ăn tối đối tác',
        text: 'If you are free tonight, I know a fantastic riverside spot with amazing local dishes.',
        ipa: '/ɪf ju ɑːr friː təˈnaɪt · aɪ noʊ ə fænˈtæstɪk ˈrɪvərsaɪd spɑːt wɪð əˈmeɪzɪŋ ˈloʊkəl ˈdɪʃɪz/',
        vi: 'Nếu tối nay anh/chị rảnh, tôi biết 1 quán ven sông tuyệt vời với các món địa phương cực ngon.',
        focus: 'Nhấn cảm xúc ở "fan-TAS-tic" & "a-MA-zing" · Rõ đuôi /ɪz/ ở "dishes"',
      },
      {
        id: 'st-5',
        level: 'B1',
        tag: 'Thời tiết & không khí',
        text: 'The weather finally cooled down this evening, so it is perfect for a quick walk outside.',
        ipa: '/ðə ˈwɛðər ˈfaɪnəli kuːld daʊn ðɪs ˈiːvnɪŋ · soʊ ɪt ɪz ˈpɜːrfɪkt fɔːr ə kwɪk wɔːk ˌaʊtˈsaɪd/',
        vi: 'Tối nay trời dịu mát rồi, đi bộ dạo một lát bên ngoài thì quá lý tưởng.',
        focus: 'Nối "cooled down" và "walk-outside" · Âm /ð/ êm trong "weather"',
      },
      {
        id: 'st-6',
        level: 'B2',
        tag: 'Giữ quan hệ lâu dài',
        text: 'It is always refreshing to trade ideas with someone who really knows this market.',
        ipa: '/ɪt ɪz ˈɔːlweɪz rɪˈfrɛʃɪŋ tu treɪd aɪˈdiːəz wɪð ˈsʌmwʌn hu ˈrɪəli noʊz ðɪs ˈmɑːrkɪt/',
        vi: 'Lúc nào cũng rất sảng khoái khi trao đổi ý tưởng với người thực sự am hiểu thị trường này.',
        focus: 'Nhấn mạnh "re-FRESH-ing" & "REALLY knows" · Rõ âm /z/ cuối "knows"',
      },
    ],
  },
  {
    id: 'tech-ai',
    icon: '🤖',
    title: 'Công nghệ & AI',
    level: 'B2–C1',
    sentences: [
      {
        id: 'ai-1',
        level: 'B2',
        tag: 'Phần mềm xe điện',
        text: 'Over-the-air updates let us improve battery efficiency without asking drivers to visit a shop.',
        ipa: '/ˌoʊvər ði ɛr ˈʌpdeɪts lɛt ʌs ɪmˈpruːv ˈbætəri ɪˈfɪʃənsi wɪˈðaʊt ˈæskɪŋ ˈdraɪvərz tu ˈvɪzɪt ə ʃɑːp/',
        vi: 'Cập nhật OTA giúp ta tối ưu hiệu suất pin mà khách không cần chạy ra xưởng dịch vụ.',
        focus: 'Trọng âm "ef-FI-ciency" · Nối "visit-a shop" gọn nhẹ',
      },
      {
        id: 'ai-2',
        level: 'B2',
        tag: 'Tự động hóa thông minh',
        text: 'AI should take over the repetitive tasks so our team can focus on building real relationships.',
        ipa: '/eɪ-aɪ ʃʊd teɪk ˈoʊvər ðə rɪˈpɛtətɪv tæsks soʊ aʊər tiːm kæn ˈfoʊkəs ɑːn ˈbɪldɪŋ riːl rɪˈleɪʃənʃɪps/',
        vi: 'AI nên gánh việc lặp đi lặp lại để đội ngũ tập trung xây dựng quan hệ thực sự với khách.',
        focus: 'Nối "take-over" · Rõ cụm phụ âm cuối /sks/ ở "tasks"',
      },
      {
        id: 'ai-3',
        level: 'C1',
        tag: 'Dữ liệu khách hàng',
        text: 'By analyzing real-time feedback, we can spot customer pain points weeks before they escalate.',
        ipa: '/baɪ ˈænəlaɪzɪŋ riːl-taɪm ˈfiːdbæk · wi kæn spɑːt ˈkʌstəmər peɪn pɔɪnts wiːks bɪˈfɔːr ðeɪ ˈɛskəleɪt/',
        vi: 'Phân tích phản hồi thời gian thực giúp phát hiện vấn đề của khách trước khi bùng phát.',
        focus: 'Nhấn "REAL-time", "PAIN points" & "ES-calate" (âm tiết 1)',
      },
      {
        id: 'ai-4',
        level: 'B2',
        tag: 'Trải nghiệm ứng dụng',
        text: 'Drivers expect checking charge status on their phone to feel as effortless as unlocking it.',
        ipa: '/ˈdraɪvərz ɪkˈspɛkt ˈtʃɛkɪŋ tʃɑːrdʒ ˈstætəs ɑːn ðɛr foʊn tu fiːl æz ˈɛfərtləs æz ʌnˈlɑːkɪŋ ɪt/',
        vi: 'Tài xế kỳ vọng xem trạng thái sạc trên điện thoại phải mượt như mở khóa máy vậy.',
        focus: 'Rõ /tʃ/ ở "checking charge" · Nối "unlocking-it"',
      },
      {
        id: 'ai-5',
        level: 'C1',
        tag: 'Bảo mật dữ liệu',
        text: 'Innovation moves fast, yet protecting customer privacy remains our number one priority.',
        ipa: '/ˌɪnəˈveɪʃən muːvz fæst · jɛt prəˈtɛktɪŋ ˈkʌstəmər ˈpraɪvəsi rɪˈmeɪnz aʊər ˈnʌmbər wʌn praɪˈɔːrəti/',
        vi: 'Công nghệ tiến rất nhanh, nhưng bảo vệ quyền riêng tư khách hàng vẫn là ưu tiên số 1.',
        focus: 'Trọng âm "PRY-vacy" kiểu Mỹ · Ngắt nhẹ trước chữ "yet"',
      },
      {
        id: 'ai-6',
        level: 'B2',
        tag: 'Học nhanh công cụ mới',
        text: 'The biggest productivity win comes from building small daily habits with the right tools.',
        ipa: '/ðə ˈbɪɡɪst ˌproʊdʌkˈtɪvəti wɪn kʌmz frʌm ˈbɪldɪŋ smɔːl ˈdeɪli ˈhæbɪts wɪð ðə raɪt tuːlz/',
        vi: 'Bước nhảy vọt năng suất lớn nhất đến từ thói quen nhỏ hằng ngày cùng công cụ phù hợp.',
        focus: 'Nhấn mạnh "pro-duc-TI-vity" · Rõ đuôi /z/ ở "tools"',
      },
    ],
  },
  {
    id: 'finance-kpi',
    icon: '📊',
    title: 'KPI & Chiến lược',
    level: 'B2–C1',
    sentences: [
      {
        id: 'fk-1',
        level: 'B2',
        tag: 'Tổng kết quý',
        text: 'Revenue grew eighteen percent quarter over quarter while keeping acquisition costs flat.',
        ipa: '/ˈrɛvənuː ɡruː eɪˈtiːn pərˈsɛnt ˈkwɔːrtər ˈoʊvər ˈkwɔːrtər waɪl ˈkiːpɪŋ ˌækwəˈzɪʃən kɑːsts flæt/',
        vi: 'Doanh thu tăng 18% so với quý trước trong khi chi phí tìm khách mới giữ nguyên.',
        focus: 'Nhấn rõ "eigh-TEEN per-CENT" · Flap T ở "quarter-over-quarter"',
      },
      {
        id: 'fk-2',
        level: 'C1',
        tag: 'Biên lợi nhuận',
        text: 'Improving service turnaround directly lifts both gross margin and word-of-mouth referrals.',
        ipa: '/ɪmˈpruːvɪŋ ˈsɜːrvɪs ˈtɜːrnəraʊnd dəˈrɛktli lɪfts boʊθ ɡroʊs ˈmɑːrdʒɪn ænd wɜːrd-ʌv-maʊθ rɪˈfɜːrəlz/',
        vi: 'Rút ngắn thời gian dịch vụ giúp tăng trực tiếp cả biên lợi nhuận lẫn khách giới thiệu.',
        focus: 'Nối mượt "word-of-mouth" · Giữ rõ âm /θ/ ở "both" và "mouth"',
      },
      {
        id: 'fk-3',
        level: 'B2',
        tag: 'Phân bổ nguồn lực',
        text: 'Let us double down on the top three channels delivering the highest conversion rates.',
        ipa: '/lɛt ʌs ˈdʌbl daʊn ɑːn ðə tɑːp θriː ˈtʃænəlz dɪˈlɪvərɪŋ ðə ˈhaɪɪst kənˈvɜːrʒən reɪts/',
        vi: 'Hãy dồn lực vào 3 kênh hàng đầu đang mang lại tỷ lệ chuyển đổi cao nhất.',
        focus: 'Thành ngữ "double down on" · Rõ âm /ʒ/ trong "conversion"',
      },
      {
        id: 'fk-4',
        level: 'C1',
        tag: 'Dự báo thận trọng',
        text: 'Our forecast stays conservative, leaving enough cushion for supply chain surprises.',
        ipa: '/aʊər ˈfɔːrkæst steɪz kənˈsɜːrvətɪv · ˈliːvɪŋ ɪˈnʌf ˈkʊʃən fɔːr səˈplaɪ tʃeɪn sərˈpraɪzɪz/',
        vi: 'Dự báo của chúng ta giữ ở mức thận trọng để chừa biên an toàn cho biến động chuỗi cung ứng.',
        focus: 'Trọng âm "con-SER-vative" · Rõ âm /ʃ/ ở "cushion" và /z/ ở "surprises"',
      },
      {
        id: 'fk-5',
        level: 'B2',
        tag: 'Đo lường ROI',
        text: 'Before scaling any campaign nationwide, we validate the exact payback period in one city.',
        ipa: '/bɪˈfɔːr ˈskeɪlɪŋ ˈɛni kæmˈpeɪn ˌneɪʃənˈwaɪd · wi ˈvælɪdeɪt ði ɪɡˈzækt ˈpeɪbæk ˈpɪriəd ɪn wʌn ˈsɪti/',
        vi: 'Trước khi nhân rộng toàn quốc, ta kiểm chứng chính xác thời gian hoàn vốn tại 1 thành phố.',
        focus: 'Nối "the-exact" (/ði ɪɡˈzækt/) · Trọng âm "cam-PAIGN"',
      },
      {
        id: 'fk-6',
        level: 'C1',
        tag: 'Chốt tầm nhìn',
        text: 'Execution beats perfection every time — clear weekly milestones keep everyone accountable.',
        ipa: '/ˌɛksɪˈkjuːʃən biːts pərˈfɛkʃən ˈɛvri taɪm · klɪr ˈwiːkli ˈmaɪlstoʊnz kiːp ˈɛvriwʌn əˈkaʊntəbl/',
        vi: 'Thực thi thắng sự hoàn hảo mọi lúc — cột mốc hàng tuần rõ ràng giúp ai cũng có trách nhiệm.',
        focus: 'Nhấn mạnh "ex-e-CU-tion BEATS per-FEC-tion" · Dừng nhịp sau "time"',
      },
    ],
  },
  {
    id: 'crisis-cs',
    icon: '🛡️',
    title: 'Xử lý Khủng hoảng',
    level: 'B2–C1',
    sentences: [
      {
        id: 'cs-1',
        level: 'B2',
        tag: 'Đồng cảm tức thì',
        text: 'I completely understand your frustration, and I take personal ownership of fixing this today.',
        ipa: '/aɪ kəmˈpliːtli ˌʌndərˈstænd jʊr frʌˈstreɪʃən · ænd aɪ teɪk ˈpɜːrsənəl ˈoʊnərʃɪp ʌv ˈfɪksɪŋ ðɪs təˈdeɪ/',
        vi: 'Tôi hoàn toàn hiểu sự bức xúc của anh/chị và sẽ trực tiếp chịu trách nhiệm xử lý hôm nay.',
        focus: 'Giọng trầm điềm tĩnh · Nhấn "PER-sonal OWN-ership"',
      },
      {
        id: 'cs-2',
        level: 'B2',
        tag: 'Minh bạch thông tin',
        text: 'Rather than making promises I cannot keep, let me share the exact timeline with you right now.',
        ipa: '/ˈræðər ðæn ˈmeɪkɪŋ ˈprɑːmɪsɪz aɪ ˈkænɑːt kiːp · lɛt mi ʃɛr ði ɪɡˈzækt ˈtaɪmlaɪn wɪð ju raɪt naʊ/',
        vi: 'Thay vì hứa suông điều không chắc, để tôi chia sẻ đúng mốc thời gian thực tế ngay bây giờ.',
        focus: 'Âm /ð/ êm trong "rather than" · Bật rõ /kt/ ở "exact"',
      },
      {
        id: 'cs-3',
        level: 'C1',
        tag: 'Đền bù VIP khéo léo',
        text: 'While your vehicle is being inspected, we have already arranged a complimentary loaner car.',
        ipa: '/waɪl jʊr ˈviːɪkl ɪz ˈbiːɪŋ ɪnˈspɛktɪd · wi hæv ɔːlˈrɛdi əˈreɪndʒd ə ˌkɑːmplɪˈmɛntəri ˈloʊnər kɑːr/',
        vi: 'Trong lúc xe anh/chị được kiểm tra, bên em đã bố trí sẵn xe mượn miễn phí rồi ạ.',
        focus: 'Từ cực sang "complimentary loaner car" · Trọng âm "in-SPEC-ted"',
      },
      {
        id: 'cs-4',
        level: 'B2',
        tag: 'Báo cáo nội bộ',
        text: 'Let us focus on finding the root cause instead of pointing fingers during a tough week.',
        ipa: '/lɛt ʌs ˈfoʊkəs ɑːn ˈfaɪndɪŋ ðə ruːt kɔːz ɪnˈstɛd ʌv ˈpɔɪntɪŋ ˈfɪŋɡərz ˈdʊrɪŋ ə tʌf wiːk/',
        vi: 'Hãy tập trung tìm nguyên nhân gốc rễ thay vì đổ lỗi trong một tuần khó khăn.',
        focus: 'Cụm "root cause" & "pointing fingers" · Nối "instead-of"',
      },
      {
        id: 'cs-5',
        level: 'C1',
        tag: 'Chuyển hóa niềm tin',
        text: 'How we respond when something goes wrong defines our brand far more than our ads ever will.',
        ipa: '/haʊ wi rɪˈspɑːnd wɛn ˈsʌmθɪŋ ɡoʊz rɔːŋ dɪˈfaɪnz aʊər brænd fɑːr mɔːr ðæn aʊər ædz ˈɛvər wɪl/',
        vi: 'Cách mình ứng xử khi có sự cố định nghĩa thương hiệu hơn bất kỳ quảng cáo nào.',
        focus: 'Chữ "w" câm trong "wrong" · Nhấn "de-FINES our brand"',
      },
      {
        id: 'cs-6',
        level: 'B2',
        tag: 'Xác nhận hài lòng',
        text: 'I will check back in tomorrow morning just to make sure everything is running smoothly.',
        ipa: '/aɪ wɪl tʃɛk bæk ɪn təˈmɑːroʊ ˈmɔːrnɪŋ dʒʌst tu meɪk ʃʊr ˈɛvriθɪŋ ɪz ˈrʌnɪŋ ˈsmuːðli/',
        vi: 'Sáng mai tôi sẽ gọi lại kiểm tra để chắc chắn mọi thứ đã vận hành êm ái.',
        focus: 'Nối "check back-in" · Rõ âm /ð/ rung trong "smoothly"',
      },
    ],
  },
  {
    id: 'life-mindset',
    icon: '🏃',
    title: 'Sức khỏe & Lối sống',
    level: 'B1–B2',
    sentences: [
      {
        id: 'lm-1',
        level: 'B1',
        tag: 'Thói quen buổi sáng',
        text: 'I start every morning with a glass of warm water and ten minutes of focused breathing.',
        ipa: '/aɪ stɑːrt ˈɛvri ˈmɔːrnɪŋ wɪð ə ɡlæs ʌv wɔːrm ˈwɔːtər ænd tɛn ˈmɪnɪts ʌv ˈfoʊkəst ˈbriːðɪŋ/',
        vi: 'Tôi bắt đầu mỗi sáng bằng 1 ly nước ấm và 10 phút tập thở tĩnh tâm.',
        focus: 'Nối "glass-of warm water" · Rõ âm /ð/ rung trong "breathing"',
      },
      {
        id: 'lm-2',
        level: 'B1',
        tag: 'Tập thể dục đều đặn',
        text: 'Consistency beats intensity — a thirty-minute workout every day keeps my energy high.',
        ipa: '/kənˈsɪstənsi biːts ɪnˈtɛnsəti · ə ˈθɜːrti ˈmɪnɪt ˈwɜːrkaʊt ˈɛvri deɪ kiːps maɪ ˈɛnərdʒi haɪ/',
        vi: 'Đều đặn thắng cường độ — tập 30 phút mỗi ngày giúp năng lượng của tôi luôn cao.',
        focus: 'Trọng âm "con-SIS-tency" & "in-TEN-sity" · Rõ /θ/ ở "thirty"',
      },
      {
        id: 'lm-3',
        level: 'B2',
        tag: 'Cân bằng gia đình',
        text: 'When I shut my laptop at seven, I want to be fully present for dinner with my family.',
        ipa: '/wɛn aɪ ʃʌt maɪ ˈlæptɑːp æt ˈsɛvən · aɪ wɑːnt tu bi ˈfʊli ˈprɛzənt fɔːr ˈdɪnər wɪð maɪ ˈfæməli/',
        vi: 'Khi gập laptop lúc 7 giờ, tôi muốn trọn vẹn hiện diện bên bữa tối cùng gia đình.',
        focus: 'Cụm hay "fully present" · Rõ đuôi /t/ ở "present"',
      },
      {
        id: 'lm-4',
        level: 'B2',
        tag: 'Học suốt đời',
        text: 'Speaking a new language fluently comes down to showing up for fifteen minutes every single day.',
        ipa: '/ˈspiːkɪŋ ə nuː ˈlæŋɡwɪdʒ ˈfluːəntli kʌmz daʊn tu ˈʃoʊɪŋ ʌp fɔːr ˌfɪfˈtiːn ˈmɪnɪts ˈɛvri ˈsɪŋɡəl deɪ/',
        vi: 'Nói lưu loát 1 ngôn ngữ mới nằm ở việc kiên trì có mặt 15 phút mỗi ngày.',
        focus: 'Cụm "comes down to showing up" · Nhấn "fif-TEEN"',
      },
      {
        id: 'lm-5',
        level: 'B1',
        tag: 'Giấc ngủ chất lượng',
        text: 'Getting enough sleep is the simplest way to stay sharp during back-to-back meetings.',
        ipa: '/ˈɡɛtɪŋ ɪˈnʌf sliːp ɪz ðə ˈsɪmplɪst weɪ tu steɪ ʃɑːrp ˈdʊrɪŋ bæk-tu-bæk ˈmiːtɪŋz/',
        vi: 'Ngủ đủ giấc là cách đơn giản nhất để giữ đầu óc tỉnh táo qua các cuộc họp nối tiếp.',
        focus: 'Nối "getting-enough" · Bật nhẹ /p/ cuối "sharp" và "sleep"',
      },
      {
        id: 'lm-6',
        level: 'B2',
        tag: 'Tư duy tích cực',
        text: 'Small wins stack up faster than you think when you stay patient with the process.',
        ipa: '/smɔːl wɪnz stæk ʌp ˈfæstər ðæn ju θɪŋk wɛn ju steɪ ˈpeɪʃənt wɪð ðə ˈprɑːsɛs/',
        vi: 'Những chiến thắng nhỏ tích lũy nhanh hơn bạn nghĩ khi kiên nhẫn với hành trình.',
        focus: 'Nối "stack-up" · Rõ /ʃ/ ở "patient" và /s/ cuối "process"',
      },
    ],
  },
  ...EN_SHADOWING_TOPICS_EXTRA,
];

// ==================== 2. CHINESE SHADOWING TOPICS (8 TOPICS × 6 = 48 SENTENCES) ====================
export const ZH_SHADOWING_TOPICS = [
  {
    id: 'zh-daily',
    icon: '☕',
    title: 'Đời sống',
    level: 'HSK 3–4',
    sentences: [
      {
        id: 'zsh-1',
        level: 'HSK 3',
        tag: 'Chào hỏi tự nhiên',
        text: '好久不见，你最近过得怎么样？',
        pinyin: 'Hǎojiǔ bújiàn, nǐ zuìjìn guò de zěnmeyàng?',
        vi: 'Lâu rồi không gặp, dạo này bạn sống thế nào?',
        focus: 'Biến điệu thanh 3: 好久 (háojiǔ) · Nhịp mềm mại ở 怎么样',
      },
      {
        id: 'zsh-2',
        level: 'HSK 3',
        tag: 'Đời sống hằng ngày',
        text: '今天天气真舒服，我们出去散散步吧。',
        pinyin: 'Jīntiān tiānqì zhēn shūfu, wǒmen chūqù sànsanbù ba.',
        vi: 'Thời tiết hôm nay dễ chịu thật, tụi mình ra ngoài đi dạo nhé.',
        focus: 'Đọc thanh nhẹ tự nhiên ở 舒服 (shūfu) và 散散步 (sànsanbù)',
      },
      {
        id: 'zsh-3',
        level: 'HSK 3',
        tag: 'Cảm ơn & Lịch sự',
        text: '真不好意思，让你久等了，路上有点堵车。',
        pinyin: 'Zhēn bù hǎoyìsi, ràng nǐ jiǔ děng le, lùshang yǒudiǎn dǔchē.',
        vi: 'Thật ngại quá, để bạn đợi lâu rồi, trên đường hơi kẹt xe chút.',
        focus: 'Cụm "不好意思" nói nhanh, ấm áp kiểu bản xứ',
      },
      {
        id: 'zsh-4',
        level: 'HSK 4',
        tag: 'Diễn đạt quan điểm',
        text: '我觉得只要每天坚持练习十五分钟，口语一定会越来越流利。',
        pinyin: 'Wǒ juéde zhǐyào měitiān jiānchí liànxí shíwǔ fēnzhōng, kǒuyǔ yídìng huì yuèláiyuè liúlì.',
        vi: 'Mình thấy chỉ cần kiên trì luyện 15 phút mỗi ngày, khẩu ngữ chắc chắn sẽ ngày càng trôi chảy.',
        focus: 'Cấu trúc HSK 4 "只要...一定..." · Ngắt hơi tự nhiên sau 十五分钟',
      },
      {
        id: 'zsh-5',
        level: 'HSK 4',
        tag: 'Công việc & Hợp tác',
        text: '这个方案看起来不错，我们再确认一下细节就可以了。',
        pinyin: 'Zhège fāngàn kàn qǐlái búcuò, wǒmen zài quèrèn yíxià xìjié jiù kěyǐ le.',
        vi: 'Phương án này trông ổn đấy, chúng ta xác nhận lại chi tiết một chút là được rồi.',
        focus: 'Bật rõ âm bật hơi q trong 起来 (qǐlái) & 确认 (quèrèn)',
      },
      {
        id: 'zsh-6',
        level: 'HSK 4',
        tag: 'Bản xứ 1.15x',
        text: '没关系，慢慢来，最重要的是敢开口说出来。',
        pinyin: 'Méi guānxi, mànmàn lái, zuì zhòngyào de shì gǎn kāikǒu shuō chūlái.',
        vi: 'Không sao đâu, cứ từ từ thôi, quan trọng nhất là dám mở miệng nói ra.',
        focus: 'Nhấn mạnh 慢慢来 và 敢开口 · Ngữ điệu khích lệ trầm ấm',
      },
    ],
  },
  {
    id: 'zh-shop-food',
    icon: '🧋',
    title: 'Mua sắm & Ăn uống',
    level: 'HSK 3',
    sentences: [
      { id: 'zsf-1', level: 'HSK 3', tag: 'Gọi trà sữa', text: '您好，我要一杯珍珠奶茶，少冰三分糖。', pinyin: 'Nín hǎo, wǒ yào yī bēi zhēnzhū nǎichá, shǎo bīng sānfēn táng.', vi: 'Chào bạn, cho mình 1 ly trà sữa trân châu, ít đá 30% đường.', focus: 'Phân biệt rõ shǎo (thanh 3) và táng (thanh 2)' },
      { id: 'zsf-2', level: 'HSK 3', tag: 'Hỏi món tủ', text: '请问你们这里有什么招牌菜，可以推荐一下吗？', pinyin: 'Qǐngwèn nǐmen zhèlǐ yǒu shénme zhāopáicài, kěyǐ tuījiàn yíxià ma?', vi: 'Cho hỏi quán mình có món đặc trưng nào gợi ý giúp không?', focus: 'Bật hơi rõ chữ c trong 菜 (cài) và chữ t trong 推荐' },
      { id: 'zsf-3', level: 'HSK 3', tag: 'Hỏi size áo', text: '这件衣服很好看，请问有小一号的吗？', pinyin: 'Zhè jiàn yīfu hěn hǎokàn, qǐngwèn yǒu xiǎo yī hào de ma?', vi: 'Chiếc áo này đẹp quá, cho hỏi có cỡ nhỏ hơn một size không?', focus: 'Đọc nhẹ chữ 服 (fu) · Nhấn rõ 小一号' },
      { id: 'zsf-4', level: 'HSK 3', tag: 'Mặc cả khéo', text: '我很喜欢这个款式，可以稍微便宜一点儿吗？', pinyin: 'Wǒ hěn xǐhuan zhège kuǎnshì, kěyǐ shāowēi piányi yīdiǎnr ma?', vi: 'Mình thích mẫu này lắm, có thể bớt nhẹ chút được không?', focus: 'Cong nhẹ đầu lưỡi ở 一点儿 (yīdiǎnr) chuẩn Bắc Kinh' },
      { id: 'zsf-5', level: 'HSK 3', tag: 'Thanh toán', text: '我用微信支付可以吗？请给我一张小票。', pinyin: 'Wǒ yòng Wēixìn zhīfù kěyǐ ma? Qǐng gěi wǒ yī zhāng xiǎopiào.', vi: 'Mình trả bằng WeChat được không? Cho mình xin hóa đơn nhé.', focus: 'Cong lưỡi rõ zh ở 支付 và 张 · Bật hơi p ở 小票' },
      { id: 'zsf-6', level: 'HSK 3', tag: 'Gói mang về', text: '麻烦不要放香菜，剩下的帮我打包一下。', pinyin: 'Máfan bùyào fàng xiāngcài, shèngxià de bāng wǒ dǎbāo yīxià.', vi: 'Phiền đừng cho rau mùi, phần còn thừa gói mang về giúp mình nhé.', focus: 'Biến điệu 不 trước 要 thành bú yào' },
    ],
  },
  {
    id: 'zh-travel',
    icon: '✈️',
    title: 'Du lịch & Khách sạn',
    level: 'HSK 3–4',
    sentences: [
      { id: 'ztr-1', level: 'HSK 3', tag: 'Hỏi tàu điện', text: '请问最近的地铁站怎么走？走路大概要几分钟？', pinyin: 'Qǐngwèn zuìjìn de dìtiězhàn zěnme zǒu? Zǒulù dàgài yào jǐ fēnzhōng?', vi: 'Cho hỏi ga tàu điện ngầm gần nhất đi thế nào? Đi bộ khoảng mấy phút?', focus: 'Đọc rõ cụm thanh 3 怎么走 (zěnme zǒu)' },
      { id: 'ztr-2', level: 'HSK 3', tag: 'Check-in', text: '你好，我在网上预订了一间双人房，现在办理入住。', pinyin: 'Nǐ hǎo, wǒ zài wǎngshàng yùdìng le yī jiān shuāngrénfáng, xiànzài bànlǐ rùzhù.', vi: 'Chào bạn, mình đặt trước 1 phòng đôi trên mạng, giờ làm thủ tục nhận phòng.', focus: 'Cong lưỡi rõ r và zh ở 入住 (rùzhù)' },
      { id: 'ztr-3', level: 'HSK 3', tag: 'Hỏi Wi-Fi', text: '请问房间里有免费无线网吗？密码是多少？', pinyin: 'Qǐngwèn fángjiān lǐ yǒu miǎnfèi wúxiànwǎng ma? Mìmǎ shì duōshao?', vi: 'Trong phòng có Wi-Fi miễn phí không ạ? Mật khẩu là gì?', focus: 'Giữ rõ thanh 2 đi lên ở 房 (fáng) và 无 (wú)' },
      { id: 'ztr-4', level: 'HSK 4', tag: 'Gửi hành lý', text: '明天早上我想把行李寄存在前台，下午回来拿。', pinyin: 'Míngtiān zǎoshang wǒ xiǎng bǎ xíngli jìcún zài qiántái, xiàwǔ huílái ná.', vi: 'Sáng mai mình muốn gửi hành lý ở lễ tân, chiều quay lại lấy.', focus: 'Cấu trúc chữ 把 mượt mà · Bật hơi q và t ở 前台' },
      { id: 'ztr-5', level: 'HSK 4', tag: 'Gọi taxi', text: '师傅，麻烦送我去机场一号航站楼，有点赶时间。', pinyin: 'Shīfu, máfan sòng wǒ qù jīchǎng yī hào hángzhànlóu, yǒudiǎn gǎn shíjiān.', vi: 'Bác tài ơi, phiền chở tôi tới nhà ga số 1 sân bay nhé, tôi hơi vội chút.', focus: 'Tách rõ thanh 3 赶 (gǎn) và thanh 2 时 (shí)' },
      { id: 'ztr-6', level: 'HSK 4', tag: 'Chụp ảnh hộ', text: '不好意思，可以帮我们在这里拍一张合照吗？', pinyin: 'Bù hǎo yìsi, kěyǐ bāng wǒmen zài zhèlǐ pāi yī zhāng hézhào ma?', vi: 'Xin lỗi làm phiền, bạn có thể chụp giúp tụi mình 1 tấm ảnh chung ở đây không?', focus: 'Bật hơi rõ chữ p ở 拍 (pāi)' },
    ],
  },
  {
    id: 'zh-office',
    icon: '💼',
    title: 'Công sở & Họp',
    level: 'HSK 4',
    sentences: [
      { id: 'zof-1', level: 'HSK 4', tag: 'Xác nhận file', text: '不好意思打扰一下，这份文件方便现在确认吗？', pinyin: 'Bù hǎo yìsi dǎrǎo yīxià, zhè fèn wénjiàn fāngbiàn xiànzài quèrèn ma?', vi: 'Xin lỗi làm phiền một chút, tài liệu này giờ có tiện xác nhận không?', focus: 'Biến điệu thanh 3 打扰 (dárǎo) · Bật hơi q ở 确认' },
      { id: 'zof-2', level: 'HSK 4', tag: 'Tóm tắt họp', text: '今天的会议进度很顺利，我稍后把总结发到群里。', pinyin: 'Jīntiān de huìyì jìndù hěn shùnlì, wǒ shāohòu bǎ zǒngjié fā dào qún lǐ.', vi: 'Tiến độ cuộc họp hôm nay rất suôn sẻ, lát mình gửi tóm tắt vào nhóm nhé.', focus: 'Tách rõ cong lưỡi sh (顺利) và thẳng lưỡi z (总结)' },
      { id: 'zof-3', level: 'HSK 4', tag: 'Chốt giờ họp', text: '没问题，明天下午三点见，到时候我准时到。', pinyin: 'Méi wèntí, míngtiān xiàwǔ sān diǎn jiàn, dàoshíhou wǒ zhǔnshí dào.', vi: 'Không vấn đề, hẹn 3 giờ chiều mai nhé, lúc đó mình sẽ có mặt đúng giờ.', focus: 'Cong lưỡi rõ 准时 (zhǔnshí = đúng giờ)' },
      { id: 'zof-4', level: 'HSK 4', tag: 'Cảm ơn đồng nghiệp', text: '非常感谢你的帮忙，改天我请你喝咖啡！', pinyin: 'Fēicháng gǎnxiè nǐ de bāngmáng, gǎitiān wǒ qǐng nǐ hē kāfēi!', vi: 'Cảm ơn sự giúp đỡ của bạn nhiều nhé, hôm nào mình mời cà phê!', focus: 'Giữ đều thanh 1 cao phẳng ở 咖啡 (kāfēi)' },
      { id: 'zof-5', level: 'HSK 4', tag: 'Đề xuất thử', text: '咱们先按这个方案试一下，有问题随时再调整。', pinyin: 'Zánmen xiān àn zhège fāng’àn shì yīxià, yǒu wèntí suíshí zài tiáozhěng.', vi: 'Mình cứ thử theo phương án này trước, có vấn đề gì điều chỉnh sau.', focus: 'Từ 咱们 (zánmen) cực thân thiện với đồng nghiệp' },
      { id: 'zof-6', level: 'HSK 4', tag: 'Phản hồi nhanh', text: '收到！我马上跟进这件事，有进展第一时间告诉你。', pinyin: 'Shōudào! Wǒ mǎshàng gēnjìn zhè jiàn shì, yǒu jìnzhǎn dì yī shíjiān gàosu nǐ.', vi: 'Đã nhận! Mình theo sát ngay đây, có tiến triển báo bạn đầu tiên.', focus: 'Giọng dứt khoát chuyên nghiệp ở 收到 và 马上跟进' },
    ],
  },
  {
    id: 'zh-hsk5',
    icon: '🎯',
    title: 'Quan điểm HSK 5',
    level: 'HSK 5',
    sentences: [
      { id: 'zh5-1', level: 'HSK 5', tag: '与其...不如...', text: '在我看来，与其盲目加班，不如先把工作重点理清楚。', pinyin: 'Zài wǒ kànlái, yǔqí mángmù jiābān, bùrú xiān bǎ gōngzuò zhòngdiǎn lǐ qīngchu.', vi: 'Theo tôi, thà sắp xếp rõ trọng tâm công việc còn hơn tăng ca mù quáng.', focus: 'Ngắt nhẹ sau 在我看来 · Bật hơi q ở 与其 & 清楚' },
      { id: 'zh5-2', level: 'HSK 5', tag: '随着...', text: '随着环保意识的增强，新能源汽车的市场份额显著上升。', pinyin: 'Suízhe huánbǎo yìshí de zēngqiáng, xīn néngyuán qìchē de shìchǎng fèn’é xiǎnzhù shàngshēng.', vi: 'Cùng với ý thức môi trường tăng cao, thị phần xe điện tăng rõ rệt.', focus: 'Nhấn mạnh 显著上升 (tăng rõ rệt)' },
      { id: 'zh5-3', level: 'HSK 5', tag: 'Thành ngữ', text: '学习语言讲究循序渐进，每天听新闻既练听力又涨见识，一举两得。', pinyin: 'Xuéxí yǔyán jiǎngjiu xúnxùjiànjìn, měitiān tīng xīnwén jì liàn tīnglì yòu zhǎng jiànshi, yījǔliǎngdé.', vi: 'Học ngoại ngữ cần tiến từng bước, nghe tin vừa luyện nghe vừa tăng kiến thức, một công đôi việc.', focus: 'Nhịp 2–2 gọn gàng ở 循序渐进 và 一举两得' },
      { id: 'zh5-4', level: 'HSK 5', tag: 'EQ cao', text: '高情商的沟通源于换位思考，先理解对方立场再提建议。', pinyin: 'Gāo qíngshāng de gōutōng yuányú huànwèisīkǎo, xiān lǐjiě duìfāng lìchǎng zài tí jiànyì.', vi: 'Giao tiếp EQ cao bắt nguồn từ đặt mình vào vị trí đối phương.', focus: 'Bật hơi rõ 情 (qíng) và 提 (tí)' },
      { id: 'zh5-5', level: 'HSK 5', tag: 'Hiệu năng giá', text: '比起盲目追求低价，如今的消费者更看重产品的性价比。', pinyin: 'Bǐqǐ mángmù zhuīqiú dījià, rújīn de xiāofèizhě gèng kànzhòng chǎnpǐn de xìngjiàbǐ.', vi: 'So với ham rẻ, người tiêu dùng ngày nay coi trọng tỷ lệ giá trị/giá tiền hơn.', focus: 'Thanh điệu chuẩn ở 性价比 (xìngjiàbǐ)' },
      { id: 'zh5-6', level: 'HSK 5', tag: 'Tổng kết', text: '总而言之，坚持每天开口说一定会让你受益匪浅。', pinyin: 'Zǒng’éryánzhī, jiānchí měitiān kāikǒu shuō yīdìng huì ràng nǐ shòuyìfěiqiǎn.', vi: 'Tóm lại, kiên trì mở miệng nói mỗi ngày chắc chắn giúp bạn thu hoạch rất nhiều.', focus: 'Thành ngữ 总而言之 và 受益匪浅 ngắt nhịp sang trọng' },
    ],
  },
  {
    id: 'zh-hsk6',
    icon: '⚖️',
    title: 'Tranh luận HSK 6',
    level: 'HSK 6',
    sentences: [
      { id: 'zh6-1', level: 'HSK 6', tag: '固然...然而...', text: '短期促销固然能拉动销量，然而长期口碑才是品牌的关键。', pinyin: 'Duǎnqī cùxiāo gùrán néng lādòng xiāoliàng, rán’ér chángqī kǒubēi cái shì pǐnpái de guānjiàn.', vi: 'Khuyến mãi ngắn hạn quả thực kéo doanh số, tuy nhiên uy tín mới là then chốt.', focus: 'Hạ giọng ở 固然, nhấn cao sắc nét ở 然而' },
      { id: 'zh6-2', level: 'HSK 6', tag: 'Cân nhắc thiệt hơn', text: '面对突发状况，我们必须冷静权衡利弊，化挑战为契机。', pinyin: 'Miànduì tūfā zhuàngkuàng, wǒmen bìxū lěngjìng quánhéng lìbì, huà tiǎozhàn wéi qìjī.', vi: 'Trước tình huống bất ngờ, ta phải bình tĩnh cân nhắc thiệt hơn, biến thách thức thành cơ hội.', focus: 'Bật hơi rõ q trong 权衡 (quánhéng) & 契机 (qìjī)' },
      { id: 'zh6-3', level: 'HSK 6', tag: 'Hoàn mỹ', text: '工匠精神的精髓在于精益求精，绝不轻易妥协细节。', pinyin: 'Gōngjiàng jīngshén de jīngsuǐ zàiyú jīngyìqiújīng, jué bù qīngyì tuǒxié xìjié.', vi: 'Tinh hoa tinh thần nghệ nhân nằm ở việc không ngừng hoàn thiện.', focus: 'Giữ rõ nhịp 2–2 ở 精益求精' },
      { id: 'zh6-4', level: 'HSK 6', tag: 'Bổ trợ', text: '归根结底，技术创新与用户体验是相辅相成的，缺一不可。', pinyin: 'Guīgēnjiédǐ, jìshù chuàngxīn yǔ yònghù tǐyàn shì xiāngfǔxiāngchéng de, quēyībùkě.', vi: 'Quy cho cùng, công nghệ và trải nghiệm bổ trợ lẫn nhau, thiếu một không được.', focus: 'Giữ đều thanh 1 ở 归根 và 相' },
      { id: 'zh6-5', level: 'HSK 6', tag: 'Đàm phán', text: '高水平的商务谈判讲究求同存异、不卑不亢。', pinyin: 'Gāo shuǐpíng de shāngwù tánpàn jiǎngjiu qiútóngcúnyì, bùbēibùkàng.', vi: 'Đàm phán đẳng cấp đề cao tìm điểm chung tôn trọng khác biệt, đĩnh đạc.', focus: 'Nhịp 4–4 đầy nội lực ở 求同存异 · 不卑不亢' },
      { id: 'zh6-6', level: 'HSK 6', tag: 'Đỉnh cao', text: '把语法和成语融会贯通后，表达自然能达到炉火纯青的境界。', pinyin: 'Bǎ yǔfǎ hé chéngyǔ rónghuìguàntōng hòu, biǎodá zìrán néng dádào lúhuǒchúnqīng de jìngjiè.', vi: 'Khi nhuần nhuyễn ngữ pháp và thành ngữ, cách nói tự nhiên đạt độ điêu luyện.', focus: 'Đọc mượt 融会贯通 & 炉火纯青' },
    ],
  },
  {
    id: 'zh-hsk7',
    icon: '🏛️',
    title: 'Thương mại & AI HSK 7',
    level: 'HSK 7',
    sentences: [
      { id: 'zh7a-1', level: 'HSK 7', tag: 'Chuỗi cung ứng', text: '纵观亚太市场格局，唯有深化供应链协同才能实现真正的互利共赢。', pinyin: 'Zòngguān Yàtài shìchǎng géjú, wéiyǒu shēnhuà gōngyìngliàn xiétóng cái néng shíxiàn zhēnzhèng de hùlìgòngyíng.', vi: 'Nhìn bao quát cục diện châu Á-TBD, chỉ gắn kết sâu chuỗi cung ứng mới đạt đôi bên cùng thắng.', focus: 'Ngắt 0.4s sau 格局, đọc rõ thanh 4 供应链' },
      { id: 'zh7a-2', level: 'HSK 7', tag: 'Chuyển đổi số AI', text: '人工智能正在重塑产业边界，但唯有审慎治理才能防范数据滥用风险。', pinyin: 'Réngōng zhìnéng zhèngzài chóngsù chǎnyè biānjiè, dàn wéiyǒu shěnshèn zhìlǐ cái néng fángfàn shùjù lànyòng fēngxiǎn.', vi: 'AI đang tái định hình biên giới ngành nghề, nhưng chỉ quản trị thận trọng mới ngăn được rủi ro lạm dụng dữ liệu.', focus: 'Bật hơi rõ 重 (chóng), nhấn mạnh 审慎治理' },
      { id: 'zh7a-3', level: 'HSK 7', tag: 'Pháp lý hợp đồng', text: '签署跨国协议前，双方须就知识产权归属与违约责任做到权责分明。', pinyin: 'Qiānshǔ kuàguó xiéyì qián, shuāngfāng xū jiù zhīshì chǎnquán guīshǔ yǔ wéiyuē zérèn zuòdào quánzéfēnmíng.', vi: 'Trước khi ký hiệp định xuyên quốc gia, hai bên phải phân định rõ quyền sở hữu trí tuệ và trách nhiệm vi phạm.', focus: 'Giữ chắc nhịp 4 chữ ở 权责分明' },
      { id: 'zh7a-4', level: 'HSK 7', tag: 'Cải tiến sản phẩm', text: '通过小步快跑、持续迭代，团队在复杂市场需求中依然游刃有余。', pinyin: 'Tōngguò xiǎobù kuàipǎo, chíxù diédài, tuánduì zài fùzá shìchǎng xūqiú zhōng yīrán yóurènyǒuyú.', vi: 'Nhờ thử nghiệm nhanh và cải tiến liên tục, đội ngũ vẫn làm chủ nhẹ nhàng trước nhu cầu thị trường phức tạp.', focus: 'Cong lưỡi mềm chữ r ở 游刃有余' },
      { id: 'zh7a-5', level: 'HSK 7', tag: 'Truy xuất nguồn gốc', text: '绿色转型不只是口号，更需要对原材料采购与碳足迹进行全程溯源。', pinyin: 'Lǜsè zhuǎnxíng bùzhǐ shì kǒuhào, gèng xūyào duì yuáncáiliào cǎigòu yǔ tànzújì jìnxíng quánchéng sùyuán.', vi: 'Chuyển đổi xanh không chỉ là khẩu hiệu, mà còn cần truy xuất toàn trình nguyên liệu và dấu chân carbon.', focus: 'Nhấn chắc 全程溯源 (quánchéng sùyuán)' },
      { id: 'zh7a-6', level: 'HSK 7', tag: 'Phân tích logic', text: '汇报核心方案时务必条分缕析，用翔实的数据支撑每一个战略判断。', pinyin: 'Huìbào héxīn fāng’àn shí wùbì tiáofēnlǚxī, yòng xiángshí de shùjù zhīchēng měi yī gè zhànlüè pànduàn.', vi: 'Khi báo cáo phương án cốt lõi, cần phân tích rành mạch từng lớp và dùng dữ liệu xác thực để nâng đỡ nhận định.', focus: 'Đọc mượt 条分缕析 (tiáofēnlǚxī)' },
    ],
  },
  {
    id: 'zh-hsk8',
    icon: '🎙️',
    title: 'Diễn thuyết & Học thuật HSK 8',
    level: 'HSK 8',
    sentences: [
      { id: 'zh8-1', level: 'HSK 8', tag: 'Tầm nhìn lãnh đạo', text: '越是风云变幻，决策者越要审时度势、临危不乱，于变局中运筹帷幄。', pinyin: 'Yuè shì fēngyúnbiànhuàn, juécèzhě yuè yào shěnshíduóshì, línwēibùluàn, yú biànjú zhōng yùnchóuwéiwò.', vi: 'Càng biến động khôn lường, người ra quyết định càng phải lượng thời thế, điềm tĩnh hoạch định tài tình.', focus: 'Hạ giọng trầm ấm ở 临危不乱, nhấn sâu 运筹帷幄' },
      { id: 'zh8-2', level: 'HSK 8', tag: 'Phản biện học thuật', text: '诚然早期假设颇具启发性，但若缺乏严谨的实证研究，结论恐难服众。', pinyin: 'Chéngrán zǎoqī jiǎshè pōjù qǐfāxìng, dàn ruò quēfá yánjǐn de shízhèng yánjiū, jiélùn kǒng nán fúzhòng.', vi: 'Quả thực giả thuyết ban đầu rất gợi mở, nhưng nếu thiếu nghiên cứu thực chứng nghiêm ngặt thì kết luận khó thuyết phục.', focus: 'Hạ nhẹ ở 诚然, nâng sắc nét ở 但若缺乏' },
      { id: 'zh8-3', level: 'HSK 8', tag: 'Xử lý khủng hoảng', text: '面对舆论风波，唯有坦诚回应并迅速纠正偏差，方能重塑品牌公信力。', pinyin: 'Miànduì yúlùn fēngbō, wéiyǒu tǎnchéng huíyìng bìng xùnsù jiūzhèng piānchā, fāng néng chóngsù pǐnpái gōngxìnlì.', vi: 'Trước làn sóng dư luận, chỉ phản hồi thẳng thắn và sửa sai kịp thời mới tái thiết uy tín thương hiệu.', focus: 'Nhấn dứt khoát 公信力 (gōngxìnlì)' },
      { id: 'zh8-4', level: 'HSK 8', tag: 'Diễn thuyết đỉnh cao', text: '高屋建瓴的战略眼光固然稀缺，能举重若轻地落地执行则更为可贵。', pinyin: 'Gāowūjiànlíng de zhànlüè yǎnguāng gùrán xīquē, néng jǔzhòngruòqīng de luòdì zhíxíng zé gèng wéi kěguì.', vi: 'Tầm nhìn chiến lược bao quát đã hiếm, thực thi nhẹ nhàng việc nặng còn đáng quý hơn nhiều.', focus: 'Dừng nhẹ sau 稀缺 tạo chiều sâu diễn thuyết' },
      { id: 'zh8-5', level: 'HSK 8', tag: 'Tích lũy đột phá', text: '真正的行业蜕变从来不是一蹴而就的，而是厚积薄发后的水到渠成。', pinyin: 'Zhēnzhèng de hángyè tuìbiàn cónglái bù shì yīcù’érjiù de, ér shì hòujībófā hòu de shuǐdàoqúchéng.', vi: 'Sự lột xác thực sự chưa bao giờ đến trong một sớm một chiều, mà là kết quả tự nhiên sau quá trình tích lũy sâu.', focus: 'Bật hơi sắc nét cù (一蹴) và qú (渠成)' },
      { id: 'zh8-6', level: 'HSK 8', tag: 'Chuyển nguy thành cơ', text: '唯有在逆境中保持战略定力并化危为机，企业才能穿越周期行稳致远。', pinyin: 'Wéiyǒu zài nìjìng zhōng bǎochí zhànlüè dìnglì bìng huàwēiwéijī, qǐyè cái néng chuānyuè zhōuqī xíngwěnzhìyuǎn.', vi: 'Chỉ giữ vững bản lĩnh chiến lược và biến nguy thành cơ mới giúp doanh nghiệp vượt chu kỳ đi xa bền vững.', focus: 'Giữ nhịp hào sảng ở 行稳致远' },
    ],
  },
  {
    id: 'zh-hsk9',
    icon: '👑',
    title: 'Văn ngôn & Ngoại giao HSK 9',
    level: 'HSK 9',
    sentences: [
      { id: 'zh9-1', level: 'HSK 9', tag: 'Ẩn ý ngoại giao', text: '高端沟通妙在弦外之音，绵里藏针的劝谏往往比直陈利弊更具分量。', pinyin: 'Gāoduān gōutōng miào zài xiánwàizhīyīn, miánlǐcángzhēn de quànjiàn wǎngwǎng bǐ zhíchén lìbì gèng jù fènliàng.', vi: 'Giao tiếp đỉnh cao nằm ở ý ngoài lời, lời khuyên mềm mỏng mà sắc thép thường có sức nặng hơn nói thẳng.', focus: 'Tận dụng khoảng lặng 留白 0.5s sau 弦外之音' },
      { id: 'zh9-2', level: 'HSK 9', tag: 'Phiên dịch 信达雅', text: '文学翻译讲究信达雅兼备，抑或保留原文神韵，岂非译者毕生之追求？', pinyin: 'Wénxué fānyì jiǎngjiu xìndáyǎ jiānbèi, yìhuò bǎoliú yuánwén shényùn, qǐfēi yìzhě bìshēng zhī zhuīqiú?', vi: 'Dịch thuật văn học đề cao đủ Tín–Đạt–Nhã, hay giữ trọn thần thái nguyên tác, há chẳng phải lý tưởng suốt đời của dịch giả?', focus: 'Hỏi phản vấn nhẹ ở 岂非, không gắt cuối câu' },
      { id: 'zh9-3', level: 'HSK 9', tag: 'Văn hóa Trung–Việt', text: '中越文化虽各有千秋，却在礼仪传承上殊途同归、美美与共。', pinyin: 'Zhōng-Yuè wénhuà suī gèyǒuqiānqiū, què zài lǐyí chuánchéng shàng shūtútóngguī, měiměiyǔgòng.', vi: 'Văn hóa Trung–Việt mỗi bên một nét riêng, nhưng gặp nhau tỏa sáng ở đạo lý lễ nghĩa.', focus: 'Âm điệu trang trọng, ấm áp và khoáng đạt' },
      { id: 'zh9-4', level: 'HSK 9', tag: 'Triết lý留白', text: '言辞之道贵在适度留白，正所谓曲径通幽，耐人寻味处自有余韵。', pinyin: 'Yáncí zhī dào guì zài shìdù liúbái, zhèng suǒwèi qūjìngtōngyōu, nàirénxúnwèi chù zì yǒu yúyùn.', vi: 'Đạo dùng lời quý ở khoảng lặng vừa đủ, đúng như lối quanh dẫn tới chốn u nhã, càng ngẫm càng sâu.', focus: 'Đọc thong thả, hạ êm ở 余韵 (yúyùn)' },
      { id: 'zh9-5', level: 'HSK 9', tag: 'Tâm thế bậc thầy', text: '世事变迁如白驹过隙，唯豁达胸襟与举棋若定之心方能登峰造极。', pinyin: 'Shìshì biànqiān rú báijūguòxì, wéi huòdá xiōngjīn yǔ jǔqíruòdìng zhī xīn fāng néng dēngfēngzàojí.', vi: 'Thế sự đổi thay như bóng ngựa qua khe cửa, chỉ tấm lòng khoáng đạt và tâm thế vững vàng mới đạt đỉnh cao.', focus: 'Mỗi thành ngữ ngắt nhịp trang nhã, không vội' },
      { id: 'zh9-6', level: 'HSK 9', tag: 'Trí tuệ lâu dài', text: '行而不辍，履践致远；历经千帆之后，你的中文表达定然臻于化境！', pinyin: 'Xíng’érbùchuò, lǚjiànzhìyuǎn; lìjīng qiānfān zhīhòu, nǐ de Zhōngwén biǎodá dìngrán zhēnyúhuàjìng!', vi: 'Bước đi bền bỉ không ngừng, sau muôn trùng trải nghiệm, tiếng Trung của bạn chắc chắn đạt đến độ xuất thần!', focus: 'Kết câu hào sảng, điềm tĩnh đầy uy lực' },
    ],
  },
  {
    id: 'zh-emotions',
    icon: '💬',
    title: 'Kết bạn & Cảm xúc',
    level: 'HSK 4–5',
    sentences: [
      { id: 'zem-1', level: 'HSK 4', tag: 'Động viên', text: '别给自己太大压力，你已经做得非常好了！', pinyin: 'Bié gěi zìjǐ tài dà yālì, nǐ yǐjīng zuò de fēicháng hǎo le!', vi: 'Đừng tự tạo áp lực quá lớn, bạn đã làm rất tốt rồi!', focus: 'Ngữ điệu ấm áp khích lệ · 压力 (yālì)' },
      { id: 'zem-2', level: 'HSK 4', tag: 'Hỏi thăm thân tình', text: '最近忙归忙，一定要记得按时吃饭、好好休息。', pinyin: 'Zuìjìn máng guī máng, yīdìng yào jìde ànshí chīfàn, hǎohǎo xiūxi.', vi: 'Dạo này bận thì bận, nhất định nhớ ăn đúng giờ và nghỉ ngơi nhé.', focus: 'Cấu trúc bản xứ "忙归忙" cực tự nhiên' },
      { id: 'zem-3', level: 'HSK 4', tag: 'Chia sẻ niềm vui', text: '听到这个好消息，我真心替你感到高兴！', pinyin: 'Tīngdào zhège hǎo xiāoxi, wǒ zhēnxīn tì nǐ gǎndào gāoxìng!', vi: 'Nghe tin vui này mình thực lòng vui thay cho bạn!', focus: 'Bật hơi rõ 替 (tì) và nhấn mạnh 真心' },
      { id: 'zem-4', level: 'HSK 5', tag: 'Tri kỷ', text: '能遇到一个聊得来的朋友，其实是一件非常幸运的事。', pinyin: 'Néng yùdào yī gè liáodelái de péngyou, qíshí shì yī jiàn fēicháng xìngyùn de shì.', vi: 'Gặp được một người bạn nói chuyện hợp gu thực sự là điều rất may mắn.', focus: 'Cụm hay 聊得来 (nói chuyện hợp nhau)' },
      { id: 'zem-5', level: 'HSK 5', tag: 'Đồng cảm', text: '有时候停下来换个角度看问题，心情就会轻松很多。', pinyin: 'Yǒushíhou tíng xiàlái huàn gè jiǎodù kàn wèntí, xīnqíng jiù huì qīngsōng hěn duō.', vi: 'Đôi khi dừng lại đổi góc nhìn, tâm trạng sẽ nhẹ nhàng hơn nhiều.', focus: 'Nhấn mạnh 轻松很多' },
      { id: 'zem-6', level: 'HSK 5', tag: 'Giữ kết nối', text: '无论多忙，有空的时候一定要保持联系呀！', pinyin: 'Wúlùn duō máng, yǒukòng de shíhou yīdìng yào bǎochí liánxì ya!', vi: 'Dù bận đến đâu, lúc rảnh nhất định phải giữ liên lạc nhé!', focus: 'Tiểu từ 呀 (ya) cuối câu giúp giọng thân thiện' },
    ],
  },
  ...ZH_SHADOWING_TOPICS_EXTRA,
];

// ==================== 3. INFINITE ROTATING THEME POOLS ====================
const INFINITE_THEMES_EN = [
  { icon: '⛳', title: 'Golf & Giao lưu CEO', level: 'B2–C1' },
  { icon: '🔋', title: 'Công nghệ Pin & Trạm sạc', level: 'B2–C1' },
  { icon: '🍽️', title: 'Ẩm thực & Nhà hàng Mỹ', level: 'B1–B2' },
  { icon: '🏙️', title: 'Đầu tư & Bất động sản', level: 'B2–C1' },
  { icon: '🎧', title: 'Podcast & Kể chuyện', level: 'B2–C1' },
  { icon: '📱', title: 'Gọi điện & Họp Online', level: 'B1–B2' },
  { icon: '🌍', title: 'Xuất khẩu & Thị trường Global', level: 'C1' },
  { icon: '🎓', title: 'Coaching & Đào tạo Sales', level: 'B2' },
];

const INFINITE_THEMES_ZH = [
  { icon: '🏥', title: 'Sức khỏe & Khám bệnh', level: 'HSK 3–4' },
  { icon: '🏠', title: 'Nhà cửa & Cuộc sống', level: 'HSK 3' },
  { icon: '🎬', title: 'Phim ảnh & Giải trí', level: 'HSK 4' },
  { icon: '🛍️', title: 'Mua sắm Online & Giao hàng', level: 'HSK 3–4' },
  { icon: '🍵', title: 'Văn hóa Trà & Du xuân', level: 'HSK 5' },
  { icon: '🌐', title: 'Kinh tế số & Tương lai', level: 'HSK 6' },
  { icon: '🏛️', title: 'Chuỗi cung ứng & Pháp lý AI', level: 'HSK 7' },
  { icon: '🎙️', title: 'Diễn thuyết & Phản biện Học thuật', level: 'HSK 8' },
  { icon: '👑', title: 'Văn ngôn, Ẩn ý & Ngoại giao', level: 'HSK 9' },
  { icon: '👨‍👩‍👧', title: 'Gia đình & Cuối tuần', level: 'HSK 3–4' },
];

// ==================== 4. SAFE STORAGE & PROGRESSION API ====================
function getLibrary(lang) {
  return lang === 'zh' ? ZH_SHADOWING_TOPICS : EN_SHADOWING_TOPICS;
}

function defaultState(lang) {
  const lib = getLibrary(lang);
  return {
    activeTopicId: lib[0]?.id || '',
    unlockedCount: Math.min(3, lib.length),
    completedTopicIds: [],
    practicedSentenceIds: [],
    customTopics: [],
    infiniteSeed: 0,
    lastAutoDateKey: '',
  };
}

export function getShadowingState(lang = 'en', nowMs = Date.now()) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  const lib = getLibrary(lang);
  const fallback = defaultState(lang);
  let st = { ...fallback };
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        st = {
          activeTopicId: parsed.activeTopicId || fallback.activeTopicId,
          unlockedCount: Math.max(3, Math.min(lib.length, Number(parsed.unlockedCount) || 3)),
          completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds : [],
          practicedSentenceIds: Array.isArray(parsed.practicedSentenceIds) ? parsed.practicedSentenceIds : [],
          customTopics: Array.isArray(parsed.customTopics) ? parsed.customTopics : [],
          infiniteSeed: Number(parsed.infiniteSeed) || 0,
          lastAutoDateKey: typeof parsed.lastAutoDateKey === 'string' ? parsed.lastAutoDateKey : '',
        };
      }
    }
  } catch {
    st = { ...fallback };
  }

  // Auto-rotate active Shadowing topic each new Vietnam calendar day (UTC+7)
  const todayKey = getVnDateKey(nowMs);
  if (st.lastAutoDateKey !== todayKey && lib.length > 0) {
    const dayNum = getVnDayNumber(nowMs);
    const langSalt = lang === 'zh' ? 3 : 1;
    const uncompleted = lib.filter((t) => !st.completedTopicIds.includes(t.id));
    let candidates = uncompleted.length ? uncompleted : lib;
    if (candidates.length > 1) {
      const filtered = candidates.filter((t) => t.id !== st.activeTopicId);
      if (filtered.length) candidates = filtered;
    }
    const picked = candidates[(((dayNum + langSalt) % candidates.length) + candidates.length) % candidates.length] || lib[0];
    const pickedIdx = lib.findIndex((t) => t.id === picked.id);
    if (pickedIdx >= 0) {
      st.unlockedCount = Math.max(st.unlockedCount, pickedIdx + 1);
    }
    st.activeTopicId = picked.id;
    st.lastAutoDateKey = todayKey;
    saveShadowingState(lang, st);
  }
  return st;
}

function saveShadowingState(lang, st) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(st));
    }
  } catch {}
  return st;
}

export function getVisibleShadowingTopics(lang = 'en', existingState = null) {
  const st = existingState || getShadowingState(lang);
  const lib = getLibrary(lang);
  return [...lib.slice(0, st.unlockedCount), ...st.customTopics];
}

export function getActiveShadowingTopic(lang = 'en', preferredTopicId = null, nowMs = Date.now()) {
  const st = getShadowingState(lang, nowMs);
  const lib = getLibrary(lang);
  const visibleTopics = getVisibleShadowingTopics(lang, st);
  const targetId = preferredTopicId || st.activeTopicId;
  let topicIndex = visibleTopics.findIndex((t) => t.id === targetId);
  if (topicIndex < 0) topicIndex = 0;
  const topic = visibleTopics[topicIndex] || lib[0];
  return {
    topic,
    topicIndex,
    visibleTopics,
    totalLibraryCount: lib.length,
    state: st,
  };
}

export function selectShadowingTopic(lang = 'en', topicId, nowMs = Date.now()) {
  const st = getShadowingState(lang, nowMs);
  st.activeTopicId = topicId;
  st.lastAutoDateKey = getVnDateKey(nowMs);
  return saveShadowingState(lang, st);
}

export function shuffleShadowingTopic(lang = 'en', currentTopicId = null, nowMs = Date.now()) {
  const st = getShadowingState(lang, nowMs);
  const lib = getLibrary(lang);
  const pool = [...lib, ...(st.customTopics || [])];
  if (!pool.length) return { topic: lib[0], state: st };
  const refId = currentTopicId || st.activeTopicId;
  const curIdx = pool.findIndex((t) => t.id === refId);
  const nextTopic = pool[(curIdx + 1) % pool.length] || pool[0];
  const libIdx = lib.findIndex((t) => t.id === nextTopic.id);
  if (libIdx >= 0) {
    st.unlockedCount = Math.max(st.unlockedCount, libIdx + 1);
  }
  st.activeTopicId = nextTopic.id;
  st.lastAutoDateKey = getVnDateKey(nowMs);
  saveShadowingState(lang, st);
  return { topic: nextTopic, state: st };
}

export function markShadowSentencePracticed(lang = 'en', sentenceId, topicId) {
  const st = getShadowingState(lang);
  if (sentenceId && !st.practicedSentenceIds.includes(sentenceId)) {
    st.practicedSentenceIds.push(sentenceId);
  }
  const visible = getVisibleShadowingTopics(lang, st);
  const topic = visible.find((t) => t.id === topicId);
  let topicJustCompleted = false;
  if (topic && topic.sentences.length > 0) {
    const allDone = topic.sentences.every((s) => st.practicedSentenceIds.includes(s.id));
    if (allDone && !st.completedTopicIds.includes(topicId)) {
      st.completedTopicIds.push(topicId);
      topicJustCompleted = true;
    }
  }
  saveShadowingState(lang, st);
  return { state: st, topicJustCompleted };
}

// ==================== 5. CLOUD AI & OFFLINE INFINITE TOPIC GENERATOR ====================
function readSavedApiKeys(lang) {
  try {
    if (typeof localStorage === 'undefined') return {};
    const storageKey = lang === 'zh' ? 'huaspeak_daily_state_v1' : 'uspeak_daily_v1';
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const st = JSON.parse(raw);
    const p = st?.profile || {};
    return {
      geminiApiKey: p.geminiApiKey || '',
      openaiApiKey: p.openaiApiKey || '',
    };
  } catch {
    return {};
  }
}

async function tryCloudGenerateTopic(lang, topicTitle, icon) {
  if (typeof fetch !== 'function') return null;
  const { geminiApiKey, openaiApiKey } = readSavedApiKeys(lang);
  if (!geminiApiKey && !openaiApiKey) return null;

  const isZh = lang === 'zh';
  const prompt = isZh
    ? `Hãy tạo đúng 6 câu tiếng Trung Giản Thể tự nhiên để luyện Nói đuổi (Shadowing) cho chủ đề: "${topicTitle}".
Trả về JSON THUẦN (không markdown) đúng định dạng:
{"level":"HSK 3-5","sentences":[{"text":"Hán tự","pinyin":"Pinyin đủ dấu thanh","vi":"Nghĩa tiếng Việt","tag":"Nhãn ngắn 2-3 chữ","focus":"Mẹo thanh điệu/bật hơi tiếng Việt"}]}`
    : `Create exactly 6 natural spoken American English sentences for Shadowing practice on the topic: "${topicTitle}".
Return STRICT JSON ONLY (no markdown) matching:
{"level":"B2-C1","sentences":[{"text":"natural sentence","ipa":"/IPA/","vi":"Vietnamese translation","tag":"short 2-3 word label","focus":"concise Vietnamese linking/ending sound tip"}]}`;

  try {
    if (geminiApiKey) {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.7 },
          }),
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());
        if (Array.isArray(parsed?.sentences) && parsed.sentences.length >= 4) {
          return {
            level: parsed.level || (isZh ? 'HSK 4' : 'B2'),
            icon,
            sentences: parsed.sentences.slice(0, 6),
          };
        }
      }
    }
    if (openaiApiKey) {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${openaiApiKey}` },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        const parsed = JSON.parse(data?.choices?.[0]?.message?.content || '{}');
        if (Array.isArray(parsed?.sentences) && parsed.sentences.length >= 4) {
          return {
            level: parsed.level || (isZh ? 'HSK 4' : 'B2'),
            icon,
            sentences: parsed.sentences.slice(0, 6),
          };
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

function buildOfflineGeneratedTopic(lang, title, icon, seed, level) {
  const cleanTitle = String(title || '').trim();
  const isZh = lang === 'zh';
  const idBase = `gen-${lang}-${seed}-${Date.now().toString(36).slice(-4)}`;

  if (isZh) {
    const label = cleanTitle || `Chủ đề mới #${seed + 1}`;
    const templates = [
      { tag: 'Mở lời', text: `今天我们一起来聊聊「${label}」这个很有意思的话题吧。`, pinyin: `Jīntiān wǒmen yīqǐ lái liáoliao "${label}" zhège hěn yǒuyìsi de huàtí ba.`, vi: `Hôm nay chúng ta cùng trò chuyện về chủ đề rất thú vị “${label}” nhé.`, focus: 'Ngắt nhịp nhẹ trước chủ đề · Giữ đều thanh 1 của 一起 & 聊聊' },
      { tag: 'Chia sẻ', text: `对我来说，这方面的真实体验让我学到了很多新东西。`, pinyin: 'Duì wǒ láishuō, zhè fāngmiàn de zhēnshí tǐyàn ràng wǒ xuédào le hěn duō xīn dōngxi.', vi: 'Với tôi, trải nghiệm thực tế ở khía cạnh này giúp tôi học được rất nhiều điều mới.', focus: 'Bật hơi nhẹ 体验 (tǐyàn) · Đọc nhẹ 东西 (dōngxi)' },
      { tag: 'Đặt câu hỏi', text: `你平时遇到这种情况，一般会怎么处理呢？`, pinyin: 'Nǐ píngshí yùdào zhè zhǒng qíngkuàng, yībān huì zěnme chǔlǐ ne?', vi: 'Bình thường gặp tình huống như thế này, bạn thường xử lý sao?', focus: 'Cong lưỡi rõ 处理 (chǔlǐ) và giữ thanh 2 ở 情况' },
      { tag: 'Quan điểm', text: `我觉得只要保持耐心，慢慢找到节奏就会越来越顺。`, pinyin: 'Wǒ juéde zhǐyào bǎochí nàixīn, mànmàn zhǎodào jiézòu jiù huì yuèláiyuè shùn.', vi: 'Tôi thấy chỉ cần kiên nhẫn, từ từ tìm đúng nhịp thì mọi thứ sẽ ngày càng thuận lợi.', focus: 'Nhấn mạnh 耐心 và 越来越顺' },
      { tag: 'Gợi ý', text: `下次有机会的话，我们可以一起去深入体验一下！`, pinyin: 'Xià cì yǒu jīhuì dehuà, wǒmen kěyǐ yīqǐ qù shēnrù tǐyàn yīxià!', vi: 'Lần tới có cơ hội, tụi mình cùng đi trải nghiệm sâu hơn nhé!', focus: 'Giữ rõ thanh 1 ở 深入 (shēnrù) · Ngữ điệu hào hứng' },
      { tag: 'Chốt ý', text: `说真的，持续练习和不断积累才是最稳妥的方法。`, pinyin: 'Shuō zhēn de, chíxù liànxí hé bùduàn jīlěi cái shì zuì wěntuǒ de fāngfǎ.', vi: 'Nói thật là, kiên trì luyện tập và tích lũy liên tục mới là cách chắc chắn nhất.', focus: 'Rõ âm cong lưỡi 说真的 & 持续 (chíxù)' },
    ];
    // Rotate in 2 unique sentences from the built-in ZH library if seed > 0 so consecutive generated sets stay fresh
    const pool = ZH_SHADOWING_TOPICS.flatMap((t) => t.sentences);
    const mixed = templates.map((tpl, i) => {
      if (i % 2 === 1 && pool.length) {
        const picked = pool[(seed * 5 + i * 3) % pool.length];
        return { ...picked, id: `${idBase}-${i + 1}`, tag: tpl.tag };
      }
      return { id: `${idBase}-${i + 1}`, level: level || 'HSK 4', ...tpl };
    });
    return { id: idBase, icon: icon || '✨', title: label, level: level || 'HSK 4', sentences: mixed, isCustom: true };
  }

  // English offline fresh pack: blends topic-tailored opener/closer with unseen sentences rotated from our 60-sentence bank
  const label = cleanTitle || `Chủ đề mới #${seed + 1}`;
  const pool = EN_SHADOWING_TOPICS.flatMap((t) => t.sentences);
  const tailored = [
    {
      id: `${idBase}-1`,
      level: level || 'B2',
      tag: 'Mở đầu',
      text: `Let us kick off today's session by talking practically about ${label}.`,
      ipa: '/lɛt ʌs kɪk ɔːf təˈdeɪz ˈsɛʃən baɪ ˈtɔːkɪŋ ˈpræktɪkli əˈbaʊt .../',
      vi: `Hãy bắt đầu buổi luyện hôm nay bằng việc nói thực tế về chủ đề: ${label}.`,
      focus: 'Nối "kick-off" · Nhấn rõ "PRAC-tically" và tên chủ đề',
    },
    {
      id: `${idBase}-2`,
      level: level || 'B2',
      tag: 'Góc nhìn',
      text: 'What really makes a difference here is staying calm, clear, and focused on results.',
      ipa: '/wʌt ˈrɪəli meɪks ə ˈdɪfrəns hɪr ɪz ˈsteɪɪŋ kɑːm · klɪr · ænd ˈfoʊkəst ɑːn rɪˈzʌlts/',
      vi: 'Điều thực sự tạo khác biệt ở đây là giữ bình tĩnh, rõ ràng và tập trung vào kết quả.',
      focus: 'Nối "makes-a difference" · Rõ /ts/ cuối "results"',
    },
    {
      id: `${idBase}-3`,
      level: level || 'C1',
      tag: 'Kinh nghiệm',
      text: 'In my experience, asking the right follow-up question opens up the best solutions.',
      ipa: '/ɪn maɪ ɪkˈspɪriəns · ˈæskɪŋ ðə raɪt ˈfɑːloʊ ʌp ˈkwɛstʃən ˈoʊpənz ʌp ðə bɛst səˈluːʃənz/',
      vi: 'Theo kinh nghiệm của tôi, đặt đúng câu hỏi tiếp nối sẽ mở ra giải pháp tốt nhất.',
      focus: 'Nối "opens-up" và "follow-up" · Trọng âm "ex-PE-rience"',
    },
    {
      id: `${idBase}-4`,
      level: level || 'B2',
      tag: 'Đào sâu',
      text: 'How would you handle that situation if the timeline got cut in half overnight?',
      ipa: '/haʊ wʊd ju ˈhændl ðæt ˌsɪtʃuˈeɪʃən ɪf ðə ˈtaɪmlaɪn ɡɑːt kʌt ɪn hæf ˌoʊvərˈnaɪt/',
      vi: 'Anh sẽ xử lý tình huống đó thế nào nếu thời gian bị rút gọn còn một nửa chỉ sau 1 đêm?',
      focus: 'Nối "would-you" (/ˈwʊ-dʒu/) và "cut-in half"',
    },
    {
      id: `${idBase}-5`,
      level: level || 'B2',
      tag: 'Đúc kết',
      text: 'That gives us a super practical game plan we can test right away tomorrow.',
      ipa: '/ðæt ɡɪvz ʌs ə ˈsuːpər ˈpræktɪkl ɡeɪm plæn wi kæn tɛst raɪt əˈweɪ təˈmɑːroʊ/',
      vi: 'Như vậy chúng ta đã có kế hoạch cực thực tế để thử nghiệm ngay ngày mai.',
      focus: 'Nối "gives-us-a" và "right-away" · Rõ /st/ ở "test"',
    },
    {
      id: `${idBase}-6`,
      level: level || 'C1',
      tag: 'Nâng tầm',
      text: 'The more naturally we practice these real-world phrases, the faster our confidence grows.',
      ipa: '/ðə mɔːr ˈnætʃərəli wi ˈpræktɪs ðiːz riːl-wɜːrld ˈfreɪzɪz · ðə ˈfæstər aʊər ˈkɑːnfɪdəns ɡroʊz/',
      vi: 'Càng luyện các cụm thực chiến này tự nhiên, sự tự tin của chúng ta càng tăng nhanh.',
      focus: 'Nhấn mạnh "NAT-urally" & "CON-fidence" · Rõ /z/ cuối "grows"',
    },
  ];
  const sentences = tailored.map((tpl, i) => {
    if (!cleanTitle && i % 2 === 1 && pool.length) {
      const picked = pool[(seed * 7 + i * 5) % pool.length];
      return { ...picked, id: `${idBase}-${i + 1}`, tag: tpl.tag };
    }
    return tpl;
  });
  return { id: idBase, icon: icon || '✨', title: label, level: level || 'B2–C1', sentences, isCustom: true };
}

export async function generateNewShadowingTopic(lang = 'en', customPrompt = '') {
  const st = getShadowingState(lang);
  const themes = lang === 'zh' ? INFINITE_THEMES_ZH : INFINITE_THEMES_EN;
  const cleanPrompt = String(customPrompt || '').trim();
  const pickedTheme = cleanPrompt
    ? { icon: '✨', title: cleanPrompt.slice(0, 28), level: lang === 'zh' ? 'HSK 4' : 'B2–C1' }
    : themes[st.infiniteSeed % themes.length];

  const cloud = await tryCloudGenerateTopic(lang, cleanPrompt || pickedTheme.title, pickedTheme.icon);
  const seed = st.infiniteSeed;
  let newTopic;
  if (cloud) {
    const idBase = `ai-${lang}-${seed}-${Date.now().toString(36).slice(-4)}`;
    newTopic = {
      id: idBase,
      icon: pickedTheme.icon,
      title: pickedTheme.title,
      level: cloud.level,
      isCustom: true,
      sentences: cloud.sentences.map((s, idx) => ({
        id: `${idBase}-${idx + 1}`,
        level: cloud.level,
        tag: s.tag || `Câu ${idx + 1}`,
        text: s.text || '',
        ipa: s.ipa || '',
        pinyin: s.pinyin || '',
        vi: s.vi || '',
        focus: s.focus || '',
      })),
    };
  } else {
    newTopic = buildOfflineGeneratedTopic(lang, cleanPrompt || pickedTheme.title, pickedTheme.icon, seed, pickedTheme.level);
  }

  st.infiniteSeed = seed + 1;
  st.customTopics.push(newTopic);
  // Keep up to 16 most recent custom topics in localStorage
  if (st.customTopics.length > 16) st.customTopics = st.customTopics.slice(-16);
  st.activeTopicId = newTopic.id;
  saveShadowingState(lang, st);
  return {
    topic: newTopic,
    source: cloud ? 'cloud-ai' : 'offline-engine',
    state: st,
  };
}

export async function advanceOrCreateNextTopic(lang = 'en', currentTopicId = null) {
  const st = getShadowingState(lang);
  const lib = getLibrary(lang);
  if (currentTopicId && !st.completedTopicIds.includes(currentTopicId)) {
    st.completedTopicIds.push(currentTopicId);
  }

  // 1. Unlock next built-in curated topic if any remain
  if (st.unlockedCount < lib.length) {
    const nextTopic = lib[st.unlockedCount];
    st.unlockedCount += 1;
    st.activeTopicId = nextTopic.id;
    saveShadowingState(lang, st);
    return {
      topic: nextTopic,
      created: 'unlocked',
      message: `Đã mở chủ đề mới: ${nextTopic.icon} ${nextTopic.title}!`,
      state: st,
    };
  }

  // 2. If all built-in topics are unlocked, check if there is an uncompleted visible topic first
  const visible = getVisibleShadowingTopics(lang, st);
  const nextUnfinished = visible.find((t) => !st.completedTopicIds.includes(t.id) && t.id !== currentTopicId);
  if (nextUnfinished) {
    st.activeTopicId = nextUnfinished.id;
    saveShadowingState(lang, st);
    return {
      topic: nextUnfinished,
      created: 'switched',
      message: `Chuyển sang chủ đề tiếp theo: ${nextUnfinished.icon} ${nextUnfinished.title}!`,
      state: st,
    };
  }

  // 3. Otherwise, generate a brand-new infinite topic immediately!
  const gen = await generateNewShadowingTopic(lang, '');
  return {
    topic: gen.topic,
    created: 'generated',
    message: `Đã tạo chủ đề mới tinh: ${gen.topic.icon} ${gen.topic.title}!`,
    state: gen.state,
  };
}
