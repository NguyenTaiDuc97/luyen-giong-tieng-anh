// USpeak Daily — Kịch bản luyện giao tiếp thực tế với Coach Emma (Giọng Mỹ) + Chế độ Nói chuyện tự do mỗi ngày

export const CONVERSATION_SCENARIOS = [
  {
    id: 'daily-freetalk',
    mode: 'freetalk',
    badge: 'Luyện mỗi ngày',
    title: 'Trò chuyện tự do với Coach Emma',
    subtitle: 'Nói chuyện tự nhiên về ngày hôm nay, công việc, kế hoạch & được sửa câu chuẩn Mỹ',
    level: 'Mọi trình độ',
    duration: '5–10 phút',
    opening: {
      coach: 'Hey there! Welcome back to your daily English chat. How has your day been going so far?',
      vi: 'Chào anh! Mừng anh quay lại buổi trò chuyện tiếng Anh hôm nay. Từ sáng đến giờ ngày của anh thế nào rồi?',
      hints: [
        { level: 'Cơ bản', text: 'My day is going well, thanks! I am pretty busy with EV sales today.' },
        { level: 'Tự nhiên', text: 'Pretty good so far! Had a busy morning managing our showroom team and reviewing KPIs.' },
        { level: 'Chuẩn Mỹ', text: 'It has been a productive day so far. Just wrapped up a quarterly strategy meeting with our dealers.' },
      ],
    },
  },
  {
    id: 'ev-director-meeting',
    mode: 'roleplay',
    badge: '⚡ Giám đốc EV',
    title: 'Họp Ban Giám đốc — Báo cáo Kinh doanh Xe điện',
    subtitle: 'Báo cáo doanh thu quý, thị phần xe điện, tỷ lệ chốt showroom & kế hoạch mở rộng đại lý',
    level: 'Quản lý / Giám đốc',
    duration: '4 phút',
    turns: [
      {
        coach: 'Good morning Director! Thanks for leading today\'s quarterly review. How are our electric vehicle sales trending this quarter?',
        vi: 'Chào buổi sáng Giám đốc! Cảm ơn anh chủ trì buổi họp quý hôm nay. Doanh số xe điện quý này đang tiến triển thế nào ạ?',
        hints: [
          { level: 'Cơ bản', text: 'Our electric vehicle sales are growing well and beating our target.' },
          { level: 'Tự nhiên', text: 'Our quarterly revenue is ahead of forecast, and our EV market share grew steadily.' },
          { level: 'Chuẩn Mỹ', text: 'We are having a strong quarter — revenue is up fifteen percent and showroom conversion hit a new record.' },
        ],
        upgradeTip: 'Nhớ phát âm "vehicle" là /ˈviː.ə.kəl/ (chữ H câm) và nhấn rõ âm đầu ở "revenue" (/ˈrev.ə.nuː/).',
      },
      {
        coach: 'That is awesome momentum! What has been the biggest driver behind that higher conversion rate?',
        vi: 'Đà tăng trưởng tuyệt vời! Động lực lớn nhất giúp tỷ lệ chốt đơn tăng cao là gì ạ?',
        hints: [
          { level: 'Cơ bản', text: 'More customers joined our test drive events at the showroom.' },
          { level: 'Tự nhiên', text: 'Hands-on test drives, shorter delivery lead time, and strong after-sales service.' },
          { level: 'Chuẩn Mỹ', text: 'Combining weekend test-drive campaigns with our gas-to-EV trade-in incentives really accelerated closings.' },
        ],
        upgradeTip: 'Dùng "accelerated closings" hoặc "boosted conversion" nghe cực kỳ bản lĩnh cấp Giám đốc!',
      },
      {
        coach: 'Love that execution! Where should we allocate next quarter\'s budget to keep growing market share?',
        vi: 'Thực thi xuất sắc! Quý tới chúng ta nên phân bổ ngân sách vào đâu để tiếp tục mở rộng thị phần ạ?',
        hints: [
          { level: 'Cơ bản', text: 'We should invest more budget in new dealerships and fleet sales.' },
          { level: 'Tự nhiên', text: 'I recommend prioritizing corporate fleet sales and expanding our dealership network.' },
          { level: 'Chuẩn Mỹ', text: 'From my perspective, doubling down on fleet partnerships and fast-charging visibility will deliver the highest ROI.' },
        ],
        upgradeTip: '"Doubling down on..." (tập trung mạnh nguồn lực vào...) là cụm từ lãnh đạo Mỹ cực hay dùng.',
      },
    ],
  },
  {
    id: 'ev-partner-pitch',
    mode: 'roleplay',
    badge: '⚡ Đối tác & Fleet',
    title: 'Đàm phán Bán Lô xe điện (Fleet) & Đại lý',
    subtitle: 'Thuyết phục đối tác doanh nghiệp về chi phí vận hành TCO, sạc nhanh, bảo hành pin & gói tài chính',
    level: 'Quản lý / B2B',
    duration: '4 phút',
    turns: [
      {
        coach: 'Thanks for coming in! We operate a fleet of sixty vehicles and we are considering going electric. Why should we partner with your brand?',
        vi: 'Cảm ơn anh đã tới! Bên tôi vận hành đội xe 60 chiếc và đang cân nhắc chuyển sang xe điện. Vì sao chúng tôi nên hợp tác với thương hiệu của anh?',
        hints: [
          { level: 'Cơ bản', text: 'Our electric vehicles save fuel costs and have a long battery warranty.' },
          { level: 'Tự nhiên', text: 'Our EVs cut total cost of ownership significantly and come with nationwide fast charging.' },
          { level: 'Chuẩn Mỹ', text: 'We deliver the lowest total cost of ownership in the segment, backed by a ten-year battery warranty and dedicated fleet support.' },
        ],
        upgradeTip: 'Nhấn rõ 3 từ khóa vàng B2B: "total cost of ownership", "battery warranty", và "fast charging".',
      },
      {
        coach: 'Lowering operating costs definitely gets our attention! How fast can you deliver fifty units and what financing options are available?',
        vi: 'Giảm chi phí vận hành chắc chắn khiến chúng tôi rất quan tâm! Bên anh giao 50 xe nhanh cỡ nào và có gói tài chính nào không?',
        hints: [
          { level: 'Cơ bản', text: 'We have strong inventory and can offer flexible financing for your company.' },
          { level: 'Tự nhiên', text: 'Our inventory allows fast delivery lead time, plus we offer special fleet incentives and low-interest financing.' },
          { level: 'Chuẩn Mỹ', text: 'We can phase delivery within three weeks, and our partner banks provide tailored corporate financing to protect your cash flow.' },
        ],
        upgradeTip: 'Phát âm "inventory" đủ 4 nhịp chuẩn Mỹ: /ˈɪn.vən.tɔːr.i/.',
      },
      {
        coach: 'That sounds like a solid win-win proposal! Let\'s set up a pilot test drive for our management team next week.',
        vi: 'Nghe giống một đề xuất đôi bên cùng có lợi rất chắc chắn! Tuần tới mình sắp xếp buổi lái thử cho ban quản lý bên tôi nhé.',
        hints: [
          { level: 'Cơ bản', text: 'Sounds great! I will send you the schedule today.' },
          { level: 'Tự nhiên', text: 'Awesome! I will coordinate with our flagship showroom and send over the fleet proposal this afternoon.' },
          { level: 'Chuẩn Mỹ', text: 'Deal! I will personally oversee the VIP test drive and align all key stakeholders before Tuesday.' },
        ],
        upgradeTip: '"I will personally oversee..." thể hiện sự cam kết và đẳng cấp của một người quản lý.',
      },
    ],
  },
  {
    id: 'ev-showroom-vip',
    mode: 'roleplay',
    badge: '⚡ Showroom VIP',
    title: 'Đón tiếp & Tư vấn Khách VIP tại Showroom Xe điện',
    subtitle: 'Giới thiệu xe, giải đáp nỗi lo pin & trạm sạc, mời lái thử và chốt ưu đãi thu cũ đổi mới',
    level: 'Cơ bản – Quản lý',
    duration: '3 phút',
    turns: [
      {
        coach: 'Hi there! I\'m thinking about replacing my gas SUV with an electric vehicle, but I\'m a little worried about charging on road trips.',
        vi: 'Chào anh! Tôi đang tính đổi chiếc SUV máy xăng sang xe điện, nhưng hơi lo chuyện sạc pin khi đi đường dài.',
        hints: [
          { level: 'Cơ bản', text: 'No worries! We have many fast charging stations across the country.' },
          { level: 'Tự nhiên', text: 'That is a super common question! Our nationwide fast-charging network lets you charge in under thirty minutes.' },
          { level: 'Chuẩn Mỹ', text: 'I totally hear you! With over four hundred kilometers of battery range and fast charging stations everywhere, road trips are effortless.' },
        ],
        upgradeTip: 'Mở đầu bằng sự đồng cảm "That\'s a super common question!" hoặc "I totally hear you!" tạo niềm tin cực cao.',
      },
      {
        coach: 'Oh, under thirty minutes is way faster than I expected! What about battery warranty and trade-in for my current car?',
        vi: 'Ồ dưới 30 phút thì nhanh hơn tôi tưởng nhiều! Còn bảo hành pin và thu cũ đổi mới xe hiện tại của tôi thì sao?',
        hints: [
          { level: 'Cơ bản', text: 'We offer a ten-year battery warranty and a great trade-in program.' },
          { level: 'Tự nhiên', text: 'You get a long battery warranty, fast after-sales service, and an instant trade-in incentive.' },
          { level: 'Chuẩn Mỹ', text: 'We back the battery with a ten-year warranty and offer an attractive gas-to-EV trade-in bonus right at our showroom.' },
        ],
        upgradeTip: 'Chú ý nối âm mượt "trade-in" (/ˈtreɪd.ɪn/) và Flap-T ở "battery" (/ˈbæt̬.ɚ.i/).',
      },
      {
        coach: 'Sounds impressive! Can I take this model out for a quick test drive today?',
        vi: 'Nghe ấn tượng quá! Hôm nay tôi có thể lái thử nhanh mẫu này luôn không?',
        hints: [
          { level: 'Cơ bản', text: 'Of course! Let me prepare the car right now.' },
          { level: 'Tự nhiên', text: 'Absolutely! Let me walk you through the smart infotainment screen and get you on the road in five minutes.' },
          { level: 'Chuẩn Mỹ', text: 'I would love to set that up right now — once you feel the quiet acceleration, you are going to love it!' },
        ],
        upgradeTip: 'Nhấn giọng đầy năng lượng ở "Absolutely!" và "quiet acceleration".',
      },
    ],
  },
  {
    id: 'lunch-with-partner',
    mode: 'roleplay',
    badge: '🍽 Giao tiếp Đối tác',
    title: 'Ăn trưa & Trò chuyện thân mật với Đối tác nước ngoài',
    subtitle: 'Bắt chuyện tự nhiên trên bàn ăn, giới thiệu ẩm thực Việt Nam, chia sẻ góc nhìn thị trường & xây dựng quan hệ',
    level: 'Trung cấp – Giám đốc',
    duration: '4 phút',
    turns: [
      {
        coach: 'Thanks so much for inviting me to lunch! This is my first week in Vietnam — what local dish should I definitely try?',
        vi: 'Cảm ơn anh rất nhiều vì lời mời ăn trưa! Đây là tuần đầu tiên tôi tới Việt Nam — món đặc sản nào tôi nhất định phải thử?',
        hints: [
          { level: 'Cơ bản', text: 'Welcome to Vietnam! You should definitely try pho and Vietnamese iced coffee.' },
          { level: 'Tự nhiên', text: 'So glad you are here! I would definitely recommend bun cha or grilled pork — it is super flavorful.' },
          { level: 'Chuẩn Mỹ', text: 'My pleasure! Let me order a few local favorites for the table so you can sample the best of Vietnamese cuisine.' },
        ],
        upgradeTip: '"My pleasure!" là cách đáp lại lời cảm ơn cực kỳ lịch thiệp và sang trọng kiểu Mỹ.',
      },
      {
        coach: 'That sounds amazing! I also noticed so many electric cars on the streets here — how fast is the EV market growing in Vietnam?',
        vi: 'Nghe tuyệt quá! Tôi cũng để ý ngoài đường có rất nhiều xe điện — thị trường xe điện ở Việt Nam đang tăng trưởng nhanh cỡ nào?',
        hints: [
          { level: 'Cơ bản', text: 'It is growing very fast because people love saving money on fuel.' },
          { level: 'Tự nhiên', text: 'It is taking off quickly! Charging stations are everywhere now, so drivers feel very confident switching.' },
          { level: 'Chuẩn Mỹ', text: 'Adoption has been incredible — between lower operating costs, fast charging, and zero emissions, momentum is unstoppable.' },
        ],
        upgradeTip: 'Dùng "It\'s taking off quickly!" (đang cất cánh nhanh chóng) thay cho "growing very fast" nghe rất bản xứ!',
      },
      {
        coach: 'I can really feel the energy here! Outside of work, what do you like to do on weekends to relax?',
        vi: 'Tôi thực sự cảm nhận được sức sống ở đây! Ngoài công việc, cuối tuần anh thích làm gì để thư giãn?',
        hints: [
          { level: 'Cơ bản', text: 'On weekends I spend time with my family and play sports.' },
          { level: 'Tự nhiên', text: 'I usually work out, grab coffee with friends, and spend quality time with my family.' },
          { level: 'Chuẩn Mỹ', text: 'I love unwinding with family, staying active, and taking short road trips whenever my schedule opens up.' },
        ],
        upgradeTip: 'Cụm "spend quality time with..." và "whenever my schedule opens up" nghe cực kỳ tự nhiên!',
      },
    ],
  },
  {
    id: 'handling-objections-ev',
    mode: 'roleplay',
    badge: '🛡 Xử lý Tình huống khó',
    title: 'Xử lý Phản đối & Từ chối khéo léo trong Kinh doanh',
    subtitle: 'Bình tĩnh thuyết phục khi khách chê giá cao, lo giao xe chậm hoặc yêu cầu chiết khấu sâu',
    level: 'Quản lý / Chốt Deal',
    duration: '4 phút',
    turns: [
      {
        coach: 'Honestly, we like your EV model, but the upfront price feels higher than a traditional gas car. Can you give us a bigger discount?',
        vi: 'Thật lòng thì bên tôi thích mẫu xe điện của anh, nhưng giá mua ban đầu có vẻ cao hơn xe xăng. Anh giảm giá sâu hơn được không?',
        hints: [
          { level: 'Cơ bản', text: 'I understand, but you will save a lot of money on fuel and maintenance.' },
          { level: 'Tự nhiên', text: 'I totally hear you on the upfront price. When you factor in fuel and maintenance savings, it actually costs less over three years.' },
          { level: 'Chuẩn Mỹ', text: 'Fair point! Rather than cutting corners on quality, let me walk you through the total cost of ownership — you break even in under two years.' },
        ],
        upgradeTip: 'Mở đầu bằng "I totally hear you..." hoặc "Fair point!" rồi mới phản biện giúp khách cảm thấy được tôn trọng.',
      },
      {
        coach: 'That makes sense on long-term savings. Still, my boss needs the first twenty cars delivered within two weeks — can you guarantee that?',
        vi: 'Về tiết kiệm dài hạn thì hợp lý đấy. Nhưng sếp tôi cần giao 20 xe đầu tiên trong vòng 2 tuần — anh có cam kết được không?',
        hints: [
          { level: 'Cơ bản', text: 'Let me check our inventory and confirm the exact date with you today.' },
          { level: 'Tự nhiên', text: 'I want to be completely transparent — we can deliver ten cars next week and the remaining ten right after.' },
          { level: 'Chuẩn Mỹ', text: 'Here is what I can guarantee: we can prioritize your first batch immediately from showroom inventory and lock in a firm schedule today.' },
        ],
        upgradeTip: '"I want to be completely transparent..." và "Here is what I can guarantee..." thể hiện sự uy tín của người lãnh đạo.',
      },
      {
        coach: 'I appreciate your honesty and quick thinking! Send me the updated timeline and financing breakdown today, and let\'s move forward.',
        vi: 'Tôi rất trân trọng sự thẳng thắn và nhạy bén của anh! Gửi tôi lịch giao xe và bảng tài chính hôm nay để mình tiến hành nhé.',
        hints: [
          { level: 'Cơ bản', text: 'Thank you! I will email you everything this afternoon.' },
          { level: 'Tự nhiên', text: 'Appreciate your trust! You will have the full breakdown in your inbox before five o\'clock.' },
          { level: 'Chuẩn Mỹ', text: 'Deal! I will send the finalized proposal by four today and stay on top of every step until handover.' },
        ],
        upgradeTip: '"Stay on top of every step" (theo sát mọi khâu) tạo cảm giác an tâm tuyệt đối cho đối tác.',
      },
    ],
  },
  {
    id: 'coffee-shop',
    mode: 'roleplay',
    badge: 'Đời sống',
    title: 'Gọi cà phê ở Seattle',
    subtitle: 'Luyện gọi đồ uống, chọn sữa, cỡ ly & thanh toán tự nhiên như dân Mỹ',
    level: 'Cơ bản – Trung cấp',
    duration: '3 phút',
    turns: [
      {
        coach: 'Hey, welcome to Pike Coffee! What can I get started for you this morning?',
        vi: 'Chào anh, mừng đến Pike Coffee! Sáng nay anh muốn gọi đồ uống gì ạ?',
        hints: [
          { level: 'Cơ bản', text: 'Hi, can I get an iced latte please?' },
          { level: 'Tự nhiên', text: 'Hey! Could I get a medium iced latte with oat milk, please?' },
          { level: 'Chuẩn Mỹ', text: 'Morning! I would love a medium iced Americano with just a splash of cream.' },
        ],
        upgradeTip: 'Người Mỹ rất thích cụm "Could I get a..." hoặc "I\'d love a..." — nghe thân thiện hơn nhiều so với "I want".',
      },
      {
        coach: 'Awesome choice! Would you like that for here or to go, and any pastries on the side?',
        vi: 'Lựa chọn tuyệt vời! Anh dùng tại quán hay mang đi, có muốn thêm bánh ngọt không ạ?',
        hints: [
          { level: 'Cơ bản', text: 'To go, please. No pastry today.' },
          { level: 'Tự nhiên', text: 'I will take it to go, please. Just the drink today.' },
          { level: 'Chuẩn Mỹ', text: 'To go, please — and actually, let me grab a warm croissant too.' },
        ],
        upgradeTip: 'Nhớ nối âm nhẹ "to go" (/tə ɡoʊ/) và nhấn rõ từ "warm croissant" hoặc "just the drink".',
      },
      {
        coach: 'You got it! Your total comes to six fifty. How would you like to pay?',
        vi: 'Có ngay ạ! Tổng của anh hết 6 đô 50. Anh muốn thanh toán bằng gì ạ?',
        hints: [
          { level: 'Cơ bản', text: 'By card, please.' },
          { level: 'Tự nhiên', text: 'I will pay by card, and could I get a receipt please?' },
          { level: 'Chuẩn Mỹ', text: 'I will tap my card right here. No receipt needed, thanks!' },
        ],
        upgradeTip: 'Phát âm "receipt" là /rɪˈsiːt/ (chữ P hoàn toàn câm!).',
      },
      {
        coach: 'All set! Your drink will be right up at the end of the counter. Have an awesome day!',
        vi: 'Xong rồi ạ! Đồ uống của anh sẽ ra ngay cuối quầy. Chúc anh một ngày tuyệt vời!',
        hints: [
          { level: 'Cơ bản', text: 'Thank you! Have a great day.' },
          { level: 'Tự nhiên', text: 'Thanks so much! You have a great one too.' },
          { level: 'Chuẩn Mỹ', text: 'Appreciate it! Have a wonderful rest of your day.' },
        ],
        upgradeTip: '"You have a great one too!" là câu đáp lễ cực kỳ bản xứ tại Mỹ.',
      },
    ],
  },
  {
    id: 'standup-meeting',
    mode: 'roleplay',
    badge: 'Công sở',
    title: 'Họp Daily Stand-up 15 phút',
    subtitle: 'Báo cáo việc đã làm, ưu tiên hôm nay và trao đổi tiến độ với team quốc tế',
    level: 'Trung cấp',
    duration: '4 phút',
    turns: [
      {
        coach: 'Good morning everyone! Let\'s kick things off. Could you share what you worked on yesterday?',
        vi: 'Chào buổi sáng mọi người! Mình bắt đầu nhé. Anh chia sẻ giúp hôm qua đã làm những gì nhé?',
        hints: [
          { level: 'Cơ bản', text: 'Yesterday I finished the weekly report and sent it to the team.' },
          { level: 'Tự nhiên', text: 'Yesterday I wrapped up the market analysis and shared the updated deck.' },
          { level: 'Chuẩn Mỹ', text: 'Sure thing! Yesterday I wrapped up the review process and aligned with the operations team.' },
        ],
        upgradeTip: 'Dùng "wrapped up" (hoàn tất) thay vì lúc nào cũng dùng "finished" nghe chuyên nghiệp hơn hẳn.',
      },
      {
        coach: 'Nice progress! What is your top priority for today?',
        vi: 'Tiến độ tốt đấy! Ưu tiên hàng đầu hôm nay của anh là gì?',
        hints: [
          { level: 'Cơ bản', text: 'Today I will focus on the client presentation.' },
          { level: 'Tự nhiên', text: 'My top priority today is finalizing the budget and following up with partners.' },
          { level: 'Chuẩn Mỹ', text: 'Today I am focusing on testing the new workflow so we stay on track for Friday.' },
        ],
        upgradeTip: 'Phát âm "priority" chuẩn Mỹ với Flap-T: /praɪˈɔːr.ə.t̬i/.',
      },
      {
        coach: 'Sounds super clear. Are there any blockers or anything the team can help you with?',
        vi: 'Nghe rất rõ ràng. Có vướng mắc nào hay việc gì team hỗ trợ được cho anh không?',
        hints: [
          { level: 'Cơ bản', text: 'No blockers right now, everything is fine.' },
          { level: 'Tự nhiên', text: 'No major blockers on my end. I just need a quick approval by noon.' },
          { level: 'Chuẩn Mỹ', text: 'All clear on my end! I will ping you if anything unexpected comes up.' },
        ],
        upgradeTip: '"On my end" (về phía tôi) là cụm cực kỳ phổ biến trong họp online với người Mỹ.',
      },
      {
        coach: 'Awesome, thanks for the crisp update! Let\'s catch up again tomorrow morning.',
        vi: 'Tuyệt vời, cảm ơn bản cập nhật gọn gàng của anh! Hẹn gặp lại sáng mai nhé.',
        hints: [
          { level: 'Cơ bản', text: 'Thanks everyone, see you tomorrow!' },
          { level: 'Tự nhiên', text: 'Sounds good! Have a productive day everyone.' },
          { level: 'Chuẩn Mỹ', text: 'Appreciate it team! Catch you all tomorrow morning.' },
        ],
        upgradeTip: '"Have a productive day" rất được ưa chuộng ở môi trường công sở Mỹ.',
      },
    ],
  },
  {
    id: 'job-interview',
    mode: 'roleplay',
    badge: 'Sự nghiệp',
    title: 'Phỏng vấn Quản lý & Chuyên gia',
    subtitle: 'Giới thiệu kinh nghiệm, chia sẻ thành tựu và đặt câu hỏi thông minh cho nhà tuyển dụng',
    level: 'Trung – Cao cấp',
    duration: '5 phút',
    turns: [
      {
        coach: 'Thanks for joining us today! To start off, could you walk me through your background?',
        vi: 'Cảm ơn anh đã tham gia hôm nay! Mở đầu, anh có thể chia sẻ khái quát về kinh nghiệm của mình không?',
        hints: [
          { level: 'Cơ bản', text: 'Sure, I have several years of experience in operations and project management.' },
          { level: 'Tự nhiên', text: 'Thanks for having me! My background is in operations, data analysis, and process improvement.' },
          { level: 'Chuẩn Mỹ', text: 'Happy to be here! I specialize in streamlining workflows and building practical tools that drive real impact.' },
        ],
        upgradeTip: 'Mở đầu bằng "Thanks for having me!" tạo thiện cảm cực tốt trong phỏng vấn kiểu Mỹ.',
      },
      {
        coach: 'That is a strong background! Can you share a recent accomplishment you are proud of?',
        vi: 'Nền tảng rất ấn tượng! Anh có thể kể một thành tựu gần đây mà anh tự hào không?',
        hints: [
          { level: 'Cơ bản', text: 'I built an internal tool that saved our team a lot of time.' },
          { level: 'Tự nhiên', text: 'I took the initiative to automate our daily review process, cutting manual work in half.' },
          { level: 'Chuẩn Mỹ', text: 'One highlight was launching a market tracking system that gave leadership real-time insights every morning.' },
        ],
        upgradeTip: 'Chú ý bật rõ âm cuối của động từ quá khứ: built, saved, launched, delivered.',
      },
      {
        coach: 'Love that ownership mindset! Before we wrap up, what questions do you have for me?',
        vi: 'Rất thích tinh thần làm chủ đó! Trước khi kết thúc, anh có câu hỏi nào dành cho tôi không?',
        hints: [
          { level: 'Cơ bản', text: 'What does success look like in the first ninety days?' },
          { level: 'Tự nhiên', text: 'What is the biggest priority for the team over the next six months?' },
          { level: 'Chuẩn Mỹ', text: 'How does the team measure impact, and what qualities help people thrive here?' },
        ],
        upgradeTip: 'Nhấn cao ở từ khóa "success", "ninety days", "priority" để thể hiện sự sắc bén.',
      },
    ],
  },
  {
    id: 'hotel-checkin',
    mode: 'roleplay',
    badge: 'Du lịch',
    title: 'Nhận phòng Khách sạn tại New York',
    subtitle: 'Check-in, hỏi mật khẩu Wi-Fi, giờ ăn sáng và xin nâng cấp phòng lịch sự',
    level: 'Cơ bản',
    duration: '3 phút',
    turns: [
      {
        coach: 'Good evening and welcome to The Midtown Hotel! Are you checking in today?',
        vi: 'Chào buổi tối và mừng đến khách sạn Midtown! Hôm nay anh làm thủ tục nhận phòng ạ?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, I have a reservation under my name.' },
          { level: 'Tự nhiên', text: 'Hi, yes! I have a reservation for three nights under Duc Nguyen.' },
          { level: 'Chuẩn Mỹ', text: 'Good evening! I am checking in under Nguyen — here is my passport.' },
        ],
        upgradeTip: 'Phát âm "reservation" với âm /z/: /ˌrez.ɚˈveɪ.ʃən/.',
      },
      {
        coach: 'Got it right here! Everything looks set. Do you have any room preferences?',
        vi: 'Tôi thấy đặt phòng rồi ạ! Mọi thứ đã sẵn sàng. Anh có yêu cầu ưu tiên gì về phòng không?',
        hints: [
          { level: 'Cơ bản', text: 'A quiet room on a high floor, please.' },
          { level: 'Tự nhiên', text: 'If possible, I would love a quiet room away from the elevator.' },
          { level: 'Chuẩn Mỹ', text: 'A higher floor with a nice view would be awesome, if you have one available.' },
        ],
        upgradeTip: 'Thêm "if possible" hoặc "if you have one available" giúp câu yêu cầu cực kỳ lịch sự.',
      },
      {
        coach: 'I put you on the twelfth floor with a great city view! Here are your keys. Any questions?',
        vi: 'Tôi xếp anh ở tầng 12 view thành phố cực đẹp! Đây là thẻ phòng. Anh có câu hỏi gì không?',
        hints: [
          { level: 'Cơ bản', text: 'What time is breakfast and what is the Wi-Fi password?' },
          { level: 'Tự nhiên', text: 'Thank you! Could you let me know what time breakfast starts and how to connect to Wi-Fi?' },
          { level: 'Chuẩn Mỹ', text: 'That sounds fantastic! Also, is late check-out an option on Sunday?' },
        ],
        upgradeTip: 'Phát âm "breakfast" là /ˈbrek.fəst/ (không đọc "brếch-phát").',
      },
    ],
  },
  {
    id: 'networking-event',
    mode: 'roleplay',
    badge: 'Kết nối',
    title: 'Giao lưu Sự kiện Công nghệ',
    subtitle: 'Bắt chuyện tự nhiên, giới thiệu dự án của mình và hẹn giữ liên lạc',
    level: 'Trung cấp',
    duration: '4 phút',
    turns: [
      {
        coach: 'Hey! Really great keynote just now, wasn\'t it? What did you think?',
        vi: 'Chào anh! Bài phát biểu chính vừa rồi hay thật nhỉ? Anh thấy sao?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, it was really interesting! I learned a lot.' },
          { level: 'Tự nhiên', text: 'Totally! I thought the part about AI tools was super insightful.' },
          { level: 'Chuẩn Mỹ', text: 'Absolutely! Super practical takeaways — it definitely sparked a few ideas for my work.' },
        ],
        upgradeTip: 'Dùng "Totally!" hoặc "Absolutely!" để đồng tình đầy năng lượng kiểu Mỹ.',
      },
      {
        coach: 'Same here! By the way, I\'m Emma. What kind of projects are you working on these days?',
        vi: 'Tôi cũng vậy! Tiện thể, tôi là Emma. Dạo này anh đang làm những dự án gì thế?',
        hints: [
          { level: 'Cơ bản', text: 'Nice to meet you Emma! I work on business tools and data.' },
          { level: 'Tự nhiên', text: 'Great to meet you! Lately I have been building market analytics and AI assistants.' },
          { level: 'Chuẩn Mỹ', text: 'Pleasure to meet you Emma! I focus on building practical automation tools for daily operations.' },
        ],
        upgradeTip: 'Phát âm "projects" giọng Mỹ với âm /ɑː/: /ˈprɑː.dʒekts/.',
      },
      {
        coach: 'Whoa, that sounds super relevant to my team! Should we stay in touch?',
        vi: 'Ồ nghe rất liên quan đến team tôi luôn! Mình giữ liên lạc nhé?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, let us connect on LinkedIn!' },
          { level: 'Tự nhiên', text: 'Definitely! Let us connect and grab coffee sometime next week.' },
          { level: 'Chuẩn Mỹ', text: 'I would love that! Here is my contact — let us definitely stay in touch.' },
        ],
        upgradeTip: 'Nối mượt "let us" -> "let\'s", "grab a" -> "gra-bə".',
      },
    ],
  },
];

