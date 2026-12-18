// USpeak Daily — Mở rộng Giáo trình Tiếng Anh Ngày 36–60 (+125 từ vựng thực chiến · Tuần 6–9)
// Bao gồm: Đàm phán & Chốt hợp đồng EV, Thuyết trình Ban Giám đốc & Xử lý khủng hoảng,
// Cụm động từ & Thành ngữ Mỹ bản xứ (Phrasal Verbs), và Công tác quốc tế / Đối tác VIP

function makeExpandedDay({ day, title, focusSound, xp = 140, tip, vocab, sentences, roleplay }) {
  return {
    day,
    title,
    focusSound,
    durationMin: 15,
    xp,
    tip,
    vocab: vocab.map(([word, ipa, pos, vi, example, wordTip]) => ({
      word,
      ipa,
      pos,
      vi,
      example,
      tip: wordTip,
    })),
    sentences: sentences.map(([text, ipa, vi]) => ({ text, ipa, vi })),
    roleplay: roleplay.map(([coach, vi, suggestion]) => ({ coach, vi, suggestion })),
  };
}

export const EXPANDED_WEEKS = [
  // ==================== TUẦN 6 (NGÀY 36–42): ĐÀM PHÁN, GIÁ CẢ & HỢP TÁC ĐẠI LÝ ====================
  {
    week: 6,
    category: 'ev-exec',
    title: 'Tuần 6: Đàm phán giá, Ký hợp đồng & Quản trị Đối tác',
    days: [
      makeExpandedDay({
        day: 36,
        title: 'Mở đầu đàm phán & Đặt mục tiêu đôi bên cùng thắng',
        focusSound: 'Nhấn trọng âm từ khóa đàm phán',
        tip: 'Người Mỹ đàm phán thẳng thắn nhưng ấm áp: luôn bắt đầu bằng mục tiêu chung ("win-win") trước khi đi vào giá.',
        vocab: [
          ['negotiate', '/nəˈɡoʊ.ʃi.eɪt/', 'verb', 'đàm phán, thương lượng', 'We are ready to negotiate a long-term fleet agreement.', 'Nhấn âm -GO-, âm "ti" đọc /ʃi/.'],
          ['win-win', '/ˌwɪnˈwɪn/', 'adj', 'đôi bên cùng có lợi', 'Our goal is to structure a true win-win partnership.', 'Đọc rõ hai nhịp đều /wɪn-wɪn/.'],
          ['leverage', '/ˈlev.ɚ.ɪdʒ/', 'noun', 'lợi thế đàm phán, đòn bẩy', 'Our nationwide charging network gives us strong leverage.', 'Giọng Mỹ đọc /ˈlev.ɚ.ɪdʒ/ (không đọc "li-vơ").'],
          ['term sheet', '/tɝːm ʃiːt/', 'noun', 'bản điều khoản khung hợp đồng', 'Let us review the term sheet before drafting the final contract.', 'Kéo dài /iː/ ở "sheet".'],
          ['proposal', '/prəˈpoʊ.zəl/', 'noun', 'đề xuất, phương án chào giá', 'Thank you for sending over such a clear proposal.', 'Nhấn mạnh âm -PO-, âm "s" rung /z/.'],
        ],
        sentences: [
          ['Our goal today is to build a true win-win partnership.', '/aʊr ɡoʊl təˈdeɪ ɪz tuː bɪld ə truː ˌwɪnˈwɪn ˈpɑːrt.nɚ.ʃɪp/', 'Mục tiêu hôm nay của chúng ta là xây dựng quan hệ hợp tác đôi bên cùng thắng.'],
          ['Let us walk through the term sheet before we negotiate pricing.', '/lets wɔːk θruː ðə tɝːm ʃiːt bɪˈfɔːr wiː nəˈɡoʊ.ʃi.eɪt ˈpraɪ.sɪŋ/', 'Hãy cùng đi qua bản điều khoản khung trước khi đàm phán giá nhé.'],
          ['Our fast-charging network gives dealers huge commercial leverage.', '/aʊr fæst ˈtʃɑːr.dʒɪŋ ˈnet.wɝːk ɡɪvz ˈdiː.lɚz hjuːdʒ kəˈmɝː.ʃəl ˈlev.ɚ.ɪdʒ/', 'Mạng lưới sạc nhanh mang lại lợi thế thương mại cực lớn cho đại lý.'],
        ],
        roleplay: [
          ['Thanks for sitting down with us. What is your main goal for today\'s negotiation?', 'Cảm ơn anh đã ngồi trao đổi. Mục tiêu chính của anh trong buổi đàm phán hôm nay là gì?', 'Our main goal is to build a win-win partnership and align on the term sheet today.'],
          ['Sounds great. What makes your proposal stand out from competitors?', 'Nghe tuyệt đấy. Điều gì làm đề xuất của anh nổi bật hơn đối thủ?', 'Our nationwide charging network and strong after-sales support give our partners real leverage.'],
        ],
      }),
      makeExpandedDay({
        day: 37,
        title: 'Thương lượng chiết khấu, Biên lợi nhuận & Dòng tiền',
        focusSound: 'Đọc số liệu & tài chính rõ nét',
        tip: 'Khi từ chối giảm giá sâu, hãy đổi sang ưu đãi theo sản lượng ("volume-based discount tier") để giữ biên lợi nhuận.',
        vocab: [
          ['profit margin', '/ˈprɑː.fɪt ˈmɑːr.dʒɪn/', 'noun', 'biên lợi nhuận', 'We need to protect our dealer profit margin this quarter.', 'Nhấn âm đầu cả hai từ, bật /dʒ/ ở "margin".'],
          ['discount tier', '/ˈdɪs.kaʊnt tɪr/', 'noun', 'mức chiết khấu theo bậc sản lượng', 'Orders over fifty units unlock the next discount tier.', 'Nhấn DIS- ở "discount" khi là danh từ.'],
          ['cash flow', '/kæʃ floʊ/', 'noun', 'dòng tiền', 'Flexible payment terms will improve your cash flow.', 'Tròn môi nhẹ cuối /oʊ/ ở "flow".'],
          ['breakeven', '/ˌbreɪkˈiː.vən/', 'noun', 'điểm hòa vốn', 'Most fleet buyers reach breakeven within eighteen months.', 'Đọc liền "break-even" không ngắt quãng.'],
          ['incentive', '/ɪnˈsen.t̬ɪv/', 'noun', 'chính sách thưởng, khuyến khích bán hàng', 'We rolled out a new quarterly sales incentive for top performers.', 'Nhấn âm -SEN-, "t" thành Flap-T /t̬/.'],
        ],
        sentences: [
          ['Volume orders over fifty units unlock a higher discount tier.', '/ˈvɑːl.juːm ˈɔːr.dɚz ˈoʊ.vɚ ˈfɪf.ti ˈjuː.nɪts ʌnˈlɑːk ə ˈhaɪ.ɚ ˈdɪs.kaʊnt tɪr/', 'Đơn hàng trên 50 xe sẽ mở khóa bậc chiết khấu cao hơn.'],
          ['Our flexible payment schedule protects your monthly cash flow.', '/aʊr ˈflek.sə.bəl ˈpeɪ.mənt ˈskedʒ.uːl prəˈtekts jʊr ˈmʌnθ.li kæʃ floʊ/', 'Lịch thanh toán linh hoạt giúp bảo vệ dòng tiền hàng tháng của anh.'],
          ['Lower energy costs help commercial fleets hit breakeven much faster.', '/ˈloʊ.ɚ ˈen.ɚ.dʒi kɔːsts help kəˈmɝː.ʃəl fliːts hɪt ˌbreɪkˈiː.vən mʌtʃ ˈfæs.tɚ/', 'Chi phí năng lượng thấp hơn giúp đội xe thương mại hòa vốn nhanh hơn nhiều.'],
        ],
        roleplay: [
          ['Your unit price is a little higher than what we budgeted. Can you cut ten percent?', 'Đơn giá bên anh hơi cao hơn ngân sách bên tôi. Giảm 10% được không?', 'To protect quality and profit margin, we can unlock a higher discount tier if we commit to fifty units.'],
          ['And how quickly do fleets usually recover the upfront cost?', 'Và các đội xe thường thu hồi vốn ban đầu trong bao lâu?', 'With lower charging and maintenance costs, most fleets reach breakeven in under eighteen months.'],
        ],
      }),
      makeExpandedDay({
        day: 38,
        title: 'Cam kết dịch vụ hậu mãi, Bảo hành & Phụ tùng',
        focusSound: 'Âm /r/ Mỹ và đuôi -ty/-ry',
        tip: 'Khách hàng xe điện quan tâm nhất là hậu mãi & phụ tùng. Nói rõ cam kết thời gian phản hồi ("SLA") sẽ chốt deal cực nhanh.',
        vocab: [
          ['after-sales', '/ˈæf.tɚ seɪlz/', 'adj', 'hậu mãi sau bán hàng', 'Strong after-sales service turns buyers into brand advocates.', 'Bật /z/ cuối ở "sales".'],
          ['spare parts', '/sper pɑːrts/', 'noun', 'phụ tùng thay thế', 'We keep critical spare parts stocked locally for rapid repair.', 'Bật rõ /s/ cuối "parts".'],
          ['uptime', '/ˈʌp.taɪm/', 'noun', 'thời gian xe vận hành ổn định (không nằm xưởng)', 'Commercial fleets care most about maximizing vehicle uptime.', 'Nhấn âm đầu UP-.'],
          ['warranty claim', '/ˈwɔːr.ən.t̬i kleɪm/', 'noun', 'yêu cầu bảo hành', 'We approve standard warranty claims within twenty-four hours.', 'Flap-T ở "warranty", khép môi /m/ ở "claim".'],
          ['turnaround time', '/ˈtɝːn.ə.raʊnd taɪm/', 'noun', 'thời gian xử lý hoàn tất', 'Our service centers cut repair turnaround time by thirty percent.', 'Nối âm "turn-around" mượt mà.'],
        ],
        sentences: [
          ['We stock key spare parts locally to guarantee fast turnaround time.', '/wiː stɑːk kiː sper pɑːrts ˈloʊ.kəl.i tuː ˌɡer.ənˈtiː fæst ˈtɝːn.ə.raʊnd taɪm/', 'Chúng tôi dự trữ phụ tùng thiết yếu tại chỗ để đảm bảo thời gian xử lý nhanh.'],
          ['Fast warranty claims keep commercial fleet uptime above ninety-eight percent.', '/fæst ˈwɔːr.ən.t̬i kleɪmz kiːp kəˈmɝː.ʃəl fliːt ˈʌp.taɪm əˈbʌv ˈnaɪn.t̬i eɪt pɚˈsent/', 'Xử lý bảo hành nhanh giúp tỷ lệ xe vận hành ổn định trên 98%.'],
          ['Reliable after-sales support is our strongest long-term advantage.', '/rɪˈlaɪ.ə.bəl ˈæf.tɚ seɪlz səˈpɔːrt ɪz aʊr ˈstrɔːŋ.ɡɪst lɔːŋ tɝːm ædˈvæn.t̬ɪdʒ/', 'Dịch vụ hậu mãi đáng tin cậy là lợi thế dài hạn mạnh nhất của chúng tôi.'],
        ],
        roleplay: [
          ['If one of our vehicles needs service, how fast can your team get it back on the road?', 'Nếu xe bên tôi cần sửa chữa, đội ngũ anh đưa xe hoạt động lại nhanh cỡ nào?', 'Because we keep spare parts stocked locally, our average turnaround time is under twenty-four hours.'],
          ['That sounds reassuring. How smooth is the warranty claim process?', 'Nghe yên tâm đấy. Quy trình yêu cầu bảo hành có nhanh gọn không?', 'Super smooth — standard warranty claims are approved digitally the same day to maximize your uptime.'],
        ],
      }),
      makeExpandedDay({
        day: 39,
        title: 'Quản trị mạng lưới đại lý & Mở rộng thị trường',
        focusSound: 'Nối phụ âm – nguyên âm mượt mà',
        tip: 'Dùng các động từ mạnh như "roll out", "scale up", "onboard" khi trao đổi về mở rộng hệ thống đại lý.',
        vocab: [
          ['territory', '/ˈter.ə.tɔːr.i/', 'noun', 'khu vực phân phối, địa bàn', 'Each flagship partner manages an assigned regional territory.', 'Giọng Mỹ đọc rõ 4 âm tiết /ˈter.ə.tɔːr.i/.'],
          ['onboard', '/ˈɑːn.bɔːrd/', 'verb', 'tiếp nhận & đào tạo hòa nhập (đại lý/nhân sự mới)', 'We plan to onboard twelve new dealers this quarter.', 'Uốn lưỡi /r/ ở "board".'],
          ['roll out', '/roʊl aʊt/', 'phrasal verb', 'triển khai đồng loạt ra thị trường', 'We will roll out the updated showroom experience next month.', 'Nối "roll-out" thành một cụm.'],
          ['foot traffic', '/fʊt ˈtræf.ɪk/', 'noun', 'lượng khách ghé showroom', 'Weekend test-drive events doubled our showroom foot traffic.', 'Âm /æ/ mở miệng rộng ở "traffic".'],
          ['retention', '/rɪˈten.ʃən/', 'noun', 'tỷ lệ giữ chân khách hàng', 'Great customer care drives higher retention and referrals.', 'Nhấn mạnh âm -TEN-.'],
        ],
        sentences: [
          ['We plan to onboard twelve new dealer partners across the southern territory.', '/wiː plæn tuː ˈɑːn.bɔːrd twelv nuː ˈdiː.lɚ ˈpɑːrt.nɚz əˈkrɔːs ðə ˈsʌð.ɚn ˈter.ə.tɔːr.i/', 'Chúng tôi dự kiến tiếp nhận 12 đối tác đại lý mới tại khu vực phía Nam.'],
          ['Weekend test-drive festivals significantly boosted showroom foot traffic.', '/ˈwiːk.end test draɪv ˈfes.tə.vəlz sɪɡˈnɪf.ə.kənt.li ˈbuːs.tɪd ˈʃoʊ.ruːm fʊt ˈtræf.ɪk/', 'Các sự kiện lái thử cuối tuần đã tăng mạnh lượng khách ghé showroom.'],
          ['High customer retention reduces acquisition costs over time.', '/haɪ ˈkʌs.tə.mɚ rɪˈten.ʃən rɪˈduː.sɪz ˌæk.wəˈzɪʃ.ən kɔːsts ˈoʊ.vɚ taɪm/', 'Tỷ lệ giữ chân khách cao giúp giảm chi phí tìm khách mới theo thời gian.'],
        ],
        roleplay: [
          ['How are we expanding our dealer presence in Q3?', 'Quý 3 này mình mở rộng hệ thống đại lý thế nào anh?', 'We are onboarding twelve new partners and rolling out upgraded test-drive events to boost foot traffic.'],
          ['What KPI matters most after a showroom opens?', 'Chỉ số nào quan trọng nhất sau khi showroom khai trương?', 'Conversion rate first, followed closely by customer retention and service satisfaction.'],
        ],
      }),
      makeExpandedDay({
        day: 40,
        title: 'Chuỗi cung ứng, Tiến độ giao hàng & Tồn kho',
        focusSound: 'Phân biệt âm /l/ cuối và cụm phụ âm',
        tip: 'Khi trao đổi tiến độ giao hàng, luôn đi kèm con số & thời hạn cụ thể để đối tác cảm thấy chuyên nghiệp.',
        vocab: [
          ['supply chain', '/səˈplaɪ tʃeɪn/', 'noun', 'chuỗi cung ứng', 'We streamlined our supply chain to prevent delivery delays.', 'Bật /tʃ/ rõ ở "chain".'],
          ['inventory', '/ˈɪn.vən.tɔːr.i/', 'noun', 'hàng tồn kho', 'Real-time dashboards help us balance dealer inventory.', 'Giọng Mỹ nhấn âm đầu IN-.'],
          ['allocation', '/ˌæl.əˈkeɪ.ʃən/', 'noun', 'sự phân bổ (xe/ngân sách)', 'High-performing showrooms receive priority vehicle allocation.', 'Nhấn mạnh âm -KAY-.'],
          ['backlog', '/ˈbæk.lɑːɡ/', 'noun', 'lượng đơn hàng tồn đọng chờ giao', 'We cleared eighty percent of last month\'s delivery backlog.', 'Mở rộng /æ/ ở "back".'],
          ['milestone', '/ˈmaɪl.stoʊn/', 'noun', 'cột mốc quan trọng', 'Delivering our ten-thousandth EV was a major milestone.', 'Đọc rõ "mile-stone".'],
        ],
        sentences: [
          ['We cleared eighty percent of the delivery backlog ahead of schedule.', '/wiː klɪrd ˈeɪ.t̬i pɚˈsent ʌv ðə dɪˈlɪv.ɚ.i ˈbæk.lɑːɡ əˈhed ʌv ˈskedʒ.uːl/', 'Chúng tôi đã giải quyết 80% đơn hàng tồn đọng sớm hơn kế hoạch.'],
          ['Top showrooms receive priority vehicle allocation each month.', '/tɑːp ˈʃoʊ.ruːmz rɪˈsiːv praɪˈɔːr.ə.t̬i ˈviː.ə.kəl ˌæl.əˈkeɪ.ʃən iːtʃ mʌnθ/', 'Các showroom xuất sắc nhận ưu tiên phân bổ xe mỗi tháng.'],
          ['Tighter inventory planning keeps our supply chain agile and lean.', '/ˈtaɪ.t̬ɚ ˈɪn.vən.tɔːr.i ˈplæn.ɪŋ kiːps aʊr səˈplaɪ tʃeɪn ˈædʒ.əl ænd liːn/', 'Hoạch định tồn kho chặt chẽ giúp chuỗi cung ứng linh hoạt và tinh gọn.'],
        ],
        roleplay: [
          ['Customers are asking when their pre-ordered SUVs will arrive. How is our backlog?', 'Khách hàng đang hỏi bao giờ xe SUV đặt trước sẽ giao. Lượng đơn tồn sao rồi anh?', 'Good news — we cleared eighty percent of the backlog and increased vehicle allocation for top showrooms.'],
          ['Awesome! What is our next big delivery milestone?', 'Tuyệt quá! Cột mốc giao xe lớn tiếp theo của mình là gì?', 'Crossing ten thousand cumulative deliveries by the end of this quarter.'],
        ],
      }),
      makeExpandedDay({
        day: 41,
        title: 'Chốt hợp đồng, Ký kết & Điều khoản thanh toán',
        focusSound: 'Ngữ điệu tự tin khi chốt thỏa thuận',
        tip: 'Người Mỹ rất thích cách chốt ngắn gọn rõ ràng: "If we\'re aligned on these terms, let\'s get this signed this week."',
        vocab: [
          ['finalize', '/ˈfaɪ.nəl.aɪz/', 'verb', 'hoàn tất, chốt lần cuối', 'Let us finalize the agreement by Friday afternoon.', 'Nhấn âm đầu FI-, bật /z/ cuối.'],
          ['sign off on', '/saɪn ɔːf ɑːn/', 'phrasal verb', 'ký duyệt thông qua', 'Legal will sign off on the updated contract tomorrow.', 'Nối "sign-off-on" rất tự nhiên.'],
          ['deposit', '/dɪˈpɑː.zɪt/', 'noun', 'tiền đặt cọc', 'Production begins as soon as we receive the initial deposit.', 'Nhấn mạnh âm -PO-.'],
          ['exclusivity', '/ˌek.skluːˈsɪv.ə.t̬i/', 'noun', 'quyền độc quyền phân phối', 'Exclusivity requires hitting minimum quarterly sales targets.', 'Nhấn âm -SIV-, Flap-T ở cuối.'],
          ['commitment', '/kəˈmɪt.mənt/', 'noun', 'cam kết chắc chắn', 'We appreciate your strong commitment to electric mobility.', 'Nhấn âm -MIT-.'],
        ],
        sentences: [
          ['If we are aligned on the deposit terms, let us finalize this by Friday.', '/ɪf wiː ɑːr əˈlaɪnd ɑːn ðə dɪˈpɑː.zɪt tɝːmz lets ˈfaɪ.nəl.aɪz ðɪs baɪ ˈfraɪ.deɪ/', 'Nếu hai bên thống nhất điều khoản đặt cọc, hãy chốt xong trước thứ Sáu nhé.'],
          ['Our legal team will sign off on the exclusivity clause tomorrow.', '/aʊr ˈliː.ɡəl tiːm wɪl saɪn ɔːf ɑːn ðiː ˌek.skluːˈsɪv.ə.t̬i klɔːz təˈmɔːr.oʊ/', 'Đội pháp chế sẽ ký duyệt điều khoản độc quyền vào ngày mai.'],
          ['Thank you for your commitment — we are excited to grow together.', '/ˈθæŋk juː fɔːr jʊr kəˈmɪt.mənt wiː ɑːr ɪkˈsaɪ.t̬ɪd tuː ɡroʊ təˈɡeð.ɚ/', 'Cảm ơn cam kết của anh — chúng tôi rất hào hứng cùng phát triển.'],
        ],
        roleplay: [
          ['We reviewed every clause and everything looks fair. What is our next step?', 'Bên tôi xem hết các điều khoản thấy rất hợp lý. Bước tiếp theo là gì anh?', 'Once legal signs off tomorrow, we can finalize the agreement and lock in your initial deposit by Friday.'],
          ['Deal! Looking forward to working with your team.', 'Chốt nhé! Rất mong được hợp tác với đội ngũ anh.', 'Thank you for your commitment — we are thrilled to build this partnership together!'],
        ],
      }),
      makeExpandedDay({
        day: 42,
        title: 'Ôn Tuần 6: Phiên Đàm phán Chốt Hợp đồng 50 Xe Điện',
        focusSound: 'Tổng hợp phong thái đàm phán Giám đốc Mỹ',
        tip: 'Luyện đọc cả 3 câu liền mạch không ngắt chữ — tập trung giữ giọng trầm ấm và chắc chắn.',
        vocab: [
          ['upsell', '/ˈʌp.sel/', 'verb', 'bán kèm gói nâng cấp giá trị cao hơn', 'Consultants can upsell home chargers during vehicle handover.', 'Nhấn âm đầu UP-.'],
          ['renewal', '/rɪˈnuː.əl/', 'noun', 'gia hạn hợp đồng', 'High fleet uptime guarantees smooth annual contract renewal.', 'Nhấn âm -NEW-.'],
          ['transparent', '/trænˈsper.ənt/', 'adj', 'minh bạch, rõ ràng', 'We keep our pricing structure completely transparent.', 'Nhấn mạnh âm -SPER-.'],
          ['mutual', '/ˈmjuː.tʃu.əl/', 'adj', 'lẫn nhau, song phương', 'Long-term deals thrive on mutual trust and clear KPIs.', 'Âm "t" đọc /tʃ/ -> "MYOO-choo-uhl".'],
          ['close the deal', '/kloʊz ðə diːl/', 'phrase', 'chốt hợp đồng thành công', 'A live test drive is the fastest way to close the deal.', 'Đọc /z/ ở "close" (động từ).'],
        ],
        sentences: [
          ['Transparent pricing and mutual trust help us close the deal smoothly.', '/trænˈsper.ənt ˈpraɪ.sɪŋ ænd ˈmjuː.tʃu.əl trʌst help ʌs kloʊz ðə diːl ˈsmuːð.li/', 'Giá cả minh bạch và niềm tin song phương giúp chúng ta chốt hợp đồng suôn sẻ.'],
          ['High uptime makes annual contract renewal an easy decision.', '/haɪ ˈʌp.taɪm meɪks ˈæn.ju.əl ˈkɑːn.trækt rɪˈnuː.əl ən ˈiː.zi dɪˈsɪʒ.ən/', 'Tỷ lệ xe vận hành cao giúp việc gia hạn hợp đồng hàng năm cực kỳ dễ dàng.'],
          ['Let us schedule a quick executive test drive to close the deal this week.', '/lets ˈskedʒ.uːl ə kwɪk ɪɡˈzek.jə.t̬ɪv test draɪv tuː kloʊz ðə diːl ðɪs wiːk/', 'Hãy xếp lịch lái thử nhanh để chốt hợp đồng trong tuần này nhé.'],
        ],
        roleplay: [
          ['We have almost everything agreed. How should we wrap up before signing?', 'Gần như mọi thứ đã thống nhất. Mình chốt gọn thế nào trước khi ký anh?', 'Let us confirm the transparent pricing sheet, schedule your team\'s test drive, and close the deal by Friday.'],
          ['Perfect. You have our full trust.', 'Hoàn hảo. Anh có trọn vẹn niềm tin từ chúng tôi.', 'Thank you — mutual trust is the foundation of a long-term renewal partnership.'],
        ],
      }),
    ],
  },

  // ==================== TUẦN 7 (NGÀY 43–49): THUYẾT TRÌNH BAN GIÁM ĐỐC & XỬ LÝ KHỦNG HOẢNG ====================
  {
    week: 7,
    category: 'ev-exec',
    title: 'Tuần 7: Thuyết trình Ban Giám đốc, Số liệu & Xử lý Khủng hoảng',
    days: [
      makeExpandedDay({
        day: 43,
        title: 'Mở bài Thuyết trình & Đưa ra Kết luận trước (Bottom-Line Up Front)',
        focusSound: 'Ngắt nhịp uy quyền kiểu thuyết trình Mỹ',
        tip: 'Phong cách họp Mỹ đi thẳng vào kết luận ngay 30 giây đầu ("Executive Summary / Key Takeaway") rồi mới giải thích chi tiết.',
        vocab: [
          ['executive summary', '/ɪɡˈzek.jə.t̬ɪv ˈsʌm.ɚ.i/', 'noun', 'tóm tắt điều hành ngắn gọn', 'Let me start with a two-minute executive summary.', 'Nhấn -ZEC- và SUM-.'],
          ['key takeaway', '/kiː ˈteɪk.ə.weɪ/', 'noun', 'điểm mấu chốt cần nhớ nhất', 'The key takeaway is that our EV demand grew forty percent.', 'Nối "take-away" mượt mà.'],
          ['year-over-year', '/jɪr ˈoʊ.vɚ jɪr/', 'adj', 'so với cùng kỳ năm ngoái (YoY)', 'Our regional revenue jumped thirty-two percent year-over-year.', 'Nối nhanh "year-over-year".'],
          ['highlight', '/ˈhaɪ.laɪt/', 'verb', 'làm nổi bật, nhấn mạnh', 'I want to highlight three wins from this quarter.', 'Bật rõ /t/ cuối nhẹ nhàng.'],
          ['agenda', '/əˈdʒen.də/', 'noun', 'chương trình cuộc họp', 'First, let us quickly align on today\'s agenda.', 'Nhấn mạnh âm -JEN-.'],
        ],
        sentences: [
          ['Let me start with a quick executive summary of our Q2 results.', '/let miː stɑːrt wɪð ə kwɪk ɪɡˈzek.jə.t̬ɪv ˈsʌm.ɚ.i ʌv aʊr kjuː tuː rɪˈzʌlts/', 'Để tôi bắt đầu bằng bản tóm tắt điều hành nhanh về kết quả Quý 2.'],
          ['The key takeaway is thirty-two percent year-over-year revenue growth.', '/ðə kiː ˈteɪk.ə.weɪ ɪz ˈθɝː.t̬i tuː pɚˈsent jɪr ˈoʊ.vɚ jɪr ˈrev.ə.nuː ɡroʊθ/', 'Điểm mấu chốt là doanh thu tăng trưởng 32% so với cùng kỳ năm ngoái.'],
          ['I would like to highlight three operational wins on today\'s agenda.', '/aɪ wʊd laɪk tuː ˈhaɪ.laɪt θriː ˌɑː.pəˈreɪ.ʃən.əl wɪnz ɑːn təˈdeɪz əˈdʒen.də/', 'Tôi muốn nhấn mạnh 3 thành tích vận hành trong chương trình hôm nay.'],
        ],
        roleplay: [
          ['Good morning! We have fifteen minutes with the Board. How will you open?', 'Chào buổi sáng! Mình có 15 phút với Ban Giám đốc. Anh sẽ mở lời thế nào?', 'I will open with a two-minute executive summary and highlight our thirty-two percent year-over-year growth.'],
          ['Sharp opening! What is the one key takeaway you want the CEO to remember?', 'Mở bài rất sắc! Một điểm mấu chốt anh muốn CEO nhớ nhất là gì?', 'The key takeaway is that our showroom conversion jumped while customer acquisition cost dropped.'],
        ],
      }),
      makeExpandedDay({
        day: 44,
        title: 'Phân tích Điểm nghẽn & Tìm Nguyên nhân gốc rễ',
        focusSound: 'Tách cụm từ logic khi giải trình',
        tip: 'Khi báo cáo sự cố, lãnh đạo Mỹ không đổ lỗi cá nhân mà tập trung vào "bottleneck" (điểm nghẽn) và "root cause" (nguyên nhân gốc).',
        vocab: [
          ['bottleneck', '/ˈbɑːt̬.əl.nek/', 'noun', 'điểm nghẽn quy trình', 'We identified a bottleneck in the loan approval step.', 'Flap-T ở "bottle" -> /ˈbɑːt̬.əl.nek/.'],
          ['root cause', '/ruːt kɔːz/', 'noun', 'nguyên nhân gốc rễ', 'Let us fix the root cause instead of just the symptoms.', 'Kéo dài /uː/ ở "root", rung /z/ ở "cause".'],
          ['action plan', '/ˈæk.ʃən plæn/', 'noun', 'kế hoạch hành động cụ thể', 'Here is our thirty-day action plan to double test drives.', 'Âm /æ/ mở miệng rõ cả hai từ.'],
          ['underperform', '/ˌʌn.dɚ.pɚˈfɔːrm/', 'verb', 'hoạt động dưới mức kỳ vọng', 'Two branches underperformed due to limited demo cars.', 'Nhấn âm -FORM.'],
          ['streamline', '/ˈstriːm.laɪn/', 'verb', 'tinh gọn quy trình cho nhanh mượt', 'We streamlined our handover checklist from ten steps to four.', 'Cụm /str/ bật gọn không thêm "ơ".'],
        ],
        sentences: [
          ['We found the root cause of the bottleneck in our loan approval flow.', '/wiː faʊnd ðə ruːt kɔːz ʌv ðə ˈbɑːt̬.əl.nek ɪn aʊr loʊn əˈpruː.vəl floʊ/', 'Chúng tôi đã tìm ra nguyên nhân gốc của điểm nghẽn ở khâu duyệt vay.'],
          ['Our thirty-day action plan will streamline vehicle delivery.', '/aʊr ˈθɝː.t̬i deɪ ˈæk.ʃən plæn wɪl ˈstriːm.laɪn ˈviː.ə.kəl dɪˈlɪv.ɚ.i/', 'Kế hoạch hành động 30 ngày sẽ tinh gọn quy trình giao xe.'],
          ['Instead of blaming anyone, let us fix the system bottleneck together.', '/ɪnˈsted ʌv ˈbleɪ.mɪŋ ˈen.i.wʌn lets fɪks ðə ˈsɪs.təm ˈbɑːt̬.əl.nek təˈɡeð.ɚ/', 'Thay vì đổ lỗi cho ai, hãy cùng nhau tháo gỡ điểm nghẽn hệ thống.'],
        ],
        roleplay: [
          ['Why did the central region underperform last month?', 'Tại sao khu vực miền Trung đạt dưới chỉ tiêu tháng trước anh?', 'The root cause was a bottleneck in loan approvals, and we already have a thirty-day action plan to streamline it.'],
          ['How soon will we see results from your action plan?', 'Bao lâu nữa mình sẽ thấy kết quả từ kế hoạch hành động đó?', 'By cutting approval time in half, we expect conversions to bounce back within three weeks.'],
        ],
      }),
      makeExpandedDay({
        day: 45,
        title: 'Xử lý Khủng hoảng & Trấn an Khách hàng bình tĩnh',
        focusSound: 'Giọng trầm ổn, đồng cảm & chắc chắn',
        tip: 'Công thức xử lý khủng hoảng chuẩn Mỹ: Đồng cảm ("I hear your concern") → Trách nhiệm ("We take full ownership") → Giải pháp ngay ("Here is what we are doing right now").',
        vocab: [
          ['reassure', '/ˌriː.əˈʃʊr/', 'verb', 'trấn an, tạo sự yên tâm', 'I called personally to reassure you that your fleet is our top priority.', 'Nhấn âm -SURE /ʃʊr/.'],
          ['mitigate', '/ˈmɪt̬.ə.ɡeɪt/', 'verb', 'giảm thiểu rủi ro/thiệt hại', 'We deployed mobile service vans to mitigate any downtime.', 'Flap-T ở giữa -> /ˈmɪt̬.ə.ɡeɪt/.'],
          ['contingency', '/kənˈtɪn.dʒən.si/', 'noun', 'phương án dự phòng', 'Always prepare a contingency plan before a major launch.', 'Nhấn âm -TIN-.'],
          ['escalate', '/ˈes.kə.leɪt/', 'verb', 'chuyển cấp cao xử lý khẩn', 'If a repair takes over twenty-four hours, escalate it to me.', 'Nhấn âm đầu ES-.'],
          ['take ownership', '/teɪk ˈoʊ.nɚ.ʃɪp/', 'phrase', 'nhận trách nhiệm trọn vẹn', 'As leaders, we take full ownership and fix problems fast.', 'Đọc rõ "owner-ship".'],
        ],
        sentences: [
          ['We take full ownership of this delay and are fixing it right now.', '/wiː teɪk fʊl ˈoʊ.nɚ.ʃɪp ʌv ðɪs dɪˈleɪ ænd ɑːr ˈfɪk.sɪŋ ɪt raɪt naʊ/', 'Chúng tôi nhận hoàn toàn trách nhiệm về sự chậm trễ này và đang xử lý ngay lập tức.'],
          ['Our contingency plan will mitigate any impact on your daily operations.', '/aʊr kənˈtɪn.dʒən.si plæn wɪl ˈmɪt̬.ə.ɡeɪt ˈen.i ˈɪm.pækt ɑːn jʊr ˈdeɪ.li ˌɑː.pəˈreɪ.ʃənz/', 'Phương án dự phòng sẽ giảm thiểu mọi ảnh hưởng tới vận hành hàng ngày của anh.'],
          ['Please escalate any urgent VIP case directly to my desk.', '/pliːz ˈes.kə.leɪt ˈen.i ˈɝː.dʒənt ˌviː.aɪˈpiː keɪs dɪˈrekt.li tuː maɪ desk/', 'Hãy chuyển ngay bất kỳ trường hợp VIP khẩn cấp nào trực tiếp lên tôi.'],
        ],
        roleplay: [
          ['A key corporate client is upset because two vehicles were delayed. How do you respond?', 'Một khách hàng doanh nghiệp lớn đang bức xúc vì 2 xe giao trễ. Anh phản hồi sao?', 'I will call them directly, take full ownership, and activate our contingency plan with loaner cars today.'],
          ['What will you say to reassure their Operations Director?', 'Anh sẽ nói gì để trấn an Giám đốc Vận hành của họ?', 'I want to reassure you that your uptime is our top priority, and I am personally overseeing delivery until every car arrives.'],
        ],
      }),
      makeExpandedDay({
        day: 46,
        title: 'Trả lời câu hỏi khó (Q&A) & Phản biện lịch thiệp',
        focusSound: 'Cụm chuyển tiếp mượt mà khi cần 2 giây suy nghĩ',
        tip: 'Khi bị hỏi bất ngờ bằng tiếng Anh, dùng câu đệm thông minh ("That\'s a great question — let me break it down in two parts") để vừa có 3 giây suy nghĩ vừa cực chuyên nghiệp!',
        vocab: [
          ['break it down', '/breɪk ɪt daʊn/', 'phrasal verb', 'phân tích tách nhỏ ra cho dễ hiểu', 'Great question — let me break it down into two key factors.', 'Nối "break-it-down" mượt.'],
          ['pushback', '/ˈpʊʃ.bæk/', 'noun', 'sự phản đối, ý kiến trái chiều', 'We expected some price pushback, so we prepared a TCO sheet.', 'Nhấn PUSH-.'],
          ['perspective', '/pɚˈspek.tɪv/', 'noun', 'góc nhìn, quan điểm', 'From a customer perspective, home charging saves hours every week.', 'Nhấn âm -SPEC-.'],
          ['data-driven', '/ˈdeɪ.t̬ə ˈdrɪv.ən/', 'adj', 'dựa trên số liệu thực tế', 'Every budget request we make is completely data-driven.', 'Flap-T ở "data" -> /ˈdeɪ.t̬ə/.'],
          ['clarify', '/ˈkler.ə.faɪ/', 'verb', 'làm rõ lại ý', 'Just to clarify, this target covers both retail and fleet sales.', 'Nhấn âm đầu CLER-.'],
        ],
        sentences: [
          ['That is a great question — let me break it down from two perspectives.', '/ðæts ə ɡreɪt ˈkwes.tʃən let miː breɪk ɪt daʊn frʌm tuː pɚˈspek.tɪvz/', 'Câu hỏi rất hay — để tôi phân tích rõ theo hai góc nhìn.'],
          ['Just to clarify, our forecast is completely data-driven.', '/dʒʌst tuː ˈkler.ə.faɪ aʊr ˈfɔːr.kæst ɪz kəmˈpliːt.li ˈdeɪ.t̬ə ˈdrɪv.ən/', 'Xin làm rõ thêm là dự báo của chúng tôi hoàn toàn dựa trên dữ liệu thực tế.'],
          ['Whenever we get pushback on range, we invite clients for a real test drive.', '/wenˈev.ɚ wiː ɡet ˈpʊʃ.bæk ɑːn reɪndʒ wiː ɪnˈvaɪt ˈklaɪ.ənts fɔːr ə riːl test draɪv/', 'Mỗi khi gặp băn khoăn về quãng đường, chúng tôi mời khách lái thử thực tế ngay.'],
        ],
        roleplay: [
          ['That forecast looks ambitious. How do we know it is realistic?', 'Dự báo này trông khá tham vọng. Làm sao biết nó khả thi anh?', 'Great question — let me break it down. Our forecast is data-driven and backed by Q2 pre-order momentum.'],
          ['Just to clarify, does that include fleet orders?', 'Làm rõ chút, con số đó có gồm đơn đội xe không?', 'Yes, just to clarify, sixty percent is retail and forty percent comes from confirmed fleet contracts.'],
        ],
      }),
      makeExpandedDay({
        day: 47,
        title: 'Giao việc, Trao quyền & Xây dựng Đội ngũ xuất sắc',
        focusSound: 'Ngữ điệu truyền cảm hứng lãnh đạo',
        tip: 'Lãnh đạo Mỹ đề cao "delegate" (ủy quyền rõ ràng) và "accountability" (tinh thần chịu trách nhiệm).',
        vocab: [
          ['delegate', '/ˈdel.ə.ɡeɪt/', 'verb', 'phân quyền, giao việc cho cấp dưới', 'Strong directors delegate routine tasks and focus on strategy.', 'Nhấn âm đầu DEL-.'],
          ['accountability', '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', 'noun', 'trách nhiệm giải trình rõ ràng', 'Clear KPIs build strong ownership and accountability.', 'Nhấn âm -BIL-, hai âm Flap-T mượt.'],
          ['align', '/əˈlaɪn/', 'verb', 'đồng bộ mục tiêu, thống nhất hướng đi', 'Let us align sales and marketing before the campaign goes live.', 'Chữ "g" câm -> /əˈlaɪn/.'],
          ['mentor', '/ˈmen.tɔːr/', 'verb', 'kèm cặp, dìu dắt nhân sự', 'I love mentoring young branch managers into confident leaders.', 'Uốn lưỡi /r/ cuối.'],
          ['empower', '/ɪmˈpaʊ.ɚ/', 'verb', 'trao quyền chủ động', 'We empower showroom managers to solve minor issues on the spot.', 'Nhấn âm -POW-.'],
        ],
        sentences: [
          ['Let us align sales and service teams around one customer goal.', '/lets əˈlaɪn seɪlz ænd ˈsɝː.vɪs tiːmz əˈraʊnd wʌn ˈkʌs.tə.mɚ ɡoʊl/', 'Hãy đồng bộ đội kinh doanh và dịch vụ cùng một mục tiêu khách hàng.'],
          ['When we empower managers, decision speed improves dramatically.', '/wen wiː ɪmˈpaʊ.ɚ ˈmæn.ə.dʒɚz dɪˈsɪʒ.ən spiːd ɪmˈpruːvz drəˈmæt̬.ɪ.kəl.i/', 'Khi chúng ta trao quyền cho quản lý, tốc độ ra quyết định tăng vượt bậc.'],
          ['Clear accountability helps every team member perform at their best.', '/klɪr əˌkaʊn.t̬əˈbɪl.ə.t̬i helps ˈev.ri tiːm ˈmem.bɚ pɚˈfɔːrm æt ðer best/', 'Tinh thần trách nhiệm rõ ràng giúp mọi thành viên phát huy tối đa năng lực.'],
        ],
        roleplay: [
          ['How do you manage ten showrooms without getting overwhelmed?', 'Anh quản lý 10 showroom thế nào mà không bị quá tải vậy?', 'I delegate daily operations, empower my branch managers, and focus on weekly alignment and accountability.'],
          ['What is your favorite part of being a Director?', 'Điều anh thích nhất khi làm Giám đốc là gì?', 'Mentoring high-potential managers and watching their teams hit new milestones.'],
        ],
      }),
      makeExpandedDay({
        day: 48,
        title: 'So sánh Đối thủ, Định vị & Tầm nhìn Chiến lược',
        focusSound: 'Nhấn đối lập giữa "while / whereas"',
        tip: 'Khi nói về đối thủ, không chê bai thô mà dùng "differentiate" (tạo sự khác biệt) và "benchmark" (chuẩn so sánh).',
        vocab: [
          ['differentiate', '/ˌdɪf.əˈren.ʃi.eɪt/', 'verb', 'tạo sự khác biệt nổi trội', 'Smart software and fast charging differentiate our EV lineup.', 'Nhấn âm -REN-.'],
          ['benchmark', '/ˈbentʃ.mɑːrk/', 'noun', 'tiêu chuẩn đo lường, mốc chuẩn', 'Our customer satisfaction score sets a new industry benchmark.', 'Bật rõ /tʃ/ ở "bench".'],
          ['roadmap', '/ˈroʊd.mæp/', 'noun', 'lộ trình phát triển sản phẩm/kinh doanh', 'Here is our three-year product and charging roadmap.', 'Đọc rõ "road-map".'],
          ['market penetration', '/ˈmɑːr.kɪt ˌpen.əˈtreɪ.ʃən/', 'noun', 'độ thâm nhập thị trường', 'EV market penetration is accelerating faster than expected.', 'Nhấn âm -TRAY-.'],
          ['competitive edge', '/kəmˈpet̬.ə.t̬ɪv edʒ/', 'noun', 'lợi thế cạnh tranh sắc bén', 'Local charging density is our unbeatable competitive edge.', 'Nhấn âm -PET-, bật /dʒ/ ở "edge".'],
        ],
        sentences: [
          ['Smart software and charging density give us a clear competitive edge.', '/smɑːrt ˈsɔːft.wer ænd ˈtʃɑːr.dʒɪŋ ˈden.sə.t̬i ɡɪv ʌs ə klɪr kəmˈpet̬.ə.t̬ɪv edʒ/', 'Phần mềm thông minh và mật độ trạm sạc tạo lợi thế cạnh tranh rõ rệt cho chúng tôi.'],
          ['Our service standard sets a new benchmark across the entire industry.', '/aʊr ˈsɝː.vɪs ˈstæn.dɚd sets ə nuː ˈbentʃ.mɑːrk əˈkrɔːs ðiː ɪnˈtaɪr ˈɪn.də.stri/', 'Tiêu chuẩn dịch vụ của chúng tôi thiết lập mốc chuẩn mới cho toàn ngành.'],
          ['EV market penetration is accelerating rapidly in tier-one cities.', '/ˌiːˈviː ˈmɑːr.kɪt ˌpen.əˈtreɪ.ʃən ɪz ækˈsel.ɚ.eɪ.t̬ɪŋ ˈræp.ɪd.li ɪn tɪr wʌn ˈsɪt̬.iz/', 'Độ thâm nhập thị trường xe điện đang tăng tốc mạnh mẽ ở các thành phố lớn.'],
        ],
        roleplay: [
          ['What truly differentiates your EV brand in such a crowded market?', 'Điều gì thực sự tạo khác biệt cho thương hiệu xe điện của anh trên thị trường cạnh tranh này?', 'Our competitive edge is combining nationwide charging density, smart software, and industry-benchmark warranty care.'],
          ['How do you see EV market penetration over the next three years?', 'Anh nhìn nhận độ phủ xe điện 3 năm tới thế nào?', 'I see rapid acceleration as charging becomes effortless and total ownership cost keeps dropping.'],
        ],
      }),
      makeExpandedDay({
        day: 49,
        title: 'Ôn Tuần 7: Kể chuyện Lãnh đạo & Kết bài Thuyết trình ấn tượng',
        focusSound: 'Tạo điểm nhấn kết câu mạnh mẽ',
        tip: 'Kết thúc bài nói bằng một lời kêu gọi hành động ("call to action") ngắn dưới 12 từ để người nghe nhớ mãi.',
        vocab: [
          ['momentum', '/moʊˈmen.təm/', 'noun', 'đà tăng trưởng, khí thế', 'Let us carry this strong sales momentum into Q4!', 'Nhấn âm -MEN-.'],
          ['vision', '/ˈvɪʒ.ən/', 'noun', 'tầm nhìn dài hạn', 'Our vision is clean, smart mobility for every family.', 'Âm /ʒ/ rung nhẹ giữa lưỡi.'],
          ['execute', '/ˈek.sə.kjuːt/', 'verb', 'thực thi, triển khai quyết liệt', 'Great strategy only wins when we execute with discipline.', 'Nhấn âm đầu EK-.'],
          ['impact', '/ˈɪm.pækt/', 'noun', 'tác động, sức ảnh hưởng', 'Every single delivery creates real environmental impact.', 'Nhấn IM- khi là danh từ.'],
          ['recap', '/ˈriː.kæp/', 'verb', 'tóm tắt chốt lại cuối buổi', 'Before we wrap up, let me quickly recap our three priorities.', 'Đọc gọn "REE-cap".'],
        ],
        sentences: [
          ['Before we close, let me quickly recap our three priorities for Q4.', '/bɪˈfɔːr wiː kloʊz let miː ˈkwɪk.li ˈriː.kæp aʊr θriː praɪˈɔːr.ə.t̬iz fɔːr kjuː fɔːr/', 'Trước khi kết thúc, để tôi tóm tắt nhanh 3 ưu tiên cho Quý 4.'],
          ['A bold vision only wins when the team executes with focus.', '/ə boʊld ˈvɪʒ.ən ˈoʊn.li wɪnz wen ðə tiːm ˈek.sə.kjuːts wɪð ˈfoʊ.kəs/', 'Tầm nhìn lớn chỉ chiến thắng khi đội ngũ thực thi tập trung.'],
          ['Let us carry this incredible momentum into next quarter together!', '/lets ˈker.i ðɪs ɪnˈkred.ə.bəl moʊˈmen.təm ˈɪn.tuː nekst ˈkwɔːr.tɚ təˈɡeð.ɚ/', 'Hãy cùng nhau mang đà tăng trưởng tuyệt vời này bước sang quý tới!'],
        ],
        roleplay: [
          ['We have one minute left in the Town Hall. How will you close your speech?', 'Còn 1 phút cuối buổi họp toàn công ty. Anh sẽ chốt bài phát biểu sao?', 'Let me quickly recap our three goals — stay focused, execute with discipline, and carry this momentum into Q4!'],
          ['Inspiring! What is the long-term impact you are proudest of?', 'Truyền cảm hứng quá! Tác động dài hạn nào anh tự hào nhất?', 'Knowing our vision brings cleaner air and smarter mobility to thousands of families.'],
        ],
      }),
    ],
  },

  // ==================== TUẦN 8 (NGÀY 50–56): PHRASAL VERBS & THÀNH NGỮ MỸ BẢN XỨ ====================
  {
    week: 8,
    category: 'general',
    title: 'Tuần 8: Phrasal Verbs & Thành ngữ Mỹ bản xứ dùng mỗi ngày',
    days: [
      makeExpandedDay({
        day: 50,
        title: 'Cụm động từ Họp hành Mỹ #1 (Touch base · On the same page)',
        focusSound: 'Nối âm tự nhiên trong cụm động từ Mỹ',
        tip: 'Người Mỹ rất ít dùng từ học thuật dài khi nói chuyện — họ dùng Phrasal Verbs! Học 5 cụm này anh nghe họp Mỹ hiểu ngay lập tức.',
        vocab: [
          ['on the same page', '/ɑːn ðə seɪm peɪdʒ/', 'idiom', 'cùng chung suy nghĩ, thống nhất hiểu biết', 'Let us have a quick sync to make sure we are on the same page.', 'Bật /dʒ/ cuối ở "page".'],
          ['touch base', '/tʌtʃ beɪs/', 'idiom', 'liên hệ cập nhật nhanh tình hình', 'I just wanted to touch base before tomorrow\'s meeting.', 'Bật /tʃ/ ở "touch", /s/ ở "base".'],
          ['wrap up', '/ræp ʌp/', 'phrasal verb', 'kết thúc gọn gàng (cuộc họp/công việc)', 'Let us wrap up with a quick review of next steps.', 'Nối "wrap-up" thành /ˈræ.pʌp/.'],
          ['circle back', '/ˈsɝː.kəl bæk/', 'phrasal verb', 'quay lại trao đổi sau khi có thêm thông tin', 'I will check with finance and circle back by three PM.', 'Uốn lưỡi /r/ ở "circle".'],
          ['in the loop', '/ɪn ðə luːp/', 'idiom', 'nắm bắt thông tin liên tục, không bị bỏ sót', 'Please keep me in the loop on the dealer contract.', 'Kéo dài /uː/ ở "loop".'],
        ],
        sentences: [
          ['Let us touch base tomorrow morning so we are all on the same page.', '/lets tʌtʃ beɪs təˈmɔːr.oʊ ˈmɔːr.nɪŋ soʊ wiː ɑːr ɔːl ɑːn ðə seɪm peɪdʒ/', 'Sáng mai mình cập nhật nhanh nhé để cả nhóm thống nhất cùng một hướng.'],
          ['Please keep me in the loop and circle back once the numbers are ready.', '/pliːz kiːp miː ɪn ðə luːp ænd ˈsɝː.kəl bæk wʌns ðə ˈnʌm.bɚz ɑːr ˈred.i/', 'Cứ cập nhật cho tôi nắm tình hình và báo lại ngay khi có số liệu nhé.'],
          ['Let us wrap up early so everyone gets ten minutes back.', '/lets ræp ʌp ˈɝː.li soʊ ˈev.ri.wʌn ɡets ten ˈmɪn.ɪts bæk/', 'Mình kết thúc họp sớm để mọi người có thêm 10 phút nhé.'],
        ],
        roleplay: [
          ['Hey, do we need a full hour to discuss the showroom plan?', 'Này anh, mình có cần họp nguyên 1 tiếng để bàn kế hoạch showroom không?', 'Not at all — let us just touch base for ten minutes to get on the same page.'],
          ['I still need one final number from finance. Is that okay?', 'Tôi vẫn cần thêm một con số cuối từ tài chính. Có sao không anh?', 'No problem, just keep me in the loop and circle back this afternoon.'],
        ],
      }),
      makeExpandedDay({
        day: 51,
        title: 'Cụm động từ Hành động Mỹ #2 (Figure out · Pull it off · Step up)',
        focusSound: 'Nối chữ "it" siêu nhanh kiểu Mỹ ("fig-yer-it-out")',
        tip: 'Người Mỹ nói cực nhanh các cụm có "it" ở giữa: "figure it out" → "fig-yer-id-out", "pull it off" → "pul-lid-off".',
        vocab: [
          ['figure out', '/ˈfɪɡ.jɚ aʊt/', 'phrasal verb', 'tìm ra cách giải quyết, hiểu ra', 'Don\'t worry — we will figure it out together.', 'Nối "figure-out" -> /ˈfɪɡ.jɚ.raʊt/.'],
          ['pull it off', '/pʊl ɪt ɔːf/', 'phrasal verb', 'làm được việc tưởng chừng rất khó', 'The timeline was tight, yet the team pulled it off!', 'Nối "pulled-it-off" -> /pʊl.dɪ.t̬ɔːf/.'],
          ['step up', '/step ʌp/', 'phrasal verb', 'đứng ra gánh vác, nâng tầm bản thân', 'Our branch managers really stepped up during peak season.', 'Nối "step-up" -> /ste.pʌp/.'],
          ['follow through', '/ˈfɑː.loʊ θruː/', 'phrasal verb', 'làm tới nơi tới chốn như đã hứa', 'Clients trust leaders who always follow through.', 'Đặt lưỡi giữa răng cho /θ/ ở "through".'],
          ['move the needle', '/muːv ðə ˈniː.dəl/', 'idiom', 'tạo ra thay đổi / kết quả rõ rệt', 'Focus on the two actions that actually move the needle.', 'Kéo dài /iː/ ở "needle".'],
        ],
        sentences: [
          ['The deadline was crazy tight, but our team pulled it off!', '/ðə ˈded.laɪn wʌz ˈkreɪ.zi taɪt bʌt aʊr tiːm pʊld ɪt ɔːf/', 'Hạn chót cực kỳ gấp nhưng đội ngũ chúng tôi vẫn làm xuất sắc!'],
          ['Let us focus on the priorities that truly move the needle.', '/lets ˈfoʊ.kəs ɑːn ðə praɪˈɔːr.ə.t̬iz ðæt ˈtruː.li muːv ðə ˈniː.dəl/', 'Hãy tập trung vào những ưu tiên thực sự tạo ra bước ngoặt kết quả.'],
          ['Whenever a tough problem pops up, we stay calm and figure it out.', '/wenˈev.ɚ ə tʌf ˈprɑː.bləm pɑːps ʌp wiː steɪ kɑːm ænd ˈfɪɡ.jɚ ɪt aʊt/', 'Bất cứ khi nào gặp vấn đề khó, chúng tôi giữ bình tĩnh và tìm ra cách giải quyết.'],
        ],
        roleplay: [
          ['We only have ten days before the auto show. Can we really get everything ready?', 'Chỉ còn 10 ngày nữa tới triển lãm xe. Mình làm kịp hết không anh?', 'It is tight, but with everyone stepping up, I know we can pull it off!'],
          ['Where should we spend our energy first?', 'Mình nên dồn sức vào đâu trước anh?', 'Focus on the test-drive experience — that is what really moves the needle.'],
        ],
      }),
      makeExpandedDay({
        day: 52,
        title: 'Thành ngữ Mỹ hay dùng trong Kinh doanh (Game changer · Bottom line)',
        focusSound: 'Nhấn trọng âm hình ảnh trong Idioms',
        tip: 'Chỉ cần chèn 1 thành ngữ Mỹ đúng lúc ("game changer", "bottom line") là đối tác nước ngoài đánh giá tiếng Anh của anh lên tầm bản xứ ngay!',
        vocab: [
          ['game changer', '/ˈɡeɪm ˌtʃeɪn.dʒɚ/', 'idiom', 'yếu tố thay đổi cuộc chơi', 'Fifteen-minute ultra-fast charging is a total game changer.', 'Bật rõ /tʃ/ và /dʒ/.'],
          ['bottom line', '/ˈbɑː.t̬əm laɪn/', 'idiom', 'cốt lõi cuối cùng / lợi nhuận ròng', 'The bottom line is customers want reliability and value.', 'Flap-T ở "bottom" -> /ˈbɑː.t̬əm/.'],
          ['ahead of the curve', '/əˈhed ʌv ðə kɝːv/', 'idiom', 'đi trước đón đầu xu hướng', 'Investing early in EV software puts us ahead of the curve.', 'Uốn lưỡi /r/ sâu ở "curve".'],
          ['ball is in your court', '/bɔːl ɪz ɪn jʊr kɔːrt/', 'idiom', 'quyền quyết định giờ nằm ở phía bạn', 'We sent our best offer — now the ball is in your court.', 'Đọc liền nhịp "ball-is-in-your-court".'],
          ['no-brainer', '/ˌnoʊˈbreɪ.nɚ/', 'idiom', 'quyết định quá rõ ràng không cần nghĩ nhiều', 'With fuel savings like that, switching to EV is a no-brainer.', 'Nhấn mạnh -BRAY-.'],
        ],
        sentences: [
          ['Ultra-fast charging is a complete game changer for long road trips.', '/ˈʌl.trə fæst ˈtʃɑːr.dʒɪŋ ɪz ə kəmˈpliːt ˈɡeɪm ˌtʃeɪn.dʒɚ fɔːr lɔːŋ roʊd trɪps/', 'Sạc siêu nhanh là yếu tố thay đổi hoàn toàn cuộc chơi cho các chuyến đi xa.'],
          ['For commercial fleets, switching to electric is a total no-brainer.', '/fɔːr kəˈmɝː.ʃəl fliːts ˈswɪtʃ.ɪŋ tuː ɪˈlek.trɪk ɪz ə ˈtoʊ.t̬əl ˌnoʊˈbreɪ.nɚ/', 'Với các đội xe thương mại, chuyển sang xe điện là lựa chọn quá hiển nhiên.'],
          ['The bottom line is we stay ahead of the curve by listening to drivers.', '/ðə ˈbɑː.t̬əm laɪn ɪz wiː steɪ əˈhed ʌv ðə kɝːv baɪ ˈlɪs.ən.ɪŋ tuː ˈdraɪ.vɚz/', 'Cốt lõi là chúng ta luôn đi trước đón đầu nhờ lắng nghe người lái xe.'],
        ],
        roleplay: [
          ['Why are so many taxi companies switching to EVs this year?', 'Sao năm nay nhiều hãng taxi chuyển sang xe điện vậy anh?', 'Honestly, with fifty percent lower fuel costs, it is a total no-brainer — fast charging was the real game changer.'],
          ['How does your team stay competitive every quarter?', 'Đội ngũ anh giữ lợi thế cạnh tranh mỗi quý bằng cách nào?', 'The bottom line is listening closely to drivers so we always stay ahead of the curve.'],
        ],
      }),
      makeExpandedDay({
        day: 53,
        title: 'Nói lướt kiểu Mỹ đời thường (Gonna · Wanna · Gotta · Kinda)',
        focusSound: 'Nghe & hiểu 100% tốc độ nói tự nhiên của người Mỹ',
        tip: 'Đây chính là bí kíp phá rào cản "đọc tốt nhưng nghe không ra": người Mỹ nói "going to" → "gonna", "want to" → "wanna", "have got to" → "gotta"!',
        vocab: [
          ['gonna (going to)', '/ˈɡʌn.ə/', 'spoken', 'sắp / sẽ (khẩu ngữ Mỹ)', 'I\'m gonna grab a quick coffee before the call.', 'Nói nhẹ và nhanh /ˈɡʌn.ə/.'],
          ['wanna (want to)', '/ˈwɑː.nə/', 'spoken', 'muốn (khẩu ngữ Mỹ)', 'Do you wanna take a quick look at the showroom?', 'Nghe như "wa-nə" khi nói nhanh.'],
          ['gotta (got to)', '/ˈɡɑː.t̬ə/', 'spoken', 'phải (khẩu ngữ Mỹ)', 'I gotta run to a three o\'clock meeting — catch you later!', 'Flap-T mềm /ˈɡɑː.t̬ə/.'],
          ['lemme (let me)', '/ˈlem.i/', 'spoken', 'để tôi (khẩu ngữ Mỹ)', 'Lemme double-check that number for you right now.', 'Nuốt âm /t/ giữa "let me".'],
          ['kinda (kind of)', '/ˈkaɪn.də/', 'spoken', 'hơi hơi, khá là (khẩu ngữ Mỹ)', 'Traffic was kinda crazy this morning, sorry I\'m two minutes late.', 'Nhẹ nhàng, thân thiện kiểu Mỹ.'],
        ],
        sentences: [
          ['Lemme check my calendar — I\'m gonna send you an invite right away.', '/ˈlem.i tʃek maɪ ˈkæl.ən.dɚ aɪm ˈɡʌn.ə send juː ən ˈɪn.vaɪt raɪt əˈweɪ/', 'Để tôi xem lịch — tôi sẽ gửi lời mời họp cho bạn ngay.'],
          ['Do you wanna grab lunch after we wrap up this session?', '/duː juː ˈwɑː.nə ɡræb lʌntʃ ˈæf.tɚ wiː ræp ʌp ðɪs ˈseʃ.ən/', 'Bạn có muốn đi ăn trưa sau khi kết thúc buổi này không?'],
          ['I gotta head out in five minutes, so let us lock in the key points.', '/aɪ ˈɡɑː.t̬ə hed aʊt ɪn faɪv ˈmɪn.ɪts soʊ lets lɑːk ɪn ðə kiː pɔɪnts/', '5 phút nữa tôi phải đi rồi, nên mình chốt nhanh các ý chính nhé.'],
        ],
        roleplay: [
          ['Hey! Do you wanna grab a quick coffee before the two o\'clock briefing?', 'Này anh! Muốn làm nhanh ly cà phê trước buổi họp 2 giờ không?', 'Sure, I\'d love to! Lemme send one quick email and I\'m gonna meet you in the lobby.'],
          ['How was the drive over here?', 'Đường lái xe tới đây sao anh?', 'Traffic was kinda busy downtown, so I gotta leave a bit earlier next time.'],
        ],
      }),
      makeExpandedDay({
        day: 54,
        title: 'Đồng tình, Lịch sự bất đồng & Gợi ý khéo léo kiểu Mỹ',
        focusSound: 'Ngữ điệu mềm mỏng nhưng sắc bén',
        tip: 'Người Mỹ tránh nói thẳng "You are wrong!". Họ nói "I see your point, and here\'s another angle..." — vừa lịch sự vừa thuyết phục.',
        vocab: [
          ['make sense', '/meɪk sens/', 'phrase', 'hợp lý, dễ hiểu', 'That timeline makes total sense to me.', 'Bật /s/ cuối rõ ở "sense".'],
          ['fair point', '/fer pɔɪnt/', 'phrase', 'ý kiến rất có lý', 'Fair point — let us factor that cost into the model.', 'Uốn lưỡi /r/ ở "fair".'],
          ['on the fence', '/ɑːn ðə fens/', 'idiom', 'còn đang phân vân chưa quyết', 'If a buyer is on the fence, offer an overnight test drive.', 'Bật /s/ cuối ở "fence".'],
          ['take it from there', '/teɪk ɪt frʌm ðer/', 'idiom', 'từ đó tính tiếp bước sau', 'Let us launch the pilot in two cities and take it from there.', 'Nối "take-it" mượt.'],
          ['sounds like a plan', '/saʊndz laɪk ə plæn/', 'phrase', 'nghe rất ổn, chốt kế hoạch vậy nhé', 'Meet at nine, review the deck — sounds like a plan!', 'Cách đồng ý cực Tây!'],
        ],
        sentences: [
          ['Fair point — that makes total sense from a budget standpoint.', '/fer pɔɪnt ðæt meɪks ˈtoʊ.t̬əl sens frʌm ə ˈbʌdʒ.ɪt ˈstænd.pɔɪnt/', 'Ý rất có lý — hoàn toàn hợp lý nếu xét theo góc độ ngân sách.'],
          ['Let us pilot this in two showrooms first and take it from there.', '/lets ˈpaɪ.lət ðɪs ɪn tuː ˈʃoʊ.ruːmz fɝːst ænd teɪk ɪt frʌm ðer/', 'Mình thí điểm ở hai showroom trước rồi từ đó mở rộng tiếp nhé.'],
          ['Review the numbers at nine and call the client at ten — sounds like a plan!', '/rɪˈvjuː ðə ˈnʌm.bɚz æt naɪn ænd kɔːl ðə ˈklaɪ.ənt æt ten saʊndz laɪk ə plæn/', '9 giờ xem số liệu, 10 giờ gọi khách — chốt kế hoạch vậy nhé!'],
        ],
        roleplay: [
          ['What if we test this new promotion in Hanoi first before rolling it out nationwide?', 'Hay mình thử khuyến mãi mới ở Hà Nội trước khi triển khai toàn quốc anh?', 'Fair point — that makes total sense. Let us pilot it here and take it from there!'],
          ['Great, I will send the draft tonight and we can review at nine tomorrow.', 'Tuyệt, tối nay em gửi bản nháp rồi sáng mai 9 giờ mình duyệt nhé.', 'Sounds like a plan! Thanks for moving so fast on this.'],
        ],
      }),
      makeExpandedDay({
        day: 55,
        title: 'Trò chuyện Giao tiếp Đời sống & Khen ngợi tự nhiên kiểu Mỹ',
        focusSound: 'Ngữ điệu lên xuống giàu cảm xúc',
        tip: 'Người Mỹ rất hào phóng lời khen cụ thể ("You nailed that presentation!", "I really appreciate how..."). Nói câu khen có cảm xúc giúp gắn kết cực nhanh.',
        vocab: [
          ['nailed it', '/neɪld ɪt/', 'idiom', 'làm quá xuất sắc, chuẩn không cần chỉnh', 'You totally nailed that client pitch today!', 'Nối "nailed-it" -> /neɪl.dɪt/.'],
          ['break the ice', '/breɪk ðiː aɪs/', 'idiom', 'phá tan sự ngại ngùng ban đầu', 'A warm smile and a quick joke always help break the ice.', 'Nối "the ice" -> /ðiː.jaɪs/.'],
          ['catch up', '/kætʃ ʌp/', 'phrasal verb', 'gặp gỡ hỏi thăm sau một thời gian', 'It has been a while — let us catch up over dinner soon!', 'Nối "catch-up" -> /ˈkæ.tʃʌp/.'],
          ['appreciate', '/əˈpriː.ʃi.eɪt/', 'verb', 'trân trọng, cảm ơn chân thành', 'I really appreciate you taking the time to meet me.', 'Nhấn âm -PRE-, đọc /ʃi/.'],
          ['hands-on', '/ˌhændzˈɑːn/', 'adj', 'xắn tay làm thực tế, sâu sát', 'I like being a hands-on leader who visits showrooms every week.', 'Nối "hands-on" -> /ˌhænd.zɑːn/.'],
        ],
        sentences: [
          ['You completely nailed that presentation — the client loved it!', '/juː kəmˈpliːt.li neɪld ðæt ˌprez.ənˈteɪ.ʃən ðə ˈklaɪ.ənt lʌvd ɪt/', 'Bạn thuyết trình quá đỉnh luôn — khách hàng thích mê!'],
          ['It was awesome catching up with you — I really appreciate your time.', '/ɪt wʌz ˈɔː.səm ˈkætʃ.ɪŋ ʌp wɪð juː aɪ ˈriː.li əˈpriː.ʃi.eɪt jʊr taɪm/', 'Gặp lại hàn huyên với bạn vui quá — rất trân trọng thời gian của bạn.'],
          ['Being a hands-on leader helps me stay close to real customer feedback.', '/ˈbiː.ɪŋ ə ˌhændzˈɑːn ˈliː.dɚ helps miː steɪ kloʊs tuː riːl ˈkʌs.tə.mɚ ˈfiːd.bæk/', 'Là người lãnh đạo sâu sát giúp tôi nắm chắc phản hồi thực tế của khách hàng.'],
        ],
        roleplay: [
          ['Hey, thanks for coming by our office! How did you think our demo went?', 'Chào anh, cảm ơn đã ghé văn phòng! Anh thấy buổi demo vừa rồi sao?', 'Honestly, your team totally nailed it — I really appreciate how smooth everything was!'],
          ['We should grab dinner next time you are in town.', 'Lần tới anh ghé thành phố mình đi ăn tối nhé.', 'For sure! I would love to catch up properly over dinner.'],
        ],
      }),
      makeExpandedDay({
        day: 56,
        title: 'Ôn Tuần 8: Nói chuyện 100% Tự nhiên không dịch thầm',
        focusSound: 'Phản xạ liền mạch 120–145 từ/phút',
        tip: 'Bật chế độ "Shadowing 1.15x" ở mục Tăng tốc 5 phút để miệng tự trượt theo nhịp nói thật của người Mỹ!',
        vocab: [
          ['keep up the pace', '/kiːp ʌp ðə peɪs/', 'phrase', 'giữ vững tốc độ, phong độ', 'Great work everyone — let us keep up the pace!', 'Nối "keep-up" -> /kiː.pʌp/.'],
          ['smooth sailing', '/smuːð ˈseɪ.lɪŋ/', 'idiom', 'thuận buồm xuôi gió', 'Once the chargers went live, it was smooth sailing.', 'Rung nhẹ /ð/ cuối "smooth".'],
          ['big picture', '/bɪɡ ˈpɪk.tʃɚ/', 'idiom', 'bức tranh tổng thể', 'Step back for a second and look at the big picture.', 'Bật /tʃ/ ở "picture".'],
          ['get the ball rolling', '/ɡet ðə bɔːl ˈroʊ.lɪŋ/', 'idiom', 'khởi động công việc ngay', 'Let us get the ball rolling on the Q4 launch campaign.', 'Đọc liền nhịp rất tự nhiên.'],
          ['worth every penny', '/wɝːθ ˈev.ri ˈpen.i/', 'idiom', 'đáng đồng tiền bát gạo', 'This upgrade takes ten minutes and is worth every penny.', 'Lưỡi giữa răng ở /θ/ "worth".'],
        ],
        sentences: [
          ['Let us get the ball rolling today and keep up this great pace.', '/lets ɡet ðə bɔːl ˈroʊ.lɪŋ təˈdeɪ ænd kiːp ʌp ðɪs ɡreɪt peɪs/', 'Hãy khởi động ngay hôm nay và giữ vững nhịp độ tuyệt vời này.'],
          ['When you look at the big picture, clean mobility is worth every penny.', '/wen juː lʊk æt ðə bɪɡ ˈpɪk.tʃɚ kliːn moʊˈbɪl.ə.t̬i ɪz wɝːθ ˈev.ri ˈpen.i/', 'Nhìn bức tranh tổng thể, di chuyển xanh đáng từng đồng đầu tư.'],
          ['With the right team in place, the rest will be smooth sailing.', '/wɪð ðə raɪt tiːm ɪn pleɪs ðə rest wɪl biː smuːð ˈseɪ.lɪŋ/', 'Có đúng đội ngũ rồi thì phần còn lại sẽ thuận buồm xuôi gió.'],
        ],
        roleplay: [
          ['Ready to kick off our Q4 expansion plan?', 'Sẵn sàng khởi động kế hoạch mở rộng Quý 4 chưa anh?', 'Absolutely — let us get the ball rolling today and keep the big picture in mind!'],
          ['Do you think the extra training investment will pay off?', 'Anh nghĩ khoản đầu tư đào tạo thêm này có xứng đáng không?', 'One hundred percent — it will be worth every penny in customer satisfaction.'],
        ],
      }),
    ],
  },

  // ==================== TUẦN 9 (NGÀY 57–60): CÔNG TÁC QUỐC TẾ, ĐỐI TÁC VIP & TỐT NGHIỆP ====================
  {
    week: 9,
    category: 'general',
    title: 'Tuần 9: Công tác Quốc tế, Ăn tối Đối tác VIP & Tự tin Toàn cầu',
    days: [
      makeExpandedDay({
        day: 57,
        title: 'Sân bay, Chuyến bay quốc tế & Lịch trình công tác',
        focusSound: 'Rõ số hiệu chuyến bay & giờ giấc',
        tip: 'Khi nói chuyện tại sân bay quốc tế, cứ dùng câu ngắn gọn, lịch sự mở đầu bằng "Could I..." hoặc "Would it be possible to...".',
        vocab: [
          ['itinerary', '/aɪˈtɪn.ə.rer.i/', 'noun', 'lịch trình chuyến đi', 'I emailed you my flight and hotel itinerary.', 'Giọng Mỹ đọc 5 âm tiết rõ /aɪˈtɪn.ə.rer.i/.'],
          ['boarding pass', '/ˈbɔːr.dɪŋ pæs/', 'noun', 'thẻ lên máy bay', 'Here is my passport and mobile boarding pass.', 'Mở rộng /æ/ ở "pass".'],
          ['aisle seat', '/aɪl siːt/', 'noun', 'ghế gần lối đi trên máy bay', 'Could I switch to an aisle seat if one is available?', 'Chữ "s" trong "aisle" CÂM -> đọc /aɪl/!'],
          ['jet lag', '/ˈdʒet læɡ/', 'noun', 'mệt mỏi do lệch múi giờ', 'A quick morning workout helps me beat jet lag fast.', 'Bật /dʒ/ ở "jet", mở /æ/ ở "lag".'],
          ['layover', '/ˈleɪ.oʊ.vɚ/', 'noun', 'thời gian quá cảnh chờ nối chuyến', 'I have a two-hour layover in Singapore before flying to San Francisco.', 'Nối mượt "lay-over".'],
        ],
        sentences: [
          ['Could I request an aisle seat if there is one available?', '/kʊd aɪ rɪˈkwest ən aɪl siːt ɪf ðer ɪz wʌn əˈveɪ.lə.bəl/', 'Tôi có thể xin đổi sang ghế lối đi nếu còn trống không?'],
          ['My itinerary includes a quick two-hour layover in Singapore.', '/maɪ aɪˈtɪn.ə.rer.i ɪnˈkluːdz ə kwɪk tuː ˈaʊ.ɚ ˈleɪ.oʊ.vɚ ɪn ˈsɪŋ.ə.pɔːr/', 'Lịch trình của tôi có chặng quá cảnh nhanh 2 tiếng ở Singapore.'],
          ['Staying hydrated on the flight really helps me beat jet lag.', '/ˈsteɪ.ɪŋ ˈhaɪ.dreɪ.t̬ɪd ɑːn ðə flaɪt ˈriː.li helps miː biːt ˈdʒet læɡ/', 'Uống đủ nước trên chuyến bay giúp tôi vượt qua lệch múi giờ rất nhanh.'],
        ],
        roleplay: [
          ['Welcome to the check-in counter! Do you prefer a window or an aisle seat?', 'Chào mừng tới quầy check-in! Anh thích ghế cửa sổ hay lối đi ạ?', 'An aisle seat would be awesome, thank you! Here is my passport.'],
          ['Your flight looks smooth with a two-hour layover. Have a wonderful business trip!', 'Chuyến bay rất thuận lợi với 2 tiếng quá cảnh. Chúc anh công tác vui vẻ!', 'Thank you so much — I really appreciate your help!'],
        ],
      }),
      makeExpandedDay({
        day: 58,
        title: 'Ăn tối cùng Đối tác Quốc tế & Xã giao tinh tế',
        focusSound: 'Giọng ấm áp, lịch thiệp trên bàn tiệc',
        tip: 'Trên bàn ăn với đối tác Mỹ, hỏi "What do you recommend?" hoặc nâng ly chúc "Here\'s to a great partnership!" tạo thiện cảm tuyệt đối.',
        vocab: [
          ['hospitality', '/ˌhɑː.spəˈtæl.ə.t̬i/', 'noun', 'sự hiếu khách, tiếp đón nồng hậu', 'Thank you so much for your warm hospitality in California!', 'Nhấn âm -TAL-, Flap-T cuối.'],
          ['recommend', '/ˌrek.əˈmend/', 'verb', 'gợi ý (món ăn/địa điểm)', 'Everything looks great — what local dish do you recommend?', 'Nhấn âm -MEND.'],
          ['make a toast', '/meɪk ə toʊst/', 'phrase', 'nâng ly chúc mừng', 'I would love to make a toast to our exciting partnership!', 'Kéo nhẹ /oʊ/ ở "toast".'],
          ['small talk', '/smɔːl tɔːk/', 'noun', 'trò chuyện xã giao thân thiện', 'A few minutes of warm small talk sets a great tone for dinner.', 'Chữ "l" trong "talk" CÂM -> /tɔːk/.'],
          ['treat', '/triːt/', 'noun', 'mời khách (tôi khao/mời bữa này)', 'Please put your wallet away — dinner is my treat tonight!', 'Kéo dài /iː/ ở "treat".'],
        ],
        sentences: [
          ['Thank you so much for your incredible hospitality — we feel right at home.', '/ˈθæŋk juː soʊ mʌtʃ fɔːr jʊr ɪnˈkred.ə.bəl ˌhɑː.spəˈtæl.ə.t̬i wiː fiːl raɪt æt hoʊm/', 'Cảm ơn sự tiếp đón nồng hậu của anh — chúng tôi thấy ấm áp như ở nhà.'],
          ['Everything on the menu looks amazing — what do you recommend?', '/ˈev.ri.θɪŋ ɑːn ðə ˈmen.juː lʊks əˈmeɪ.zɪŋ wʌt duː juː ˌrek.əˈmend/', 'Món nào trên thực đơn trông cũng hấp dẫn — anh gợi ý món nào?'],
          ['Let us make a toast to a long and successful partnership!', '/lets meɪk ə toʊst tuː ə lɔːŋ ænd səkˈses.fəl ˈpɑːrt.nɚ.ʃɪp/', 'Hãy cùng nâng ly chúc cho sự hợp tác lâu dài và thành công của chúng ta!'],
        ],
        roleplay: [
          ['Welcome to San Francisco! How was your flight over from Vietnam?', 'Chào mừng tới San Francisco! Chuyến bay từ Việt Nam sang sao anh?', 'Super smooth, thanks! And thank you so much for your warm hospitality tonight.'],
          ['Our pleasure! Let us order — would you like to try the local seafood?', 'Rất hân hạnh! Mình gọi món nhé — anh muốn thử hải sản địa phương không?', 'Absolutely — whatever you recommend! And let us make a toast to our partnership.'],
        ],
      }),
      makeExpandedDay({
        day: 59,
        title: 'Kết nối Hội nghị Quốc tế & Follow-up chuyên nghiệp',
        focusSound: 'Tự tin giới thiệu bản thân trong 20 giây',
        tip: 'Công thức Networking 20 giây: Tên + Vai trò Giám đốc EV + Giá trị mang lại + Câu hỏi mở cho đối phương.',
        vocab: [
          ['networking', '/ˈnet.wɝː.kɪŋ/', 'noun', 'giao lưu kết nối mở rộng quan hệ', 'Global EV summits are awesome for high-level networking.', 'Uốn lưỡi /r/ ở "work".'],
          ['elevator pitch', '/ˈel.ə.veɪ.t̬ɚ pɪtʃ/', 'noun', 'bài giới thiệu ngắn 30 giây ấn tượng', 'Keep your elevator pitch crisp, warm, and memorable.', 'Flap-T ở "elevator", bật /tʃ/ ở "pitch".'],
          ['follow up', '/ˈfɑː.loʊ ʌp/', 'phrasal verb', 'nhắn tin/gọi lại tiếp nối sau khi gặp', 'I will follow up on LinkedIn tomorrow with our deck.', 'Nối "follow-up" mượt.'],
          ['synergy', '/ˈsɪn.ɚ.dʒi/', 'noun', 'sức mạnh cộng hưởng giữa hai bên', 'There is huge synergy between our EVs and your charging software.', 'Nhấn âm đầu SIN-.'],
          ['stay in touch', '/steɪ ɪn tʌtʃ/', 'phrase', 'giữ liên lạc thường xuyên', 'It was a pleasure meeting you — let us definitely stay in touch!', 'Bật /tʃ/ rõ ở "touch".'],
        ],
        sentences: [
          ['I see huge synergy between your technology and our EV ecosystem.', '/aɪ siː hjuːdʒ ˈsɪn.ɚ.dʒi bɪˈtwiːn jʊr tekˈnɑː.lə.dʒi ænd aʊr ˌiːˈviː ˈiː.koʊ.sɪs.təm/', 'Tôi thấy sức mạnh cộng hưởng rất lớn giữa công nghệ của anh và hệ sinh thái xe điện của chúng tôi.'],
          ['Let me follow up tomorrow morning with a brief overview.', '/let miː ˈfɑː.loʊ ʌp təˈmɔːr.oʊ ˈmɔːr.nɪŋ wɪð ə briːf ˈoʊ.vɚ.vjuː/', 'Sáng mai tôi sẽ gửi lại một bản tóm tắt ngắn cho anh nhé.'],
          ['It was awesome meeting you — let us definitely stay in touch!', '/ɪt wʌz ˈɔː.səm ˈmiː.t̬ɪŋ juː lets ˈdef.ə.nət.li steɪ ɪn tʌtʃ/', 'Rất vui được gặp anh — chắc chắn mình giữ liên lạc nhé!'],
        ],
        roleplay: [
          ['Hi there, I\'m Alex from a US charging startup. What brings you to the summit?', 'Chào anh, tôi là Alex từ một startup trạm sạc Mỹ. Anh tới hội nghị vì mảng nào?', 'Great to meet you, Alex! I lead EV business operations in Vietnam, and I see huge synergy with charging tech.'],
          ['Love that! Should we exchange contacts?', 'Hay quá! Mình trao đổi thông tin liên hệ nhé?', 'Definitely — let us stay in touch and I will follow up tomorrow with a quick overview.'],
        ],
      }),
      makeExpandedDay({
        day: 60,
        title: 'Tốt nghiệp Lộ trình 60 Ngày: Giám đốc Giao tiếp Tiếng Anh Tự tin 🏆',
        focusSound: 'Tổng hợp toàn bộ nhịp điệu, nối âm & phong thái Mỹ',
        tip: 'Chúc mừng anh chinh phục trọn vẹn 60 ngày · 300 từ vựng! Duy trì "Tăng tốc 5 phút" mỗi sáng là giọng Mỹ của anh sẽ ở lại mãi mãi.',
        vocab: [
          ['fluency', '/ˈfluː.ən.si/', 'noun', 'sự trôi chảy lưu loát', 'Daily five-minute sprints built my real spoken fluency.', 'Kéo dài /uː/ ở "flu-".'],
          ['articulately', '/ɑːrˈtɪk.jə.lət.li/', 'adv', 'mạch lạc, rõ ràng sắc bén', 'You express complex business ideas very articulately.', 'Nhấn âm -TIK-.'],
          ['breakthrough', '/ˈbreɪk.θruː/', 'noun', 'bước đột phá', 'Blind ear training was my biggest listening breakthrough.', 'Lưỡi giữa răng ở /θ/ "through".'],
          ['consistency', '/kənˈsɪs.tən.si/', 'noun', 'sự đều đặn kiên trì', 'Consistency beats perfection every single time.', 'Nhấn âm -SIS-.'],
          ['global mindset', '/ˈɡloʊ.bəl ˈmaɪnd.set/', 'noun', 'tư duy toàn cầu', 'Speaking English confidently unlocks a true global mindset.', 'Đọc rõ "global mind-set".'],
        ],
        sentences: [
          ['Consistency beats perfection — five focused minutes a day creates a real breakthrough.', '/kənˈsɪs.tən.si biːts pɚˈfek.ʃən faɪv ˈfoʊ.kəst ˈmɪn.ɪts ə deɪ kriˈeɪts ə riːl ˈbreɪk.θruː/', 'Sự đều đặn chiến thắng sự hoàn hảo — 5 phút tập trung mỗi ngày tạo ra đột phá thật sự.'],
          ['Blind ear training and speed shadowing unlocked my spoken fluency.', '/blaɪnd ɪr ˈtreɪ.nɪŋ ænd spiːd ˈʃæd.oʊ.ɪŋ ʌnˈlɑːkt maɪ ˈspoʊ.kən ˈfluː.ən.si/', 'Luyện tai ẩn chữ và shadowing tăng tốc đã mở khóa sự trôi chảy khi nói của tôi.'],
          ['I am ready to lead meetings and build partnerships with a global mindset!', '/aɪ æm ˈred.i tuː liːd ˈmiː.t̬ɪŋz ænd bɪld ˈpɑːrt.nɚ.ʃɪps wɪð ə ˈɡloʊ.bəl ˈmaɪnd.set/', 'Tôi đã sẵn sàng dẫn dắt cuộc họp và xây dựng đối tác với tư duy toàn cầu!'],
        ],
        roleplay: [
          ['Congratulations on reaching Day 60! What was your biggest breakthrough?', 'Chúc mừng anh chạm mốc Ngày 60! Bước đột phá lớn nhất của anh là gì?', 'My biggest breakthrough was blind listening and five-minute daily shadowing — now I respond without translating!'],
          ['What is your advice to anyone who reads well but hesitates to speak?', 'Anh có lời khuyên gì cho người đọc tốt nhưng ngại nói không?', 'Consistency beats perfection — open your mouth five minutes every day and fluency will follow!'],
        ],
      }),
    ],
  },
];
