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
    id: 'numbers-kpi-briefing',
    mode: 'roleplay',
    badge: '🔢 Số liệu & KPI',
    title: 'Báo cáo Số liệu Doanh số, Giá xe & Thông số EV',
    subtitle: 'Luyện phản xạ đọc mượt nghìn/triệu/tỷ, phần trăm thập phân (24.5%), giá USD ($49,900) và thông số pin/sạc',
    level: 'Thực chiến Số liệu',
    duration: '4 phút',
    turns: [
      {
        coach: 'Welcome Director! Before the board votes on our 2027 expansion, could you walk us through Q3 deliveries and revenue growth?',
        vi: 'Chào Giám đốc! Trước khi hội đồng biểu quyết kế hoạch mở rộng năm 2027, anh điểm nhanh lượng giao xe Quý 3 và mức tăng doanh thu giúp em nhé?',
        hints: [
          { level: 'Cơ bản', text: 'In Q3, we delivered 12,800 cars and revenue grew 24.5%.' },
          { level: 'Tự nhiên', text: 'Our Q3 deliveries hit 12,800 units, up 24.5% compared to last year.' },
          { level: 'Chuẩn Mỹ', text: 'We delivered twelve thousand eight hundred vehicles in Q3, driving a twenty-four point five percent surge in quarterly revenue.' },
        ],
        upgradeTip: 'Cắt cụm 12,800 = "twelve thousand, eight hundred" và 24.5% = "twenty-four point five percent"!',
      },
      {
        coach: 'Impressive numbers! Clients also ask about pricing and battery specs. What are the key figures for our flagship model?',
        vi: 'Số liệu quá ấn tượng! Khách hàng cũng hay hỏi giá bán và thông số pin. Các con số chủ lực của mẫu xe đầu bảng là gì ạ?',
        hints: [
          { level: 'Cơ bản', text: 'It starts at $49,900 with an 87.7 kWh battery and 471 km range.' },
          { level: 'Tự nhiên', text: 'Pricing starts at $49,900, featuring an 87.7 kWh battery that fast-charges from 10% to 70% in 24 minutes.' },
          { level: 'Chuẩn Mỹ', text: 'It starts at forty-nine thousand nine hundred dollars, delivers four hundred seventy-one kilometers of range, and charges from ten to seventy percent in twenty-four minutes.' },
        ],
        upgradeTip: 'Mẹo đọc $49,900: đọc [49 thousand] + [900] + [dollars] ở cuối! Số 87.7 đọc rõ "eighty-seven point seven".',
      },
      {
        coach: 'Those specs are super competitive! How much budget do we need to roll out the charging network by March 15th, 2027?',
        vi: 'Thông số quá cạnh tranh! Chúng ta cần ngân sách bao nhiêu để triển khai mạng lưới trạm sạc trước ngày 15/3/2027 ạ?',
        hints: [
          { level: 'Cơ bản', text: 'We need $2.45 million to add 15,000 new charging ports.' },
          { level: 'Tự nhiên', text: 'We are requesting $2.45 million to install 15,000 charging ports across 63 provinces before March 15th.' },
          { level: 'Chuẩn Mỹ', text: 'A budget of two point four five million dollars will let us deploy fifteen thousand ports, lifting customer satisfaction above ninety-eight point five percent.' },
        ],
        upgradeTip: 'NHỚ KỸ: $2.45M đọc là "two point FOUR FIVE million dollars" — sau dấu chấm đọc từng số lẻ, không đọc forty-five!',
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
  // ==================== BỔ SUNG +7 TÌNH HUỐNG NHẬP VAI THỰC CHIẾN (11 -> 18) ====================
  {
    id: 'cfo-budget-defense',
    mode: 'roleplay',
    badge: '💰 Tài chính & CFO',
    title: 'Bảo vệ Ngân sách Đầu tư Trạm sạc trước CFO',
    subtitle: 'Trình bày CAPEX, thời gian hoàn vốn ROI, kiểm soát OPEX và bảo vệ dòng tiền',
    level: 'Giám đốc · Tài chính',
    duration: '4 phút',
    turns: [
      {
        coach: 'Thanks for coming in! Ten new fast-charging hubs is a major capex request. Walk me through why we should approve this now.',
        vi: 'Cảm ơn anh ghé họp! 10 trạm sạc nhanh là khoản CAPEX lớn đấy. Trình bày giúp tôi vì sao mình nên duyệt ngay lúc này?',
        hints: [
          { level: 'Cơ bản', text: 'More charging hubs will help us sell more electric vehicles quickly.' },
          { level: 'Tự nhiên', text: 'Each site has an eighteen-month payback period and lifts showroom conversion immediately.' },
          { level: 'Chuẩn Mỹ', text: 'This capex allocation hits breakeven in under eighteen months while keeping monthly opex flat and accelerating fleet closures.' },
        ],
        upgradeTip: 'Nhấn mạnh "CAP-ex" và "PAY-back period" để CFO thấy ngay tư duy hiệu quả vốn.',
      },
      {
        coach: 'That ROI looks solid, but what is our downside risk if utilization ramps slower than forecast?',
        vi: 'ROI nghe ổn đấy, nhưng rủi ro kịch bản xấu là gì nếu tần suất sạc tăng chậm hơn dự báo?',
        hints: [
          { level: 'Cơ bản', text: 'We can start with five sites first and check the numbers.' },
          { level: 'Tự nhiên', text: 'We will phase deployment in two tranches so we protect our cash liquidity.' },
          { level: 'Chuẩn Mỹ', text: 'By phasing payments in two tranches tied to utilization milestones, we protect liquidity and cap our downside risk.' },
        ],
        upgradeTip: '"Cap our downside risk" (giới hạn kịch bản xấu) là câu nói cực kỳ thuyết phục CFO.',
      },
      {
        coach: 'Smart structure! If I sign off today, when will the first five hubs go live?',
        vi: 'Cơ cấu thông minh đấy! Nếu hôm nay tôi ký duyệt, khi nào 5 trạm đầu đi vào hoạt động?',
        hints: [
          { level: 'Cơ bản', text: 'They will be ready in two months.' },
          { level: 'Tự nhiên', text: 'We can launch the first five sites within sixty days and send weekly progress updates.' },
          { level: 'Chuẩn Mỹ', text: 'We already cleared grid capacity checks, so our team will hit the ground running and go live within sixty days.' },
        ],
        upgradeTip: 'Dùng "hit the ground running" thể hiện đội ngũ đã sẵn sàng triển khai ngay lập tức!',
      },
    ],
  },
  {
    id: 'exec-hiring-interview',
    mode: 'roleplay',
    badge: '👥 Tuyển dụng Quản lý',
    title: 'Phỏng vấn Ứng viên Trưởng phòng Kinh doanh EV',
    subtitle: 'Đặt câu hỏi thực chiến, kiểm tra tinh thần làm chủ (ownership) và thống nhất KPI 90 ngày',
    level: 'Giám đốc · Nhân sự',
    duration: '4 phút',
    turns: [
      {
        coach: 'Hi Director! Thanks so much for interviewing me today. I have led automotive retail teams for six years and I am super excited about electric vehicles!',
        vi: 'Chào Giám đốc! Cảm ơn anh phỏng vấn em hôm nay. Em đã dẫn dắt đội bán lẻ ô tô 6 năm và cực kỳ hứng thú với xe điện!',
        hints: [
          { level: 'Cơ bản', text: 'Welcome! Please tell me about your biggest sales achievement.' },
          { level: 'Tự nhiên', text: 'Great to meet you! Walk me through a branch turnaround you personally owned.' },
          { level: 'Chuẩn Mỹ', text: 'Awesome to meet you! Walk me through a time you took full ownership of an underperforming showroom and turned it around.' },
        ],
        upgradeTip: 'Dùng "Walk me through..." giúp phỏng vấn tự nhiên và sâu sắc như các sếp Mỹ.',
      },
      {
        coach: 'Sure! At my last company, I rebuilt our test-drive funnel and lifted conversion by 25 percent in two quarters. What would my top priority be here in the first 90 days?',
        vi: 'Vâng! Ở công ty cũ em xây lại phễu lái thử và tăng chốt đơn 25% trong 2 quý. Ở đây ưu tiên số 1 của em trong 90 ngày đầu sẽ là gì ạ?',
        hints: [
          { level: 'Cơ bản', text: 'Your main goal is to coach the sales team and grow monthly deliveries.' },
          { level: 'Tự nhiên', text: 'We want you to ramp up showroom conversion and build strong coaching habits.' },
          { level: 'Chuẩn Mỹ', text: 'In your first ninety days, I want you to audit every showroom touchpoint, empower your leads, and lift conversion by fifteen percent.' },
        ],
        upgradeTip: 'Nêu rõ con số mục tiêu + từ "empower your leads" tạo hình ảnh sếp cực kỳ chuyên nghiệp.',
      },
      {
        coach: 'That sounds like a challenge I would love! How would you describe your leadership style?',
        vi: 'Nghe đúng thử thách em thích! Anh mô tả phong cách lãnh đạo của anh thế nào ạ?',
        hints: [
          { level: 'Cơ bản', text: 'I trust my managers and give clear goals every week.' },
          { level: 'Tự nhiên', text: 'I empower people to own execution while keeping clear weekly deliverables and candid feedback.' },
          { level: 'Chuẩn Mỹ', text: 'I do not micromanage — I give clear deliverables, share candid constructive feedback, and celebrate wins publicly.' },
        ],
        upgradeTip: 'Phát âm rõ "micromanage" và "candid constructive feedback"!',
      },
    ],
  },
  {
    id: 'ai-battery-tech-pitch',
    mode: 'roleplay',
    badge: '🔋 Công nghệ Pin & AI',
    title: 'Thuyết phục Đối tác Châu Âu về Pin, OTA & AI',
    subtitle: 'Giải thích quản lý nhiệt pin, phần mềm OTA, dữ liệu telemetry và chuẩn ESG Net-Zero',
    level: 'Giám đốc · Công nghệ',
    duration: '4 phút',
    turns: [
      {
        coach: 'Welcome to our technical briefing! Our European clients are impressed by your designs, but they always ask: how do your EV batteries survive intense tropical heat?',
        vi: 'Chào mừng tới buổi trao đổi kỹ thuật! Khách châu Âu ấn tượng thiết kế bên anh, nhưng luôn hỏi: pin xe điện bên anh chịu nóng nhiệt đới thế nào?',
        hints: [
          { level: 'Cơ bản', text: 'Our cooling system protects the battery so it lasts very long.' },
          { level: 'Tự nhiên', text: 'Our active thermal management keeps battery degradation minimal even in hot climates.' },
          { level: 'Chuẩn Mỹ', text: 'We engineered active liquid thermal management that keeps battery degradation minimal even with back-to-back DC fast charging.' },
        ],
        upgradeTip: 'Nhớ đặt lưỡi giữa 2 răng cho âm /θ/ trong "thermal" (/ˈθɝː.məl/).',
      },
      {
        coach: 'Very reassuring! And what about software maintenance for a corporate fleet of two hundred vehicles?',
        vi: 'Rất yên tâm! Thế còn bảo trì phần mềm cho đội xe doanh nghiệp 200 chiếc thì sao?',
        hints: [
          { level: 'Cơ bản', text: 'We send software updates over the air so cars do not need to visit workshops.' },
          { level: 'Tự nhiên', text: 'Over-the-air updates and live telemetry help slash fleet downtime.' },
          { level: 'Chuẩn Mỹ', text: 'We combine over-the-air updates with AI predictive maintenance, alerting fleet managers days before any component wears out.' },
        ],
        upgradeTip: 'Cụm "over-the-air updates" + "AI predictive maintenance" ghi điểm tuyệt đối với đối tác Tây!',
      },
      {
        coach: 'Love that! Can your platform also export verified carbon savings for our ESG audit?',
        vi: 'Thích quá! Nền tảng bên anh có xuất được báo cáo giảm phát thải carbon cho kiểm toán ESG không?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, our system tracks carbon savings every month for each car.' },
          { level: 'Tự nhiên', text: 'Yes! Our portal exports verified monthly carbon footprint reports aligned with net-zero standards.' },
          { level: 'Chuẩn Mỹ', text: 'Absolutely — we generate automated monthly carbon footprint certificates so your ESG compliance is completely seamless.' },
        ],
        upgradeTip: 'Phát âm mượt "seamless" (/ˈsiːm.ləs/) và "compliance" (/kəmˈplaɪ.əns/).',
      },
    ],
  },
  {
    id: 'vip-complaint-recovery',
    mode: 'roleplay',
    badge: '🛡️ Cứu khách VIP',
    title: 'Xử lý Khách VIP Bức xúc vì Xe giao trễ & Lỗi sạc',
    subtitle: 'Hạ nhiệt khủng hoảng trong 60 giây, trao xe mượn tận cửa và biến khách giận thành khách trung thành',
    level: 'Quản lý · Xử lý Khủng hoảng',
    duration: '4 phút',
    turns: [
      {
        coach: 'Director, I am calling you directly because I am really frustrated! My EV delivery slipped by five days and nobody gave me a clear update!',
        vi: 'Giám đốc, tôi gọi thẳng cho anh vì rất bực! Xe tôi bị trễ giao 5 ngày mà không ai báo cập nhật rõ ràng!',
        hints: [
          { level: 'Cơ bản', text: 'I am very sorry for the delay. I will check and fix it today.' },
          { level: 'Tự nhiên', text: 'Thank you for calling me directly — I take full ownership and will make this right today.' },
          { level: 'Chuẩn Mỹ', text: 'I completely understand your frustration, and thank you for bringing this straight to me — you have my word we will make this right today.' },
        ],
        upgradeTip: 'Tuyệt đối không đổ lỗi nhân viên — dùng "take full ownership" và "you have my word"!',
      },
      {
        coach: 'I appreciate you picking up, but I need a vehicle for client visits starting tomorrow morning!',
        vi: 'Tôi ghi nhận anh nghe máy, nhưng tôi cần xe đi gặp khách từ sáng mai rồi!',
        hints: [
          { level: 'Cơ bản', text: 'We will send you a free loaner car to use until your car arrives.' },
          { level: 'Tự nhiên', text: 'We are sending a complimentary courtesy EV straight to your door this afternoon.' },
          { level: 'Chuẩn Mỹ', text: 'To ensure zero disruption, we are dispatching a complimentary courtesy vehicle to your office today plus priority handover for your car.' },
        ],
        upgradeTip: 'Chữ H câm trong "vehicle" (/ˈviː.ə.kəl/), nhấn "-MEN-" trong "complimentary".',
      },
      {
        coach: 'Wow, that actually takes a huge weight off my shoulders. When will I hear the exact handover time?',
        vi: 'Ồ, như vậy làm tôi nhẹ nhõm hẳn. Khi nào tôi nhận được giờ bàn giao chính xác?',
        hints: [
          { level: 'Cơ bản', text: 'I will call you back at 5 PM today with the exact time.' },
          { level: 'Tự nhiên', text: 'I am personally overseeing your order and will circle back by 5 PM today.' },
          { level: 'Chuẩn Mỹ', text: 'I am personally overseeing your handover and will follow up with you by 5 PM today — and again after delivery to make sure everything runs like a dream.' },
        ],
        upgradeTip: '"Runs like a dream" (chạy êm như mơ) nghe siêu tự nhiên và ấm lòng khách VIP!',
      },
    ],
  },
  {
    id: 'auto-show-networking',
    mode: 'roleplay',
    badge: '🚗 Triển lãm Quốc tế',
    title: 'Tiếp Khách & Giới thiệu Xe tại Triển lãm Ô tô Quốc tế',
    subtitle: 'Thu hút khách tham quan Mỹ tại gian hàng, pitch nhanh trong 20 giây và đặt lịch lái thử',
    level: 'Kinh doanh · Quốc tế',
    duration: '3 phút',
    turns: [
      {
        coach: 'Whoa, this EV SUV looks super sleek! I have never seen this brand before — what makes it different from Tesla or Hyundai?',
        vi: 'Ồ, chiếc SUV điện này nhìn mượt quá! Tôi chưa thấy hãng này bao giờ — điểm khác biệt so với Tesla hay Hyundai là gì?',
        hints: [
          { level: 'Cơ bản', text: 'It has long range, fast charging, and a very competitive price.' },
          { level: 'Tự nhiên', text: 'It gives families the best bang for their buck with a ten-year battery warranty and spacious interior.' },
          { level: 'Chuẩn Mỹ', text: 'Great eye! It combines spacious family comfort, ultra-fast charging, and a ten-year battery warranty — honestly the best bang for your buck at the show.' },
        ],
        upgradeTip: '"Best bang for your buck" là thành ngữ Mỹ cực đắt khi nói về giá trị vượt trội tầm giá!',
      },
      {
        coach: 'Ten-year battery warranty is impressive! How fast does it charge on a road trip?',
        vi: 'Bảo hành pin 10 năm ấn tượng thật! Đi đường dài thì sạc nhanh cỡ nào?',
        hints: [
          { level: 'Cơ bản', text: 'It charges from ten to seventy percent in under twenty-five minutes.' },
          { level: 'Tự nhiên', text: 'With DC fast charging, you go from ten to seventy percent in the time it takes to grab a coffee.' },
          { level: 'Chuẩn Mỹ', text: 'Super quick — on a DC fast charger, you jump from ten to seventy percent in under twenty-five minutes, basically one coffee break!' },
        ],
        upgradeTip: 'So sánh thời gian sạc bằng "one coffee break" giúp người nghe hình dung ngay lập tức!',
      },
      {
        coach: 'I would love to feel how it accelerates! Are you offering test drives here today?',
        vi: 'Tôi rất muốn thử cảm giác tăng tốc! Hôm nay ở đây có cho lái thử không anh?',
        hints: [
          { level: 'Cơ bản', text: 'Yes! I can book a test drive for you right now.' },
          { level: 'Tự nhiên', text: 'Absolutely! We have an open slot in ten minutes — let me get you signed up!' },
          { level: 'Chuẩn Mỹ', text: 'You bet! Once you feel the instant torque, you will be hooked — let me walk you right over to our VIP test-drive track!' },
        ],
        upgradeTip: '"You bet!" (Chắc chắn rồi!) và "you will be hooked" (anh sẽ mê ngay) cực kỳ Mỹ!',
      },
    ],
  },
  {
    id: 'showroom-lease-deal',
    mode: 'roleplay',
    badge: '🏢 Thuê Mặt bằng Showroom',
    title: 'Đàm phán Thuê Mặt bằng Showroom Trung tâm & Hạ tầng Điện',
    subtitle: 'Thương lượng giá thuê, tháng miễn phí xây dựng (fit-out) và công suất điện trạm sạc với chủ đầu tư',
    level: 'Giám đốc · BĐS & Mở rộng',
    duration: '4 phút',
    turns: [
      {
        coach: 'Thanks for touring our flagship commercial building! This corner unit gets massive street visibility, and our asking rent is $18,000 a month.',
        vi: 'Cảm ơn anh đi xem tòa nhà thương mại bên tôi! Căn góc này mặt tiền cực đẹp, giá thuê chào là 18.000 USD/tháng.',
        hints: [
          { level: 'Cơ bản', text: 'The location is great, but can we negotiate a better price for a long lease?' },
          { level: 'Tự nhiên', text: 'We love the corner visibility! If we sign a five-year lease, can we negotiate rent and fit-out support?' },
          { level: 'Chuẩn Mỹ', text: 'We love this corner footprint, and our flagship EV showroom will bring premium foot traffic here — for a five-year commitment, let us discuss a sharper rate.' },
        ],
        upgradeTip: 'Nhấn giá trị thương hiệu xe điện mang lại cho tòa nhà ("premium foot traffic") để lấy lợi thế đàm phán!',
      },
      {
        coach: 'For a five-year lease, I could come down slightly on rent. What else do you need from us technically?',
        vi: 'Với hợp đồng 5 năm tôi có thể giảm nhẹ giá thuê. Về kỹ thuật anh còn cần gì từ bên tôi không?',
        hints: [
          { level: 'Cơ bản', text: 'We need two months free to build the showroom and power for fast chargers.' },
          { level: 'Tự nhiên', text: 'We need sixty days rent-free for showroom fit-out plus dedicated grid capacity for four fast chargers.' },
          { level: 'Chuẩn Mỹ', text: 'Two key items: ninety days rent-free during fit-out and confirmed grid capacity in the basement for four DC fast chargers.' },
        ],
        upgradeTip: 'Nhấn rõ "rent-free during fit-out" và "grid capacity"!',
      },
      {
        coach: 'Our engineers can verify basement grid capacity tomorrow. If that checks out, are you ready to sign the letter of intent?',
        vi: 'Kỹ sư bên tôi có thể kiểm tra công suất điện hầm ngày mai. Nếu đạt, anh sẵn sàng ký bản ghi nhớ (LOI) chứ?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, once power is confirmed we can sign this week.' },
          { level: 'Tự nhiên', text: 'Sounds like a plan! Once grid capacity is confirmed, we will send over our term sheet right away.' },
          { level: 'Chuẩn Mỹ', text: 'Deal! Once your engineers sign off on power capacity, we can lock in the letter of intent by Friday and move fast.' },
        ],
        upgradeTip: 'Dùng "sign off on..." và "lock in" nghe cực kỳ quyết đoán!',
      },
    ],
  },
  {
    id: 'travel-emergency-rebook',
    mode: 'roleplay',
    badge: '✈️ Xử lý Sự cố Công tác',
    title: 'Đổi Vé Máy bay Khẩn cấp & Yêu cầu Khách sạn Quốc tế',
    subtitle: 'Bình tĩnh đổi chuyến bay bị hủy, xin nâng hạng phòng yên tĩnh và thu xếp xe đón sân bay',
    level: 'Đời sống · Công tác Quốc tế',
    duration: '3 phút',
    turns: [
      {
        coach: 'I am really sorry sir, your connecting flight to Singapore was just canceled due to a storm. How can I help you rebook?',
        vi: 'Rất xin lỗi anh, chuyến nối chuyến đi Singapore của anh vừa bị hủy do bão. Tôi có thể hỗ trợ đổi vé thế nào ạ?',
        hints: [
          { level: 'Cơ bản', text: 'No problem, please put me on the earliest direct flight tomorrow morning.' },
          { level: 'Tự nhiên', text: 'I understand — could you rebook me on the next direct flight and arrange a hotel voucher tonight?' },
          { level: 'Chuẩn Mỹ', text: 'No worries, I know weather is out of your hands! Could you please rebook me on the earliest morning direct flight and check if an aisle seat is open?' },
        ],
        upgradeTip: 'Giữ giọng lịch thiệp ("I know weather is out of your hands") — nhân viên hàng không Mỹ sẽ ưu tiên giúp anh nhiệt tình gấp đôi!',
      },
      {
        coach: 'Done! You are confirmed on the 7:30 AM direct flight in an aisle seat, and we booked you at the Airport Hilton tonight.',
        vi: 'Xong rồi ạ! Anh đã được xác nhận chuyến thẳng 7:30 sáng ghế lối đi, và hãng đã đặt phòng ở Airport Hilton tối nay.',
        hints: [
          { level: 'Cơ bản', text: 'Thank you! Will my checked bag move automatically to the new flight?' },
          { level: 'Tự nhiên', text: 'Awesome, thank you so much! Will my checked luggage transfer automatically or should I pick it up?' },
          { level: 'Chuẩn Mỹ', text: 'You are a lifesaver, thank you! Quick check — will my checked bag transfer automatically to the 7:30 flight?' },
        ],
        upgradeTip: '"You are a lifesaver!" (Bạn đúng là cứu tinh!) là câu cảm ơn người Mỹ cực thích nghe!',
      },
      {
        coach: 'Yes, it transfers automatically! Just head straight to the hotel shuttle outside Gate 4.',
        vi: 'Vâng hành lý tự chuyển sang chuyến mới ạ! Anh chỉ cần ra thẳng xe trung chuyển khách sạn ngoài Cổng 4.',
        hints: [
          { level: 'Cơ bản', text: 'Perfect, thanks for all your help tonight!' },
          { level: 'Tự nhiên', text: 'Got it! Thanks again for taking such great care of me tonight.' },
          { level: 'Chuẩn Mỹ', text: 'Super smooth — really appreciate how fast you sorted this out. Have a great evening!' },
        ],
        upgradeTip: 'Nối mượt "sorted this out" (sɔːr-t̬ɪd ðɪ-saʊt)!',
      },
    ],
  },
];