// Smart Free-Talk Daily Coach responder (100% offline/client-side intelligence)
export function generateFreeTalkReply(userText, turnIndex) {
  const lower = (userText || '').toLowerCase();

  // Detect natural US phrasing upgrade suggestions based on common Vietnamese-English patterns
  let upgrade = null;
  if (/\bi am fine\b|\bi'm fine\b/.test(lower)) {
    upgrade = {
      original: 'I am fine',
      better: 'I\'m doing pretty well, thanks!',
      why: 'Người Mỹ ít dùng "I\'m fine" (nghe hơi khách sáo). Dùng "Pretty good" hoặc "Doing well" tự nhiên hơn nhiều.',
    };
  } else if (/\bvery busy\b|\bso busy\b/.test(lower)) {
    upgrade = {
      original: 'very busy',
      better: 'pretty packed / swamped today',
      why: 'Thử nâng cấp bằng "My schedule is pretty packed" — nghe rất chuẩn bản xứ!',
    };
  } else if (/\bi want to\b/.test(lower)) {
    upgrade = {
      original: 'I want to...',
      better: 'I\'m hoping to... / I\'d love to...',
      why: 'Dùng "I\'d love to" hoặc đọc nối "I wanna" giúp câu nghe mềm mại và tự nhiên hơn.',
    };
  } else if (/\bvery good\b|\bvery nice\b/.test(lower)) {
    upgrade = {
      original: 'very good / very nice',
      better: 'awesome / super solid / fantastic',
      why: 'Thay "very good" bằng "awesome" hoặc "solid" giúp vốn từ nghe phong phú chuẩn Mỹ.',
    };
  } else if (/\btired\b|\bexhausted\b/.test(lower)) {
    upgrade = {
      original: 'I am tired',
      better: 'I\'m a bit worn out / ready to recharge',
      why: '"Worn out" hoặc "ready to recharge" là cách diễn đạt rất tự nhiên của người Mỹ.',
    };
  } else if (lower.split(/\s+/).filter(Boolean).length < 5) {
    upgrade = {
      original: 'Câu trả lời hơi ngắn',
      better: 'Thử mở rộng thêm 1 lý do với "because..." hoặc "and..."',
      why: 'Trả lời 1–2 câu đầy đủ giúp luyện hơi thở, nối âm và ngữ điệu hiệu quả gấp đôi!',
    };
  }

  // Context-aware conversational follow-ups
  if (/(\bev\b|\bevs\b|electric|vehicle|battery|charging|showroom|dealer|dealership|fleet|vinfast|\bsuv\b|test drive)/.test(lower)) {
    return {
      coach: 'The EV space is moving so fast right now! How are showroom test drives and customer demand looking for your electric models this week?',
      vi: 'Thị trường xe điện đang phát triển cực nhanh! Tuần này lượng khách lái thử tại showroom và nhu cầu xe điện bên anh thế nào?',
      hints: [
        { level: 'Cơ bản', text: 'Customer demand is very strong and many people want to book a test drive.' },
        { level: 'Tự nhiên', text: 'Showroom traffic is picking up fast, especially for our compact electric SUVs.' },
        { level: 'Chuẩn Mỹ', text: 'Demand has been super solid — fast charging and our long battery warranty are really winning customers over.' },
      ],
      upgrade,
    };
  }

  if (/(director|manager|manage|sales|revenue|target|kpi|budget|strategy|market|share|partner|margin|forecast)/.test(lower)) {
    return {
      coach: 'Spoken like a true Director! Balancing strategy and daily execution is no joke. What is the single biggest KPI or deal your team is focusing on this month?',
      vi: 'Nói chuẩn phong thái Giám đốc luôn! Cân bằng giữa chiến lược và thực thi hằng ngày không hề đơn giản. Chỉ số KPI hay hợp đồng lớn nhất team anh đang tập trung tháng này là gì?',
      hints: [
        { level: 'Cơ bản', text: 'We are focusing on hitting our monthly sales target and growing revenue.' },
        { level: 'Tự nhiên', text: 'Our top priority is boosting showroom conversion rates and closing new corporate fleet deals.' },
        { level: 'Chuẩn Mỹ', text: 'We are focused on accelerating dealership execution and expanding our market share while protecting profit margins.' },
      ],
      upgrade,
    };
  }

  if (/(work|job|meeting|office|project|code|team|busy|boss|client)/.test(lower)) {
    return {
      coach: 'Sounds like work has been keeping you on your toes! What has been the most interesting part of your project lately?',
      vi: 'Nghe có vẻ công việc đang giữ anh bận rộn suốt! Phần thú vị nhất trong dự án gần đây của anh là gì?',
      hints: [
        { level: 'Cơ bản', text: 'I am working on a new tool that helps my team save time.' },
        { level: 'Tự nhiên', text: 'The best part is solving tough problems and seeing fast results.' },
        { level: 'Chuẩn Mỹ', text: 'Honestly, automating our daily workflow has been super rewarding lately.' },
      ],
      upgrade,
    };
  }

  if (/(coffee|food|lunch|dinner|eat|breakfast|drink|restaurant)/.test(lower)) {
    return {
      coach: 'Ooh, now you are making me hungry! Are you more of a coffee person in the morning, and what is your go-to meal?',
      vi: 'Ồ nghe anh nói làm tôi cũng đói theo! Buổi sáng anh hay uống cà phê không, và món ruột của anh là gì?',
      hints: [
        { level: 'Cơ bản', text: 'Yes, I drink coffee every morning and I love Vietnamese food.' },
        { level: 'Tự nhiên', text: 'Definitely a coffee person! I usually grab an iced coffee to kick off my day.' },
        { level: 'Chuẩn Mỹ', text: 'I cannot start my morning without iced coffee. For lunch, my go-to is pho or grilled rice.' },
      ],
      upgrade,
    };
  }

  if (/(tired|sleep|rest|stress|hard|long day|weather|rain|hot)/.test(lower)) {
    return {
      coach: 'I totally hear you! It is so important to take a breather. How do you usually unwind after a long day?',
      vi: 'Tôi hoàn toàn hiểu! Dành chút thời gian nghỉ ngơi rất quan trọng. Anh thường thư giãn thế nào sau một ngày dài?',
      hints: [
        { level: 'Cơ bản', text: 'I like to listen to music and relax at home.' },
        { level: 'Tự nhiên', text: 'I usually work out, take a warm shower, and watch something light.' },
        { level: 'Chuẩn Mỹ', text: 'I love going for an evening walk or practicing ten minutes of English to recharge.' },
      ],
      upgrade,
    };
  }

  if (/(travel|trip|weekend|plan|hobby|gym|sport|run|movie|car|tech|english|learn)/.test(lower)) {
    return {
      coach: 'Love that energy! Having things you look forward to makes every week better. What is one goal you want to hit this month?',
      vi: 'Thích nguồn năng lượng đó quá! Có điều để mong chờ làm tuần nào cũng vui hơn. Một mục tiêu anh muốn đạt được trong tháng này là gì?',
      hints: [
        { level: 'Cơ bản', text: 'My goal is to speak English more fluently every day.' },
        { level: 'Tự nhiên', text: 'I want to stay consistent with my workouts and practice speaking daily.' },
        { level: 'Chuẩn Mỹ', text: 'My biggest goal is to sound much more natural and confident in English conversations.' },
      ],
      upgrade,
    };
  }

  // Rotating engaging daily follow-up prompts
  const followUps = [
    {
      coach: 'Awesome! Thanks for sharing that. By the way, what is one highlight from your week so far?',
      vi: 'Tuyệt vời! Cảm ơn anh đã chia sẻ. Nhân tiện, một điểm nhấn thú vị trong tuần này của anh đến giờ là gì?',
      hints: [
        { level: 'Cơ bản', text: 'The highlight of my week was finishing a big task at work.' },
        { level: 'Tự nhiên', text: 'Definitely starting this daily English speaking habit!' },
        { level: 'Chuẩn Mỹ', text: 'Honestly, making steady progress on my personal projects has been a huge highlight.' },
      ],
    },
    {
      coach: 'That is really cool! If you had a completely free afternoon tomorrow, how would you spend it?',
      vi: 'Hay thật đấy! Nếu ngày mai anh có trọn một buổi chiều hoàn toàn rảnh rỗi, anh sẽ làm gì?',
      hints: [
        { level: 'Cơ bản', text: 'I would grab coffee with friends and relax.' },
        { level: 'Tự nhiên', text: 'I would hit the gym, read a good book, and spend time with family.' },
        { level: 'Chuẩn Mỹ', text: 'I would probably go for a nice drive, grab a great iced latte, and recharge.' },
      ],
    },
    {
      coach: 'Sounds like a solid plan! What is one new English word or expression you want to use in real life this week?',
      vi: 'Nghe kế hoạch chất lượng đấy! Có từ hay cụm tiếng Anh nào anh muốn áp dụng ngay ngoài đời thực tuần này không?',
      hints: [
        { level: 'Cơ bản', text: 'I want to use "I really appreciate it" more often.' },
        { level: 'Tự nhiên', text: 'I am going to try using "on the same page" in my next meeting.' },
        { level: 'Chuẩn Mỹ', text: 'Definitely "sounds good" and "let us walk through this together" at work!' },
      ],
    },
    {
      coach: 'You are doing awesome today! Keep practicing out loud — your American rhythm is getting smoother every turn. Anything else on your mind today?',
      vi: 'Hôm nay anh nói tuyệt lắm! Cứ tiếp tục nói thành tiếng nhé — nhịp giọng Mỹ của anh mượt hơn qua từng lượt. Hôm nay anh còn muốn chia sẻ thêm gì không?',
      hints: [
        { level: 'Cơ bản', text: 'Thank you Coach! I feel more confident speaking today.' },
        { level: 'Tự nhiên', text: 'Appreciate the practice! See you again tomorrow for another session.' },
        { level: 'Chuẩn Mỹ', text: 'Thanks Emma! This daily chat really helps me think directly in English.' },
      ],
    },
  ];

  const picked = followUps[turnIndex % followUps.length];
  return { ...picked, upgrade };
}

