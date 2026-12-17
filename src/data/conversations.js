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
