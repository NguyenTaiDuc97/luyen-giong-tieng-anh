// Live AI Voice Call 3.0 — 41 Rotating Multi-Turn Conversation Topics (EN 16 · ZH 17 · RU 8)
// Designed for continuous hands-free Speaking -> Listening -> Auto-Relay Topic Rotation!
// Zero browser dependencies — safe in both Browser and Node.js.
import { getVnDayNumber } from '../engine/daily-rotation.js';
import { LIVE_CALL_TOPICS_EN_EXTRA, LIVE_CALL_TOPICS_ZH_EXTRA } from './live-call-topics-expansion.js';

// ==================== 1. ENGLISH LIVE CALL TOPICS (12 TOPICS) ====================
export const LIVE_CALL_TOPICS_EN = [
  {
    id: 'ev-leadership',
    icon: '⚡',
    label: 'Giám đốc EV',
    level: 'B2–C1',
    opener: {
      text: "Hey! Thanks for picking up. How's our electric SUV demand and charging rollout looking this week?",
      phonetic: '/heɪ · θæŋks fɚ ˈpɪk.ɪŋ ʌp · haʊz ˈaʊ.ɚ ɪˈlɛk.trɪk dɪˈmænd ðɪs wiːk/',
      vi: 'Chào anh! Cảm ơn anh đã bắt máy. Tuần này nhu cầu SUV điện và tiến độ trạm sạc bên mình thế nào rồi?',
    },
    bridge: {
      text: "Switching gears for a second — how are EV sales and charging stations pacing this week?",
      phonetic: '/ˈswɪtʃ.ɪŋ ɡɪrz fɚ ə ˈsɛk.ənd · haʊ ɑːr iː-viː seɪlz ˈpeɪ.sɪŋ ðɪs wiːk/',
      vi: 'Đổi chủ đề nhanh chút nhé — doanh số xe điện và tiến độ trạm sạc tuần này đang chạy thế nào anh?',
    },
    turns: [
      {
        text: "Nice momentum! What's the single biggest hesitation buyers bring up during test drives right now?",
        phonetic: '/naɪs moʊˈmɛn.təm · wʌts ðə ˈbɪɡ.ɪst ˌhɛz.ɪˈteɪ.ʃən ˈbaɪ.ɚz brɪŋ ʌp/',
        vi: 'Đà tăng trưởng tốt đấy! Lúc lái thử, điều gì khiến khách hàng còn băn khoăn nhất hiện nay?',
        hints: [
          {
            text: "Honestly, most buyers only ask about fast-charging stops on long road trips.",
            phonetic: '/ˈɑː.nɪst.li moʊst ˈbaɪ.ɚz ˈoʊn.li æsk əˈbaʊt fæst ˈtʃɑːr.dʒɪŋ stɑːps/',
            vi: 'Thật lòng thì đa số khách chỉ hỏi về trạm sạc nhanh khi đi xa thôi.',
          },
          {
            text: "Once they feel the instant torque, range anxiety drops right away.",
            phonetic: '/wʌns ðeɪ fiːl ði ˈɪn.stənt tɔːrk reɪndʒ drɑːps raɪt əˈweɪ/',
            vi: 'Chỉ cần cảm nhận lực vọt tức thì, nỗi lo tầm di chuyển giảm ngay lập tức.',
          },
        ],
      },
      {
        text: "Totally fair point. If you had to boost showroom conversion by ten percent next month, what's your move?",
        phonetic: '/ˈtoʊ.t̬əl.i fɛr pɔɪnt · wʌts jʊr muːv tʊ buːst ˈʃoʊ.ruːm kənˈvɝː.ʒən/',
        vi: 'Chuẩn luôn anh. Nếu cần tăng tỷ lệ chốt showroom thêm 10% tháng tới, anh sẽ làm gì đầu tiên?',
        hints: [
          {
            text: "I'd double down on overnight home test drives so families feel the difference.",
            phonetic: '/aɪd ˈdʌb.əl daʊn ɑːn ˌoʊ.vɚˈnaɪt hoʊm tɛst draɪvz/',
            vi: 'Tôi sẽ đẩy mạnh chương trình lái thử qua đêm tại nhà để cả gia đình trải nghiệm.',
          },
          {
            text: "We can simplify the side-by-side gas versus EV cost sheet at the desk.",
            phonetic: '/wi kæn ˈsɪm.plə.faɪ ðə saɪd baɪ saɪd kɔːst ʃiːt/',
            vi: 'Bên mình có thể làm gọn bảng so sánh chi phí xe xăng vs xe điện ngay tại bàn tư vấn.',
          },
        ],
      },
      {
        text: "Sharp call! What's one win your regional team deserves a shout-out for this month?",
        phonetic: '/ʃɑːrp kɔːl · wʌts wʌn wɪn jʊr tiːm dɪˈzɝːvz ə ˈʃaʊt.aʊt fɔːr/',
        vi: 'Quyết định sắc nét lắm! Tháng này đội của anh có thành tích nào xứng đáng được khen ngợi nhất?',
        hints: [
          {
            text: "Our service crew cut delivery prep time in half without hurting quality.",
            phonetic: '/ˈaʊ.ɚ ˈsɝː.vɪs kruː kʌt dɪˈlɪv.ɚ.i prɛp taɪm ɪn hæf/',
            vi: 'Đội dịch vụ đã rút một nửa thời gian chuẩn bị giao xe mà vẫn giữ nguyên chất lượng.',
          },
          {
            text: "They kept customer satisfaction above ninety-five percent during peak season.",
            phonetic: '/ðeɪ kɛpt ˈkʌs.tə.mɚ ˌsæt.ɪsˈfæk.ʃən əˈbʌv ˈnaɪn.ti faɪv pɚˈsɛnt/',
            vi: 'Cả đội vẫn giữ mức hài lòng khách hàng trên 95% giữa mùa cao điểm.',
          },
        ],
      },
    ],
  },
  {
    id: 'deal-pricing',
    icon: '🤝',
    label: 'Đàm phán giá',
    level: 'B2–C1',
    opener: {
      text: "Good to catch you! Before we sign off, our procurement lead asked if we can shave five percent off batch one.",
      phonetic: '/ɡʊd tə kætʃ juː · kæn wi ʃeɪv faɪv pɚˈsɛnt ɔːf bætʃ wʌn/',
      vi: 'May quá gặp được anh! Trước khi ký chốt, bên mua hàng hỏi liệu mình có thể giảm 5% cho lô đầu không?',
    },
    bridge: {
      text: "Ooh, quick negotiation round! Suppose a partner asks for a five-percent discount today — how do you reply?",
      phonetic: '/kwɪk nɪˌɡoʊ.ʃiˈeɪ.ʃən raʊnd · haʊ du ju rɪˈplaɪ/',
      vi: 'Đổi sang vòng đàm phán nhé! Giả sử đối tác xin giảm 5% ngay hôm nay — anh đáp sao cho khéo?',
    },
    turns: [
      {
        text: "I hear you. What if we guarantee higher volume in quarter two in exchange for sharper unit pricing?",
        phonetic: '/aɪ hɪr juː · wʌt ɪf wi ˌɡær.ənˈtiː ˈhaɪ.ɚ ˈvɑːl.juːm/',
        vi: 'Tôi hiểu rồi. Thế nếu bên tôi cam kết sản lượng quý hai cao hơn để đổi lấy đơn giá tốt hơn thì sao?',
        hints: [
          {
            text: "That works for us — once you lock in the Q2 volume, we can unlock a tiered rebate.",
            phonetic: '/wʌns ju lɑːk ɪn ðə ˈvɑːl.juːm wi kæn ˌʌnˈlɑːk ə ˈrɪ.beɪt/',
            vi: 'Phương án đó ổn — khi bên anh chốt sản lượng quý 2, tụi tôi mở mức chiết khấu bậc thang ngay.',
          },
          {
            text: "Let's hold the unit rate steady and add priority warranty support instead.",
            phonetic: '/lɛts hoʊld ðə ˈjuː.nɪt reɪt ˈstɛd.i ænd æd ˈwɔːr.ən.ti/',
            vi: 'Mình giữ nguyên đơn giá và tặng thêm gói bảo hành ưu tiên thay vì giảm giá trực tiếp nhé.',
          },
        ],
      },
      {
        text: "Smart framing! How fast can we confirm delivery dates once both sides agree on terms?",
        phonetic: '/smɑːrt ˈfreɪ.mɪŋ · haʊ fæst kæn wi kənˈfɝːm dɪˈlɪv.ɚ.i deɪts/',
        vi: 'Cách dẫn dắt thông minh đấy! Chốt xong điều khoản thì bao lâu mình xác nhận được ngày giao hàng?',
        hints: [
          {
            text: "We can send a locked schedule within twenty-four hours of signing.",
            phonetic: '/wi kæn sɛnd ə lɑːkt ˈskɛdʒ.uːl wɪˈðɪn ˈtwɛn.ti fɔːr ˈaʊ.ɚz/',
            vi: 'Bên tôi có thể gửi lịch giao hàng chốt cứng trong vòng 24 giờ sau khi ký.',
          },
          {
            text: "Our logistics team already reserved the slot so we can ship right on schedule.",
            phonetic: '/ˈaʊ.ɚ ləˈdʒɪs.tɪks tiːm ˌɔːlˈrɛd.i rɪˈzɝːvd ðə slɑːt/',
            vi: 'Đội vận chuyển đã giữ sẵn suất rồi nên tụi tôi xuất hàng đúng lịch ngay.',
          },
        ],
      },
      {
        text: "Love how decisive you are. Want to summarize the next step so we close this cleanly?",
        phonetic: '/lʌv haʊ dɪˈsaɪ.sɪv ju ɑːr · ˈsʌm.ə.raɪz ðə nɛkst stɛp/',
        vi: 'Thích cách anh chốt gọn gàng thế! Anh tóm tắt bước tiếp theo để hai bên khép lại thật đẹp nhé?',
        hints: [
          {
            text: "I'll email the revised summary today and let's align on a quick call Thursday.",
            phonetic: '/aɪl ˈiː.meɪl ðə rɪˈvaɪzd ˈsʌm.ɚ.i təˈdeɪ/',
            vi: 'Hôm nay tôi gửi bản tóm tắt điều chỉnh, thứ Năm mình gọi nhanh chốt nhé.',
          },
          {
            text: "Sounds great — send over the redline and I'll have legal review it by noon.",
            phonetic: '/saʊndz ɡreɪt · sɛnd ˈoʊ.vɚ ðə ˈrɛd.laɪn/',
            vi: 'Tuyệt luôn — cứ gửi bản sửa đổi qua, trưa nay tôi cho pháp chế duyệt xong.',
          },
        ],
      },
    ],
  },
  {
    id: 'morning-coffee',
    icon: '☕',
    label: 'Cà phê sáng Mỹ',
    level: 'B1–B2',
    opener: {
      text: "Hey, morning! Grabbing my coffee right now. How's your energy looking as you kick off the day?",
      phonetic: '/heɪ ˈmɔːr.nɪŋ · haʊz jʊr ˈɛn.ɚ.dʒi ˈlʊk.ɪŋ təˈdeɪ/',
      vi: 'Chào buổi sáng! Em đang cầm ly cà phê đây. Năng lượng khởi động ngày mới của anh hôm nay sao rồi?',
    },
    bridge: {
      text: "Let's take a quick coffee break! Tell me — how do you usually recharge on busy mornings?",
      phonetic: '/lɛts teɪk ə kwɪk ˈkɑː.fi breɪk · haʊ du ju ˌriːˈtʃɑːrdʒ/',
      vi: 'Nghỉ giải lao bên ly cà phê chút nhé! Những sáng bận rộn, anh thường nạp năng lượng kiểu gì?',
    },
    turns: [
      {
        text: "Haha I totally relate. What's your go-to coffee order when you really need focus?",
        phonetic: '/wʌts jʊr ɡoʊ tuː ˈkɑː.fi ˈɔːr.dɚ/',
        vi: 'Haha chuẩn quá luôn. Khi cần tập trung cao độ, món cà phê ruột của anh là gì?',
        hints: [
          {
            text: "Nothing beats a strong Vietnamese iced coffee with just a splash of milk.",
            phonetic: '/ˈnʌθ.ɪŋ biːts ə strɔːŋ ˈkɑː.fi wɪð ə splæʃ əv mɪlk/',
            vi: 'Không gì qua được ly cà phê sữa đá Việt Nam đậm vị đâu.',
          },
          {
            text: "I usually go for a plain hot Americano — simple and sharp.",
            phonetic: '/aɪ ˈjuː.ʒu.ə.li ɡoʊ fɔːr ə hɑːt əˌmɛr.ɪˈkɑː.noʊ/',
            vi: 'Tôi hay uống Americano nóng nguyên chất — đơn giản mà tỉnh táo.',
          },
        ],
      },
      {
        text: "Sounds amazing! Do you like blocking quiet time early, or jumping straight into team calls?",
        phonetic: '/du ju laɪk ˈblɑːk.ɪŋ ˈkwaɪ.ət taɪm ˈɝː.li/',
        vi: 'Nghe đã quá! Anh thích giữ khung giờ yên tĩnh đầu sáng hay nhảy thẳng vào họp cùng team?',
        hints: [
          {
            text: "I protect the first hour for priorities before opening any messages.",
            phonetic: '/aɪ prəˈtɛkt ðə fɝːst ˈaʊ.ɚ fɔːr praɪˈɔːr.ə.t̬iz/',
            vi: 'Tôi luôn giữ tiếng đầu tiên để chốt việc ưu tiên trước khi mở tin nhắn.',
          },
          {
            text: "A quick ten-minute standup helps the whole team move in sync.",
            phonetic: '/ə kwɪk tɛn ˈmɪn.ɪt ˈstænd.ʌp hɛlps ðə hoʊl tiːm/',
            vi: 'Họp nhanh 10 phút đầu giờ giúp cả đội chạy cùng nhịp luôn.',
          },
        ],
      },
      {
        text: "Love that habit. What's the one goal that'll make today feel like a win for you?",
        phonetic: '/wʌts ðə wʌn ɡoʊl ðæt meɪks təˈdeɪ fiːl laɪk ə wɪn/',
        vi: 'Thói quen hay quá. Hôm nay cần xong đúng 1 việc gì để anh thấy ngày hôm nay trọn vẹn?',
        hints: [
          {
            text: "Wrapping up the partner deck early so I can spend dinner with family.",
            phonetic: '/ˈræp.ɪŋ ʌp ðə ˈpɑːrt.nɚ dɛk ˈɝː.li/',
            vi: 'Xong sớm bộ slide đối tác để tối về ăn cơm thong thả cùng gia đình.',
          },
          {
            text: "Finishing this speaking call and clearing my top three action items.",
            phonetic: '/ˈfɪn.ɪʃ.ɪŋ ðɪs ˈspiː.kɪŋ kɔːl ænd ˈklɪr.ɪŋ maɪ tɑːp θriː/',
            vi: 'Hoàn thành cuộc gọi luyện nói này và dọn gọn 3 việc quan trọng nhất.',
          },
        ],
      },
    ],
  },
  {
    id: 'vip-travel',
    icon: '✈️',
    label: 'Công tác VIP',
    level: 'B1–B2',
    opener: {
      text: "Welcome abroad! You just landed after a long flight. How are you feeling and what's the first thing you need?",
      phonetic: '/ˈwɛl.kəm əˈbrɔːd · haʊ ɑːr ju ˈfiː.lɪŋ æf.tɚ ðə flaɪt/',
      vi: 'Chào mừng anh hạ cánh sau chuyến bay dài! Anh thấy trong người sao rồi và cần việc gì đầu tiên?',
    },
    bridge: {
      text: "Now let's jump to the airport! You're checking in for an international trip — what do you ask the desk?",
      phonetic: '/naʊ lɛts dʒʌmp tə ði ˈɛr.pɔːrt · wʌt du ju æsk/',
      vi: 'Đổi cảnh ra sân bay nào! Anh đang làm thủ tục bay quốc tế — anh sẽ hỏi quầy câu gì?',
    },
    turns: [
      {
        text: "Of course! Would you prefer an aisle seat for extra legroom or a quiet window seat?",
        phonetic: '/wʊd ju prɪˈfɝː æn aɪl siːt ɔːr ə ˈwɪn.doʊ siːt/',
        vi: 'Dạ được ngay! Anh thích ghế lối đi cho thoáng chân hay ghế cửa sổ yên tĩnh ạ?',
        hints: [
          {
            text: "An aisle seat closer to the front would be awesome, thanks so much.",
            phonetic: '/æn aɪl siːt ˈkloʊ.sɚ tə ðə frʌnt wʊd bi ˈɔː.səm/',
            vi: 'Ghế lối đi gần phía trước thì tuyệt quá, cảm ơn bạn nhiều nhé.',
          },
          {
            text: "I'll take a window seat so I can catch some sleep on the overnight flight.",
            phonetic: '/aɪl teɪk ə ˈwɪn.doʊ siːt soʊ aɪ kæn kætʃ sʌm sliːp/',
            vi: 'Cho tôi ghế cửa sổ để tranh thủ chợp mắt trên chuyến bay đêm nhé.',
          },
        ],
      },
      {
        text: "All set! Once you reach the hotel, do you usually check in and rest or explore the neighborhood?",
        phonetic: '/du ju ˈjuː.ʒu.ə.li rɛst ɔːr ɪkˈsplɔːr ðə ˈneɪ.bɚ.hʊd/',
        vi: 'Xong hết rồi! Tới khách sạn thì anh hay nghỉ ngơi luôn hay ra ngoài đi dạo quanh phố?',
        hints: [
          {
            text: "I love a quick twenty-minute walk right away to shake off the jet lag.",
            phonetic: '/aɪ lʌv ə kwɪk wɔːk tə ʃeɪk ɔːf ˈdʒɛt læɡ/',
            vi: 'Tôi thích đi bộ nhanh 20 phút ngay cho tỉnh táo, đỡ lệch múi giờ.',
          },
          {
            text: "A hot shower and a strong espresso reset me every single time.",
            phonetic: '/ə hɑːt ˈʃaʊ.ɚ ænd ə strɔːŋ ɛˈsprɛs.oʊ ˌriːˈsɛt mi/',
            vi: 'Tắm nước nóng xong làm ly espresso đậm là tôi hồi sức ngay.',
          },
        ],
      },
      {
        text: "Pro move! What's one city you're dying to visit next with your family?",
        phonetic: '/wʌts wʌn ˈsɪt̬.i jʊr ˈdaɪ.ɪŋ tə ˈvɪz.ɪt nɛkst/',
        vi: 'Cao thủ luôn! Thành phố nào anh đang muốn đưa cả gia đình đi khám phá tiếp theo nhất?',
        hints: [
          {
            text: "Definitely Kyoto in the autumn — peaceful, great food, and incredible culture.",
            phonetic: '/ˈdɛf.ə.nət.li kiˈoʊ.toʊ ɪn ði ˈɔː.təm/',
            vi: 'Chắc chắn là Kyoto mùa thu — yên bình, đồ ăn ngon và văn hóa tuyệt đẹp.',
          },
          {
            text: "I'd love to road-trip along the California coast in an electric SUV.",
            phonetic: '/aɪd lʌv tə roʊd trɪp əˈlɔːŋ ðə koʊst/',
            vi: 'Tôi mê một chuyến road-trip dọc bờ biển California bằng SUV điện.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-productivity',
    icon: '🤖',
    label: 'AI & Hiệu suất',
    level: 'B2–C1',
    opener: {
      text: "Hey! Curious question — what's one boring task AI has already saved you hours on lately?",
      phonetic: '/wʌts wʌn ˈbɔːr.ɪŋ tæsk eɪ-aɪ hæz seɪvd ju ˈaʊ.ɚz ɑːn/',
      vi: 'Ê anh! Hỏi tò mò chút — việc nhàm chán nào mà AI vừa giúp anh tiết kiệm được hàng giờ gần đây?',
    },
    bridge: {
      text: "Let's pivot to tech & AI! How do you actually use AI in your daily workflow right now?",
      phonetic: '/lɛts ˈpɪv.ət tə tɛk ænd eɪ-aɪ · haʊ du ju juːz eɪ-aɪ/',
      vi: 'Xoay sang chủ đề Công nghệ & AI nha! Hiện anh đang ứng dụng AI vào việc hằng ngày kiểu gì?',
    },
    turns: [
      {
        text: "That's huge! Do your teammates embrace new AI tools fast, or need a simple live demo first?",
        phonetic: '/du jʊr ˈtiːm.meɪts ɪmˈbreɪs nuː eɪ-aɪ tuːlz fæst/',
        vi: 'Đỉnh thế! Nhân sự của anh đón nhận công cụ AI mới nhanh không hay cần xem demo thực tế trước?',
        hints: [
          {
            text: "A live five-minute demo convinces people way faster than any long slide deck.",
            phonetic: '/ə laɪv faɪv ˈmɪn.ɪt ˈdɛm.oʊ kənˈvɪn.sɪz ˈpiː.pəl/',
            vi: 'Demo trực tiếp 5 phút thuyết phục mọi người nhanh hơn hẳn slide dài dòng.',
          },
          {
            text: "Once they see it cut manual reporting, everyone jumps right on board.",
            phonetic: '/wʌns ðeɪ siː ɪt kʌt ˈmæn.ju.əl rɪˈpɔːr.t̬ɪŋ/',
            vi: 'Hễ thấy nó giảm hẳn báo cáo thủ công là ai cũng hào hứng dùng theo ngay.',
          },
        ],
      },
      {
        text: "So true! Where do you still draw the line where humans must make the final call?",
        phonetic: '/wɛr du ju drɔː ðə laɪn wɛr ˈhjuː.mənz meɪk ðə kɔːl/',
        vi: 'Chuẩn không cần chỉnh! Khâu nào anh vẫn giữ nguyên tắc con người phải là người quyết định cuối?',
        hints: [
          {
            text: "AI handles the heavy lifting, but trust, pricing, and leadership stay human.",
            phonetic: '/eɪ-aɪ ˈhæn.dəlz ðə ˈhɛv.i ˈlɪf.tɪŋ bʌt trʌst steɪz ˈhjuː.mən/',
            vi: 'AI lo phần nặng nhọc, còn niềm tin, giá cả và lãnh đạo luôn thuộc về con người.',
          },
          {
            text: "Any message to a key client gets a quick human gut check before sending.",
            phonetic: '/ˈɛn.i ˈmɛs.ɪdʒ tə ə ˈklaɪ.ənt ɡɛts ə ˈhjuː.mən ɡʌt tʃɛk/',
            vi: 'Bất kỳ tin nhắn nào gửi khách lớn đều phải qua một lượt đọc lại bằng cảm nhận người thật.',
          },
        ],
      },
      {
        text: "Awesome mindset! What's the next workflow you'd love to automate before year-end?",
        phonetic: '/wʌts ðə nɛkst ˈwɝːk.floʊ juːd lʌv tə ˈɔː.t̬ə.meɪt/',
        vi: 'Tư duy quá chuẩn! Quy trình nào tiếp theo anh muốn tự động hóa trước cuối năm?',
        hints: [
          {
            text: "Turning raw customer feedback into a clean weekly executive summary.",
            phonetic: '/ˈtɝː.nɪŋ rɔː ˈfiːd.bæk ˈɪn.tuː ə ˈwiːk.li ˈsʌm.ɚ.i/',
            vi: 'Biến phản hồi thô của khách hàng thành báo cáo tóm tắt sạch sẽ mỗi tuần.',
          },
          {
            text: "Building a smart follow-up coach so zero hot leads ever slip through.",
            phonetic: '/ˈbɪl.dɪŋ ə smɑːrt ˈfɑː.loʊ ʌp koʊtʃ/',
            vi: 'Làm trợ lý nhắc chăm sóc tự động để không sót bất kỳ khách tiềm năng nào.',
          },
        ],
      },
    ],
  },
  {
    id: 'client-dinner',
    icon: '🍽️',
    label: 'Tiếp khách tối',
    level: 'B2',
    opener: {
      text: "Hey! Thanks so much for hosting us tonight — this restaurant has such a warm vibe. What dish should we definitely try?",
      phonetic: '/θæŋks fɔːr ˈhoʊ.stɪŋ ʌs təˈnaɪt · wʌt dɪʃ ʃʊd wi traɪ/',
      vi: 'Chào anh! Cảm ơn anh mời tối nay — không gian quán ấm cúng quá. Món nào ở đây nhất định phải thử anh?',
    },
    bridge: {
      text: "Picture this — you're hosting VIP guests at dinner tonight! How do you kick off the table conversation?",
      phonetic: '/ˈpɪk.tʃɚ ðɪs · jʊr ˈhoʊ.stɪŋ viː-aɪ-piː ɡɛsts təˈnaɪt/',
      vi: 'Chuyển sang bàn tiệc tiếp khách VIP nhé! Anh sẽ mở lời thế nào để không khí ấm áp ngay?',
    },
    turns: [
      {
        text: "Everything sounds delicious! Are you more of a coffee-after-dinner person or straight home to rest?",
        phonetic: '/ɑːr ju mɔːr əv ə ˈkɑː.fi ˈæf.tɚ ˈdɪn.ɚ ˈpɝː.sən/',
        vi: 'Món nào nghe cũng hấp dẫn! Ăn tối xong anh thích ngồi làm ly đồ uống nữa hay về nghỉ luôn?',
        hints: [
          {
            text: "If it's good company, I'm always happy to stay for a cup of tea.",
            phonetic: '/ɪf ɪts ɡʊd ˈkʌm.pə.ni aɪm ˈhæp.i tə steɪ fɔːr tiː/',
            vi: 'Gặp người hợp gu thì tôi luôn sẵn lòng ngồi thêm thưởng tách trà nóng.',
          },
          {
            text: "Depends on the week — on Fridays I love stretching the conversation a bit longer.",
            phonetic: '/ɑːn ˈfraɪ.deɪz aɪ lʌv ˈstrɛtʃ.ɪŋ ðə ˌkɑːn.vɚˈseɪ.ʃən/',
            vi: 'Tùy hôm thôi — tối thứ Sáu thì tôi rất thích nán lại trò chuyện lâu hơn chút.',
          },
        ],
      },
      {
        text: "Totally! By the way, what do visitors always fall in love with first about Vietnam?",
        phonetic: '/wʌt du ˈvɪz.ɪ.t̬ɚz ˈɔːl.weɪz fɔːl ɪn lʌv wɪð fɝːst/',
        vi: 'Đúng thế! Mà theo anh, khách nước ngoài tới Việt Nam hay mê điểm gì đầu tiên nhất?',
        hints: [
          {
            text: "The energy, the food, and how genuinely warm people are right away.",
            phonetic: '/ði ˈɛn.ɚ.dʒi ðə fuːd ænd haʊ wɔːrm ˈpiː.pəl ɑːr/',
            vi: 'Nhịp sống sôi động, đồ ăn tuyệt vời và sự hiếu khách chân thành của con người.',
          },
          {
            text: "Most guests come for the scenery and end up addicted to morning coffee culture.",
            phonetic: '/moʊst ɡɛsts ɛnd ʌp əˈdɪk.tɪd tə ˈkɑː.fi ˈkʌl.tʃɚ/',
            vi: 'Đa số khách tới vì cảnh đẹp rồi cuối cùng lại nghiện văn hóa cà phê sáng.',
          },
        ],
      },
      {
        text: "Well said! Should we wrap up with a quick toast to a great partnership ahead?",
        phonetic: '/ʃʊd wi ræp ʌp wɪð ə kwɪk toʊst tə ə ɡreɪt ˈpɑːrt.nɚ.ʃɪp/',
        vi: 'Nói hay quá! Mình nâng ly chúc mừng sự hợp tác tuyệt vời sắp tới nhé anh?',
        hints: [
          {
            text: "Cheers to shared growth and many smooth milestones together!",
            phonetic: '/tʃɪrz tə ʃɛrd ɡroʊθ ænd smuːð ˈmaɪl.stoʊnz/',
            vi: 'Chúc cho cùng nhau phát triển và đạt nhiều cột mốc rực rỡ phía trước!',
          },
          {
            text: "Here's to a winning year — thank you again for making the trip!",
            phonetic: '/hɪrz tə ə ˈwɪn.ɪŋ jɪr · θæŋk ju əˈɡɛn/',
            vi: 'Chúc một năm thắng lớn — cảm ơn anh một lần nữa đã bay sang thăm tụi tôi!',
          },
        ],
      },
    ],
  },
  {
    id: 'product-launch',
    icon: '🚀',
    label: 'Ra mắt sản phẩm',
    level: 'B2–C1',
    opener: {
      text: "Launch day is around the corner! What part of the new release are you most proud to show customers?",
      phonetic: '/lɔːntʃ deɪ ɪz əˈraʊnd ðə ˈkɔːr.nɚ · wʌt pɑːrt ɑːr ju praʊd əv/',
      vi: 'Sắp tới ngày ra mắt rồi! Điểm nào trong phiên bản mới khiến anh tự hào nhất khi khoe khách hàng?',
    },
    bridge: {
      text: "Fast-forward to launch day! Give me the 15-second pitch for your newest release.",
      phonetic: '/ɡɪv mi ðə ˈfɪf.tiːn ˈsɛk.ənd pɪtʃ fɔːr jʊr ˈnuː.ɪst rɪˈliːs/',
      vi: 'Chuyển sang ngày ra mắt sản phẩm nhé! Anh pitch nhanh 15 giây về điểm đắt giá nhất xem nào.',
    },
    turns: [
      {
        text: "Ooh, that's sticky! How do we make sure the first-time experience feels effortless in the first five minutes?",
        phonetic: '/haʊ du wi meɪk ʃʊr ðə fɝːst faɪv ˈmɪn.ɪts fiːl ˈɛf.ɚt.ləs/',
        vi: 'Điểm đó ăn tiền đấy! Làm sao để trải nghiệm 5 phút đầu của khách hàng mượt mà không vướng mắc?',
        hints: [
          {
            text: "Cut every extra step so new users feel a real win within sixty seconds.",
            phonetic: '/kʌt ˈɛv.ri ˈɛk.strə stɛp fɔːr ə riːl wɪn/',
            vi: 'Cắt mọi bước thừa để khách mới cảm nhận được kết quả ngay trong 60 giây đầu.',
          },
          {
            text: "Keep the message crystal clear and pair it with hands-on onboarding.",
            phonetic: '/kiːp ðə ˈmɛs.ɪdʒ ˈkrɪs.təl klɪr/',
            vi: 'Giữ thông điệp thật rõ ràng kèm hướng dẫn trực tiếp ngay tại chỗ.',
          },
        ],
      },
      {
        text: "Love it. If day-one feedback surprises us, how fast can the team adapt?",
        phonetic: '/ɪf deɪ wʌn ˈfiːd.bæk sɚˈpraɪ.zɪz ʌs haʊ fæst kæn wi əˈdæpt/',
        vi: 'Quá chuẩn. Nếu phản hồi ngày đầu khác dự đoán thì đội mình xoay xở nhanh cỡ nào?',
        hints: [
          {
            text: "We built a rapid check-in loop at 4 p.m. daily for the first week.",
            phonetic: '/wi bɪlt ə ˈræp.ɪd tʃɛk ɪn luːp ˈdeɪ.li/',
            vi: 'Bên tôi đặt lịch rà nhanh lúc 4 giờ chiều mỗi ngày trong suốt tuần đầu.',
          },
          {
            text: "Pilot first with loyal users, gather raw notes, then scale with confidence.",
            phonetic: '/ˈpaɪ.lət fɝːst wɪð ˈlɔɪ.əl ˈjuː.zɚz/',
            vi: 'Thử nghiệm trước với nhóm khách thân thiết, gom góp ý thật rồi mới nhân rộng.',
          },
        ],
      },
      {
        text: "What headline do you hope customers share with their friends after trying it?",
        phonetic: '/wʌt ˈhɛd.laɪn du ju hoʊp ˈkʌs.tə.mɚz ʃɛr/',
        vi: 'Anh mong khách hàng sẽ rỉ tai nhau đúng một câu gì sau khi dùng thử?',
        hints: [
          {
            text: "It just works smoothly and genuinely saves time every single day.",
            phonetic: '/ɪt dʒʌst wɝːks ˈsmuːð.li ænd seɪvz taɪm/',
            vi: 'Nó chạy mượt thật sự và giúp tiết kiệm thời gian mỗi ngày.',
          },
          {
            text: "I wish I had switched to this a year ago!",
            phonetic: '/aɪ wɪʃ aɪ hæd swɪtʃt tə ðɪs ə jɪr əˈɡoʊ/',
            vi: 'Ước gì mình đã chuyển sang dùng cái này từ năm ngoái!',
          },
        ],
      },
    ],
  },
  {
    id: 'health-routine',
    icon: '🏋️',
    label: 'Sức khỏe & Nhịp sống',
    level: 'B1–B2',
    opener: {
      text: "Hey! With a busy schedule like yours, how do you stay energized and keep healthy habits alive?",
      phonetic: '/haʊ du ju steɪ ˈɛn.ɚ.dʒaɪzd wɪð ə ˈbɪz.i ˈskɛdʒ.uːl/',
      vi: 'Chào anh! Lịch trình bận rộn như vậy, anh giữ năng lượng và thói quen sống khỏe bằng cách nào?',
    },
    bridge: {
      text: "Let's chat wellness for a minute — what's your favorite way to reset after a packed week?",
      phonetic: '/wʌts jʊr ˈfeɪ.vɚ.ɪt weɪ tə ˌriːˈsɛt/',
      vi: 'Đổi gió qua chuyện sức khỏe chút nhé — cách nạp pin ưa thích nhất của anh sau tuần căng thẳng là gì?',
    },
    turns: [
      {
        text: "Smart! Do you prefer morning workouts before the phone explodes, or unwinding in the evening?",
        phonetic: '/du ju prɪˈfɝː ˈmɔːr.nɪŋ ˈwɝːk.aʊts ɔːr ˈiːv.nɪŋ/',
        vi: 'Tuyệt vời! Anh thích tập buổi sáng trước khi điện thoại réo hay xả hơi buổi tối hơn?',
        hints: [
          {
            text: "Morning workouts win — once they're done, nothing can derail them.",
            phonetic: '/ˈmɔːr.nɪŋ ˈwɝːk.aʊts wɪn/',
            vi: 'Tập sáng vẫn nhất — xong rồi là cả ngày không việc gì phá lịch được.',
          },
          {
            text: "An evening walk helps clear my head and sleep way deeper.",
            phonetic: '/æn ˈiːv.nɪŋ wɔːk hɛlps klɪr maɪ hɛd/',
            vi: 'Đi bộ nhẹ buổi tối giúp đầu óc thoáng ra và ngủ sâu hơn hẳn.',
          },
        ],
      },
      {
        text: "I feel that! What's one tiny habit you're glad you stuck with this year?",
        phonetic: '/wʌts wʌn ˈtaɪ.ni ˈhæb.ɪt jʊr ɡlæd ju stʌk wɪð/',
        vi: 'Chuẩn luôn! Thói quen nhỏ nào năm nay mà anh thấy vui nhất vì đã kiên trì giữ được?',
        hints: [
          {
            text: "Practicing English for ten minutes every day, even when I'm tired.",
            phonetic: '/ˈpræk.tɪ.sɪŋ ˈɪŋ.ɡlɪʃ fɔːr tɛn ˈmɪn.ɪts ˈɛv.ri deɪ/',
            vi: 'Luyện nói tiếng Anh 10 phút mỗi ngày, kể cả hôm hơi mệt.',
          },
          {
            text: "Drinking a big glass of water first thing before checking any screen.",
            phonetic: '/ˈdrɪŋ.kɪŋ ˈwɔː.t̬ɚ bɪˈfɔːr ˈtʃɛk.ɪŋ ˈɛn.i skriːn/',
            vi: 'Uống một ly nước lớn ngay khi thức dậy trước khi chạm vào màn hình.',
          },
        ],
      },
      {
        text: "Consistency really beats intensity. Ready to keep that streak alive this week?",
        phonetic: '/kənˈsɪs.tən.si biːts ɪnˈtɛn.sə.ti/',
        vi: 'Đều đặn luôn thắng cường độ cao. Tuần này anh sẵn sàng giữ vững chuỗi không nghỉ chứ?',
        hints: [
          {
            text: "One hundred percent — small daily wins compound faster than people think.",
            phonetic: '/smɔːl ˈdeɪ.li wɪnz kəmˈpaʊnd ˈfæs.tɚ/',
            vi: 'Chắc chắn rồi — thắng lợi nhỏ mỗi ngày cộng dồn nhanh hơn nhiều người nghĩ.',
          },
          {
            text: "Absolutely! Ten focused minutes today is better than zero.",
            phonetic: '/tɛn ˈfoʊ.kəst ˈmɪn.ɪts təˈdeɪ/',
            vi: 'Tất nhiên! 10 phút tập trung hôm nay còn hơn là bỏ trống.',
          },
        ],
      },
    ],
  },
  {
    id: 'strategy-qtr',
    icon: '📈',
    label: 'Chiến lược Quý',
    level: 'C1',
    opener: {
      text: "Imagine we're stepping into our quarterly board review. What's your headline priority for the next ninety days?",
      phonetic: '/wʌts jʊr ˈhɛd.laɪn praɪˈɔːr.ə.t̬i fɔːr ðə nɛkst ˈnaɪn.ti deɪz/',
      vi: 'Giả sử mình đang bước vào buổi họp quý. Ưu tiên số một của anh trong 90 ngày tới là gì?',
    },
    bridge: {
      text: "Zooming out to executive strategy — if you could only double down on one growth lever, what is it?",
      phonetic: '/ɪf ju kʊd ˈdʌb.əl daʊn ɑːn wʌn ɡroʊθ ˈlɛv.ɚ/',
      vi: 'Nhìn rộng ra chiến lược cấp cao nhé — nếu chỉ được dồn lực cho 1 đòn bẩy tăng trưởng, anh chọn cái nào?',
    },
    turns: [
      {
        text: "Clear focus! What's the biggest risk to that plan that you're watching early?",
        phonetic: '/wʌts ðə ˈbɪɡ.ɪst rɪsk jʊr ˈwɑːtʃ.ɪŋ ˈɝː.li/',
        vi: 'Trọng tâm rất rõ! Rủi ro lớn nhất của kế hoạch đó mà anh đang theo sát sớm là gì?',
        hints: [
          {
            text: "Execution speed across branches — alignment matters more than fancy slides.",
            phonetic: '/ˌɛk.sɪˈkjuː.ʃən spiːd əˈkrɔːs ˈbræn.tʃɪz/',
            vi: 'Tốc độ thực thi giữa các chi nhánh — đồng bộ quan trọng hơn slide bóng bẩy.',
          },
          {
            text: "Keeping customer service sharp while scaling sales volume rapidly.",
            phonetic: '/ˈkiː.pɪŋ ˈkʌs.tə.mɚ ˈsɝː.vɪs ʃɑːrp/',
            vi: 'Giữ vững chất lượng dịch vụ trong lúc sản lượng bán tăng nhanh.',
          },
        ],
      },
      {
        text: "How will you measure success halfway through the quarter?",
        phonetic: '/haʊ wɪl ju ˈmɛʒ.ɚ səkˈsɛs ˌhæfˈweɪ θruː/',
        vi: 'Đi được nửa quý thì anh sẽ đo độ thành công bằng chỉ số nào?',
        hints: [
          {
            text: "Repeat referrals, conversion rate, and how quickly we close escalations.",
            phonetic: '/rɪˈpiːt rɪˈfɝː.əlz ænd kənˈvɝː.ʒən reɪt/',
            vi: 'Lượt khách giới thiệu lại, tỷ lệ chốt và tốc độ xử lý phản ánh.',
          },
          {
            text: "We track just three crisp numbers every Monday so everyone owns them.",
            phonetic: '/wi træk dʒʌst θriː krɪsp ˈnʌm.bɚz/',
            vi: 'Tụi tôi chỉ bám đúng 3 con số sắc nét mỗi thứ Hai để ai cũng nắm trách nhiệm.',
          },
        ],
      },
      {
        text: "Board-ready clarity! Anything you'd cut to free up your team's bandwidth?",
        phonetic: '/ˈɛn.i.θɪŋ jud kʌt tə friː ʌp ˈbænd.wɪdθ/',
        vi: 'Rõ nét tầm ban điều hành luôn! Anh muốn cắt bớt việc gì để giải phóng sức cho anh em?',
        hints: [
          {
            text: "Drop redundant status meetings and replace them with a two-minute async update.",
            phonetic: '/drɑːp rɪˈdʌn.dənt ˈstæt̬.əs ˈmiː.t̬ɪŋz/',
            vi: 'Bỏ các cuộc họp báo cáo trùng lặp, thay bằng cập nhật ngắn 2 phút.',
          },
          {
            text: "Say no to low-impact side projects so the core launch stays razor-sharp.",
            phonetic: '/seɪ noʊ tə loʊ ˈɪm.pækt saɪd ˈprɑː.dʒɛkts/',
            vi: 'Nói không với các dự án phụ ít giá trị để dự án chính sắc bén nhất.',
          },
        ],
      },
    ],
  },
  {
    id: 'weekend-movies',
    icon: '🎬',
    label: 'Cuối tuần & Phim',
    level: 'B1',
    opener: {
      text: "Finally almost the weekend! Got any fun plans, or are you aiming for pure relax mode?",
      phonetic: '/ɡɑːt ˈɛn.i fʌn plænz fɔːr ðə ˈwiːk.ɛnd/',
      vi: 'Sắp tới cuối tuần rồi! Anh có kèo gì vui chưa hay chỉ muốn nghỉ ngơi nhẹ nhàng thôi?',
    },
    bridge: {
      text: "Let's lighten things up — what does a perfect stress-free weekend look like for you?",
      phonetic: '/wʌt dʌz ə ˈpɝː.fɪkt ˈwiːk.ɛnd lʊk laɪk/',
      vi: 'Thư giãn chút nha — cuối tuần lý tưởng không áp lực của anh sẽ diễn ra như thế nào?',
    },
    turns: [
      {
        text: "Love that! Watched any great movies or shows lately that kept you hooked?",
        phonetic: '/wɑːtʃt ˈɛn.i ɡreɪt ˈmuː.viz ˈleɪt.li/',
        vi: 'Thích thật đấy! Gần đây anh có xem bộ phim hay series nào cuốn không?',
        hints: [
          {
            text: "I prefer fast-paced thrillers or inspiring documentaries based on real stories.",
            phonetic: '/aɪ prɪˈfɝː ˈθrɪl.ɚz ɔːr ˌdɑːk.jəˈmɛn.tɚ.iz/',
            vi: 'Tôi thích phim gay cấn nhịp nhanh hoặc phim tài liệu truyền cảm hứng có thật.',
          },
          {
            text: "Honestly, a good comedy with family after dinner hits the spot every time.",
            phonetic: '/ə ɡʊd ˈkɑː.mə.di wɪð ˈfæm.ə.li/',
            vi: 'Thật ra xem phim hài vui vẻ với gia đình sau bữa tối là chuẩn bài nhất.',
          },
        ],
      },
      {
        text: "Great taste! Are you a home-cooked feast guy or exploring a new local spot?",
        phonetic: '/ɑːr ju hoʊm kʊkt ɔːr ɪkˈsplɔːr.ɪŋ ə nuː spɑːt/',
        vi: 'Gu đỉnh đấy! Anh thích bữa cơm nhà ấm cúng hay đi thử quán mới bên ngoài hơn?',
        hints: [
          {
            text: "Home-cooked meals on Sunday feel unbeatable — calm, fresh, and cozy.",
            phonetic: '/hoʊm kʊkt miːlz ɑːn ˈsʌn.deɪ fiːl ʌnˈbiː.t̬ə.bəl/',
            vi: 'Cơm nhà ngày Chủ nhật là vô địch — ấm áp, tươi ngon và thư thái.',
          },
          {
            text: "Checking out a new coffee shop or noodle spot is half the fun!",
            phonetic: '/ˈtʃɛk.ɪŋ aʊt ə nuː ˈkɑː.fi ʃɑːp/',
            vi: 'Đi khám phá quán cà phê hay quán phở mới là quá nửa niềm vui rồi!',
          },
        ],
      },
      {
        text: "If you could teleport anywhere for forty-eight hours right now, where would you go?",
        phonetic: '/wɛr wʊd ju ɡoʊ fɔːr ˈfɔːr.ti eɪt ˈaʊ.ɚz/',
        vi: 'Nếu được dịch chuyển tức thời đi bất cứ đâu 48 tiếng ngay lúc này, anh chọn nơi nào?',
        hints: [
          {
            text: "A quiet beach in Phu Quoc with zero emails and amazing seafood.",
            phonetic: '/ə ˈkwaɪ.ət biːtʃ wɪð ˈzɪr.oʊ ˈiː.meɪlz/',
            vi: 'Một bãi biển yên tĩnh ở Phú Quốc, không email và toàn hải sản ngon.',
          },
          {
            text: "Cool mountain air in Da Lat with a hot cup of coffee in the morning.",
            phonetic: '/kuːl ˈmaʊn.tən ɛr wɪð hɑːt ˈkɑː.fi/',
            vi: 'Không khí se lạnh ở Đà Lạt với ly cà phê nóng buổi sớm.',
          },
        ],
      },
    ],
  },
  {
    id: 'calm-crisis',
    icon: '🔥',
    label: 'Xử lý khủng hoảng',
    level: 'B2–C1',
    opener: {
      text: "Urgent scenario! An unhappy VIP customer just escalated a delayed delivery straight to you. How do you open the call?",
      phonetic: '/æn ʌnˈhæp.i ˈkʌs.tə.mɚ ˈɛs.kə.leɪ.t̬ɪd ə dɪˈleɪd dɪˈlɪv.ɚ.i/',
      vi: 'Tình huống nóng! Một khách VIP khó chịu vừa phản ánh thẳng với anh chuyện giao xe trễ. Anh mở lời sao?',
    },
    bridge: {
      text: "Let's test calm leadership under pressure! A VIP client is upset about a delay — your first sentence?",
      phonetic: '/ə viː-aɪ-piː ˈklaɪ.ənt ɪz ʌpˈsɛt · jʊr fɝːst ˈsɛn.təns/',
      vi: 'Thử phản xạ bản lĩnh nhé! Khách VIP đang bức xúc vì giao trễ — câu đầu tiên anh nói là gì?',
    },
    turns: [
      {
        text: "Ooh, really reassuring tone! Now they ask, 'Can you guarantee I'll get my car by Friday?'",
        phonetic: '/kæn ju ˌɡær.ənˈtiː aɪl ɡɛt maɪ kɑːr baɪ ˈfraɪ.deɪ/',
        vi: 'Giọng trấn an cực êm! Giờ khách hỏi thẳng: "Anh có chắc chắn giao xe kịp thứ Sáu không?"',
        hints: [
          {
            text: "I'm personally tracking your VIN right now and I'll confirm an exact window by 3 p.m.",
            phonetic: '/aɪm ˈpɝː.sə.nə.li ˈtræk.ɪŋ jʊr kɑːr raɪt naʊ/',
            vi: 'Chính tôi đang trực tiếp theo dõi số khung xe của anh và sẽ chốt giờ chính xác trước 3 giờ chiều.',
          },
          {
            text: "I won't overpromise — here's the real status and a backup loaner if needed.",
            phonetic: '/aɪ woʊnt ˌoʊ.vɚˈprɑː.mɪs · hɪrz ðə riːl ˈstæt̬.əs/',
            vi: 'Tôi không hứa suông đâu — đây là tiến độ thật và xe mượn dự phòng nếu cần.',
          },
        ],
      },
      {
        text: "Trust instantly restored! What small gesture turns that frustration into loyalty?",
        phonetic: '/wʌt smɔːl ˈdʒɛs.tʃɚ tɝːnz frʌˈstreɪ.ʃən ˈɪn.tuː ˈlɔɪ.əl.ti/',
        vi: 'Khách tin lại ngay! Cử chỉ nhỏ nào biến bực dọc thành trung thành luôn?',
        hints: [
          {
            text: "Hand-deliver the car with a complimentary service check and a follow-up call.",
            phonetic: '/hænd dɪˈlɪv.ɚ ðə kɑːr wɪð ə ˈfɑː.loʊ ʌp kɔːl/',
            vi: 'Giao xe tận nơi kèm gói kiểm tra miễn phí và một cuộc gọi hỏi thăm lại.',
          },
          {
            text: "Own the mistake fast, keep updates proactive, and thank them for their patience.",
            phonetic: '/oʊn ðə mɪˈsteɪk fæst ænd kiːp ˈʌp.deɪts prəˈæk.tɪv/',
            vi: 'Nhận trách nhiệm nhanh, chủ động báo tiến độ và cảm ơn khách đã kiên nhẫn.',
          },
        ],
      },
      {
        text: "Text-book executive calm! How do you coach your team afterward so it won't repeat?",
        phonetic: '/haʊ du ju koʊtʃ jʊr tiːm ˈæf.tɚ.wɚd/',
        vi: 'Bản lĩnh quá anh! Sau vụ đó anh nhắc đội thế nào để không lặp lại nữa?',
        hints: [
          {
            text: "Fix the process root cause instead of blaming one person on the call.",
            phonetic: '/fɪks ðə ˈprɑː.sɛs ruːt kɔːz/',
            vi: 'Sửa tận gốc quy trình thay vì đổ lỗi cho một cá nhân.',
          },
          {
            text: "Flag delays twenty-four hours earlier so clients never feel left in the dark.",
            phonetic: '/flæɡ dɪˈleɪz ˈtwɛn.ti fɔːr ˈaʊ.ɚz ˈɝː.li.ɚ/',
            vi: 'Cảnh báo trễ sớm trước 24 giờ để khách không bao giờ bị động.',
          },
        ],
      },
    ],
  },
  {
    id: 'us-vn-culture',
    icon: '🌍',
    label: 'Văn hóa Mỹ – Việt',
    level: 'B2',
    opener: {
      text: "Here's a fun one! What's the biggest difference you've noticed between American and Vietnamese work meetings?",
      phonetic: '/wʌts ðə ˈbɪɡ.ɪst ˈdɪf.ɚ.əns bɪˈtwiːn əˈmɛr.ɪ.kən ˈmiː.t̬ɪŋz/',
      vi: 'Câu này thú vị nè! Điểm khác lớn nhất anh thấy giữa họp kiểu Mỹ và họp kiểu Việt Nam là gì?',
    },
    bridge: {
      text: "Let's wrap with a fun culture topic — what surprises Americans most about working in Vietnam?",
      phonetic: '/wʌt sɚˈpraɪ.zɪz əˈmɛr.ɪ.kənz moʊst əˈbaʊt ˈwɝː.kɪŋ ɪn ˌviː.ɛtˈnɑːm/',
      vi: 'Chuyển sang chủ đề văn hóa vui nhé — điều gì khiến người Mỹ bất ngờ nhất khi làm việc ở Việt Nam?',
    },
    turns: [
      {
        text: "Haha spot on! Americans often start direct with 'bottom line up front.' Does that style suit you?",
        phonetic: '/dʌz ðæt staɪl suːt juː/',
        vi: 'Haha chuẩn ghê! Người Mỹ hay vào thẳng ý chính trước. Anh thấy phong cách đó hợp với mình không?',
        hints: [
          {
            text: "I love it — pairing clarity with Vietnamese warmth gives you the best of both worlds.",
            phonetic: '/ˈpɛr.ɪŋ ˈklær.ə.t̬i wɪð ˌviː.ɛt.nəˈmiːz wɔːrmθ/',
            vi: 'Tôi rất thích — kết hợp sự thẳng thắn của Mỹ với sự ấm áp Việt Nam là hoàn hảo nhất.',
          },
          {
            text: "Yes, getting straight to the key point saves everyone tons of meeting time.",
            phonetic: '/ˈɡɛt.ɪŋ streɪt tə ðə kiː pɔɪnt seɪvz taɪm/',
            vi: 'Có chứ, vào thẳng trọng tâm giúp cả đội tiết kiệm rất nhiều thời gian họp.',
          },
        ],
      },
      {
        text: "So true! What's one Vietnamese phrase or tradition you love introducing to foreign friends?",
        phonetic: '/wʌts wʌn ˌviː.ɛt.nəˈmiːz trəˈdɪʃ.ən ju lʌv/',
        vi: 'Đúng thế thật! Có câu nói hay nét văn hóa Việt nào anh thích giới thiệu cho bạn nước ngoài nhất?',
        hints: [
          {
            text: "Definitely Tet — sharing family meals and fresh energy for the new year.",
            phonetic: '/ˈdɛf.ə.nət.li tɛt · ˈʃɛr.ɪŋ ˈfæm.ə.li miːlz/',
            vi: 'Chắc chắn là Tết — quây quần cơm nhà và đón năng lượng mới đầu năm.',
          },
          {
            text: "Inviting guests for morning coffee instead of rushing straight into slides.",
            phonetic: '/ɪnˈvaɪ.t̬ɪŋ ɡɛsts fɔːr ˈmɔːr.nɪŋ ˈkɑː.fi/',
            vi: 'Mời khách ly cà phê sáng trò chuyện trước thay vì lao thẳng vào slide.',
          },
        ],
      },
      {
        text: "I love that perspective! Ready to keep leveling up your voice every single day?",
        phonetic: '/ˈrɛd.i tə kiːp ˈlɛv.əl.ɪŋ ʌp jʊr vɔɪs/',
        vi: 'Góc nhìn tuyệt quá! Sẵn sàng tiếp tục nâng giọng mỗi ngày cùng tụi em chứ anh?',
        hints: [
          {
            text: "Always ready — let's jump to the next topic and keep talking!",
            phonetic: '/ˈɔːl.weɪz ˈrɛd.i · lɛts dʒʌmp tə ðə nɛkst ˈtɑː.pɪk/',
            vi: 'Luôn sẵn sàng — qua chủ đề tiếp theo nói chuyện tiếp đi!',
          },
          {
            text: "Feeling way more natural already. Thanks for the awesome conversation!",
            phonetic: '/ˈfiː.lɪŋ weɪ mɔːr ˈnætʃ.ɚ.əl ˌɔːlˈrɛd.i/',
            vi: 'Thấy nói tự nhiên hơn hẳn rồi. Cảm ơn cuộc trò chuyện cực vui nhé!',
          },
        ],
      },
    ],
  },
];

// ==================== 2. CHINESE LIVE CALL TOPICS (10 TOPICS FOR VI) ====================
export const LIVE_CALL_TOPICS_ZH = [
  {
    id: 'zh-call-milktea',
    icon: '🧋',
    label: 'Trà sữa & Cuối tuần',
    level: 'HSK 3–4',
    opener: {
      text: '嗨！今天忙完没呀？我刚准备点杯奶茶，要不要顺便聊会儿天放松一下？',
      phonetic: 'Hāi! Jīntiān máng wán méi ya? Wǒ gāng zhǔnbèi diǎn bēi nǎichá, yào bu yào shùnbiàn liáo huìr tiān fàngsōng yíxià?',
      vi: 'Hi chị! Nay xong việc chưa? Mình vừa định đặt ly trà sữa, tám chuyện thư giãn chút nhé?',
    },
    bridge: {
      text: '哎对了，换个轻松的话题吧！你平时最喜欢喝什么口味的奶茶呀？',
      phonetic: 'Āi duì le, huàn ge qīngsōng de huàtí ba! Nǐ píngshí zuì xǐhuan hē shénme kǒuwèi de nǎichá ya?',
      vi: 'À đúng rồi, đổi sang chủ đề nhẹ nhàng nha! Bình thường chị thích uống trà sữa vị gì nhất?',
    },
    turns: [
      {
        text: '哇，我也很爱这个口味！你一般点三分糖去冰，还是加点儿珍珠椰果呢？',
        phonetic: 'Wā, wǒ yě hěn ài zhège kǒuwèi! Nǐ yìbān diǎn sānfēn táng qùbīng, háishi jiā diǎnr zhēnzhū yēguǒ ne?',
        vi: 'Oa mình cũng mê vị đó lắm! Chị hay gọi 30% đường không đá hay thêm trân châu thạch dừa?',
        hints: [
          { text: '我一般点三分糖少冰，喝起来刚刚好！', phonetic: 'Wǒ yìbān diǎn sānfēn táng shǎobīng, hē qǐlái gānggāng hǎo!', vi: 'Mình thường gọi 30% đường ít đá, uống vừa vặn lắm!' },
          { text: '加一份珍珠更过瘾，周末就放纵一下嘛！', phonetic: 'Jiā yí fèn zhēnzhū gèng guòyǐn, zhōumò jiù fàngzòng yíxià ma!', vi: 'Thêm phần trân châu càng đã, cuối tuần tự thưởng chút mà!' },
        ],
      },
      {
        text: '哈哈说得太对了！周末除了喝奶茶，你最爱和朋友去哪儿逛逛呀？',
        phonetic: 'Hāhā shuō de tài duì le! Zhōumò chúle hē nǎichá, nǐ zuì ài hé péngyou qù nǎr guàngguang ya?',
        vi: 'Haha chuẩn quá luôn! Cuối tuần ngoài trà sữa, chị thích cùng bạn bè đi dạo ở đâu nhất?',
        hints: [
          { text: '喜欢找家安静的咖啡店，聊聊天拍拍照。', phonetic: 'Xǐhuan zhǎo jiā ānjìng de kāfēidiàn, liáoliao tiān pāipai zhào.', vi: 'Thích tìm quán cà phê yên tĩnh, tán gẫu chụp vài tấm ảnh.' },
          { text: '去商场逛街，顺便吃顿好吃的火锅！', phonetic: 'Qù shāngchǎng guàngjiē, shùnbiàn chī dùn hǎochī de huǒguō!', vi: 'Ra trung tâm thương mại dạo phố rồi tiện ăn nồi lẩu ngon!' },
        ],
      },
      {
        text: '听起来超级治愈呀！你觉得今天跟朋友这样用中文聊天轻松吗？',
        phonetic: 'Tīng qǐlái chāojí zhìyù ya! Nǐ juéde jīntiān gēn péngyou zhèyàng yòng Zhōngwén liáotiān qīngsōng ma?',
        vi: 'Nghe chữa lành quá trời! Chị thấy hôm nay tám tiếng Trung thế này có thoải mái không?',
        hints: [
          { text: '超轻松！越聊越敢开口说中文啦。', phonetic: 'Chāo qīngsōng! Yuè liáo yuè gǎn kāikǒu shuō Zhōngwén la.', vi: 'Siêu thoải mái! Càng nói càng dám mở miệng nói tiếng Trung luôn.' },
          { text: '很有意思，比自己背单词好玩多啦！', phonetic: 'Hěn yǒuyìsi, bǐ zìjǐ bèi dāncí hǎowán duō la!', vi: 'Thú vị lắm, vui hơn tự học thuộc từ vựng nhiều!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-fashion',
    icon: '👗',
    label: 'Thời trang & Mỹ phẩm',
    level: 'HSK 4',
    opener: {
      text: '呀，你今天这身穿搭也太好看啦！平时买衣服你爱去店里试还是网上逛呀？',
      phonetic: 'Ya, nǐ jīntiān zhè shēn chuāndā yě tài hǎokàn la! Píngshí mǎi yīfu nǐ ài qù diàn lǐ shì háishi wǎngshàng guàng ya?',
      vi: 'Ui bộ đồ chị mặc hôm nay đẹp quá trời! Mua đồ chị thích ra tiệm thử hay lướt mạng?',
    },
    bridge: {
      text: '换个女生最爱的话题！最近有没有买到什么特别好用的护肤品或衣服呀？',
      phonetic: 'Huàn ge nǚshēng zuì ài de huàtí! Zuìjìn yǒu méiyǒu mǎidào shénme tèbié hǎoyòng de hùfūpǐn huò yīfu ya?',
      vi: 'Đổi sang chủ đề chị em mê nhất nha! Dạo này chị có mua được món skincare hay đồ gì ưng ý không?',
    },
    turns: [
      {
        text: '真的假的？我最近也想换一套清爽一点的，你觉得哪个颜色最显白呀？',
        phonetic: 'Zhēn de jiǎ de? Wǒ zuìjìn yě xiǎng huàn yí tào qīngshuǎng yìdiǎn de, nǐ juéde nǎge yánsè zuì xiǎnbái ya?',
        vi: 'Thật hay đùa đấy? Mình cũng đang muốn đổi bộ mới nhẹ nhàng hơn, chị thấy màu nào tôn da nhất?',
        hints: [
          { text: '我觉得米白色和淡蓝色特别显白温柔！', phonetic: 'Wǒ juéde mǐbáisè hé dàn lánsè tèbié xiǎnbái wēnróu!', vi: 'Mình thấy màu trắng kem với xanh nhạt cực tôn da và dịu dàng!' },
          { text: '暖色系也很衬肤色，拍照超级出片！', phonetic: 'Nuǎnsè xì yě hěn chèn fūsè, pāizhào chāojí chūpiàn!', vi: 'Tông ấm cũng rất sáng da, chụp ảnh lên đẹp cực!' },
        ],
      },
      {
        text: '学到啦！如果老板报价有点贵，你一般会怎么跟她砍价呀？',
        phonetic: 'Xué dào la! Rúguǒ lǎobǎn bàojià yǒudiǎn guì, nǐ yìbān huì zěnme gēn tā kǎnjià ya?',
        vi: 'Học thêm được rồi! Nếu chủ shop báo hơi đắt, chị hay nói khéo thế nào để được giảm giá?',
        hints: [
          { text: '老板，这个有点小贵呀，能不能再便宜点儿？', phonetic: 'Lǎobǎn, zhège yǒudiǎn xiǎo guì ya, néng bu néng zài piányi diǎnr?', vi: 'Chủ quán ơi, cái này hơi đắt xíu nha, bớt thêm chút được không?' },
          { text: '我一次买两件的话，能不能给个会员价？', phonetic: 'Wǒ yícì mǎi liǎng jiàn de huà, néng bu néng gěi ge huìyuán jià?', vi: 'Nếu mình mua liền 2 cái thì cho giá khách quen nhé?' },
        ],
      },
      {
        text: '太会说了吧！下次一起去逛街你帮我参谋参谋呀！',
        phonetic: 'Tài huì shuō le ba! Xiàcì yìqǐ qù guàngjiē nǐ bāng wǒ cānmóu cānmóu ya!',
        vi: 'Nói khéo quá trời! Lần sau đi shopping chị tư vấn giúp mình luôn nhé!',
        hints: [
          { text: '没问题，随时叫我，咱们一起去淘好货！', phonetic: 'Méi wèntí, suíshí jiào wǒ, zánmen yìqǐ qù táo hǎohuò!', vi: 'Không vấn đề, cứ gọi mình, tụi mình cùng đi săn đồ đẹp!' },
          { text: '好嘞！说定了，周末见哈！', phonetic: 'Hǎo lei! Shuōdìng le, zhōumò jiàn ha!', vi: 'Ok chốt nhé! Hẹn cuối tuần gặp nha!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-food',
    icon: '🍜',
    label: 'Ẩm thực & Lẩu',
    level: 'HSK 3–4',
    opener: {
      text: '哎呀我刚看到一家超香的火锅店，看得我都馋了！你平时能吃辣吗？',
      phonetic: 'Āiyā wǒ gāng kàndào yì jiā chāo xiāng de huǒguōdiàn, kàn de wǒ dōu chán le! Nǐ píngshí néng chī là ma?',
      vi: 'Ui mình vừa thấy quán lẩu siêu thơm, nhìn mà thèm luôn! Chị ăn cay được không?',
    },
    bridge: {
      text: '聊点儿开心的吃货话题！今天晚饭你最想吃什么呀？',
      phonetic: 'Liáo diǎnr kāixīn de chīhuò huàtí! Jīntiān wǎnfàn nǐ zuì xiǎng chī shénme ya?',
      vi: 'Tám chuyện ẩm thực cho vui nha! Tối nay chị thèm ăn món gì nhất?',
    },
    turns: [
      {
        text: '哈哈懂你！吃火锅你一定要点的三样菜是什么呀？',
        phonetic: 'Hāhā dǒng nǐ! Chī huǒguō nǐ yídìng yào diǎn de sān yàng cài shì shénme ya?',
        vi: 'Haha hiểu chị luôn! Ăn lẩu thì 3 món chị nhất định phải gọi là gì?',
        hints: [
          { text: '肥牛、嫩豆腐，还有新鲜蔬菜不能少！', phonetic: 'Féiniú, nèndòufu, háiyǒu xīnxiān shūcài bù néng shǎo!', vi: 'Bò ba chỉ, đậu hũ non và rau tươi không thể thiếu!' },
          { text: '我超爱点虾滑和金针菇，味道绝了！', phonetic: 'Wǒ chāo ài diǎn xiāhuá hé jīnzhēngū, wèidao jué le!', vi: 'Mình mê gọi chả tôm với nấm kim châm, đỉnh luôn!' },
        ],
      },
      {
        text: '口水都要流出来了！你平时自己在家做饭多，还是经常点外卖？',
        phonetic: 'Kǒushuǐ dōu yào liú chūlái le! Nǐ píngshí zìjǐ zài jiā zuòfàn duō, háishi jīngcháng diǎn wàimài?',
        vi: 'Chảy nước miếng luôn rồi! Bình thường chị hay tự nấu ở nhà hay đặt đồ ăn ngoài?',
        hints: [
          { text: '平时忙就点外卖，周末一定好好下厨做一顿。', phonetic: 'Píngshí máng jiù diǎn wàimài, zhōumò yídìng hǎohāo xiàchú zuò yí dùn.', vi: 'Ngày thường bận thì đặt đồ, cuối tuần nhất định nấu bữa ngon.' },
          { text: '我挺喜欢在家做清淡一点的家常菜，健康又放心。', phonetic: 'Wǒ tǐng xǐhuan zài jiā zuò qīngdàn yìdiǎn de jiācháng cài, jiànkāng yòu fàngxīn.', vi: 'Mình thích tự nấu món nhà thanh đạm, vừa khỏe vừa yên tâm.' },
        ],
      },
      {
        text: '太棒了！如果我来越南玩，你第一个带我去吃哪道美食呀？',
        phonetic: 'Tài bàng le! Rúguǒ wǒ lái Yuènán wán, nǐ dì yī gè dài wǒ qù chī nǎ dào měishí ya?',
        vi: 'Tuyệt quá! Nếu mình sang Việt Nam chơi, chị dẫn đi ăn món gì đầu tiên?',
        hints: [
          { text: '那必须先带你去吃一碗正宗的越南河粉！', phonetic: 'Nà bìxū xiān dài nǐ qù chī yì wǎn zhèngzōng de Yuènán héfěn!', vi: 'Thế phải dẫn cậu đi ăn ngay tô phở Việt Nam chuẩn vị!' },
          { text: '河粉、春卷还有越南冰咖啡，全都安排上！', phonetic: 'Héfěn, chūnjuǎn háiyǒu Yuènán bīng kāfēi, quándōu ānpái shàng!', vi: 'Phở, nem rán với cà phê sữa đá, chốt hết luôn!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-travel',
    icon: '✈️',
    label: 'Du lịch Thượng Hải',
    level: 'HSK 4',
    opener: {
      text: '如果有五天小长假，你最想去中国哪座城市打卡呀？上海还是杭州？',
      phonetic: 'Rúguǒ yǒu wǔ tiān xiǎo chángjià, nǐ zuì xiǎng qù Zhōngguó nǎ zuò chéngshì dǎkǎ ya? Shànghǎi háishi Hángzhōu?',
      vi: 'Nếu có kỳ nghỉ 5 ngày, chị muốn đi check-in thành phố nào nhất? Thượng Hải hay Hàng Châu?',
    },
    bridge: {
      text: '咱们聊聊旅行吧！下次出国旅游，你最看重拍照风景还是当地美食？',
      phonetic: 'Zánmen liáoliao lǚxíng ba! Xiàcì chūguó lǚyóu, nǐ zuì kànzhòng pāizhào fēngjǐng háishi dāngdì měishí?',
      vi: 'Tám chuyện du lịch nha! Lần sau đi chơi xa, chị mê cảnh đẹp chụp ảnh hay đồ ăn địa phương hơn?',
    },
    turns: [
      {
        text: '哇，我超推荐去外滩看夜景，顺便喝一杯热乎乎的咖啡！你喜欢自由行还是跟团？',
        phonetic: 'Wā, wǒ chāo tuījiàn qù Wàitān kàn yèjǐng! Nǐ xǐhuan zìyóuxíng háishi gēntuán?',
        vi: 'Oa mình siêu gợi ý ra Bến Thượng Hải ngắm đêm! Chị thích tự túc hay đi tour?',
        hints: [
          { text: '当然是自由行呀，想睡到几点就几点，超自在！', phonetic: 'Dāngrán shì zìyóuxíng ya, xiǎng shuì dào jǐdiǎn jiù jǐdiǎn, chāo zìzài!', vi: 'Tất nhiên là tự túc rồi, muốn ngủ tới mấy giờ cũng được, siêu thoải mái!' },
          { text: '跟家人一起的话，自由行慢慢逛最舒服啦。', phonetic: 'Gēn jiārén yìqǐ de huà, zìyóuxíng mànmàn guàng zuì shūfu la.', vi: 'Đi cùng gia đình thì tự túc dạo thong thả là dễ chịu nhất.' },
        ],
      },
      {
        text: '说得太对啦！去酒店办入住的时候，你通常会怎么提出想住高层安静的房间？',
        phonetic: 'Qù jiǔdiàn bàn rùzhù de shíhou, nǐ huì zěnme shuō xiǎng zhù gāocéng ānjìng de fángjiān?',
        vi: 'Chuẩn luôn! Lúc nhận phòng khách sạn, chị nói thế nào để xin phòng tầng cao yên tĩnh?',
        hints: [
          { text: '麻烦帮我安排一间高层安静一点的房间，谢谢！', phonetic: 'Máfán bāng wǒ ānpái yì jiān gāocéng ānjìng yìdiǎn de fángjiān, xièxie!', vi: 'Phiền bạn xếp giúp mình phòng tầng cao yên tĩnh một chút, cảm ơn!' },
          { text: '请问可以帮我升级成采光好的大床房吗？', phonetic: 'Qǐngwèn kěyǐ bāng wǒ shēngjí chéng cǎiguāng hǎo de dàchuángfáng ma?', vi: 'Cho hỏi có thể nâng lên phòng giường lớn thoáng sáng được không?' },
        ],
      },
      {
        text: '表达得超级地道的！你现在用中文自由行完全没问题啦！',
        phonetic: 'Biǎodá de chāojí dìdao de! Nǐ xiànzài yòng Zhōngwén zìyóuxíng wánquán méi wèntí la!',
        vi: 'Diễn đạt cực kỳ chuẩn bản xứ luôn! Giờ chị tự túc du lịch Trung Quốc ngon ơ rồi!',
        hints: [
          { text: '谢谢夸奖！再多练几轮我就更自信啦。', phonetic: 'Xièxie kuājiǎng! Zài duō liàn jǐ lún wǒ jiù gèng zìxìn la.', vi: 'Cảm ơn đã khen! Luyện thêm vài vòng nữa là mình tự tin hẳn luôn.' },
          { text: '哈哈希望明年就能安排一趟中国行！', phonetic: 'Hāhā xīwàng míngnián jiù néng ānpái yí tàng Zhōngguó xíng!', vi: 'Haha mong năm sau chốt luôn một chuyến đi Trung Quốc!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-office',
    icon: '💼',
    label: 'Công sở Trung Quốc',
    level: 'HSK 4–5',
    opener: {
      text: '早呀！这周工作节奏怎么样？有没有遇到需要跟同事沟通协调的事情？',
      phonetic: 'Zǎo ya! Zhè zhōu gōngzuò jiézòu zěnmeyàng?',
      vi: 'Chào sáng nha! Tuần này nhịp công việc sao rồi? Có việc gì cần trao đổi phối hợp không?',
    },
    bridge: {
      text: '切换到职场频道哈！开会时如果没听清对方的话，你怎么礼貌地说呀？',
      phonetic: 'Kāihuì shí rúguǒ méi tīngqīng, nǐ zěnme lǐmào de shuō ya?',
      vi: 'Chuyển sang kênh công sở nha! Lúc họp mà chưa nghe rõ, chị nói lại sao cho lịch sự?',
    },
    turns: [
      {
        text: '非常得体！如果客户催得很急，但你还要确认一下，你怎么回复最稳妥？',
        phonetic: 'Rúguǒ kèhù cuī de hěn jí, nǐ zěnme huífù zuì wěntuǒ?',
        vi: 'Rất lịch sự luôn! Nếu khách giục gấp mà chị cần kiểm tra lại, chị đáp sao cho chắc chắn?',
        hints: [
          { text: '收到！我马上核实一下，中午前给您准信。', phonetic: 'Shōudào! Wǒ mǎshàng héshí yíxià, zhōngwǔ qián gěi nín zhǔnxìn.', vi: 'Đã nhận! Mình kiểm tra ngay và báo chắc chắn trước trưa ạ.' },
          { text: '没问题，这件事我来跟进，下午跟您汇报进度。', phonetic: 'Méi wèntí, zhè jiàn shì wǒ lái gēnjìn, xiàwǔ gēn nín huìbào jìndù.', vi: 'Không vấn đề, việc này mình phụ trách, chiều báo tiến độ nhé.' },
        ],
      },
      {
        text: '太专业了！你平时用什么方法让自己在忙碌的时候依然保持好状态呀？',
        phonetic: 'Nǐ píngshí yòng shénme fāngfǎ ràng zìjǐ bǎochí hǎo zhuàngtài ya?',
        vi: 'Chuyên nghiệp quá! Bình thường chị dùng cách gì để bận mấy vẫn giữ phong độ tốt?',
        hints: [
          { text: '我会先把最重要的两件事列出来做完。', phonetic: 'Wǒ huì xiān bǎ zuì zhòngyào de liǎng jiàn shì liè chūlái zuòwán.', vi: 'Mình liệt kê 2 việc quan trọng nhất làm xong trước.' },
          { text: '中午稍微休息十五分钟，下午效率高很多。', phonetic: 'Zhōngwǔ shāowēi xiūxi shíwǔ fēnzhōng, xiàwǔ xiàolǜ gāo hěn duō.', vi: 'Trưa nghỉ nhẹ 15 phút là buổi chiều hiệu suất tăng vọt.' },
        ],
      },
      {
        text: '真厉害！今天这几个职场表达直接拿去发微信都特别地道！',
        phonetic: 'Zhēn lìhai! Zhè jǐ gè biǎodá fā Wēixìn dōu tèbié dìdao!',
        vi: 'Giỏi thật đấy! Mấy câu công sở này đem nhắn WeChat là chuẩn bản xứ 100%!',
        hints: [
          { text: '记下来啦，马上就能用得上！', phonetic: 'Jì xiàlái la, mǎshàng jiù néng yòng de shàng!', vi: 'Ghi nhớ rồi, dùng được ngay luôn!' },
          { text: '谢谢老师，咱们继续下一个话题吧！', phonetic: 'Xièxie lǎoshī, zánmen jìxù xià yí gè huàtí ba!', vi: 'Cảm ơn cô, mình sang chủ đề tiếp theo nha!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-morning',
    icon: '☀️',
    label: 'Sáng sớm & Sống khỏe',
    level: 'HSK 3–4',
    opener: {
      text: '早安呀！昨晚睡得香不香？今天起床第一件事你习惯做什么呢？',
      phonetic: 'Zǎo\'ān ya! Zuówǎn shuì de xiāng bù xiāng? Jīntiān qǐchuáng dì yī jiàn shì nǐ xíguàn zuò shénme ne?',
      vi: 'Chào buổi sáng nha! Tối qua ngủ ngon không? Sáng dậy việc đầu tiên chị hay làm là gì?',
    },
    bridge: {
      text: '咱们聊聊健康作息吧！你最近每天能保证睡够七八个小时吗？',
      phonetic: 'Zánmen liáoliao jiànkāng zuòxī ba! Nǐ zuìjìn shuì gòu qī bā gè xiǎoshí ma?',
      vi: 'Tám chuyện sức khỏe chút nha! Dạo này chị có ngủ đủ 7–8 tiếng mỗi ngày không?',
    },
    turns: [
      {
        text: '好习惯！你平时会抽时间散步、做瑜伽，还是更喜欢听歌放松呀？',
        phonetic: 'Nǐ píngshí huì sànbù, zuò yújiā, háishi tīnggē fàngsōng ya?',
        vi: 'Thói quen tốt quá! Chị hay đi dạo, tập yoga hay nghe nhạc thư giãn?',
        hints: [
          { text: '天气好的时候我喜欢傍晚出去散散步。', phonetic: 'Tiānqì hǎo de shíhou wǒ xǐhuan bàngwǎn chūqù sànsan bù.', vi: 'Hôm nào trời đẹp mình thích chiều tối ra ngoài đi dạo.' },
          { text: '早上喝杯温水，做十分钟拉伸就超舒服！', phonetic: 'Zǎoshang hē bēi wēnshuǐ, zuò shí fēnzhōng lāshēn jiù chāo shūfu!', vi: 'Sáng uống ly nước ấm, giãn cơ 10 phút là cực dễ chịu!' },
        ],
      },
      {
        text: '听着就觉得元气满满！那你觉得保持好心情最重要的小秘诀是什么？',
        phonetic: 'Bǎochí hǎo xīnqíng zuì zhòngyào de xiǎo mìjué shì shénme?',
        vi: 'Nghe tràn đầy năng lượng luôn! Theo chị bí quyết nhỏ để luôn vui vẻ là gì?',
        hints: [
          { text: '少熬夜，多跟开心的人在一起聊天！', phonetic: 'Shǎo áoyè, duō gēn kāixīn de rén zài yìqǐ liáotiān!', vi: 'Bớt thức khuya và hay trò chuyện với người vui vẻ!' },
          { text: '每天夸夸自己，别给自己太大压力。', phonetic: 'Měitiān kuākua zìjǐ, bié gěi zìjǐ tài dà yālì.', vi: 'Mỗi ngày khen bản thân một chút, đừng tạo áp lực quá lớn.' },
        ],
      },
      {
        text: '太治愈啦！今天也一定要好好照顾自己，喝点儿温水哈！',
        phonetic: 'Tài zhìyù la! Jīntiān yě yídìng yào hǎohāo zhàogù zìjǐ ha!',
        vi: 'Chữa lành quá trời! Hôm nay nhớ chăm sóc bản thân và uống nước ấm nha!',
        hints: [
          { text: '好嘞，谢谢你，你也一样开心哦！', phonetic: 'Hǎo lei, xièxie nǐ, nǐ yě yíyàng kāixīn o!', vi: 'Ok cảm ơn nha, bạn cũng thật vui nhé!' },
          { text: '嗯嗯，保持好状态继续练中文！', phonetic: 'Ēn ēn, bǎochí hǎo zhuàngtài jìxù liàn Zhōngwén!', vi: 'Ừa, giữ năng lượng tốt luyện tiếng Trung tiếp!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-drama',
    icon: '🎬',
    label: 'Phim ảnh & Giải trí',
    level: 'HSK 4',
    opener: {
      text: '最近有没有追什么好看的剧或者综艺呀？快给我安利一部呗！',
      phonetic: 'Zuìjìn yǒu méiyǒu zhuī shénme hǎokàn de jù ya? Kuài gěi wǒ ānlì yí bù bei!',
      vi: 'Dạo này chị có cày bộ phim hay show nào hay không? Giới thiệu cho mình 1 bộ đi!',
    },
    bridge: {
      text: '聊个好玩的！你晚上放松的时候更喜欢追剧、刷短视频，还是听播客？',
      phonetic: 'Nǐ wǎnshang fàngsōng gèng xǐhuan zhuījù, shuā duǎnshìpín, háishi tīng bōkè?',
      vi: 'Đổi sang chủ đề vui nè! Buổi tối chị thích cày phim, lướt video ngắn hay nghe podcast?',
    },
    turns: [
      {
        text: '哈哈我也超喜欢！你追剧的时候喜欢看现代都市剧还是古装剧呀？',
        phonetic: 'Nǐ zhuījù xǐhuan xiàndài dūshìjù háishi gǔzhuāngjù ya?',
        vi: 'Haha mình cũng mê lắm! Chị thích phim hiện đại đô thị hay cổ trang hơn?',
        hints: [
          { text: '我爱看现代剧，台词很实用还能顺便学口语！', phonetic: 'Wǒ ài kàn xiàndàijù, táicí hěn shíyòng hái néng xué kǒuyǔ!', vi: 'Mình thích phim hiện đại, thoại thực tế lại học được khẩu ngữ!' },
          { text: '甜宠剧和轻松喜剧最适合下班后看啦。', phonetic: 'Tiánchǒng jù hé qīngsōng xǐjù zuì shìhé xiàbān hòu kàn la.', vi: 'Phim tình cảm nhẹ nhàng với hài hợp xem sau giờ làm nhất.' },
        ],
      },
      {
        text: '真的！而且不看字幕听台词，听力进步特别快。你喜欢边追剧边吃什么零食？',
        phonetic: 'Nǐ xǐhuan biān zhuījù biān chī shénme língshí?',
        vi: 'Thật luôn! Vừa xem vừa ăn vặt thì chị hay chuẩn bị món gì?',
        hints: [
          { text: '切点新鲜水果或者配一杯花茶就完美！', phonetic: 'Qiē diǎn xīnxiān shuǐguǒ huòzhě pèi yì bēi huāchá jiù wánměi!', vi: 'Cắt ít trái cây tươi hoặc pha tách trà hoa là hoàn hảo!' },
          { text: '当然是薯片加奶茶，快乐翻倍！', phonetic: 'Dāngrán shì shǔpiàn jiā nǎichá, kuàilè fānbèi!', vi: 'Tất nhiên là snack với trà sữa, niềm vui nhân đôi!' },
        ],
      },
      {
        text: '太享受了！周末我也要学你，舒舒服服追两集好剧！',
        phonetic: 'Tài xiǎngshòu le! Zhōumò wǒ yě yào xué nǐ zhuī liǎng jí hǎojù!',
        vi: 'Tận hưởng quá trời! Cuối tuần mình cũng học theo chị cày 2 tập phim mới được!',
        hints: [
          { text: '看完记得跟我聊聊观后感哈！', phonetic: 'Kàn wán jìde gēn wǒ liáoliao guānhòugǎn ha!', vi: 'Xem xong nhớ kể cảm nhận cho mình nghe nha!' },
          { text: '哈哈好呀，一起享受轻松周末！', phonetic: 'Hāhā hǎo ya, yìqǐ xiǎngshòu qīngsōng zhōumò!', vi: 'Haha được luôn, cùng tận hưởng cuối tuần nhé!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-family',
    icon: '🏡',
    label: 'Gia đình & Thư giãn',
    level: 'HSK 3–4',
    opener: {
      text: '这个周末打算怎么过呀？跟家人待一块儿还是出门走走？',
      phonetic: 'Zhège zhōumò dǎsuàn zěnme guò ya? Gēn jiārén dāi yíkuàir háishi chūmén zǒuzou?',
      vi: 'Cuối tuần này nhà mình định làm gì? Quây quần ở nhà hay đi chơi ngoài?',
    },
    bridge: {
      text: '换个暖心的话题～平时忙完之后，跟家人一起做什么最让你觉得幸福？',
      phonetic: 'Gēn jiārén yìqǐ zuò shénme zuì ràng nǐ juéde xìngfú?',
      vi: 'Chuyển sang chủ đề ấm áp chút~ Bình thường cùng gia đình làm gì khiến chị thấy hạnh phúc nhất?',
    },
    turns: [
      {
        text: '哎呀太温馨了吧！全家人坐在一起吃饭聊天真的比什么都幸福。',
        phonetic: 'Āiyā tài wēnxīn le ba! Quán jiārén yìqǐ chīfàn liáotiān zhēn xìngfú.',
        vi: 'Ui ấm áp quá đi mất! Cả nhà ngồi ăn cơm tán gẫu thật sự hạnh phúc nhất luôn.',
        hints: [
          { text: '对呀，平平淡淡的陪伴才是最珍贵的！', phonetic: 'Duì ya, píngpíng dàndàn de péibàn cái shì zuì zhēnguì de!', vi: 'Đúng vậy, sự đồng hành bình dị mới là quý giá nhất!' },
          { text: '我们经常晚饭后一起去公园散步聊家常。', phonetic: 'Wǒmen jīngcháng wǎnfàn hòu yìqǐ qù gōngyuán sànbù.', vi: 'Nhà mình hay đi dạo công viên trò chuyện sau bữa tối.' },
        ],
      },
      {
        text: '超级羡慕这种氛围！你们家一般谁做饭最好吃呀？',
        phonetic: 'Nǐmen jiā yìbān shéi zuòfàn zuì hǎochī ya?',
        vi: 'Ghen tị không khí đó quá! Ở nhà chị ai nấu ăn ngon nhất?',
        hints: [
          { text: '我们俩轮流下厨，周末一起研究新菜！', phonetic: 'Wǒmen liǎ lúnliú xiàchú, zhōumò yìqǐ yánjiū xīncài!', vi: 'Hai vợ chồng thay phiên nấu, cuối tuần cùng thử món mới!' },
          { text: '家常菜虽然简单，但吃起来最香最暖心。', phonetic: 'Jiācháng cài suīrán jiǎndān, dàn chī qǐlái zuì xiāng.', vi: 'Món nhà tuy đơn giản nhưng ăn ấm áp ngon nhất luôn.' },
        ],
      },
      {
        text: '好有爱呀！祝你们家天天都开开心心、顺顺利利！',
        phonetic: 'Zhù nǐmen jiā tiāntiān dōu kāikāi xīnxīn!',
        vi: 'Đáng yêu quá trời! Chúc gia đình chị ngày nào cũng vui vẻ suôn sẻ nhé!',
        hints: [
          { text: '谢谢你呀，也祝你每天都好心情！', phonetic: 'Xièxie nǐ ya, yě zhù nǐ měitiān dōu hǎo xīnqíng!', vi: 'Cảm ơn cậu nhiều, cũng chúc cậu mỗi ngày đều vui nhé!' },
          { text: '太开心啦，咱们再聊下一题吧！', phonetic: 'Tài kāixīn la, zánmen zài liáo xià yì tí ba!', vi: 'Vui quá luôn, mình sang câu tiếp theo nha!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-shopping',
    icon: '🛍️',
    label: 'Shopping & Mặc cả',
    level: 'HSK 4',
    opener: {
      text: '假如你现在在北京逛特色小店，看到一个很喜欢的包包，你会先问店员什么？',
      phonetic: 'Jiǎrú nǐ zài Běijīng guàng xiǎodiàn, nǐ huì xiān wèn diànyuán shénme?',
      vi: 'Giả sử chị đang dạo shop ở Bắc Kinh và thấy chiếc túi rất xinh, chị hỏi nhân viên câu gì trước?',
    },
    bridge: {
      text: '来练一轮逛街实战！店员热情过来问：“需要帮您拿什么？”你怎么接话？',
      phonetic: 'Diànyuán wèn “Xūyào bāng nín ná shénme?” nǐ zěnme jiēhuà?',
      vi: 'Thực chiến shopping nha! Nhân viên hỏi "Em lấy gì giúp chị ạ?" — chị đáp thế nào?',
    },
    turns: [
      {
        text: '说得超自然！要是你想先自己随便看看，不希望店员一直跟着呢？',
        phonetic: 'Yàoshi nǐ xiǎng xiān zìjǐ suíbiàn kànkan, zěnme shuō ne?',
        vi: 'Tự nhiên quá! Nếu chị muốn tự xem trước cho thoải mái thì nói sao?',
        hints: [
          { text: '谢谢，我先随便看看，需要再叫你哈！', phonetic: 'Xièxie, wǒ xiān suíbiàn kànkan, xūyào zài jiào nǐ ha!', vi: 'Cảm ơn, mình xem qua chút đã, cần sẽ gọi bạn nhé!' },
          { text: '麻烦问下这个有其他颜色吗？我自己挑一下。', phonetic: 'Máfán wèn xià zhège yǒu qítā yánsè ma?', vi: 'Cho hỏi mẫu này có màu khác không? Để mình tự chọn chút.' },
        ],
      },
      {
        text: '满分礼貌！结账的时候怎么用最地道的中文问能不能扫码付款？',
        phonetic: 'Jiézhàng shí zěnme wèn néng bu néng sǎomǎ fùkuǎn?',
        vi: 'Lịch sự 10 điểm! Lúc tính tiền hỏi quét mã thanh toán kiểu gì cho thật chuẩn?',
        hints: [
          { text: '你好，这里可以微信或者支付宝扫码吗？', phonetic: 'Nǐhǎo, zhèlǐ kěyǐ Wēixìn huòzhě Zhīfùbǎo sǎomǎ ma?', vi: 'Cho hỏi ở đây quét mã WeChat hay Alipay được không?' },
          { text: '麻烦帮我打包，顺便开张小票谢谢！', phonetic: 'Máfán bāng wǒ dǎbāo, shùnbiàn kāi zhāng xiǎopiào xièxie!', vi: 'Phiền gói giúp mình, tiện cho mình xin hóa đơn nhé!' },
        ],
      },
      {
        text: '简直像在北京生活了好几年一样！这轮口语直接通关啦！',
        phonetic: 'Jiǎnzhí xiàng zài Běijīng shēnghuó le hǎo jǐ nián yíyàng!',
        vi: 'Nghe cứ như sống ở Bắc Kinh mấy năm rồi ấy! Vòng này qua ải xuất sắc!',
        hints: [
          { text: '哈哈好有成就感，越说越顺口！', phonetic: 'Hāhā hǎo yǒu chéngjiùgǎn, yuè shuō yuè shùnkǒu!', vi: 'Haha thấy đã thật, càng nói càng trôi!' },
          { text: '下次去中国肯定能派上用场！', phonetic: 'Xiàcì qù Zhōngguó kěndìng néng pài shàng yòngchǎng!', vi: 'Lần sau đi Trung Quốc chắc chắn dùng được ngay!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-goals',
    icon: '🎯',
    label: 'Mục tiêu HSK',
    level: 'HSK 4–6',
    opener: {
      text: '最近练中文感觉怎么样？你觉得口语和听力哪个提升得最快呀？',
      phonetic: 'Zuìjìn liàn Zhōngwén gǎnjué zěnmeyàng? Kǒuyǔ hé tīnglì nǎge tíshēng zuì kuài?',
      vi: 'Dạo này chị luyện tiếng Trung thấy sao? Nói hay nghe tiến bộ nhanh hơn?',
    },
    bridge: {
      text: '聊聊你的学习小目标吧！今年你最想用中文做到哪件事呀？',
      phonetic: 'Jīnnián nǐ zuì xiǎng yòng Zhōngwén zuòdào nǎ jiàn shì ya?',
      vi: 'Tám chuyện mục tiêu học tập nha! Năm nay chị muốn làm được điều gì bằng tiếng Trung nhất?',
    },
    turns: [
      {
        text: '太棒了！你每天只需要练十分钟连续开口，其实进步比想象中快好多！',
        phonetic: 'Měitiān liàn shí fēnzhōng liánxù kāikǒu, jìnbù bǐ xiǎngxiàng zhōng kuài hěn duō!',
        vi: 'Tuyệt lắm! Mỗi ngày chỉ cần nói liên tục 10 phút là tiến bộ nhanh hơn tưởng tượng nhiều!',
        hints: [
          { text: '只要每天坚持，我相信一定能说得很流利！', phonetic: 'Zhǐyào měitiān jiānchí, wǒ xiāngxìn yídìng néng shuō de hěn liúlì!', vi: 'Chỉ cần kiên trì mỗi ngày, mình tin chắc sẽ nói lưu loát!' },
          { text: '现在能不看文字直接接话，感觉超惊喜。', phonetic: 'Xiànzài néng bú kàn wénzì zhíjiē jiēhuà, gǎnjué chāo jīngxǐ.', vi: 'Giờ không nhìn chữ vẫn đáp lại được, bất ngờ thật sự.' },
        ],
      },
      {
        text: '真的能听出来你越来越自信啦！有没有觉得哪个音或者词还想多练两遍？',
        phonetic: 'Yǒu méiyǒu nǎge yīn huòzhě cí hái xiǎng duō liàn liǎng biàn?',
        vi: 'Nghe rõ chị ngày càng tự tin luôn! Có âm hay từ nào chị muốn luyện kỹ thêm không?',
        hints: [
          { text: '翘舌音 zh ch sh 再练稳一点就更标准了。', phonetic: 'Qiàoshéyīn zh ch sh zài liàn wěn yìdiǎn jiù gèng biāozhǔn le.', vi: 'Âm uốn lưỡi zh ch sh luyện chắc thêm chút là chuẩn hơn.' },
          { text: '想多练长句子的四声节奏，不掉声调！', phonetic: 'Xiǎng duō liàn cháng jùzi de sìshēng jiézòu!', vi: 'Muốn luyện nhịp 4 thanh điệu ở câu dài không bị tụt!' },
        ],
      },
      {
        text: '完全没问题！我每天都在这儿陪你边聊边练，加油哦！',
        phonetic: 'Wǒ měitiān dōu zài zhèr péi nǐ biān liáo biān liàn, jiāyóu o!',
        vi: 'Quá ổn luôn! Ngày nào mình cũng ở đây vừa tám vừa luyện cùng chị, cố lên nha!',
        hints: [
          { text: '好嘞，我们换下一个话题继续聊！', phonetic: 'Hǎo lei, wǒmen huàn xià yí gè huàtí jìxù liáo!', vi: 'Ok luôn, tụi mình sang chủ đề tiếp theo nói tiếp nhé!' },
          { text: '今天状态很好，再聊几句吧！', phonetic: 'Jīntiān zhuàngtài hěn hǎo, zài liáo jǐ jù ba!', vi: 'Hôm nay tinh thần tốt lắm, tám thêm vài câu đi!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-hsk7-biz',
    icon: '📊',
    label: 'Đàm phán & Chuỗi cung ứng',
    level: 'HSK 7',
    opener: {
      text: 'Vi总你好！纵观亚太供应链的新态势，如果双方签署年度协议，您觉得最该先理清哪一项条款？',
      phonetic: 'Vi zǒng nǐ hǎo! Zòngguān Yàtài gōngyìngliàn de xīn tàishì, nín juéde zuì gāi xiān lǐqīng nǎ yī xiàng tiáokuǎn?',
      vi: 'Chào Vi! Nhìn bao quát xu thế chuỗi cung ứng châu Á–TBD, khi ký thỏa thuận năm nên làm rõ điều khoản nào trước?',
    },
    bridge: {
      text: '我们来切换一下频道，聊聊商务谈判！遇到交期瓶颈时，你通常会怎么推动各方达成共识呢？',
      phonetic: 'Yùdào jiāoqī píngjǐng shí, nǐ tōngcháng huì zěnme tuīdòng gèfāng dáchéng gòngshí ne?',
      vi: 'Mình chuyển kênh sang đàm phán thương mại nhé! Gặp nút thắt tiến độ, chị hay kéo các bên đạt đồng thuận sao?',
    },
    turns: [
      {
        text: '说得很到位！那为了防微杜渐、规避履约风险，你会不会建议提前加入数据溯源机制？',
        phonetic: 'Wèile fángwēidùjiàn, guībì lǚyuē fēngxiǎn, nǐ huì jiànyì jiārù shùjù sùyuán jīzhì ma?',
        vi: 'Chuẩn quá! Để phòng ngừa từ sớm và tránh rủi ro hợp đồng, chị có khuyên thêm cơ chế truy xuất dữ liệu không?',
        hints: [
          { text: '当然，权责分明再加上全程溯源，合作才能真正互利共赢。', phonetic: 'Dāngrán, quánzé fēnmíng jiāshàng quánchéng sùyuán, hézuò cái néng hùlìgòngyíng.', vi: 'Chắc chắn rồi, rõ quyền trách kèm truy xuất toàn chuỗi thì hợp tác mới đôi bên cùng thắng.' },
          { text: '先小范围试点迭代，以客观指标为佐证会更容易落地。', phonetic: 'Xiān xiǎo fànwéi shìdiǎn diédài, yǐ kèguān zhǐbiāo wéi zuǒzhèng huì gèng róngyì luòdì.', vi: 'Thí điểm nhỏ cải tiến dần, lấy chỉ số khách quan làm chứng cứ sẽ dễ triển khai.' },
        ],
      },
      {
        text: '你条分缕析的思路真让人安心！团队如果担心新技术太复杂，你会怎么言简意赅地沟通？',
        phonetic: 'Tuánduì rúguǒ dānxīn xīn jìshù tài fùzá, nǐ huì zěnme yánjiǎnyìgāi de gōutōng?',
        vi: 'Tư duy mạch lạc quá! Nếu đội ngũ ngại công nghệ mới phức tạp, chị giải thích ngắn gọn sao?',
        hints: [
          { text: '直接拿省下来的工时做佐证，让大家看到工具是在为自己赋能。', phonetic: 'Zhíjiē ná shěng xiàlái de gōngshí zuò zuǒzhèng, ràng dàjiā kàndào gōngjù zài fùnéng.', vi: 'Lấy ngay số giờ tiết kiệm làm bằng chứng để mọi người thấy công cụ đang tiếp sức cho mình.' },
          { text: '先找准最痛的一个症结解决掉，团队自然会迅速形成共识。', phonetic: 'Xiān zhǎozhǔn zuì tòng de zhèngjié jiějué diào, tuánduì zìrán xíngchéng gòngshí.', vi: 'Gỡ đúng một căn nguyên đau nhất trước, cả đội tự nhiên sẽ đồng thuận.' },
        ],
      },
      {
        text: '太精彩了！这种循证决策的表达，绝对能让合作方刮目相看、游刃有余！',
        phonetic: 'Zhè zhǒng xúnzhèng juécè de biǎodá, juéduì ràng hézuòfāng guāmùxiāngkàn!',
        vi: 'Quá xuất sắc! Lối diễn đạt dựa trên dữ liệu này chắc chắn khiến đối tác nể phục!',
        hints: [
          { text: '多谢夸奖，这正是我们团队持续沉淀、厚积薄发的结果。', phonetic: 'Duōxiè kuājiǎng, zhè zhèng shì hòujībófā de jiéguǒ.', vi: 'Cảm ơn nhé, đó là kết quả của sự tích lũy sâu dày bền bỉ.' },
          { text: '今天聊得卓有成效，咱们换个更高阶的话题吧！', phonetic: 'Jīntiān liáo de zhuóyǒuchéngxiào, huàn gè gèng gāojiē de huàtí ba!', vi: 'Hôm nay trao đổi hiệu quả vượt bậc, đổi chủ đề cao hơn nữa nha!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-hsk8-summit',
    icon: '🏛',
    label: 'Hội nghị & Chiến lược AI',
    level: 'HSK 8',
    opener: {
      text: 'Vi总，欢迎来到圆桌论坛！诚然AI正引发深刻范式转移，但您觉得企业面对风云变幻最该锚定什么？',
      phonetic: 'Chéngrán AI zhèng yǐnfā fànshì zhuǎnyí, qǐyè miànduì fēngyúnbiànhuàn zuì gāi máodìng shénme?',
      vi: 'Chào Vi đến bàn tròn hội nghị! Thật vậy AI đang đổi mới hệ hình sâu sắc, trước biến động lớn doanh nghiệp cần neo giữ gì nhất?',
    },
    bridge: {
      text: '升级到HSK 8高阶圆桌吧！如果明天突然爆发负面舆情，您第一反应会如何临危不乱？',
      phonetic: 'Rúguǒ míngtiān tūfā fùmiàn yúqíng, nín huì rúhé línwēibùluàn?',
      vi: 'Nâng cấp lên bàn tròn HSK 8 nha! Nếu mai bỗng bùng dư luận xấu, phản ứng đầu tiên để giữ bình tĩnh của chị là gì?',
    },
    turns: [
      {
        text: '观点高屋建瓴！那面对外部质疑，是先沉默观察，还是用第三方实证第一时间澄清？',
        phonetic: 'Miànduì zhìyí, shì xiān chénmò háishi yòng dìsānfāng shízhèng chéngqīng?',
        vi: 'Quan điểm tầm cao quá! Trước nghi vấn, nên im lặng quan sát hay công bố bằng chứng độc lập ngay?',
        hints: [
          { text: '毋庸讳言，透明公开才能守住公信力，拖延只会放大逻辑谬误与猜忌。', phonetic: 'Wúyōnghuìyán, tòumíng gōngkāi cái néng shǒuzhù gōngxìnlì.', vi: 'Nói thẳng ra, minh bạch mới giữ được uy tín, trì hoãn chỉ làm lớn thêm suy đoán.' },
          { text: '第一时间坦诚回应，往往正是重塑信任、化危为机的关键转折。', phonetic: 'Dì yī shíjiān tǎnchéng huíyìng, wǎngwǎng shì huàwēiwéijī de zhuǎnzhé.', vi: 'Phản hồi thẳng thắn sớm luôn là bước ngoặt biến nguy thành cơ.' },
        ],
      },
      {
        text: '说得掷地有声！您觉得在跨文化团队协作中，怎么做到集思广益又统筹兼顾？',
        phonetic: 'Zài kuà wénhuà tuánduì zhōng, zěnme zuòdào jísīguǎngyì yòu tǒngchóujiāngù?',
        vi: 'Lời nói đầy trọng lượng! Trong nhóm đa văn hóa, làm sao gom trí tuệ tập thể mà vẫn cân bằng tốt?',
        hints: [
          { text: '不同背景各有千秋，只要秉持美美与共的心态，往往能殊途同归。', phonetic: 'Gèyǒuqiānqiū, bǐngchí měiměiyǔgòng de xīntài, wǎngwǎng shūtútóngguī.', vi: 'Mỗi nền tảng đều có nét riêng, tôn vinh lẫn nhau sẽ cùng chạm đích chung.' },
          { text: '与其说差异是障碍，毋宁说是激发独树一帜解法的灵感源泉。', phonetic: 'Yǔqí shuō chāyì shì zhàng’ài, wúnìng shuō shì dúshùyīzhì de línggǎn.', vi: 'Thay vì nói khác biệt là rào cản, đúng hơn là nguồn cảm hứng cho lời giải độc đáo.' },
        ],
      },
      {
        text: '听您分析真是举重若轻、鞭辟入里！您觉得咱们下一轮要不要挑战HSK 9的巅峰对话？',
        phonetic: 'Tīng nín fēnxī zhēn shì jǔzhòngruòqīng, biānpìrùlǐ! Yào tiǎozhàn HSK 9 ma?',
        vi: 'Nghe chị phân tích thật nhẹ nhàng bản lĩnh mà sâu sắc tận lõi! Thử thách tiếp HSK 9 luôn nhé?',
        hints: [
          { text: '审时度势、稳步推进，我很乐意挑战更高境界！', phonetic: 'Shěnshíduóshì, wěnbù tuījìn, hěn lèyì tiǎozhàn gèng gāo jìngjiè!', vi: 'Nắm thời cuộc, tiến chắc chắn — rất sẵn lòng thử thách cảnh giới cao hơn!' },
          { text: '好啊，任何突破绝非一蹴而就，咱们继续打磨！', phonetic: 'Tūpò juéfēi yīcù’érjiù, zánmen jìxù dǎmó!', vi: 'Ok luôn, đột phá không thể ngày một ngày hai, tụi mình rèn tiếp nào!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-hsk9-culture',
    icon: '🍵',
    label: 'Triết lý & Ngoại giao',
    level: 'HSK 9',
    opener: {
      text: '欢迎来到HSK 9巅峰茶叙！诚如古人所言，对话妙在弦外之音。在快节奏时代，您如何守住内心的丰盈与留白？',
      phonetic: 'Chéngrú gǔrén suǒyán, duìhuà miào zài xiánwàizhīyīn. Rúhé shǒuzhù nèixīn fēngyíng yǔ liúbái?',
      vi: 'Chào mừng đến buổi trà đàm HSK 9! Quả đúng như cổ nhân nói, đối thoại tinh tế ở ý ngoài lời. Giữa thời hối hả, chị giữ khoảng trắng nội tâm thế nào?',
    },
    bridge: {
      text: '我们换到HSK 9美学与外交频道吧！如果对方用委婉措辞拒绝了核心提议，您会怎么绵里藏针地回应？',
      phonetic: 'Rúguǒ duìfāng wěiwǎn jùjué, nín huì zěnme miánlǐcángzhēn de huíyìng?',
      vi: 'Mình chuyển sang kênh mỹ học & ngoại giao HSK 9 nhé! Nếu đối tác khéo từ chối, chị đáp lại mềm mỏng mà sắc bén sao?',
    },
    turns: [
      {
        text: '言辞如曲径通幽般雅致！在您看来，中越文化互译若想达到“信达雅”，最难拿捏的是哪一寸分寸？',
        phonetic: 'Zhōng-Yuè wénhuà hùyì ruò xiǎng dádào xìndáyǎ, zuì nán nánie de shì shénme?',
        vi: 'Lời nói duyên dáng như lối nhỏ dẫn cảnh thanh u! Để dịch Trung–Việt đạt Tín–Đạt–Nhã, điều khó cân chỉnh nhất là gì?',
        hints: [
          { text: '最难在“神韵”：遇典故切忌硬译，恰当意译方能相映成趣、浑然天成。', phonetic: 'Zuì nán zài shényùn: qiàdàng yìyì fāng néng húnrántiānchéng.', vi: 'Khó nhất ở thần thái: gặp điển cố kỵ dịch cứng, dịch ý khéo mới tự nhiên hài hòa.' },
          { text: '只有将两种语境融会贯通，译出的文字才能既雅俗共赏又画龙点睛。', phonetic: 'Rónghuìguàntōng, cái néng yǎsúgòngshǎng yòu huàlóngdiǎnjīng.', vi: 'Thông suốt cả hai ngữ cảnh thì câu dịch vừa dễ cảm vừa đắt giá.' },
        ],
      },
      {
        text: '真是炉火纯青！当下科技逼近奇点，若只追逐算力而轻忽伦理，岂非本末倒置？',
        phonetic: 'Kējì bījìn qídiǎn, ruò zhǐ zhuī suànlì ér qīnghū lúnlǐ, qǐfēi běnmòdàozhì?',
        vi: 'Đúng độ chín muồi bậc thầy! Công nghệ chạm gần điểm kỳ dị, chỉ chạy sức mạnh tính toán mà coi nhẹ đạo đức há chẳng đảo lộn gốc ngọn sao?',
        hints: [
          { text: '诚如您所言，对生命常怀敬畏、守正创新，文明方能生生不息。', phonetic: 'Chéngrú nín suǒyán, cháng huái jìngwèi, wénmíng fāng néng shēngshēngbùxī.', vi: 'Quả đúng vậy, kính sợ sự sống và giữ gốc đổi mới thì văn minh mới trường tồn.' },
          { text: '唯有兼济民生福祉并未雨绸缪，擘画的宏图才能行稳且长久。', phonetic: 'Jiānjì mínshēng bìng wèiyǔchóumóu, hóngtú cái néng chángjiǔ.', vi: 'Vì lợi ích dân sinh và biết lo xa thì đại đồ mới bền vững.' },
        ],
      },
      {
        text: '今天这番对话真是登峰造极！愿您始终宁静致远、豁达从容，行而不辍，未来可期！',
        phonetic: 'Yuàn nín níngjìngzhìyuǎn, huòdá cóngróng, xíng’érbùchuò, wèiláikěqī!',
        vi: 'Cuộc đàm đạo hôm nay thật đạt tới đỉnh cao! Chúc chị luôn tĩnh tại khoáng đạt, bền bước không ngừng, tương lai rực rỡ!',
        hints: [
          { text: '承蒙吉言！我会继续保持返璞归真的定力，从善如流地学习下去。', phonetic: 'Bǎochí fǎnpúguīzhēn de dìnglì, cóngshànrúliú de xuéxí xiàqù.', vi: 'Cảm ơn lời chúc đẹp! Mình sẽ giữ tâm mộc mạc tỉnh táo và tiếp tục học hỏi.' },
          { text: '能与你如此清谈实在幸事，咱们披荆斩棘、继续前行！', phonetic: 'Néng yǔ nǐ qīngtán shízài xìngshì, jìxù qiánxíng!', vi: 'Được trò chuyện sâu sắc thế này thật may mắn, cùng tiến bước nào!' },
        ],
      },
    ],
  },
];

// ==================== 3. RUSSIAN LIVE CALL TOPICS (8 TOPICS) ====================
export const LIVE_CALL_TOPICS_RU = [
  {
    id: 'ru-call-cafe',
    icon: '☕',
    label: 'Quán cà phê Moskva',
    level: 'A1–A2',
    opener: {
      text: 'Привет! Как дела сегодня? Хочешь зайти выпить горячий кофе и немного поболтать?',
      phonetic: 'Privét! Kak delá segódnya? Khóchesh zaytí výpit goryáchiy kófe i nemnógo poboltát?',
      vi: 'Chào bạn! Hôm nay thế nào? Muốn ghé uống cà phê nóng và trò chuyện chút không?',
    },
    bridge: {
      text: 'Давай сменим тему — ты больше любишь кофе или горячий русский чай?',
      phonetic: 'Daváy sménim tému — ty bólshe lyúbish kófe íli goryáchiy rússkiy chay?',
      vi: 'Đổi chủ đề chút nhé — bạn thích cà phê hơn hay trà nóng kiểu Nga hơn?',
    },
    turns: [
      {
        text: 'Отличный выбор! А что ты обычно заказываешь на завтрак?',
        phonetic: 'Otlíchnyy výbor! A chto ty obýchno zakázyvayesh na závtrak?',
        vi: 'Lựa chọn tuyệt vời! Bữa sáng bạn thường gọi món gì?',
        hints: [
          { text: 'Мне, пожалуйста, капучино без сахара и круассан.', phonetic: 'Mne, pozháluysta, kapuchíno bez sákhara i kruassán.', vi: 'Cho tôi một ly cappuccino không đường và bánh sừng bò nhé.' },
          { text: 'Я люблю горячий чай с лимоном и блины.', phonetic: 'Ya lyublyú goryáchiy chay s limónom i bliný.', vi: 'Tôi thích trà nóng chanh và bánh blini.' },
        ],
      },
      {
        text: 'Звучит очень вкусно! У тебя сегодня много работы или спокойный день?',
        phonetic: 'Zvuchít óchen vkúsno! U tebyá segódnya mnógo rabóty íli spokóynyy den?',
        vi: 'Nghe ngon quá! Hôm nay bạn nhiều việc hay một ngày thư thả?',
        hints: [
          { text: 'Сегодня много дел, но настроение отличное!', phonetic: 'Segódnya mnógo del, no nastroyéniye otlíchnoye!', vi: 'Hôm nay nhiều việc nhưng tâm trạng tuyệt lắm!' },
          { text: 'Всё спокойно, у меня есть время попрактиковать русский.', phonetic: 'Vsyo spokóyno, u menyá yest vrémya popraktikovát rússkiy.', vi: 'Mọi thứ thư thả, tôi có thời gian luyện tiếng Nga.' },
        ],
      },
      {
        text: 'Молодец! Твой русский звучит всё увереннее с каждым днём!',
        phonetic: 'Molodéts! Tvoy rússkiy zvuchít vsyo uvérenney s kázhdym dnyom!',
        vi: 'Xuất sắc! Tiếng Nga của bạn nghe ngày càng tự tin hơn mỗi ngày!',
        hints: [
          { text: 'Спасибо большое! Мне очень нравится говорить с тобой.', phonetic: 'Spasíbo bolshóye! Mne óchen nrávitsya govorít s tobóy.', vi: 'Cảm ơn nhiều! Tôi rất thích nói chuyện với bạn.' },
          { text: 'Отлично, давай продолжим на следующую тему!', phonetic: 'Otlíchno, daváy prodólzhim na sléduyushchuyu tému!', vi: 'Tuyệt vời, mình chuyển sang chủ đề tiếp theo nhé!' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-hotel',
    icon: '✈️',
    label: 'Sân bay & Khách sạn',
    level: 'A2–B1',
    opener: {
      text: 'Добро пожаловать в Москву! Как прошёл ваш полёт? Всё хорошо с багажом?',
      phonetic: 'Dobró pozhálovat v Moskvú! Kak proshól vash polyót?',
      vi: 'Chào mừng đến Moskva! Chuyến bay của bạn ổn chứ? Hành lý mọi thứ đều tốt chứ?',
    },
    bridge: {
      text: 'Представим, что ты прилетаешь в аэропорт! Как спросишь дорогу до центра города?',
      phonetic: 'Kak sprósish dorógu do tséntra góroda?',
      vi: 'Giả sử bạn vừa hạ cánh ở sân bay! Bạn sẽ hỏi đường về trung tâm thành phố thế nào?',
    },
    turns: [
      {
        text: 'Прямо и направо — там остановка аэроэкспресса. Вы бронировали отель в центре?',
        phonetic: 'Vy bronírovali otél v tséntre?',
        vi: 'Đi thẳng rẽ phải là bến tàu nhanh. Bạn đặt khách sạn ở trung tâm rồi chứ?',
        hints: [
          { text: 'Да, я забронировал номер на три ночи недалеко от Красной площади.', phonetic: 'Da, ya zabroníroval nómer na tri nóchi.', vi: 'Vâng, tôi đã đặt phòng 3 đêm gần Quảng trường Đỏ.' },
          { text: 'Подскажите, пожалуйста, где можно вызвать такси?', phonetic: 'Podskazhíte, pozháluysta, gde mózhno výzvat taksí?', vi: 'Làm ơn chỉ giúp tôi chỗ gọi taxi được không?' },
        ],
      },
      {
        text: 'Конечно! При заезде в отель вы хотите номер повыше с тихим видом?',
        phonetic: 'Vy khotíte nómer povýshe s tíkhim vídom?',
        vi: 'Tất nhiên! Khi nhận phòng khách sạn bạn muốn phòng tầng cao yên tĩnh chứ?',
        hints: [
          { text: 'Да, можно, пожалуйста, тихий номер на верхнем этаже?', phonetic: 'Da, mózhno tíkhii nómer na vérkhnem etazhé?', vi: 'Vâng, cho tôi phòng yên tĩnh tầng trên được không?' },
          { text: 'Спасибо! Во сколько у вас начинается завтрак?', phonetic: 'Spasíbo! Vo skólko u vas nachináyetsya závtrak?', vi: 'Cảm ơn! Bữa sáng bên bạn bắt đầu lúc mấy giờ?' },
        ],
      },
      {
        text: 'Отлично, всё понятно и очень вежливо! Хорошего отдыха в России!',
        phonetic: 'Khoróshego ótdykha v Rossíi!',
        vi: 'Rất rõ ràng và lịch sự! Chúc bạn có chuyến đi Nga thật tuyệt!',
        hints: [
          { text: 'Большое спасибо! Я очень рад приехать сюда.', phonetic: 'Bolshóye spasíbo! Ya óchen rad priyékhat syudá.', vi: 'Cảm ơn rất nhiều! Tôi rất vui khi đến đây.' },
          { text: 'Спасибо, идём дальше!', phonetic: 'Spasíbo, idyóm dálshe!', vi: 'Cảm ơn, mình đi tiếp chủ đề sau nhé!' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-biz',
    icon: '🤝',
    label: 'Gặp đối tác Nga',
    level: 'B1–B2',
    opener: {
      text: 'Здравствуйте! Рад нашему знакомству. Давайте коротко обсудим наш совместный проект.',
      phonetic: 'Zdrávstvuyte! Rad náshemu znakómstvu.',
      vi: 'Xin chào! Rất vui được làm quen. Mình bàn nhanh về dự án hợp tác chung nhé.',
    },
    bridge: {
      text: 'Переходим к деловой встрече! Как ты поприветствуешь партнёра из России?',
      phonetic: 'Kak ty poprivétstvuyesh partnyóra iz Rossíi?',
      vi: 'Chuyển sang cuộc gặp đối tác nhé! Bạn sẽ chào đối tác Nga thế nào?',
    },
    turns: [
      {
        text: 'Прекрасно! Какие главные сроки запуска вы планируете на этот квартал?',
        phonetic: 'Kakíye glávnyye sróki zápuska vy planíruyete?',
        vi: 'Tuyệt vời! Bạn dự kiến các mốc ra mắt chính nào trong quý này?',
        hints: [
          { text: 'Мы планируем начать первый этап уже в следующем месяце.', phonetic: 'My planíruyem nachát pérvyy etáp v sléduyushchem mésyatse.', vi: 'Chúng tôi dự kiến bắt đầu giai đoạn 1 ngay tháng tới.' },
          { text: 'Давайте уточним детали и закрепим план на пятницу.', phonetic: 'Daváyte utochním detáli i zakrepím plan na pyátnitsu.', vi: 'Mình làm rõ chi tiết và chốt kế hoạch vào thứ Sáu nhé.' },
        ],
      },
      {
        text: 'Договорились! Я отправлю вам обновлённое предложение сегодня вечером.',
        phonetic: 'Ya otprávlyu vam predlozhéniye segódnya vécherom.',
        vi: 'Nhất trí nhé! Tối nay tôi gửi bản đề xuất cập nhật cho bạn.',
        hints: [
          { text: 'Спасибо, мы обязательно посмотрим и дадим обратную связь.', phonetic: 'Spasíbo, my obyazátelno posmótrim i dadím obrátnuyu svyaz.', vi: 'Cảm ơn, tụi tôi chắc chắn sẽ xem và phản hồi ngay.' },
          { text: 'Отлично, буду ждать ваше письмо!', phonetic: 'Otlíchno, búdu zhdat váshe pismó!', vi: 'Tuyệt vời, tôi sẽ chờ email của bạn!' },
        ],
      },
      {
        text: 'Очень приятно работать с таким чётким подходом! До связи!',
        phonetic: 'Óchen priyátno rabótat s takím chyótkim podkhódom!',
        vi: 'Rất vui khi làm việc với phong cách rõ ràng như vậy! Hẹn sớm liên lạc lại!',
        hints: [
          { text: 'Взаимно! Спасибо за продуктивный разговор.', phonetic: 'Vzaímno! Spasíbo za produktívnyy razgovór.', vi: 'Tôi cũng vậy! Cảm ơn cuộc trao đổi hiệu quả nhé.' },
          { text: 'До скорой встречи! Всего доброго!', phonetic: 'Do skóroy vstréchi! Vsegó dóbrogo!', vi: 'Hẹn sớm gặp lại! Chúc mọi điều tốt đẹp!' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-food',
    icon: '🍽️',
    label: 'Ẩm thực Nga',
    level: 'A2',
    opener: {
      text: 'Привет! Ты уже пробовал настоящий русский борщ или пельмени?',
      phonetic: 'Privét! Ty uzhé próboval nastoyáshchiy rússkiy borshch íli pelméni?',
      vi: 'Chào bạn! Bạn đã thử súp củ dền borscht hay bánh pelmeni chuẩn Nga chưa?',
    },
    bridge: {
      text: 'А теперь о еде! Какое блюдо тебе больше всего нравится в холодный день?',
      phonetic: 'Kakóye blyúdo tebe bólshe vsegó nrávitsya?',
      vi: 'Giờ chuyển sang ẩm thực nhé! Ngày trời lạnh bạn thích ăn món gì nhất?',
    },
    turns: [
      {
        text: 'О, это так вкусно! А какое твоё любимое вьетнамское блюдо?',
        phonetic: 'A kakóye tvoyó lyubímoye vyetnámskoye blyúdo?',
        vi: 'Ô ngon lắm luôn! Vậy món Việt Nam yêu thích nhất của bạn là gì?',
        hints: [
          { text: 'Конечно фо бо — это горячий и очень ароматный суп!', phonetic: 'Konéchno fo bo — goryáchiy i aromátnyy sup!', vi: 'Tất nhiên là phở bò — nóng hổi và cực kỳ thơm!' },
          { text: 'Мне очень нравятся свежие спринг-роллы и кофе со льдом.', phonetic: 'Mne óchen nrávyatsya spríng-rólly i kófe so ldom.', vi: 'Tôi rất thích gỏi cuốn tươi và cà phê đá.' },
        ],
      },
      {
        text: 'Я обязательно попробую! Как ты попросишь счёт в ресторане по-русски?',
        phonetic: 'Kak ty poprósish schyot v restoráne?',
        vi: 'Mình nhất định sẽ thử! Bạn gọi tính tiền ở nhà hàng bằng tiếng Nga thế nào?',
        hints: [
          { text: 'Извините, принесите, пожалуйста, счёт!', phonetic: 'Izviníte, prinesíte, pozháluysta, schyot!', vi: 'Xin lỗi, làm ơn mang hóa đơn giúp tôi nhé!' },
          { text: 'Всё было очень вкусно! Можно оплатить картой?', phonetic: 'Vsyo býlo óchen vkúsno! Mózhno oplatít kártoy?', vi: 'Mọi món đều rất ngon! Thanh toán bằng thẻ được không?' },
        ],
      },
      {
        text: 'Супер! Это звучит абсолютно естественно.',
        phonetic: 'Súper! Éto zvuchít absolyútno yestéstvenno.',
        vi: 'Siêu chuẩn! Nghe hoàn toàn tự nhiên như người bản xứ.',
        hints: [
          { text: 'Спасибо! Пойдём к следующей теме.', phonetic: 'Spasíbo! Poydyóm k sléduyushchey téme.', vi: 'Cảm ơn! Mình qua chủ đề tiếp nhé.' },
          { text: 'Отлично, мне нравится учиться так!', phonetic: 'Otlíchno, mne nrávitsya uchítsya tak!', vi: 'Tuyệt vời, mình rất thích cách học này!' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-weekend',
    icon: '🌤️',
    label: 'Cuối tuần & Thời tiết',
    level: 'A1–A2',
    opener: {
      text: 'Какие планы на выходные? Говорят, завтра будет солнечная и тёплая погода!',
      phonetic: 'Kakíye plány na vykhodnýye?',
      vi: 'Cuối tuần bạn có kế hoạch gì? Nghe bảo mai trời nắng ấm đẹp lắm!',
    },
    bridge: {
      text: 'Поговорим о выходных! Ты любишь гулять на улице или отдыхать дома?',
      phonetic: 'Ty lyúbish gulyát na úlitse íli otdykhát dóma?',
      vi: 'Nói chuyện cuối tuần nhé! Bạn thích ra ngoài đi dạo hay ở nhà nghỉ ngơi?',
    },
    turns: [
      {
        text: 'Отличная идея! С кем ты обычно проводишь субботу?',
        phonetic: 'S kem ty obýchno provódish subbótu?',
        vi: 'Ý hay quá! Thứ Bảy bạn thường đi cùng ai?',
        hints: [
          { text: 'Обычно с семьёй — мы вместе обедаем и гуляем в парке.', phonetic: 'Obýchno s semyóy — my vméste obédayem i gulyáyem.', vi: 'Thường cùng gia đình — ăn trưa rồi đi dạo công viên.' },
          { text: 'С друзьями ходим в кино или в уютное кафе.', phonetic: 'S druzyámi khódim v kinó íli v kafé.', vi: 'Đi xem phim hoặc ngồi quán cà phê ấm cúng với bạn bè.' },
        ],
      },
      {
        text: 'Здорово! А какая погода тебе нравится больше — зима со снегом или лето?',
        phonetic: 'Kakáya pogóda tebe nrávitsya bólshe — zimá íli léto?',
        vi: 'Tuyệt ghê! Bạn thích mùa đông có tuyết hay mùa hè hơn?',
        hints: [
          { text: 'Мне очень нравится осень — свежий воздух и золотые листья.', phonetic: 'Mne óchen nrávitsya ósen — svézhiy vózdukh.', vi: 'Tôi rất thích mùa thu — không khí trong lành và lá vàng.' },
          { text: 'Я люблю тёплое лето и путешествия к морю!', phonetic: 'Ya lyublyú tyoploye léto i puteshéstviya k móryu!', vi: 'Tôi thích mùa hè ấm áp và đi du lịch biển!' },
        ],
      },
      {
        text: 'Замечательно! Желаю тебе прекрасных выходных!',
        phonetic: 'Zheláyu tebe prekrásnykh vykhodnýkh!',
        vi: 'Tuyệt vời lắm! Chúc bạn cuối tuần thật vui vẻ!',
        hints: [
          { text: 'Спасибо, тебе тоже отличного отдыха!', phonetic: 'Spasíbo, tebe tózhe otlíchnogo ótdykha!', vi: 'Cảm ơn, bạn cũng nghỉ ngơi thật vui nhé!' },
          { text: 'Спасибо! Поговорим ещё!', phonetic: 'Spasíbo! Pogovorím yeshchyo!', vi: 'Cảm ơn! Nói chuyện tiếp nhé!' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-city',
    icon: '🚕',
    label: 'Dạo phố Moskva',
    level: 'A2',
    opener: {
      text: 'Привет! Сейчас ты гуляешь по Москве. Куда хочешь пойти сначала — на метро или на такси?',
      phonetic: 'Kudá khóchesh poytí snachála — na metró íli na taksí?',
      vi: 'Chào bạn! Giờ bạn đang dạo phố Moskva. Muốn đi tàu điện ngầm hay taxi trước?',
    },
    bridge: {
      text: 'Маленькая прогулка по городу! Как спросить у прохожего, где ближайшая станция метро?',
      phonetic: 'Gde blizháyshaya stántsiya metró?',
      vi: 'Đi dạo quanh phố chút nào! Hỏi người qua đường ga tàu điện ngầm gần nhất thế nào?',
    },
    turns: [
      {
        text: 'Станция совсем рядом, за углом! Ты уже видел красивые станции московского метро?',
        phonetic: 'Stántsiya sovsém ryádom, za uglóm!',
        vi: 'Ga ngay gần góc phố kia thôi! Bạn thấy các nhà ga đẹp ở Moskva chưa?',
        hints: [
          { text: 'Да, это как настоящий музей под землёй!', phonetic: 'Da, éto kak nastoyáshchiy muzéy pod zemlyóy!', vi: 'Rồi, cứ như bảo tàng thật sự dưới lòng đất vậy!' },
          { text: 'Нет ещё, но очень хочу посмотреть сегодня!', phonetic: 'Net yeshchyo, no óchen khochú posmotrét segódnya!', vi: 'Chưa đâu, nhưng rất muốn xem thử hôm nay!' },
        ],
      },
      {
        text: 'Точно! А какое место ты хочешь сфотографировать больше всего?',
        phonetic: 'Kakóye mésto ty khóchesh sfotografírovat?',
        vi: 'Chuẩn luôn! Địa điểm nào bạn muốn chụp ảnh nhất?',
        hints: [
          { text: 'Красную площадь вечером, когда горят огни!', phonetic: 'Krásnuyu plóshchad vécherom, kogdá goryát ogní!', vi: 'Quảng trường Đỏ buổi tối khi ánh đèn rực rỡ!' },
          { text: 'Большой театр и зелёные парки рядом с рекой.', phonetic: 'Bolshóy teátr i zelyónyye párki.', vi: 'Nhà hát Bolshoi và các công viên xanh ven sông.' },
        ],
      },
      {
        text: 'Класс! Уверен, фотографии получатся потрясающими!',
        phonetic: 'Fotográfii polúchatsya potryasáyushchimi!',
        vi: 'Quá đỉnh! Chắc chắn ảnh sẽ đẹp lung linh luôn!',
        hints: [
          { text: 'Спасибо! Обязательно покажу потом.', phonetic: 'Spasíbo! Obyazátelno pokazhú potóm.', vi: 'Cảm ơn! Nhất định sau sẽ cho bạn xem.' },
          { text: 'Идём дальше, следующая тема!', phonetic: 'Idyóm dálshe, sléduyushchaya téma!', vi: 'Đi tiếp sang chủ đề sau nào!' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-shop',
    icon: '🛍️',
    label: 'Mua sắm & Quà tặng',
    level: 'A2–B1',
    opener: {
      text: 'Ты выбираешь подарок для семьи перед вылетом домой. Что лучше взять — сладости или сувениры?',
      phonetic: 'Chto lúchshe vzyat — sládosti íli suveníry?',
      vi: 'Bạn đang chọn quà cho gia đình trước giờ bay về. Mua bánh kẹo hay đồ lưu niệm hơn?',
    },
    bridge: {
      text: 'Давай зайдём в магазин подарков! Как вежливо спросить цену товара?',
      phonetic: 'Kak vézhlivo sprosít tsénu továra?',
      vi: 'Ghé cửa hàng quà tặng nhé! Hỏi giá món đồ một cách lịch sự thế nào?',
    },
    turns: [
      {
        text: 'Хороший вопрос! Этот набор стоит две тысячи рублей. Хотите посмотреть другой цвет?',
        phonetic: 'Khotíte posmotrét drugóy tsvet?',
        vi: 'Câu hỏi hay đấy! Bộ này giá 2000 rúp. Bạn muốn xem màu khác không?',
        hints: [
          { text: 'Скажите, пожалуйста, есть ли такой же меньшего размера?', phonetic: 'Skazhíte, pozháluysta, yest li takóy zhe?', vi: 'Làm ơn cho hỏi có mẫu tương tự cỡ nhỏ hơn không?' },
          { text: 'Отлично, я возьму этот! Упакуйте красиво, пожалуйста.', phonetic: 'Ya vozmú étot! Upakúyte krasívo.', vi: 'Tuyệt vời, tôi lấy cái này! Gói đẹp giúp tôi nhé.' },
        ],
      },
      {
        text: 'С удовольствием! Вам нужен подарочный пакет?',
        phonetic: 'Vam núzhen podárochnyy pakét?',
        vi: 'Rất sẵn lòng! Bạn có cần túi đựng quà không?',
        hints: [
          { text: 'Да, пожалуйста, это подарок для моей семьи.', phonetic: 'Da, pozháluysta, éto podárok dlya moyéy semyí.', vi: 'Vâng cho tôi xin nhé, đây là quà cho gia đình tôi.' },
          { text: 'Нет, спасибо, у меня есть своя сумка.', phonetic: 'Net, spasíbo, u menyá yest svoyá súmka.', vi: 'Không cảm ơn, tôi có túi sẵn rồi.' },
        ],
      },
      {
        text: 'Вашей семье точно понравится! Приятной покупки!',
        phonetic: 'Váshey semyé tóchno ponrávitsya!',
        vi: 'Gia đình bạn chắc chắn sẽ thích mê! Chúc mua sắm vui vẻ!',
        hints: [
          { text: 'Большое спасибо за помощь!', phonetic: 'Bolshóye spasíbo za pómoshch!', vi: 'Cảm ơn nhiều vì đã giúp đỡ nhé!' },
          { text: 'Отлично! Переходим к следующей теме.', phonetic: 'Perekhódim k sléduyushchey téme.', vi: 'Tuyệt vời! Chuyển sang chủ đề tiếp theo.' },
        ],
      },
    ],
  },
  {
    id: 'ru-call-meeting',
    icon: '💼',
    label: 'Họp Online Tiếng Nga',
    level: 'B1–B2',
    opener: {
      text: 'Всем привет! Меня хорошо слышно и видно? Давайте начнём наш короткий созвон.',
      phonetic: 'Vsem privét! Menyá khoroshó slýshno i vídno?',
      vi: 'Chào cả nhà! Nghe và thấy tôi rõ không? Bắt đầu cuộc họp ngắn nhé.',
    },
    bridge: {
      text: 'Финальный рабочий раунд! Начинается онлайн-встреча — как проверишь звук?',
      phonetic: 'Nachináyetsya onláyn-vstrécha — kak provérish zvuk?',
      vi: 'Vòng công việc cuối nhé! Bắt đầu họp online — bạn kiểm tra âm thanh thế nào?',
    },
    turns: [
      {
        text: 'Да, слышно идеально! Вы уже получили презентацию по почте?',
        phonetic: 'Vy uzhé poluchíli prezentátsiyu po póchte?',
        vi: 'Có, nghe rõ hoàn hảo! Bạn nhận được slide qua email chưa?',
        hints: [
          { text: 'Да, всё получил! Давайте обсудим главные пункты.', phonetic: 'Da, vsyo poluchíl! Daváyte obsúdim glávnyye púnkty.', vi: 'Rồi, tôi nhận đủ! Mình bàn các điểm chính nhé.' },
          { text: 'Извините, я на секунду потерял звук. Можете повторить?', phonetic: 'Mózhete povtorít?', vi: 'Xin lỗi mạng hơi chập chờn 1 giây. Nhắc lại giúp tôi được không?' },
        ],
      },
      {
        text: 'Конечно! Давайте подведём итог и распределим задачи до понедельника.',
        phonetic: 'Daváyte podvedyóm itóg i raspredelím zadáchi.',
        vi: 'Tất nhiên! Mình tổng kết và phân công việc trước thứ Hai nhé.',
        hints: [
          { text: 'Я возьму на себя первую часть и отправлю отчёт в пятницу.', phonetic: 'Ya vozmú na sebyá pérvuyu chast.', vi: 'Tôi nhận phần đầu và sẽ gửi báo cáo thứ Sáu.' },
          { text: 'Договорились! Я запишу всё и отправлю всем резюме.', phonetic: 'Ya zapishú vsyo i otprávlyu rezyumé.', vi: 'Chốt nhé! Tôi ghi lại và gửi tóm tắt cho mọi người.' },
        ],
      },
      {
        text: 'Браво! Вы отлично держите ритм делового общения на русском!',
        phonetic: 'Vy otlíchno dérzhite ritm delovógo obshchéniya!',
        vi: 'Hoan hô! Bạn giữ nhịp giao tiếp công sở tiếng Nga cực kỳ xuất sắc!',
        hints: [
          { text: 'Спасибо! Было очень интересно и полезно!', phonetic: 'Spasíbo! Býlo óchen interésno i polézno!', vi: 'Cảm ơn! Rất thú vị và hữu ích luôn!' },
          { text: 'Давай продолжим практиковать каждый день!', phonetic: 'Daváy prodólzhim praktikovát kázhdyy den!', vi: 'Tiếp tục luyện đều mỗi ngày nhé!' },
        ],
      },
    ],
  },
];

LIVE_CALL_TOPICS_EN.push(...LIVE_CALL_TOPICS_EN_EXTRA);
LIVE_CALL_TOPICS_ZH.push(...LIVE_CALL_TOPICS_ZH_EXTRA);

// ==================== 4. EXPORTED ROTATION & AUDIO PACK HELPERS ====================
function getRawTopicsByLang(lang = 'en') {
  if (lang === 'zh') return LIVE_CALL_TOPICS_ZH;
  if (lang === 'ru') return LIVE_CALL_TOPICS_RU;
  return LIVE_CALL_TOPICS_EN;
}

export function getDailyCallTopics(lang = 'en', nowMs = Date.now()) {
  const list = getRawTopicsByLang(lang);
  if (!list.length) return [];
  const offset = ((getVnDayNumber(nowMs) % list.length) + list.length) % list.length;
  return [...list.slice(offset), ...list.slice(0, offset)];
}

export function getAllLiveCallStudioSentences(lang = 'en') {
  const list = getRawTopicsByLang(lang);
  const out = [];
  for (const t of list) {
    if (t.opener?.text) out.push(t.opener.text);
    if (t.bridge?.text) out.push(t.bridge.text);
    for (const turn of t.turns || []) {
      if (turn?.text) out.push(turn.text);
      for (const h of turn?.hints || []) {
        if (h?.text) out.push(h.text);
      }
    }
  }
  return out;
}