// ==================== PHẢN XẠ NÓI NHANH 5 GIÂY (SPEAKING REFLEX GYM) ====================
// Luyện phản xạ bật ra câu tiếng Anh ngay lập tức theo tình huống thực tế — không dịch trong đầu!
export const SPEAKING_REFLEX_PROMPTS = [
  // Pack 1: Quản lý & Kinh doanh Xe điện (EV Executive)
  {
    id: 'rx-ev-1',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & Xe điện',
    situationVi: 'Khách hàng Mỹ hỏi: "Xe điện này sạc nhanh mất bao lâu vậy anh?" — Anh bật ra câu trả lời tự tin ngay!',
    coachAsk: 'How long does it take to fast-charge this electric vehicle?',
    modelBasic: 'With fast charging, it takes under thirty minutes to reach seventy percent.',
    modelNative: "Super quick! At our fast-charging stations, you can go from ten to seventy percent in under thirty minutes.",
    keyPhrase: 'go from ten to seventy percent in under thirty minutes',
  },
  {
    id: 'rx-ev-2',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & Xe điện',
    situationVi: 'Đối tác hỏi tại sao công ty họ nên đổi 50 xe xăng sang xe điện — Anh chốt 1 câu đắt giá nhất!',
    coachAsk: 'Why should our company switch our fleet from gas cars to electric vehicles?',
    modelBasic: 'Electric vehicles lower your fuel and maintenance costs significantly.',
    modelNative: 'Going electric cuts your total cost of ownership dramatically and gives you zero emissions.',
    keyPhrase: 'cuts your total cost of ownership dramatically',
  },
  {
    id: 'rx-ev-3',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & Xe điện',
    situationVi: 'Sếp tổng hỏi: "Tiến độ doanh số xe điện quý này khu vực anh thế nào?" — Báo cáo nhanh trong 1 hơi!',
    coachAsk: 'Quick update — how are EV sales tracking in your region this quarter?',
    modelBasic: 'Our sales are on track and beating our quarterly target.',
    modelNative: "We're ahead of forecast! Quarterly revenue is up and showroom conversion is stronger than ever.",
    keyPhrase: "We're ahead of forecast",
  },
  {
    id: 'rx-ev-4',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & Xe điện',
    situationVi: 'Khách VIP đang đứng ở showroom — Anh mở lời mời khách lái thử xe thật thân thiện kiểu Mỹ!',
    coachAsk: 'This SUV looks really sleek inside!',
    modelBasic: 'Thank you! Would you like to take it for a test drive today?',
    modelNative: "Wait until you feel how quiet it drives! Would you like to take it out for a quick test drive right now?",
    keyPhrase: 'take it out for a quick test drive',
  },
  {
    id: 'rx-ev-5',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & Xe điện',
    situationVi: 'Khách lo lắng về độ bền pin xe điện — Anh trấn an khách bằng chính sách bảo hành pin!',
    coachAsk: 'What if the battery degrades after a few years?',
    modelBasic: 'No worries, we offer a ten-year battery warranty for total peace of mind.',
    modelNative: "Totally fair question! We back it with a ten-year battery warranty and fast after-sales service.",
    keyPhrase: 'back it with a ten-year battery warranty',
  },
  {
    id: 'rx-ev-6',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & Xe điện',
    situationVi: 'Đối tác chê giá xe hơi cao — Anh đáp lại khéo léo, không giảm giá vội mà nói về giá trị dài hạn!',
    coachAsk: 'Honestly, the upfront price feels a bit steep compared to gas cars.',
    modelBasic: 'I understand, but you will save a lot of money on fuel every month.',
    modelNative: "I totally hear you! Once you factor in fuel savings and EV incentives, you break even super fast.",
    keyPhrase: 'Once you factor in fuel savings',
  },

  // Pack 2: Giao tiếp Công sở & Họp hành (Workplace)
  {
    id: 'rx-work-1',
    pack: 'work',
    packLabel: '💼 Họp & Công sở',
    situationVi: 'Đối tác nước ngoài giới thiệu xong — Anh giới thiệu nhanh chức danh & công việc của mình trong 2 câu!',
    coachAsk: 'Nice to meet you! What do you focus on in your role?',
    modelBasic: 'Nice to meet you! I manage sales operations and electric vehicle partnerships.',
    modelNative: "Great to meet you! I oversee our regional EV business strategy and lead our dealership network.",
    keyPhrase: 'I oversee our regional EV business strategy',
  },
  {
    id: 'rx-work-2',
    pack: 'work',
    packLabel: '💼 Họp & Công sở',
    situationVi: 'Trong cuộc họp online, đối tác nói nhanh quá anh nghe chưa rõ ý cuối — Nhờ họ nhắc lại lịch sự!',
    coachAsk: 'So if we align the Q3 timeline with distributor lead times we can ship early.',
    modelBasic: 'Sorry, could you repeat that last part a little more slowly?',
    modelNative: "Sorry to jump in — could you clarify that last point about the timeline?",
    keyPhrase: 'Sorry to jump in — could you clarify',
  },
  {
    id: 'rx-work-3',
    pack: 'work',
    packLabel: '💼 Họp & Công sở',
    situationVi: 'Đồng nghiệp xin lỗi vì vào họp trễ 5 phút — Đáp lại thật thoải mái kiểu người Mỹ!',
    coachAsk: 'So sorry I am running five minutes late for our call!',
    modelBasic: 'No worries at all! Glad you could make it.',
    modelNative: "No worries at all! We're just getting started — glad you're here.",
    keyPhrase: 'No worries at all',
  },
  {
    id: 'rx-work-4',
    pack: 'work',
    packLabel: '💼 Họp & Công sở',
    situationVi: 'Anh muốn chốt lại cuộc họp và hẹn gửi email tóm tắt vào chiều nay — Nói thật gọn gàng!',
    coachAsk: 'Anything else we need to cover before we wrap up?',
    modelBasic: 'I think we are all set. I will send you a summary email this afternoon.',
    modelNative: "Looks like we're all on the same page! I'll send over the key takeaways before five today.",
    keyPhrase: "we're all on the same page",
  },
  {
    id: 'rx-work-5',
    pack: 'work',
    packLabel: '💼 Họp & Công sở',
    situationVi: 'Anh không đồng tình với 1 phương án trong họp nhưng muốn góp ý lịch sự — Mở câu thế nào?',
    coachAsk: 'Should we cut the test-drive budget to save money this month?',
    modelBasic: 'I see your point, but test drives are our strongest sales driver.',
    modelNative: "I see where you're coming from, though from my perspective test drives drive our highest conversion.",
    keyPhrase: "I see where you're coming from, though",
  },
  {
    id: 'rx-work-6',
    pack: 'work',
    packLabel: '💼 Họp & Công sở',
    situationVi: 'Hẹn đối tác nước ngoài gặp cà phê hoặc ăn trưa vào tuần sau — Mời thật tự nhiên!',
    coachAsk: 'It was awesome catching up with you today!',
    modelBasic: 'Same here! Would you like to grab coffee or lunch sometime next week?',
    modelNative: "Likewise! Let's definitely stay in touch — are you free to grab lunch sometime next week?",
    keyPhrase: "Let's definitely stay in touch",
  },

  // Pack 3: Giao tiếp Đời sống & Du lịch (Daily Life)
  {
    id: 'rx-life-1',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Người bạn Mỹ gặp anh buổi sáng hỏi "How\'s it going?" — Đáp tự nhiên và hỏi ngược lại ngay!',
    coachAsk: "Hey! How's it going today?",
    modelBasic: 'Pretty good, thanks! How about you?',
    modelNative: "Doing great, thanks! Busy morning so far — how's your week treating you?",
    keyPhrase: "how's your week treating you?",
  },
  {
    id: 'rx-life-2',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Vào quán cà phê ở Mỹ gọi 1 ly latte đá ít đường mang đi — Nói ngay trong 1 câu!',
    coachAsk: 'Hi there! What can I get started for you?',
    modelBasic: 'Hi, could I get an iced latte with less sugar to go, please?',
    modelNative: "Hey! Could I get a medium iced latte, half sweet, to go please?",
    keyPhrase: 'Could I get a medium iced latte, to go please',
  },
  {
    id: 'rx-life-3',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Check-in khách sạn ở nước ngoài — Báo anh đã đặt phòng 3 đêm và hỏi giờ ăn sáng!',
    coachAsk: 'Welcome! How can I help you this evening?',
    modelBasic: 'Hi, I have a reservation for three nights. Also, what time is breakfast?',
    modelNative: "Good evening! I'm checking in under Nguyen for three nights. Could you let me know when breakfast starts?",
    keyPhrase: "I'm checking in under...",
  },
  {
    id: 'rx-life-4',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Người nước ngoài khen món ăn Việt Nam ngon và hỏi cuối tuần anh hay làm gì — Chia sẻ tự nhiên!',
    coachAsk: 'This Vietnamese food is incredible! What do you usually do on weekends?',
    modelBasic: 'Glad you like it! On weekends I relax with my family and hit the gym.',
    modelNative: "So glad you're enjoying it! On weekends I love unwinding with family, working out, and grabbing good coffee.",
    keyPhrase: 'love unwinding with family',
  },
  {
    id: 'rx-life-5',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Nhờ người bản xứ chụp giúp 1 tấm ảnh kỷ niệm khi đi công tác — Nói lịch sự và thân thiện!',
    coachAsk: 'Great view out here today, isn\'t it?',
    modelBasic: 'Yes! Excuse me, could you take a quick photo for me please?',
    modelNative: "Totally! Hey, would you mind snapping a quick photo of me? Really appreciate it!",
    keyPhrase: 'would you mind snapping a quick photo',
  },
  {
    id: 'rx-life-6',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Kết thúc bữa ăn ở nhà hàng Mỹ — Gọi phục vụ tính tiền bằng thẻ và lấy hóa đơn!',
    coachAsk: 'How was everything tonight? Can I get you anything else?',
    modelBasic: 'Everything was delicious! Could we get the check and pay by card please?',
    modelNative: "Everything was awesome, thanks! Whenever you're ready, we'll take the check and pay by card.",
    keyPhrase: "Whenever you're ready, we'll take the check",
  },
];