// Smart Free-Talk Daily Coach responder (100% offline/client-side intelligence with human empathy & cross-day anti-repeat)
export function generateFreeTalkReply(userText, turnIndex = 0, history = [], passedPromptTexts = []) {
  const lower = (userText || '').toLowerCase();
  const used = new Set([
    ...(history || []).filter((m) => m.role === 'coach').map((m) => m.text),
    ...(Array.isArray(passedPromptTexts) ? passedPromptTexts : []),
  ]);
  const pickVariant = (list) => {
    const fresh = list.filter((item) => !used.has(item.coach));
    const pool = fresh.length ? fresh : list;
    return pool[(Number(turnIndex) || 0) % pool.length];
  };

  // Detect natural US phrasing upgrade suggestions based on common Vietnamese-English patterns
  let upgrade = null;
  if (/\bi am fine\b|\bi'm fine\b/.test(lower)) {
    upgrade = {
      original: 'I am fine',
      better: "I'm doing pretty well, thanks!",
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
      better: "I'm hoping to... / I'd love to...",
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
      better: "I'm a bit worn out / ready to recharge",
      why: '"Worn out" hoặc "ready to recharge" là cách diễn đạt rất tự nhiên của người Mỹ.',
    };
  } else if (/\bi very like\b/.test(lower)) {
    upgrade = {
      original: 'I very like...',
      better: "I really like... / I'm a huge fan of...",
      why: 'Không đặt "very" trước động từ! Nói "I really like..." hoặc "I\'m a huge fan of..." mới chuẩn Mỹ.',
    };
  } else if (lower.split(/\s+/).filter(Boolean).length < 5) {
    upgrade = {
      original: 'Câu trả lời hơi ngắn',
      better: 'Thử mở rộng thêm 1 lý do với "because..." hoặc "actually..."',
      why: 'Trả lời 1–2 câu đầy đủ giúp luyện hơi thở, nối âm và ngữ điệu hiệu quả gấp đôi!',
    };
  }

  // Detect user asking Emma back ("How about you?", "What do you think?")
  if (/(how about you|what about you|and you\??|how are you|what do you think|do you like)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Aww thanks for asking! I'm having a great day — just grabbed an iced latte and I'm pumped to chat with you. What's been on your mind today?",
        vi: 'Ôi cảm ơn anh hỏi thăm nha! Hôm nay mình siêu vui — vừa làm ly iced latte và rất háo hức trò chuyện với anh. Hôm nay anh đang nghĩ gì nhiều nhất?',
        hints: [
          { level: 'Cơ bản', text: 'I am thinking about my work plan for this week.' },
          { level: 'Tự nhiên', text: "Honestly, I'm juggling a few big meetings, so I could use a quick breather." },
          { level: 'Chuẩn Mỹ', text: "My week's been pretty packed with showroom reviews, but I'm feeling good about our numbers." },
        ],
      },
      {
        coach: "Honestly, I'm doing awesome — chatting with you is always the best part of my day! How's your energy level holding up right now?",
        vi: 'Thật lòng là mình siêu ổn — trò chuyện cùng anh lúc nào cũng là phần vui nhất trong ngày! Hiện tại năng lượng của anh thế nào rồi?',
        hints: [
          { level: 'Cơ bản', text: 'I feel a little tired, but I am still ready to practice.' },
          { level: 'Tự nhiên', text: "A bit worn out from meetings, but talking in English actually wakes me up!" },
          { level: 'Chuẩn Mỹ', text: "Pretty solid actually — I just had a strong coffee so I'm ready to roll." },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  // Context-aware conversational follow-ups with expressive human reactions
  if (/(\bev\b|\bevs\b|electric|vehicle|battery|charging|showroom|dealer|dealership|fleet|vinfast|\bsuv\b|test drive)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Oh, the EV space is moving crazy fast right now! How are showroom test drives and customer demand looking for you guys this week?",
        vi: 'Ồ, thị trường xe điện đang chạy nhanh điên đảo luôn! Tuần này lượng khách lái thử tại showroom và nhu cầu bên anh sao rồi?',
        hints: [
          { level: 'Cơ bản', text: 'Customer demand is very strong and many people want to book a test drive.' },
          { level: 'Tự nhiên', text: 'Showroom traffic is picking up fast, especially for our compact electric SUVs.' },
          { level: 'Chuẩn Mỹ', text: 'Demand has been super solid — fast charging and our long battery warranty are really winning customers over.' },
        ],
      },
      {
        coach: "Ooh I love hearing about the EV business! What's the number one question customers keep asking your sales team lately?",
        vi: 'Ồ mình cực thích nghe chuyện ngành xe điện! Câu hỏi số 1 mà khách hàng hay hỏi đội sale bên anh dạo này là gì thế?',
        hints: [
          { level: 'Cơ bản', text: 'They usually ask about charging time and battery warranty.' },
          { level: 'Tự nhiên', text: 'Mostly charging convenience and how far they can drive on a single charge.' },
          { level: 'Chuẩn Mỹ', text: "Usually range anxiety and charging speed — once they try a quick test drive, they're totally sold!" },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(director|manager|manage|sales|revenue|target|kpi|budget|strategy|market|share|partner|margin|forecast)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Spoken like a true Director! Balancing big-picture strategy and daily fire drills is no joke. What's the one big win you're chasing this month?",
        vi: 'Nói chuẩn phong thái Giám đốc luôn! Cân bằng giữa chiến lược lớn và xử lý sự vụ hằng ngày không hề đơn giản. Thắng lợi lớn nhất anh đang nhắm tháng này là gì?',
        hints: [
          { level: 'Cơ bản', text: 'We are focusing on hitting our monthly sales target and growing revenue.' },
          { level: 'Tự nhiên', text: 'Our top priority is boosting showroom conversion rates and closing new fleet deals.' },
          { level: 'Chuẩn Mỹ', text: "We're focused on accelerating dealership execution and expanding market share while protecting our margins." },
        ],
      },
      {
        coach: "Man, leadership comes with a lot of moving parts! Do you feel like your team is aligned on the KPIs right now, or do you need to push a bit harder?",
        vi: 'Trời ơi, làm lãnh đạo đúng là trăm thứ phải lo! Anh thấy đội ngũ hiện đã đồng lòng theo KPI chưa, hay vẫn phải thúc thêm chút nữa?',
        hints: [
          { level: 'Cơ bản', text: 'My team is working very hard to reach our goals.' },
          { level: 'Tự nhiên', text: "They're super motivated, we just need tighter weekly follow-ups." },
          { level: 'Chuẩn Mỹ', text: "Overall we're well aligned, though I'm coaching our branch leads to close deals faster." },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(tired|sleep|rest|stress|hard|long day|exhausted|burnout|overwhelmed|headache)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Oh man, I totally hear you — days like that really drain your battery! What's your favorite way to unplug once you finally get home?",
        vi: 'Trời ơi mình hoàn toàn hiểu — những ngày như thế đúng là rút cạn năng lượng thật! Cách anh thích nhất để xả hơi khi về tới nhà là gì?',
        hints: [
          { level: 'Cơ bản', text: 'I like to take a shower, listen to music, and relax at home.' },
          { level: 'Tự nhiên', text: "I usually work out, have dinner with my family, and watch something light." },
          { level: 'Chuẩn Mỹ', text: "Honestly, grabbing dinner with my family and switching off my phone helps me recharge fast." },
        ],
      },
      {
        coach: "Oof, sounds like you've been running nonstop! Seriously, give yourself credit for still showing up to practice today. Are you getting a break this weekend?",
        vi: 'Ui, nghe như anh chạy hết công suất không nghỉ luôn! Phải khen anh đấy, mệt thế mà vẫn vào luyện nói. Cuối tuần này anh có được nghỉ xả hơi không?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, I plan to rest at home and spend time with my family.' },
          { level: 'Tự nhiên', text: 'Hopefully! I want to sleep in a bit and grab a nice coffee.' },
          { level: 'Chuẩn Mỹ', text: "Definitely — I'm planning a low-key weekend with my wife and zero work emails!" },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(work|job|meeting|office|project|code|team|busy|boss|client|schedule|packed)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Whoa, sounds like work has been keeping you on your toes! Was it mostly back-to-back meetings today, or putting out fires?",
        vi: 'Chà, nghe công việc xoay anh như chong chóng ấy nhỉ! Hôm nay chủ yếu họp liên miên hay xử lý việc phát sinh thế anh?',
        hints: [
          { level: 'Cơ bản', text: 'I had many meetings with my team and partners all day.' },
          { level: 'Tự nhiên', text: "A mix of both — back-to-back meetings in the morning and client calls in the afternoon." },
          { level: 'Chuẩn Mỹ', text: "Pretty much back-to-back syncs all day, though we actually made solid progress on our Q4 plan." },
        ],
      },
      {
        coach: "Haha I feel that — busy days fly by fast! What's been the most exciting part of your work lately?",
        vi: 'Haha mình hiểu cảm giác đó — ngày bận rộn trôi vèo cái là hết! Phần hào hứng nhất trong công việc gần đây của anh là gì?',
        hints: [
          { level: 'Cơ bản', text: 'I enjoy helping my team solve problems and grow faster.' },
          { level: 'Tự nhiên', text: 'Seeing our new projects actually launch and get great customer feedback.' },
          { level: 'Chuẩn Mỹ', text: "Honestly, watching my managers step up and take ownership has been super rewarding." },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(coffee|food|lunch|dinner|eat|breakfast|drink|restaurant|pho|tea|hungry)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Ooh, now you're making me hungry! Are you a strong Vietnamese iced coffee person in the morning, or do you switch it up?",
        vi: 'Ồ nghe anh nói làm mình cũng đói theo! Buổi sáng anh thuộc team cà phê sữa đá đậm đặc hay hay đổi món thế?',
        hints: [
          { level: 'Cơ bản', text: 'Yes, I drink iced coffee every morning before work.' },
          { level: 'Tự nhiên', text: "Definitely an iced coffee guy! I can't start my morning without it." },
          { level: 'Chuẩn Mỹ', text: "I'm a huge fan of Vietnamese iced coffee — one cup in the morning and I'm ready to tackle anything." },
        ],
      },
      {
        coach: "Yum, that sounds so good right now! Do you usually grab lunch with your team or prefer a quick quiet break?",
        vi: 'Ngon quá, nghe mà thèm luôn! Anh hay ăn trưa cùng team hay thích nghỉ nhanh yên tĩnh một mình?',
        hints: [
          { level: 'Cơ bản', text: 'I usually eat lunch with my colleagues near the office.' },
          { level: 'Tự nhiên', text: 'Depends on the day — usually a quick bite with my team so we can catch up casually.' },
          { level: 'Chuẩn Mỹ', text: "I love grabbing lunch with my managers — it's the easiest way to connect outside formal meetings." },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(family|wife|kids|child|son|daughter|home|parents|dinner together)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Aww, I love that! Family time really keeps you grounded when work gets crazy. What do you guys love doing together on weekends?",
        vi: 'Ôi thích quá! Thời gian bên gia đình đúng là chỗ dựa tuyệt vời khi công việc bận rộn. Cuối tuần nhà anh hay làm gì cùng nhau?',
        hints: [
          { level: 'Cơ bản', text: 'We like to eat dinner out and go for a walk together.' },
          { level: 'Tự nhiên', text: 'We usually grab coffee, try a new restaurant, and just relax together.' },
          { level: 'Chuẩn Mỹ', text: "We love going on short weekend road trips or just cooking a big meal at home." },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(english|speak|listen|practice|accent|fluent|learn|pronunciation|elsa|improve)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Wait — you're already doing the hardest part, which is actually speaking out loud every single day! What feels trickier for you right now: catching fast speech or jumping in with a reply?",
        vi: 'Khoan đã — anh đang làm tốt phần khó nhất rồi, đó là mở miệng nói mỗi ngày! Hiện tại anh thấy phần nào khó hơn: bắt kịp giọng nói nhanh hay bật ra câu trả lời?',
        hints: [
          { level: 'Cơ bản', text: 'Listening fast and replying quickly is still difficult for me.' },
          { level: 'Tự nhiên', text: "Catching fast native speech is tough, so I'm training my ear every morning." },
          { level: 'Chuẩn Mỹ', text: "Honestly, turning what I hear into an instant, natural reply — that's what I'm locking in right now." },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(travel|trip|weekend|plan|hobby|gym|sport|run|movie|car|tech|weather|rain|hot)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Ooh love that vibe! Having something fun to look forward to makes the whole week fly by. What's next on your bucket list?",
        vi: 'Ồ thích năng lượng đó quá! Có điều vui để mong chờ làm cả tuần trôi nhẹ tênh. Điểm tiếp theo trong danh sách mong ước của anh là gì?',
        hints: [
          { level: 'Cơ bản', text: 'I want to travel with my family and practice speaking English.' },
          { level: 'Tự nhiên', text: "I'm hoping to take a relaxing beach trip and stay consistent with my workouts." },
          { level: 'Chuẩn Mỹ', text: "Top of my list is taking a road trip in an EV and speaking English effortlessly on international trips!" },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  if (/(thank|thanks|bye|goodbye|see you|good night)/.test(lower)) {
    const picked = pickVariant([
      {
        coach: "Anytime! Seriously, you sounded super natural today — keep this momentum rolling and I'll catch you next session!",
        vi: 'Không có gì đâu anh! Thật sự hôm nay anh nói nghe cực kỳ tự nhiên — cứ giữ đà này nhé, hẹn anh buổi tới!',
        hints: [
          { level: 'Cơ bản', text: 'Thanks Emma, see you tomorrow!' },
          { level: 'Tự nhiên', text: 'Appreciate it Emma! Talk to you tomorrow.' },
          { level: 'Chuẩn Mỹ', text: "Thanks a ton, Emma — I'll catch you tomorrow morning!" },
        ],
      },
    ]);
    return { ...picked, upgrade };
  }

  // Rotating engaging daily follow-up prompts
  const followUps = [
    {
      coach: 'Oh nice, I love hearing that! By the way, what’s been the biggest highlight of your week so far?',
      vi: 'Ồ hay quá, thích nghe anh kể lắm! Nhân tiện, điểm nhấn lớn nhất trong tuần này của anh đến giờ là gì?',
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
    {
      coach: "Love your energy on that! Quick curveball: if a foreign client visits Vietnam for the first time, what local dish are you taking them to try first?",
      vi: 'Thích năng lượng câu đó quá! Đổi gió chút nha: nếu có khách nước ngoài lần đầu sang Việt Nam, anh sẽ dẫn họ ăn món gì đầu tiên?',
      hints: [
        { level: 'Cơ bản', text: 'I would take them for authentic Vietnamese pho and iced coffee.' },
        { level: 'Tự nhiên', text: "Definitely authentic bun cha or pho — international guests always fall in love with it." },
        { level: 'Chuẩn Mỹ', text: "First stop is legit street-style pho and a strong Vietnamese iced coffee — instant icebreaker!" },
      ],
    },
    {
      coach: "That makes total sense! Speaking of daily habits, are you more of an early-bird strategist or a late-night deep thinker?",
      vi: 'Quá hợp lý luôn! Nói tới thói quen hằng ngày, anh thuộc kiểu dậy sớm vạch chiến lược hay hay suy nghĩ sâu vào buổi tối?',
      hints: [
        { level: 'Cơ bản', text: 'I am definitely a morning person because my mind is fresh early in the day.' },
        { level: 'Tự nhiên', text: "Early bird for sure — I get my best strategic work done before nine a.m." },
        { level: 'Chuẩn Mỹ', text: "Mostly an early riser, though I love reviewing big ideas quietly late at night once things calm down." },
      ],
    },
    {
      coach: "Super sharp answer! Quick leadership question: what's one quality you always look for when hiring someone onto your team?",
      vi: 'Trả lời cực sắc! Câu hỏi lãnh đạo nhanh: phẩm chất số 1 anh luôn tìm khi tuyển người vào đội ngũ của mình là gì?',
      hints: [
        { level: 'Cơ bản', text: 'I look for people who are honest, proactive, and eager to learn.' },
        { level: 'Tự nhiên', text: "Ownership! I love working with people who solve problems instead of making excuses." },
        { level: 'Chuẩn Mỹ', text: "Hands down, hunger to grow and extreme ownership — skills can be trained, attitude can't." },
      ],
    },
    {
      coach: "Haha I respect that! By the way, if you could teleport anywhere in the world for dinner tonight, which city are you picking?",
      vi: 'Haha nể anh luôn! Nhân tiện, nếu tối nay anh có thể dịch chuyển tức thời tới bất kỳ thành phố nào trên thế giới để ăn tối, anh chọn đâu?',
      hints: [
        { level: 'Cơ bản', text: 'I would pick Tokyo for fresh sushi and great city views.' },
        { level: 'Tự nhiên', text: "Probably New York for a great steakhouse, or Tokyo for authentic ramen." },
        { level: 'Chuẩn Mỹ', text: "Easy — San Francisco by the bay for seafood, or Tokyo for an unforgettable omakase dinner!" },
      ],
    },
    {
      coach: "Ooh solid perspective! What's one piece of tech or gadget you use every single day that you seriously couldn't live without?",
      vi: 'Ồ góc nhìn chất quá! Có món đồ công nghệ nào anh dùng mỗi ngày mà thiếu nó là thấy thiếu hẳn không?',
      hints: [
        { level: 'Cơ bản', text: 'Definitely my smartphone and wireless earbuds for calls and podcasts.' },
        { level: 'Tự nhiên', text: "My phone and smartwatch — they keep my calendar and workouts completely on track." },
        { level: 'Chuẩn Mỹ', text: "Aside from my phone, noise-canceling earbuds are a lifesaver on flights and busy workdays." },
      ],
    },
    {
      coach: "Nice, you said that so smoothly! Let's switch gears — what's one thing you want to accomplish before this month wraps up?",
      vi: 'Hay quá, anh nói câu đó mượt ghê! Đổi chủ đề chút nhé — có một việc gì anh quyết tâm hoàn thành trước khi hết tháng này không?',
      hints: [
        { level: 'Cơ bản', text: 'I want to finish our monthly sales goal and keep my English streak.' },
        { level: 'Tự nhiên', text: "Hitting our region's monthly EV target while keeping my daily English streak unbroken." },
        { level: 'Chuẩn Mỹ', text: "Closing out the month above forecast and feeling even more effortless on English calls!" },
      ],
    },
    {
      coach: "I love how clear you are! Imagine you're pitching electric cars to a friend who's never driven an EV — what's your one-sentence hook?",
      vi: 'Thích cách anh nói rõ ràng ghê! Tưởng tượng anh đang rủ một người bạn chưa bao giờ lái xe điện thử xe — câu chốt 1 hơi của anh là gì?',
      hints: [
        { level: 'Cơ bản', text: 'It is super quiet, smooth, and saves you a lot of money on gas.' },
        { level: 'Tự nhiên', text: "Once you feel the silent instant acceleration, you'll never want to go back to gas!" },
        { level: 'Chuẩn Mỹ', text: "Just take it around the block once — whisper-quiet cabin, instant torque, and zero gas stations!" },
      ],
    },
    {
      coach: "Spot on! One more fun one — what's a small daily win that instantly puts you in a great mood?",
      vi: 'Chuẩn không cần chỉnh! Thêm một câu vui nữa nhé — thắng lợi nhỏ nào trong ngày giúp tâm trạng anh lên phơi phới ngay lập tức?',
      hints: [
        { level: 'Cơ bản', text: 'Finishing my morning tasks early and hearing good news from my team.' },
        { level: 'Tự nhiên', text: "A great workout in the morning or a happy customer picking up their new car!" },
        { level: 'Chuẩn Mỹ', text: "Knocking out my top priority before lunch and nailing a clean English speaking session!" },
      ],
    },
  ];

  const picked = pickVariant(followUps);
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
  // ==================== BỔ SUNG +14 TÌNH HUỐNG PHẢN XẠ 5 GIÂY (18 -> 32) ====================
  {
    id: 'rx-ev-7',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & EV',
    situationVi: 'CFO hỏi nhanh biên lợi nhuận gộp quý này có tăng không — Chốt ngắn gọn đầy tự tin!',
    coachAsk: 'Quick check — did our gross margin hold up this quarter?',
    modelBasic: 'Yes, our gross margin went up by three percent this quarter.',
    modelNative: 'Yes, gross margin expanded three percent thanks to a leaner cost structure and tighter overhead.',
    keyPhrase: 'expanded three percent thanks to a leaner cost structure',
  },
  {
    id: 'rx-ev-8',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & EV',
    situationVi: 'Nhà đầu tư hỏi thời gian hoàn vốn của 1 trạm sạc nhanh — Trả lời con số sắc nét!',
    coachAsk: 'How long is the payback period on one of your flagship fast-charging hubs?',
    modelBasic: 'Each charging hub pays back in about eighteen months.',
    modelNative: 'In high-traffic zones, our flagship hubs hit breakeven in sixteen to eighteen months.',
    keyPhrase: 'hit breakeven in sixteen to eighteen months',
  },
  {
    id: 'rx-ev-9',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & EV',
    situationVi: 'Khách hỏi trời nắng nóng ở Việt Nam có làm nhanh chai pin xe điện không — Giải thích rõ!',
    coachAsk: 'Does Vietnam\'s summer heat cause your EV batteries to degrade quickly?',
    modelBasic: 'No, our cooling system protects the battery very well in hot weather.',
    modelNative: 'Not at all — our active liquid thermal management keeps battery degradation minimal even in tropical heat.',
    keyPhrase: 'active liquid thermal management keeps degradation minimal',
  },
  {
    id: 'rx-ev-10',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & EV',
    situationVi: 'Đối tác hỏi xe điện bên anh cập nhật phần mềm kiểu gì — Khoe công nghệ OTA!',
    coachAsk: 'Do owners have to visit a dealer for software updates?',
    modelBasic: 'No, all software updates happen automatically over the air.',
    modelNative: 'Never — we push seamless over-the-air updates overnight so the vehicle keeps getting smarter.',
    keyPhrase: 'seamless over-the-air updates overnight',
  },
  {
    id: 'rx-ev-11',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & EV',
    situationVi: 'Khách hàng logistics hỏi có công cụ nào giảm thời gian xe nằm xưởng không — Nêu AI bảo trì dự đoán!',
    coachAsk: 'How do you help commercial fleets minimize unexpected downtime?',
    modelBasic: 'Our software checks battery and part health early before anything breaks.',
    modelNative: 'We combine live telemetry with AI predictive maintenance to alert fleet managers before a part ever fails.',
    keyPhrase: 'live telemetry with AI predictive maintenance',
  },
  {
    id: 'rx-ev-12',
    pack: 'ev',
    packLabel: '⚡ Giám đốc & EV',
    situationVi: 'Khách VIP đang rất giận vì xe giao trễ — Nói 1 câu hạ nhiệt và đưa giải pháp ngay!',
    coachAsk: 'My delivery slipped by four days — what are you going to do about it?',
    modelBasic: 'I am very sorry. We will give you a free loaner car today while we deliver yours.',
    modelNative: 'You have my word we will make this right today — we are sending a complimentary courtesy EV straight to your door.',
    keyPhrase: 'You have my word we will make this right today',
  },
  {
    id: 'rx-work-7',
    pack: 'work',
    packLabel: '💼 Họp & Lãnh đạo',
    situationVi: 'Phỏng vấn ứng viên quản lý bán hàng — Đặt 1 câu hỏi khai thác kinh nghiệm thực chiến!',
    coachAsk: 'I have managed retail teams for five years. What would you like to ask me?',
    modelBasic: 'Please tell me about a difficult sales target you achieved.',
    modelNative: 'Walk me through a time you took full ownership of an underperforming branch and turned it around.',
    keyPhrase: 'Walk me through a time you took full ownership',
  },
  {
    id: 'rx-work-8',
    pack: 'work',
    packLabel: '💼 Họp & Lãnh đạo',
    situationVi: 'Phản biện lịch sự trong cuộc họp khi đồng nghiệp đòi cắt ngân sách hậu mãi!',
    coachAsk: 'Let us cut twenty percent off after-sales service to fund lower prices — agree?',
    modelBasic: 'I do not agree because good service is very important for our customers.',
    modelNative: 'Fair point on pricing, though I have to gently push back — cutting service quality hurts long-term retention.',
    keyPhrase: 'Fair point, though I have to gently push back',
  },
  {
    id: 'rx-work-9',
    pack: 'work',
    packLabel: '💼 Họp & Lãnh đạo',
    situationVi: 'Góp ý khéo cho nhân viên tư vấn có phong thái tốt nhưng chăm sóc sau lái thử hơi chậm!',
    coachAsk: 'How did you think my client meeting went today, Director?',
    modelBasic: 'You spoke well, but you should follow up with customers faster.',
    modelNative: 'Your client rapport was awesome, and I want to share candid feedback so we can speed up your post-demo follow-up.',
    keyPhrase: 'Your rapport was awesome, and I want to share candid feedback',
  },
  {
    id: 'rx-work-10',
    pack: 'work',
    packLabel: '💼 Họp & Lãnh đạo',
    situationVi: 'Quản lý báo nhóm đang quá tải tuần này — Duyệt dời báo cáo phụ để tránh kiệt sức!',
    coachAsk: 'My team\'s bandwidth is maxed out — can we push the secondary report to next week?',
    modelBasic: 'Sure, focus on the main launch first and send that report next week.',
    modelNative: 'Appreciate the heads-up! Protect the team from burnout, nail the launch first, and send the secondary report Wednesday.',
    keyPhrase: 'Appreciate the heads-up! Protect the team from burnout',
  },
  {
    id: 'rx-life-7',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Đối tác vừa bay 16 tiếng từ Mỹ sang — Hỏi thăm sức khỏe và chuyện lệch múi giờ thật ấm áp!',
    coachAsk: 'Good to see you! Just landed from Los Angeles late last night.',
    modelBasic: 'Welcome! I hope you are not too tired from the long flight.',
    modelNative: 'So great to meet in person! Hope the jet lag is not hitting you too hard — have you had a chance to settle in?',
    keyPhrase: 'Hope the jet lag is not hitting you too hard',
  },
  {
    id: 'rx-life-8',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Cuối bữa tối tiếp đối tác quốc tế, họ đòi trả tiền — Từ chối hào phóng kiểu Mỹ!',
    coachAsk: 'Dinner was incredible — please let me grab the bill tonight!',
    modelBasic: 'No please, let me pay for dinner because you are my guest.',
    modelNative: 'Not a chance — you are our guest in Vietnam, dinner tonight is completely on me!',
    keyPhrase: 'Not a chance — tonight is completely on me',
  },
  {
    id: 'rx-life-9',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Chuyến bay nối chuyến bị hủy do bão — Nhờ nhân viên đổi sang chuyến sớm nhất ghế lối đi!',
    coachAsk: 'Sorry sir, your connecting flight was canceled due to weather. How can I help?',
    modelBasic: 'Please rebook me on the earliest flight tomorrow morning with an aisle seat.',
    modelNative: 'No worries, weather happens! Could you please rebook me on the earliest direct flight in an aisle seat?',
    keyPhrase: 'rebook me on the earliest direct flight in an aisle seat',
  },
  {
    id: 'rx-life-10',
    pack: 'life',
    packLabel: '☕ Đời sống & Du lịch',
    situationVi: 'Hôm nay anh hơi mệt trong người, xin đối tác dời bữa tối sang hôm khác bằng thành ngữ Mỹ!',
    coachAsk: 'Are we still on for dinner tonight at seven?',
    modelBasic: 'Sorry, I feel a little sick today so can we have dinner another day?',
    modelNative: 'I am feeling a bit under the weather today — mind if I take a rain check on dinner and catch up later this week?',
    keyPhrase: 'under the weather · take a rain check',
  },
];

