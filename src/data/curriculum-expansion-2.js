// USpeak Daily — Mở rộng Giáo trình Tiếng Anh Ngày 61–90 (+150 từ vựng thực chiến · Tuần 10–13)
// Đưa tổng lộ trình lên 90 ngày (3 tháng làm chủ toàn diện · 450 từ vựng cốt lõi):
// Tuần 10: Tài chính Doanh nghiệp, P&L & Gọi vốn
// Tuần 11: Lãnh đạo, Tuyển dụng, Giao KPI & Giữ người tài
// Tuần 12: Công nghệ AI, Chuyển đổi số, ADAS & Pin thế hệ mới
// Tuần 13: Giao tiếp Mỹ Đời sống Đỉnh cao, Small Talk & Thành ngữ Tranh luận

function makeDay({ day, title, focusSound, xp = 150, tip, vocab, sentences, roleplay }) {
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

export const EXPANDED_WEEKS_2 = [
  // ==================== TUẦN 10 (NGÀY 61–67): TÀI CHÍNH DOANH NGHIỆP, P&L & GỌI VỐN ====================
  {
    week: 10,
    category: 'ev-exec',
    title: 'Tuần 10: Tài chính Giám đốc, P&L, Dòng tiền & Gọi vốn',
    goal: 'Tự tin đọc báo cáo tài chính, bảo vệ ngân sách, thương lượng CAPEX/OPEX và nói chuyện với CFO/nhà đầu tư.',
    days: [
      makeDay({
        day: 61,
        title: 'Đọc báo cáo P&L & Biên lợi nhuận gộp',
        focusSound: 'Bật rõ thuật ngữ viết tắt & số liệu tài chính',
        tip: 'Khi đọc viết tắt như P&L (/piː ænd el/) hay EBITDA, tách rõ từng chữ cái rồi giữ nhịp chắc.',
        vocab: [
          ['gross margin', '/ɡroʊs ˈmɑːr.dʒɪn/', 'noun', 'biên lợi nhuận gộp', 'Our gross margin improved by three percent this quarter.', 'Kéo rõ /oʊ/ ở "gross", bật /dʒ/ ở "margin".'],
          ['bottom line', '/ˈbɑː.t̬əm laɪn/', 'noun', 'lợi nhuận ròng / kết quả cuối cùng', 'Lowering battery costs directly boosts our bottom line.', 'Flap-T mềm ở "bottom" (/ˈbɑː.t̬əm/).'],
          ['overhead', '/ˈoʊ.vɚ.hed/', 'noun', 'chi phí vận hành cố định', 'We streamlined regional overhead without cutting sales headcount.', 'Nhấn âm 1 "O-ver-head".'],
          ['operating profit', '/ˈɑː.pə.reɪ.t̬ɪŋ ˈprɑː.fɪt/', 'noun', 'lợi nhuận hoạt động', 'Operating profit beat our forecast for the second straight quarter.', 'Giọng Mỹ đọc âm O mở /ɑː/ ở cả hai từ.'],
          ['cost structure', '/kɔːst ˈstrʌk.tʃɚ/', 'noun', 'cơ cấu chi phí', 'A leaner cost structure gives us room to invest in charging.', 'Bật âm /st/ ở "cost", đuôi "-ture" đọc /tʃɚ/.'],
        ],
        sentences: [
          ['Our gross margin expanded thanks to a leaner cost structure.', '/aʊr ɡroʊs ˈmɑːr.dʒɪn ɪkˈspændɪd θæŋks tuː ə ˈliː.nɚ kɔːst ˈstrʌk.tʃɚ/', 'Biên lợi nhuận gộp mở rộng nhờ cơ cấu chi phí tinh gọn hơn.'],
          ['Cutting fixed overhead directly protects our bottom line.', '/ˈkʌt̬.ɪŋ fɪkst ˈoʊ.vɚ.hed dɪˈrekt.li prəˈtekts aʊr ˈbɑː.t̬əm laɪn/', 'Cắt giảm chi phí cố định giúp bảo vệ trực tiếp lợi nhuận ròng.'],
          ['Operating profit beat forecast despite higher marketing spend.', '/ˈɑː.pə.reɪ.t̬ɪŋ ˈprɑː.fɪt biːt ˈfɔːr.kæst dɪˈspaɪt ˈhaɪ.ɚ ˈmɑːr.kə.t̬ɪŋ spend/', 'Lợi nhuận hoạt động vượt dự báo dù chi tiêu marketing cao hơn.'],
        ],
        roleplay: [
          ['Quick P&L check — how is our gross margin holding up this quarter?', 'Kiểm tra nhanh P&L — biên lợi nhuận gộp quý này giữ được thế nào anh?', 'Our gross margin improved three percent because we tightened our cost structure and regional overhead.'],
          ['Nice! What is the biggest lever to grow our bottom line next quarter?', 'Tuyệt! Đòn bẩy lớn nhất để tăng lợi nhuận ròng quý tới là gì?', 'Scaling higher-margin EV models while keeping operating profit discipline will drive our bottom line.'],
        ],
      }),
      makeDay({
        day: 62,
        title: 'Quản trị Dòng tiền, CAPEX & OPEX',
        focusSound: 'Nhấn âm đầu rõ ở cặp từ đối lập CAPEX / OPEX',
        tip: 'Nhấn mạnh chữ cái đầu: CAP-ex (đầu tư tài sản dài hạn) vs OP-ex (chi phí vận hành hàng tháng).',
        vocab: [
          ['capex', '/ˈkæp.eks/', 'noun', 'chi phí đầu tư vốn (CAPEX)', 'Building fast-charging hubs requires disciplined capex.', 'Nhấn mạnh âm 1 "KÉP-eks".'],
          ['opex', '/ˈɑːp.eks/', 'noun', 'chi phí vận hành thường xuyên (OPEX)', 'Automation helped us cut monthly opex by twelve percent.', 'Nhấn mạnh âm 1 "ÓP-eks".'],
          ['burn rate', '/bɝːn reɪt/', 'noun', 'tốc độ đốt tiền mặt mỗi tháng', 'We cut our monthly burn rate in half before expanding.', 'Uốn lưỡi chữ R ở "burn" (/bɝːn/).'],
          ['liquidity', '/lɪˈkwɪd.ə.t̬i/', 'noun', 'tính thanh khoản / lượng tiền mặt sẵn sàng', 'Maintaining healthy liquidity is our top priority this year.', 'Nhấn âm 2 "-KWID-", Flap-T mềm ở cuối.'],
          ['payback period', '/ˈpeɪ.bæk ˈpɪr.i.əd/', 'noun', 'thời gian hoàn vốn', 'Each new flagship showroom has an eighteen-month payback period.', 'Nhấn rõ "PAY-back" và "PI-ri-ờd".'],
        ],
        sentences: [
          ['Every new charging hub must have a clear payback period.', '/ˈev.ri nuː ˈtʃɑːr.dʒɪŋ hʌb mʌst hæv ə klɪr ˈpeɪ.bæk ˈpɪr.i.əd/', 'Mỗi trạm sạc mới đều phải có thời gian hoàn vốn rõ ràng.'],
          ['We balanced capex expansion while keeping monthly opex flat.', '/wiː ˈbæl.ənst ˈkæp.eks ɪkˈspæn.ʃən waɪl ˈkiː.pɪŋ ˈmʌnθ.li ˈɑːp.eks flæt/', 'Chúng tôi cân bằng đầu tư mở rộng trong khi giữ nguyên chi phí vận hành tháng.'],
          ['Protecting liquidity matters more than chasing unprofitable volume.', '/prəˈtek.tɪŋ lɪˈkwɪd.ə.t̬i ˈmæt̬.ɚz mɔːr ðæn ˈtʃeɪ.sɪŋ ʌnˈprɑː.fɪ.t̬ə.bəl ˈvɑːl.juːm/', 'Bảo vệ thanh khoản quan trọng hơn chạy theo sản lượng không có lãi.'],
        ],
        roleplay: [
          ['Why should we approve this capex request for ten new charging stations?', 'Vì sao chúng tôi nên duyệt khoản CAPEX cho 10 trạm sạc mới này?', 'Each site has a short payback period under eighteen months and keeps our monthly opex very lean.'],
          ['How does this impact our liquidity over the next two quarters?', 'Khoản này ảnh hưởng thế nào tới thanh khoản trong 2 quý tới?', 'We phased payments carefully so liquidity stays strong and our burn rate remains under budget.'],
        ],
      }),
      makeDay({
        day: 63,
        title: 'Bảo vệ Ngân sách & ROI trước Ban Giám đốc',
        focusSound: 'Cấu trúc lập luận chắc chắn bằng số liệu',
        tip: 'CFO thích nghe từ "ROI", "allocate", "upside", và "downside risk" — nói dứt khoát và có số cụ thể.',
        vocab: [
          ['allocate', '/ˈæl.ə.keɪt/', 'verb', 'phân bổ (ngân sách / nguồn lực)', 'Let us allocate more budget to high-converting test-drive events.', 'Nhấn âm 1 "Á-lơ-kết", không nhấn âm 2.'],
          ['return on investment', '/rɪˈtɝːn ɑːn ɪnˈvest.mənt/', 'noun', 'tỷ suất hoàn vốn (ROI)', 'Fleet partnerships deliver our fastest return on investment.', 'Uốn lưỡi /ɝː/ ở "return", bật /st/ ở "investment".'],
          ['forecast', '/ˈfɔːr.kæst/', 'noun/verb', 'dự báo tài chính / doanh số', 'We updated our Q4 revenue forecast based on pre-orders.', 'Nhấn âm 1 "FOR-kást".'],
          ['variance', '/ˈver.i.əns/', 'noun', 'độ chênh lệch (thực tế vs kế hoạch)', 'Let me explain the budget variance in Region North.', 'Nhấn âm 1 "VE-ri-ờns".'],
          ['downside risk', '/ˈdaʊn.saɪd rɪsk/', 'noun', 'rủi ro giảm sút / kịch bản xấu', 'Running a pilot first limits our downside risk.', 'Bật rõ cụm âm cuối /sk/ ở "risk".'],
        ],
        sentences: [
          ['Let us allocate budget to channels with the strongest return on investment.', '/lets ˈæl.ə.keɪt ˈbʌdʒ.ɪt tuː ˈtʃæn.əlz wɪð ðə ˈstrɔːŋ.ɡəst rɪˈtɝːn ɑːn ɪnˈvest.mənt/', 'Hãy phân bổ ngân sách vào các kênh có tỷ suất hoàn vốn mạnh nhất.'],
          ['Here is the exact driver behind our five-percent budget variance.', '/hɪrz ði ɪɡˈzækt ˈdraɪ.vɚ bɪˈhaɪnd aʊr faɪv pɚˈsent ˈbʌdʒ.ɪt ˈver.i.əns/', 'Đây là nguyên nhân chính xác đứng sau mức chênh lệch ngân sách 5%.'],
          ['Testing two cities first caps our downside risk while validating demand.', '/ˈtes.tɪŋ tuː ˈsɪt̬.iz fɝːst kæps aʊr ˈdaʊn.saɪd rɪsk waɪl ˈvæl.ə.deɪ.t̬ɪŋ dɪˈmænd/', 'Thử nghiệm 2 thành phố trước giúp giới hạn rủi ro trong khi kiểm chứng nhu cầu.'],
        ],
        roleplay: [
          ['Why are you asking to allocate twenty percent more budget to Q3 marketing?', 'Tại sao anh đề xuất phân bổ thêm 20% ngân sách cho marketing Q3?', 'Our test-drive campaigns delivered the highest return on investment, and our updated forecast shows strong upside.'],
          ['What is the downside risk if conversion comes in lower than forecast?', 'Rủi ro kịch bản xấu là gì nếu tỷ lệ chốt thấp hơn dự báo?', 'We set a midpoint review after four weeks, which caps our downside risk and keeps budget variance tight.'],
        ],
      }),
      makeDay({
        day: 64,
        title: 'Gọi vốn, Định giá & Nói chuyện với Nhà đầu tư',
        focusSound: 'Tông giọng tự tin, truyền cảm hứng tầm nhìn',
        tip: 'Khi nói về tầm nhìn với nhà đầu tư Mỹ, nhấn cao ở các từ tạo lực: "scalable", "traction", "runway".',
        vocab: [
          ['valuation', '/ˌvæl.juˈeɪ.ʃən/', 'noun', 'định giá doanh nghiệp', 'Strong fleet orders helped support our target valuation.', 'Nhấn mạnh âm -A- ("væl-yu-ÂY-shần").'],
          ['traction', '/ˈtræk.ʃən/', 'noun', 'đà tăng trưởng thực tế đã chứng minh', 'Investors loved the commercial traction we built in twelve months.', 'Đọc gọn 2 âm "TRÁK-shần".'],
          ['runway', '/ˈrʌn.weɪ/', 'noun', 'thời gian tiền mặt đủ vận hành', 'This financing round gives us twenty-four months of runway.', 'Nhấn âm 1 "RÂN-wây".'],
          ['scalable', '/ˈskeɪ.lə.bəl/', 'adj', 'có khả năng nhân rộng nhanh', 'Our battery-swapping model is highly scalable across major cities.', 'Đọc rõ cụm /sk/ đầu từ "SKÂY-lơ-bồl".'],
          ['due diligence', '/duː ˈdɪl.ə.dʒəns/', 'noun', 'thẩm định doanh nghiệp trước khi đầu tư', 'Our finance team is fully prepared for investor due diligence.', 'Nhấn "DIL" ở "diligence" (/ˈdɪl.ə.dʒəns/).'],
        ],
        sentences: [
          ['Our commercial traction proves this EV model is truly scalable.', '/aʊr kəˈmɝː.ʃəl ˈtræk.ʃən pruːvz ðɪs iːˈviː ˈmɑː.dəl ɪz ˈtruː.li ˈskeɪ.lə.bəl/', 'Đà tăng trưởng thực tế chứng minh mô hình xe điện này thực sự nhân rộng được.'],
          ['This credit line extends our runway to more than two years.', '/ðɪs ˈkred.ɪt laɪn ɪkˈstendz aʊr ˈrʌn.weɪ tuː mɔːr ðæn tuː jɪrz/', 'Hạn mức tín dụng này kéo dài dòng tiền vận hành lên hơn 2 năm.'],
          ['All financials are audited and ready for due diligence.', '/ɔːl faɪˈnæn.ʃəlz ɑːr ˈɔː.dɪ.t̬ɪd ænd ˈred.i fɔːr duː ˈdɪl.ə.dʒəns/', 'Toàn bộ số liệu tài chính đã kiểm toán và sẵn sàng cho thẩm định.'],
        ],
        roleplay: [
          ['What gives you confidence that your EV distribution model is scalable?', 'Điều gì khiến anh tự tin mô hình phân phối xe điện của anh có thể nhân rộng?', 'Look at our traction over the last two quarters — repeatable dealer economics make this highly scalable.'],
          ['How ready is your team to enter due diligence next week?', 'Đội ngũ anh sẵn sàng thế nào để bước vào thẩm định tuần tới?', 'Our data room is complete, so we are ready for due diligence and aligned on our runway plan.'],
        ],
      }),
      makeDay({
        day: 65,
        title: 'Hợp đồng Tài chính, Thuế & Điều khoản Thanh toán',
        focusSound: 'Bật rõ âm cuối -t, -d, -s trong điều khoản hợp đồng',
        tip: 'Các từ hợp đồng thường dài — chia thành từng cụm nhỏ rồi đọc nhấn đúng trọng âm chính.',
        vocab: [
          ['payment terms', '/ˈpeɪ.mənt tɝːmz/', 'noun', 'điều khoản thanh toán', 'Can we agree on net-thirty payment terms for bulk orders?', 'Bật /z/ nhẹ cuối "terms".'],
          ['invoice', '/ˈɪn.vɔɪs/', 'noun', 'hóa đơn thanh toán', 'Please send the revised invoice to our accounting team today.', 'Nhấn âm 1 "IN-vóis".'],
          ['upfront deposit', '/ˌʌpˈfrʌnt dɪˈpɑː.zɪt/', 'noun', 'tiền đặt cọc trả trước', 'A twenty-percent upfront deposit locks in production priority.', 'Nhấn -POS- ở "deposit" (/dɪˈpɑː.zɪt/).'],
          ['compliance', '/kəmˈplaɪ.əns/', 'noun', 'sự tuân thủ quy định / pháp lý', 'Full tax and safety compliance is non-negotiable for us.', 'Nhấn âm 2 "-PLAI-" (/kəmˈplaɪ.əns/).'],
          ['audit', '/ˈɔː.dɪt/', 'noun/verb', 'kiểm toán / rà soát', 'We passed our annual financial audit with zero findings.', 'Flap-T mềm ở cuối "AW-địt".'],
        ],
        sentences: [
          ['A twenty-percent upfront deposit secures priority delivery slots.', '/ə ˈtwen.t̬i pɚˈsent ˌʌpˈfrʌnt dɪˈpɑː.zɪt sɪˈkjʊrz praɪˈɔːr.ə.t̬i dɪˈlɪv.ɚ.i slɑːts/', 'Đặt cọc trước 20% sẽ giữ suất ưu tiên giao hàng.'],
          ['Our standard payment terms for corporate fleets are net thirty days.', '/aʊr ˈstæn.dɚd ˈpeɪ.mənt tɝːmz fɔːr ˈkɔːr.pɚ.ət fliːts ɑːr net ˈθɝː.t̬i deɪz/', 'Điều khoản thanh toán chuẩn cho khách lô doanh nghiệp là 30 ngày.'],
          ['Strict compliance helped us clear the annual audit smoothly.', '/strɪkt kəmˈplaɪ.əns helpt ʌs klɪr ði ˈæn.ju.əl ˈɔː.dɪt ˈsmuːð.li/', 'Tuân thủ chặt chẽ giúp chúng tôi vượt qua kỳ kiểm toán năm suôn sẻ.'],
        ],
        roleplay: [
          ['What payment terms do you require for a forty-vehicle fleet contract?', 'Bên anh yêu cầu điều khoản thanh toán nào cho hợp đồng 40 xe?', 'We typically ask for a twenty-percent upfront deposit with net-thirty payment terms upon delivery.'],
          ['Got it. When should we expect the first invoice and compliance paperwork?', 'Hiểu rồi. Khi nào chúng tôi nhận hóa đơn đầu tiên và hồ sơ pháp lý?', 'Our finance team will issue the invoice and full compliance package by tomorrow morning.'],
        ],
      }),
      makeDay({
        day: 66,
        title: 'Tối ưu Chi phí & Chống Lãng phí Vận hành',
        focusSound: 'Nối âm mượt ở các cụm động từ hành động',
        tip: 'Người Mỹ rất thích động từ gọn mạnh như "trim", "streamline", "consolidate", "optimize".',
        vocab: [
          ['streamline', '/ˈstriːm.laɪn/', 'verb', 'tinh gọn quy trình', 'Let us streamline vehicle handover from five steps down to two.', 'Đọc liền cụm /str/ đầu từ "STRIIM-lain".'],
          ['consolidate', '/kənˈsɑː.lə.deɪt/', 'verb', 'gộp lại, hợp nhất để tiết kiệm', 'We can consolidate regional warehouses to cut logistics costs.', 'Nhấn âm 2 "-SOL-" (/kənˈsɑː.lə.deɪt/).'],
          ['economies of scale', '/ɪˈkɑː.nə.miz əv skeɪl/', 'noun', 'lợi thế kinh tế theo quy mô', 'Higher EV output unlocks real economies of scale on batteries.', 'Đọc gọn "əv skeɪl", không đọc nặng chữ "of".'],
          ['cost-effective', '/ˌkɔːst.ɪˈfek.tɪv/', 'adj', 'hiệu quả về mặt chi phí', 'Preventive maintenance is far more cost-effective than emergency repairs.', 'Nhấn "-FEC-" ở "effective".'],
          ['waste', '/weɪst/', 'noun/verb', 'sự lãng phí / lãng phí', 'Our goal is to eliminate idle inventory waste across showrooms.', 'Kéo nguyên âm đôi /eɪ/ + bật /st/.'],
        ],
        sentences: [
          ['Consolidating our parts hubs creates immediate economies of scale.', '/kənˈsɑː.lə.deɪ.t̬ɪŋ aʊr pɑːrts hʌbz kriˈeɪts ɪˈmiː.di.ət ɪˈkɑː.nə.miz əv skeɪl/', 'Hợp nhất kho phụ tùng tạo ra lợi thế quy mô ngay lập tức.'],
          ['We streamlined onboarding so new dealers launch twice as fast.', '/wiː ˈstriːm.laɪnd ˈɑːn.bɔːr.dɪŋ soʊ nuː ˈdiː.lɚz lɔːntʃ twaɪs æz fæst/', 'Chúng tôi tinh gọn quy trình để đại lý mới khai trương nhanh gấp đôi.'],
          ['Digital booking proved far more cost-effective than paper forms.', '/ˈdɪdʒ.ə.t̬əl ˈbʊk.ɪŋ pruːvd fɑːr mɔːr ˌkɔːst.ɪˈfek.tɪv ðæn ˈpeɪ.pɚ fɔːrmz/', 'Đặt lịch số tỏ ra tiết kiệm chi phí hơn nhiều so với biểu mẫu giấy.'],
        ],
        roleplay: [
          ['How can we cut logistics expenses by ten percent without slowing delivery?', 'Làm sao cắt 10% chi phí logistics mà không làm chậm giao hàng?', 'We can consolidate regional shipments and streamline dispatch scheduling for better economies of scale.'],
          ['Is outsourcing local delivery more cost-effective right now?', 'Thuê ngoài vận chuyển nội địa lúc này có hiệu quả chi phí hơn không?', 'Yes, partnering with vetted local carriers is much more cost-effective and eliminates fleet waste.'],
        ],
      }),
      makeDay({
        day: 67,
        title: 'Tổng kết Tuần 10 — Đọc số liệu Quý như CFO Mỹ',
        focusSound: 'Đọc mượt phần trăm, hàng triệu & so sánh YoY / QoQ',
        tip: 'Luyện nói mượt "year-over-year" và "quarter-over-quarter" — đây là cụm cửa miệng ở mọi cuộc họp cấp cao.',
        vocab: [
          ['year-over-year', '/jɪr ˈoʊ.vɚ jɪr/', 'adj/adv', 'so với cùng kỳ năm ngoái (YoY)', 'EV unit sales jumped forty-two percent year-over-year.', 'Nối liền "year-over-year" trôi chảy.'],
          ['milestone', '/ˈmaɪl.stoʊn/', 'noun', 'cột mốc quan trọng', 'Passing ten thousand deliveries is a huge milestone for the team.', 'Giữ rõ âm /l/ ở "mile" và /oʊ/ ở "stone".'],
          ['momentum', '/moʊˈmen.təm/', 'noun', 'đà tăng trưởng mạnh mẽ', 'We need to carry this sales momentum into Q4.', 'Nhấn âm 2 "-MEN-" (/moʊˈmen.təm/).'],
          ['headwind', '/ˈhed.wɪnd/', 'noun', 'cơn gió ngược / thách thức thị trường', 'Despite macro headwinds, our EV segment kept expanding.', 'Nhấn âm 1 "HED-wind".'],
          ['tailwind', '/ˈteɪl.wɪnd/', 'noun', 'cơn gió thuận / yếu tố hỗ trợ', 'Green transport policies are a massive tailwind for electric cars.', 'Nhấn âm 1 "TÂY-l-wind".'],
        ],
        sentences: [
          ['Revenue grew thirty-five percent year-over-year despite macro headwinds.', '/ˈrev.ə.nuː ɡruː ˈθɝː.t̬i faɪv pɚˈsent jɪr ˈoʊ.vɚ jɪr dɪˈspaɪt ˈmæk.roʊ ˈhed.wɪndz/', 'Doanh thu tăng 35% so với cùng kỳ năm ngoái bất chấp khó khăn vĩ mô.'],
          ['Falling battery prices give our business a strong tailwind.', '/ˈfɔː.lɪŋ ˈbæt̬.ɚ.i ˈpraɪ.sɪz ɡɪv aʊr ˈbɪz.nəs ə strɔːŋ ˈteɪl.wɪnd/', 'Giá pin giảm mang lại cú hích thuận lợi mạnh cho mảng kinh doanh của chúng ta.'],
          ['Crossing this milestone builds unstoppable momentum for next year.', '/ˈkrɔː.sɪŋ ðɪs ˈmaɪl.stoʊn bɪldz ʌnˈstɑː.pə.bəl moʊˈmen.təm fɔːr nekst jɪr/', 'Vượt cột mốc này tạo đà tăng trưởng không gì cản nổi cho năm tới.'],
        ],
        roleplay: [
          ['Give me a 20-second executive summary of our financial year so far.', 'Cho tôi bản tóm tắt 20 giây về tình hình tài chính năm nay đến giờ nhé.', 'We are up thirty-five percent year-over-year despite macro headwinds, and green policies give us a huge tailwind.'],
          ['What is our next major milestone to maintain this momentum?', 'Cột mốc lớn tiếp theo để giữ đà tăng trưởng này là gì?', 'Hitting profitable scale across fifty dealers while protecting gross margin is our next milestone.'],
        ],
      }),
    ],
  },

  // ==================== TUẦN 11 (NGÀY 68–74): LÃNH ĐẠO, TUYỂN DỤNG & QUẢN TRỊ ĐỘI NGŨ ====================
  {
    week: 11,
    category: 'ev-exec',
    title: 'Tuần 11: Lãnh đạo, Tuyển dụng, Giao KPI & Giữ người tài',
    goal: 'Phỏng vấn quản lý cấp cao, giao việc trao quyền, góp ý thẳng nhưng khéo và truyền lửa đội ngũ bằng tiếng Anh Mỹ.',
    days: [
      makeDay({
        day: 68,
        title: 'Phỏng vấn Nhân sự Cấp cao & Đánh giá Năng lực',
        focusSound: 'Ngữ điệu câu hỏi mở thân thiện nhưng sắc bén',
        tip: 'Câu hỏi phỏng vấn chuẩn Mỹ hay dùng "Walk me through..." (Hãy kể tôi nghe quá trình...) để ứng viên tự bộc lộ năng lực thật.',
        vocab: [
          ['track record', '/træk ˈrek.ɚd/', 'noun', 'thành tích đã chứng minh', 'We are looking for a sales leader with a proven track record.', 'Nhấn "REK" ở "record" (danh từ).'],
          ['culture fit', '/ˈkʌl.tʃɚ fɪt/', 'noun', 'mức độ phù hợp văn hóa công ty', 'Skills matter, but strong culture fit keeps teams thriving.', 'Đọc gọn "KÂL-chờr fit".'],
          ['hands-on', '/ˌhændzˈɑːn/', 'adj', 'xắn tay làm thực chiến, sâu sát', 'We need a hands-on manager who visits showrooms weekly.', 'Nối "hands-on" với âm /z/ rung.'],
          ['ownership', '/ˈoʊ.nɚ.ʃɪp/', 'noun', 'tinh thần làm chủ, chịu trách nhiệm', 'Tell me about a time you took full ownership of a tough launch.', 'Nhấn âm 1 "ÔU-nờr-ship".'],
          ['walk me through', '/wɔːk miː θruː/', 'phrasal verb', 'dẫn dắt / trình bày từng bước cho tôi nghe', 'Walk me through how you turned around an underperforming store.', 'Đặt lưỡi giữa răng cho /θ/ ở "through".'],
        ],
        sentences: [
          ['Walk me through a major sales target you missed and how you recovered.', '/wɔːk miː θruː ə ˈmeɪ.dʒɚ seɪlz ˈtɑːr.ɡɪt juː mɪst ænd haʊ juː rɪˈkʌv.ɚd/', 'Hãy kể tôi nghe một lần bạn lỡ mục tiêu lớn và cách bạn vực dậy.'],
          ['We value hands-on leaders who show real ownership every day.', '/wiː ˈvæl.juː ˌhændzˈɑːn ˈliː.dɚz huː ʃoʊ rɪəl ˈoʊ.nɚ.ʃɪp ˈev.ri deɪ/', 'Chúng tôi đề cao lãnh đạo sâu sát thực chiến và có tinh thần làm chủ thật sự.'],
          ['Her track record in automotive retail makes her a strong culture fit.', '/hɝː træk ˈrek.ɚd ɪn ˌɔː.t̬əˈmoʊ.t̬ɪv ˈriː.teɪl meɪks hɝː ə strɔːŋ ˈkʌl.tʃɚ fɪt/', 'Thành tích bán lẻ ô tô giúp cô ấy rất phù hợp với văn hóa đội ngũ.'],
        ],
        roleplay: [
          ['As a Director, what is the number one quality you look for when hiring managers?', 'Là Giám đốc, phẩm chất số 1 anh tìm kiếm khi tuyển quản lý là gì?', 'I look for hands-on ownership and a proven track record of solving real customer problems.'],
          ['Ask me one sharp interview question for a Regional EV Sales Manager role.', 'Hãy hỏi tôi 1 câu phỏng vấn sắc bén cho vị trí Quản lý Bán hàng EV khu vực nhé.', 'Walk me through how you would ramp up a brand-new showroom in its first ninety days.'],
        ],
      }),
      makeDay({
        day: 69,
        title: 'Giao việc Trao quyền & Trách nhiệm Rõ ràng',
        focusSound: 'Giọng dứt khoát, rõ ràng kỳ vọng & deadline',
        tip: 'Lãnh đạo Mỹ không nói "Do this for me" mà dùng "I want you to own..." hoặc "I am trusting you to lead..." — nghe cực kỳ tôn trọng.',
        vocab: [
          ['delegate', '/ˈdel.ə.ɡeɪt/', 'verb', 'giao quyền, ủy thác công việc', 'Strong directors delegate execution so they can focus on strategy.', 'Nhấn âm 1 "ĐE-lơ-gết".'],
          ['accountability', '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', 'noun', 'trách nhiệm giải trình rõ ràng', 'Clear KPIs create healthy accountability across the whole team.', 'Nhấn mạnh "-BIL-" (/əˌkaʊn.t̬əˈbɪl.ə.t̬i/).'],
          ['empower', '/ɪmˈpaʊ.ɚ/', 'verb', 'trao quyền chủ động', 'We empower branch managers to resolve minor claims on the spot.', 'Nhấn âm 2 "-PAU-ờr".'],
          ['deliverable', '/dɪˈlɪv.ɚ.ə.bəl/', 'noun', 'đầu ra / sản phẩm bàn giao cụ thể', 'Let us confirm the key deliverables before we wrap up.', 'Nhấn âm 2 "-LIV-".'],
          ['sign off', '/saɪn ɔːf/', 'phrasal verb', 'phê duyệt chốt cuối', 'Run the final pricing sheet by me for sign-off by Thursday.', 'Giữ rõ /n/ trước "off".'],
        ],
        sentences: [
          ['I want you to own this launch end-to-end and empower your leads.', '/aɪ wɑːnt juː tuː oʊn ðɪs lɔːntʃ end tuː end ænd ɪmˈpaʊ.ɚ jʊr liːdz/', 'Tôi muốn bạn làm chủ trọn vẹn đợt ra mắt này và trao quyền cho các trưởng nhóm.'],
          ['Clear deliverables drive accountability without micromanaging.', '/klɪr dɪˈlɪv.ɚ.ə.bəlz draɪv əˌkaʊn.t̬əˈbɪl.ə.t̬i wɪˈðaʊt ˌmaɪ.kroʊˈmæn.ɪ.dʒɪŋ/', 'Đầu ra rõ ràng tạo ra tinh thần trách nhiệm mà không cần soi mói từng việc nhỏ.'],
          ['Once you finalize the deliverables, send them over for my sign-off.', '/wʌns juː ˈfaɪ.nəl.aɪz ðə dɪˈlɪv.ɚ.ə.bəlz send ðem ˈoʊ.vɚ fɔːr maɪ ˈsaɪn.ɔːf/', 'Khi hoàn thiện các đầu mục bàn giao, gửi qua tôi ký duyệt nhé.'],
        ],
        roleplay: [
          ['Thanks for trusting me with the Q4 launch. What level of decision-making do I have?', 'Cảm ơn anh đã tin tưởng giao đợt ra mắt Q4. Em được quyền quyết ở mức nào ạ?', 'I want to empower you to own day-to-day execution — just send major budget shifts to me for sign-off.'],
          ['Got it! How should we track accountability each week?', 'Rõ ạ! Mình theo dõi trách nhiệm tiến độ mỗi tuần thế nào ạ?', 'Let us lock in three weekly deliverables and review them together every Monday morning.'],
        ],
      }),
      makeDay({
        day: 70,
        title: 'Góp ý Thẳng thắn nhưng Khéo léo (Constructive Feedback)',
        focusSound: 'Giọng trầm ấm, tôn trọng khi chỉnh sai',
        tip: 'Công thức góp ý kiểu Mỹ: Khen cụ thể → Góp ý hành vi (không công kích cá nhân) → Đề xuất bước cải thiện ngay.',
        vocab: [
          ['constructive feedback', '/kənˈstrʌk.tɪv ˈfiːd.bæk/', 'noun', 'góp ý mang tính xây dựng', 'I want to share some constructive feedback to help you grow faster.', 'Nhấn "-STRUK-" ở "constructive".'],
          ['blind spot', '/blaɪnd spɑːt/', 'noun', 'điểm mù / điểm thiếu sót chưa nhận ra', 'Follow-up speed after test drives is currently our biggest blind spot.', 'Bật rõ /t/ ở cuối "spot".'],
          ['step up', '/step ʌp/', 'phrasal verb', 'nâng tầm bản thân, gánh vác lớn hơn', 'With two new stores opening, I need you to step up as a mentor.', 'Nối liền "ste-pʌp".'],
          ['course-correct', '/ˌkɔːrs.kəˈrekt/', 'verb', 'điều chỉnh lại hướng đi kịp thời', 'Spotting the drop early lets us course-correct this week.', 'Uốn lưỡi /r/ ở cả "course" và "correct".'],
          ['candid', '/ˈkæn.dɪd/', 'adj', 'thẳng thắn, chân thành', 'Let us have a candid conversation about what is slowing the team down.', 'Nhấn âm 1 "KÉN-địt".'],
        ],
        sentences: [
          ['Can I share some candid, constructive feedback from today\'s meeting?', '/kæn aɪ ʃer sʌm ˈkæn.dɪd kənˈstrʌk.tɪv ˈfiːd.bæk frʌm təˈdeɪz ˈmiː.t̬ɪŋ/', 'Tôi chia sẻ một vài góp ý thẳng thắn mang tính xây dựng từ buổi họp hôm nay nhé?'],
          ['Your client rapport is awesome, but post-demo follow-up is a blind spot.', '/jʊr ˈklaɪ.ənt ræˈpɔːr ɪz ˈɔː.səm bʌt poʊst ˈdem.oʊ ˈfɑː.loʊ.ʌp ɪz ə blaɪnd spɑːt/', 'Sự gắn kết khách hàng của bạn rất tốt, nhưng chăm sóc sau lái thử đang là điểm yếu.'],
          ['Let us course-correct today so you can step up to Senior Manager next year.', '/lets ˌkɔːrs.kəˈrekt təˈdeɪ soʊ juː kæn step ʌp tuː ˈsiːn.jɚ ˈmæn.ə.dʒɚ nekst jɪr/', 'Mình điều chỉnh ngay hôm nay để năm sau bạn lên Quản lý Cấp cao nhé.'],
        ],
        roleplay: [
          ['Hey Director, you asked to see me after the client call. Did something go wrong?', 'Chào Giám đốc, anh hẹn gặp em sau cuộc gọi khách hàng. Có chuyện gì chưa ổn ạ?', 'You handled the product demo really well, and I want to share some candid constructive feedback on closing speed.'],
          ['I appreciate the honesty. How can I fix that blind spot right away?', 'Em cảm ơn sự thẳng thắn của anh. Em sửa điểm yếu đó ngay bằng cách nào ạ?', 'Let us course-correct by sending a clear summary email within two hours of every call — you have what it takes to step up.'],
        ],
      }),
      makeDay({
        day: 71,
        title: 'Họp Phối hợp Liên phòng ban (Cross-Functional)',
        focusSound: 'Giọng gắn kết, phá bỏ rào cản giữa các phòng',
        tip: 'Tránh đổ lỗi giữa Sales – Kỹ thuật – Marketing; dùng "aligned", "in sync", "bottleneck" để kéo mọi người về 1 phía.',
        vocab: [
          ['cross-functional', '/ˌkrɔːsˈfʌŋk.ʃən.əl/', 'adj', 'liên phòng ban', 'We formed a cross-functional task force to speed up deliveries.', 'Nhấn "-FUNK-" ở "functional".'],
          ['in sync', '/ɪn sɪŋk/', 'idiom', 'đồng bộ, ăn khớp nhịp nhàng', 'Sales and service need to stay completely in sync during peak season.', 'Bật rõ /k/ cuối "sync".'],
          ['silo', '/ˈsaɪ.loʊ/', 'noun', 'tình trạng cục bộ, làm việc tách biệt', 'Breaking down silos between departments saved us weeks of delay.', 'Đọc "SAI-lôu".'],
          ['bandwidth', '/ˈbænd.wɪdθ/', 'noun', 'quỹ thời gian / sức tải công việc', 'Does the engineering team have the bandwidth to support this pilot?', 'Đọc rõ /θ/ nhẹ ở cuối "width".'],
          ['escalate', '/ˈes.kə.leɪt/', 'verb', 'báo cáo vượt cấp khi gặp việc khẩn', 'If a VIP charger fault lasts over four hours, escalate it to me immediately.', 'Nhấn âm 1 "ÉS-kơ-lết".'],
        ],
        sentences: [
          ['Let us break down silos and keep Sales and Service fully in sync.', '/lets breɪk daʊn ˈsaɪ.loʊz ænd kiːp seɪlz ænd ˈsɝː.vɪs ˈfʊl.i ɪn sɪŋk/', 'Hãy xóa bỏ rào cản cục bộ và giữ Sales với Dịch vụ đồng bộ tuyệt đối.'],
          ['Does your team have the bandwidth to take on this cross-functional rollout?', '/dʌz jʊr tiːm hæv ðə ˈbænd.wɪdθ tuː teɪk ɑːn ðɪs ˌkrɔːsˈfʌŋk.ʃən.əl ˈroʊl.aʊt/', 'Đội bạn có đủ sức tải để tham gia đợt triển khai liên phòng ban này không?'],
          ['Please escalate any urgent blocker to me before noon.', '/pliːz ˈes.kə.leɪt ˈen.i ˈɝː.dʒənt ˈblɑː.kɚ tuː miː bɪˈfɔːr nuːn/', 'Hãy báo cáo ngay cho tôi bất kỳ điểm nghẽn khẩn cấp nào trước trưa nhé.'],
        ],
        roleplay: [
          ['Sales promised five-day delivery, but Operations says they lack bandwidth. How do we fix this?', 'Sales hứa giao xe 5 ngày, nhưng Vận hành báo không đủ tải. Mình xử lý sao anh?', 'Let us hold a quick cross-functional huddle to get Sales and Operations back in sync and break down silos.'],
          ['What if a high-priority order still gets stuck in transit?', 'Nếu đơn hàng ưu tiên cao vẫn bị kẹt vận chuyển thì sao ạ?', 'Escalate it to me right away so I can clear the blocker with our logistics partner.'],
        ],
      }),
      makeDay({
        day: 72,
        title: 'Giữ Người tài, Chống Kiệt sức & Xây Văn hóa Đội ngũ',
        focusSound: 'Giọng ấm áp, chân thành, tạo động lực',
        tip: 'Nhân sự giỏi rất trân trọng sếp biết công nhận thành tích ("give credit", "recognize") và quan tâm cân bằng công việc.',
        vocab: [
          ['retention', '/rɪˈten.ʃən/', 'noun', 'tỷ lệ giữ chân nhân sự / khách hàng', 'Strong mentorship boosted our top-performer retention rate.', 'Nhấn âm 2 "-TEN-shần".'],
          ['burnout', '/ˈbɝːn.aʊt/', 'noun', 'sự kiệt sức vì quá tải công việc', 'We rotated weekend shifts to prevent showroom team burnout.', 'Uốn lưỡi chữ R ở "burn" + nối "out".'],
          ['morale', '/məˈræl/', 'noun', 'tinh thần, sĩ khí của tập thể', 'Celebrating small weekly wins keeps team morale sky-high.', 'Nhấn âm 2 "-RAL" (/məˈræl/), không đọc "mo-rơl".'],
          ['career path', '/kəˈrɪr pæθ/', 'noun', 'lộ trình thăng tiến sự nghiệp', 'Every high performer deserves a transparent career path.', 'Đặt lưỡi giữa răng cho /θ/ ở "path".'],
          ['shout-out', '/ˈʃaʊt.aʊt/', 'noun', 'lời khen công khai trước tập thể', 'Huge shout-out to the Da Nang branch for crushing their EV target!', 'Nối mượt "shau-taut".'],
        ],
        sentences: [
          ['Huge shout-out to everyone who stepped up to hit our monthly record!', '/hjuːdʒ ˈʃaʊt.aʊt tuː ˈev.ri.wʌn huː stept ʌp tuː hɪt aʊr ˈmʌnθ.li ˈrek.ɚd/', 'Dành lời khen lớn cho tất cả mọi người đã bứt phá lập kỷ lục tháng!'],
          ['Clear career paths and fair recognition drive long-term retention.', '/klɪr kəˈrɪr pæðz ænd fer ˌrek.əɡˈnɪʃ.ən draɪv lɔːŋ tɝːm rɪˈten.ʃən/', 'Lộ trình thăng tiến rõ ràng và ghi nhận công bằng giúp giữ người tài lâu dài.'],
          ['Let us watch workloads closely to protect team morale and avoid burnout.', '/lets wɑːtʃ ˈwɝːk.loʊdz ˈkloʊs.li tuː prəˈtekt tiːm məˈræl ænd əˈvɔɪd ˈbɝːn.aʊt/', 'Hãy theo dõi sát khối lượng công việc để giữ sĩ khí và tránh kiệt sức.'],
        ],
        roleplay: [
          ['Our sales team worked nonstop all month. How should we keep morale strong?', 'Đội bán hàng làm liên tục cả tháng rồi. Mình giữ sĩ khí thế nào anh?', 'Let us start Monday with a public shout-out for top contributors and rotate weekend shifts to prevent burnout.'],
          ['One of our star advisors asked about future growth. What should I tell him?', 'Một bạn tư vấn xuất sắc hỏi về cơ hội phát triển tương lai. Em nên nói sao ạ?', 'Sit down with him and map out a clear career path to Team Lead — keeping retention high is worth every effort.'],
        ],
      }),
      makeDay({
        day: 73,
        title: 'Đào tạo & Coaching 1–1 Cho Quản lý Cấp dưới',
        focusSound: 'Tông giọng đặt câu hỏi gợi mở thay vì ra lệnh',
        tip: 'Phong cách Coaching Mỹ: hỏi "What do you think our best move is?" trước khi đưa đáp án giúp cấp dưới trưởng thành nhanh gấp đôi.',
        vocab: [
          ['onboarding', '/ˈɑːn.bɔːr.dɪŋ/', 'noun', 'quy trình hội nhập nhân sự mới', 'Our structured two-week onboarding cuts ramp-up time in half.', 'Nhấn âm 1 "ON-bor-đình".'],
          ['ramp up', '/ræmp ʌp/', 'phrasal verb', 'tăng tốc làm quen & đạt hiệu suất', 'New sales reps ramp up much faster when paired with a buddy.', 'Nối liền "ram-pʌp".'],
          ['mentorship', '/ˈmen.tɔːr.ʃɪp/', 'noun', 'sự dìu dắt, cố vấn nghề nghiệp', 'Active mentorship turns good sellers into confident store managers.', 'Nhấn âm 1 "MEN-tor-ship".'],
          ['proactive', '/ˌproʊˈæk.tɪv/', 'adj', 'chủ động đi trước đón đầu', 'I love how proactive you were in resolving that client issue.', 'Nhấn "-AC-" (/ˌproʊˈæk.tɪv/).'],
          ['shadow', '/ˈʃæd.oʊ/', 'verb', 'theo sát quan sát người giỏi làm mẫu', 'Have every new hire shadow a top closer for three full days.', 'Âm "sh" tròn môi /ʃ/, nhấn âm 1.'],
        ],
        sentences: [
          ['Have new hires shadow our top advisors during onboarding.', '/hæv nuː haɪrz ˈʃæd.oʊ aʊr tɑːp ədˈvaɪ.zɚz ˈdʊr.ɪŋ ˈɑːn.bɔːr.dɪŋ/', 'Hãy cho nhân sự mới theo sát các tư vấn giỏi nhất trong tuần hội nhập.'],
          ['Thank you for being so proactive about solving that customer bottleneck.', '/θæŋk juː fɔːr ˈbiː.ɪŋ soʊ ˌproʊˈæk.tɪv əˈbaʊt ˈsɑːl.vɪŋ ðæt ˈkʌs.tə.mɚ ˈbɑːt̬.əl.nek/', 'Cảm ơn bạn đã cực kỳ chủ động giải quyết điểm nghẽn cho khách hàng đó.'],
          ['Great mentorship helps new managers ramp up twice as fast.', '/ɡreɪt ˈmen.tɔːr.ʃɪp helps nuː ˈmæn.ə.dʒɚz ræmp ʌp twaɪs æz fæst/', 'Sự dìu dắt tốt giúp quản lý mới đạt hiệu suất nhanh gấp đôi.'],
        ],
        roleplay: [
          ['Our newly hired branch managers take too long to hit quota. Any coaching advice?', 'Các quản lý chi nhánh mới tuyển mất hơi lâu để đạt KPI. Anh có lời khuyên nào không?', 'Tighten onboarding by having them shadow top branch leaders and pair each one with weekly mentorship.'],
          ['What habit separates average managers from truly great ones?', 'Thói quen nào tách biệt quản lý trung bình với quản lý xuất sắc ạ?', 'Great managers stay proactive — they spot bottlenecks early and help their team ramp up fast.'],
        ],
      }),
      makeDay({
        day: 74,
        title: 'Truyền lửa Cuộc họp Toàn công ty (Town Hall)',
        focusSound: 'Nhịp ngắt nghỉ hùng biện & nhấn mạnh từ khóa cảm xúc',
        tip: 'Khi phát biểu trước đông người, ngắt nghỉ 0.5 giây sau mỗi ý lớn để lời nói có trọng lượng lãnh đạo.',
        vocab: [
          ['north star', '/nɔːrθ stɑːr/', 'noun', 'kim chỉ nam / mục tiêu tối thượng', 'Customer delight is the north star behind every decision we make.', 'Đặt lưỡi /θ/ ở "north", uốn lưỡi /r/ ở "star".'],
          ['game plan', '/ɡeɪm plæn/', 'noun', 'kế hoạch tác chiến rõ ràng', 'Here is our three-step game plan to win the second half of the year.', 'Nguyên âm đôi /eɪ/ rõ ở "game".'],
          ['all-hands', '/ˌɔːlˈhændz/', 'noun/adj', 'cuộc họp toàn thể nhân sự', 'Let us share our Q4 milestones at Friday\'s all-hands meeting.', 'Bật rõ /z/ cuối "hands".'],
          ['rally behind', '/ˈræl.i bɪˈhaɪnd/', 'phrasal verb', 'đồng lòng hưởng ứng ủng hộ', 'The whole organization rallied behind our green mobility mission.', 'Nhấn âm 1 "RÁ-li".'],
          ['raise the bar', '/reɪz ðə bɑːr/', 'idiom', 'nâng tầm tiêu chuẩn lên mức cao hơn', 'Every new EV model gives us a chance to raise the bar on service.', 'Âm /z/ rung ở "raise", uốn lưỡi /r/ ở "bar".'],
        ],
        sentences: [
          ['Customer trust is our north star — let us raise the bar together.', '/ˈkʌs.tə.mɚ trʌst ɪz aʊr nɔːrθ stɑːr lets reɪz ðə bɑːr təˈɡeð.ɚ/', 'Niềm tin khách hàng là kim chỉ nam — hãy cùng nhau nâng tầm tiêu chuẩn.'],
          ['At tomorrow\'s all-hands, I will unveil our Q4 game plan.', '/æt təˈmɑːr.oʊz ˌɔːlˈhændz aɪ wɪl ʌnˈveɪl aʊr kjuː fɔːr ɡeɪm plæn/', 'Tại buổi họp toàn thể ngày mai, tôi sẽ công bố kế hoạch tác chiến Q4.'],
          ['I am proud to see every department rally behind this mission.', '/aɪm praʊd tuː siː ˈev.ri dɪˈpɑːrt.mənt ˈræl.i bɪˈhaɪnd ðɪs ˈmɪʃ.ən/', 'Tôi tự hào khi thấy mọi phòng ban đồng lòng vì sứ mệnh này.'],
        ],
        roleplay: [
          ['You have 30 seconds to open our quarterly all-hands meeting. Go for it!', 'Anh có 30 giây mở màn buổi họp toàn thể quý. Xin mời anh!', 'Welcome everyone! Customer trust is our north star, and today I want to share our game plan to raise the bar in Q4.'],
          ['How do you close the speech so everyone leaves energized?', 'Anh kết bài phát biểu sao cho mọi người hừng hực khí thế?', 'When we rally behind one clear mission, there is no limit to what this team can achieve — let us make it happen!'],
        ],
      }),
    ],
  },

  // ==================== TUẦN 12 (NGÀY 75–81): CÔNG NGHỆ AI, ADAS & PIN THẾ HỆ MỚI ====================
  {
    week: 12,
    category: 'ev-exec',
    title: 'Tuần 12: Công nghệ AI, Chuyển đổi số, Xe tự hành ADAS & Pin mới',
    goal: 'Tự tin thảo luận về AI trong doanh nghiệp, phần mềm OTA, công nghệ pin, ADAS và dữ liệu vận hành đội xe với chuyên gia quốc tế.',
    days: [
      makeDay({
        day: 75,
        title: 'Công nghệ Pin Thế hệ mới & Quản lý Nhiệt',
        focusSound: 'Tách cụm danh từ kỹ thuật rõ nhịp',
        tip: 'Thuật ngữ pin/kỹ thuật hay có 2–3 từ ghép: nhấn mạnh từ đầu của cụm ("SOL-id-state battery", "THER-mal management").',
        vocab: [
          ['energy density', '/ˈen.ɚ.dʒi ˈden.sə.t̬i/', 'noun', 'mật độ năng lượng pin', 'Higher energy density delivers longer range without adding weight.', 'Flap-T mềm ở "density".'],
          ['thermal management', '/ˈθɝː.məl ˈmæn.ɪdʒ.mənt/', 'noun', 'hệ thống quản lý nhiệt pin', 'Smart thermal management protects battery life in hot weather.', 'Đặt lưỡi /θ/ cho "thermal".'],
          ['degradation', '/ˌdeɡ.rəˈdeɪ.ʃən/', 'noun', 'sự chai / suy giảm dung lượng pin', 'Our LFP packs show minimal battery degradation after five years.', 'Nhấn âm -DAY- ("đeg-rơ-ĐÂY-shần").'],
          ['solid-state', '/ˌsɑː.lɪdˈsteɪt/', 'adj', 'pin thể rắn (công nghệ tương lai)', 'Solid-state batteries will cut charging times even further.', 'Giữ rõ /st/ ở "state".'],
          ['fast-charge curve', '/fæst tʃɑːrdʒ kɝːv/', 'noun', 'đường cong tốc độ sạc nhanh', 'A flat fast-charge curve keeps charging brisk up to eighty percent.', 'Uốn lưỡi sâu /ɝː/ ở "curve".'],
        ],
        sentences: [
          ['Smart thermal management minimizes battery degradation in tropical heat.', '/smɑːrt ˈθɝː.məl ˈmæn.ɪdʒ.mənt ˈmɪn.ə.maɪ.zɪz ˈbæt̬.ɚ.i ˌdeɡ.rəˈdeɪ.ʃən ɪn ˈtrɑː.pɪ.kəl hiːt/', 'Quản lý nhiệt thông minh giảm thiểu tối đa tình trạng chai pin trong khí hậu nóng.'],
          ['Higher energy density gives drivers longer real-world range.', '/ˈhaɪ.ɚ ˈen.ɚ.dʒi ˈden.sə.t̬i ɡɪvz ˈdraɪ.vɚz ˈlɔːŋ.ɡɚ rɪəl wɝːld reɪndʒ/', 'Mật độ năng lượng cao giúp tài xế đi được quãng đường thực tế xa hơn.'],
          ['Next-gen solid-state packs will make ten-minute charging standard.', '/nekst dʒen ˌsɑː.lɪdˈsteɪt pæks wɪl meɪk ten ˈmɪn.ɪt ˈtʃɑːr.dʒɪŋ ˈstæn.dɚd/', 'Pin thể rắn thế hệ mới sẽ biến việc sạc 10 phút thành tiêu chuẩn.'],
        ],
        roleplay: [
          ['Customers often worry about battery degradation in Vietnam\'s heat. How do you address that?', 'Khách hay lo chai pin ở khí hậu nóng Việt Nam. Anh giải thích sao?', 'Our active thermal management keeps cells at ideal temperature, so degradation stays minimal even after years of fast charging.'],
          ['What excites you most about future EV battery tech?', 'Anh hào hứng nhất điều gì về công nghệ pin xe điện tương lai?', 'Higher energy density and solid-state packs will make charging as fast as refueling gas.'],
        ],
      }),
      makeDay({
        day: 76,
        title: 'Xe thông minh, Cập nhật OTA & Lái tự hành ADAS',
        focusSound: 'Đọc rõ các chữ viết tắt công nghệ (OTA, ADAS, EV)',
        tip: 'OTA đọc rõ từng chữ "Oh-Tee-Ay", ADAS đọc liền "AY-das" (/ˈeɪ.dæs/).',
        vocab: [
          ['over-the-air update', '/ˌoʊ.vɚ.ðiˈer ˈʌp.deɪt/', 'noun', 'cập nhật phần mềm từ xa (OTA)', 'Over-the-air updates keep every car improving after purchase.', 'Nối mượt "over-the-air" (/ðiˈer/).'],
          ['autonomous driving', '/ɔːˈtɑː.nə.məs ˈdraɪ.vɪŋ/', 'noun', 'công nghệ lái tự hành', 'Highway assist is a practical step toward autonomous driving.', 'Nhấn âm 2 "-TON-" (/ɔːˈtɑː.nə.məs/).'],
          ['lane-keeping assist', '/leɪn ˈkiː.pɪŋ əˈsɪst/', 'noun', 'hỗ trợ giữ làn đường', 'Lane-keeping assist reduces driver fatigue on long highway trips.', 'Bật âm cuối /st/ ở "assist".'],
          ['sensor fusion', '/ˈsen.sɚ ˈfjuː.ʒən/', 'noun', 'kết hợp dữ liệu cảm biến (camera/radar)', 'Camera and radar sensor fusion boosts night-driving safety.', 'Âm /ʒ/ rung êm ở "fusion" ("FIU-zhần").'],
          ['cockpit', '/ˈkɑːk.pɪt/', 'noun', 'khoang lái thông minh', 'Buyers fall in love with our minimalist digital cockpit.', 'Nhấn âm 1 "KÓK-pit".'],
        ],
        sentences: [
          ['Over-the-air updates add fresh features without a service visit.', '/ˌoʊ.vɚ.ðiˈer ˈʌp.deɪts æd freʃ ˈfiː.tʃɚz wɪˈðaʊt ə ˈsɝː.vɪs ˈvɪz.ɪt/', 'Cập nhật OTA bổ sung tính năng mới mà không cần mang xe ra xưởng.'],
          ['Lane-keeping assist and adaptive cruise make highway driving effortless.', '/leɪn ˈkiː.pɪŋ əˈsɪst ænd əˈdæp.tɪv kruːz meɪk ˈhaɪ.weɪ ˈdraɪ.vɪŋ ˈef.ɚt.ləs/', 'Hỗ trợ giữ làn và ga tự động thích ứng giúp chạy cao tốc nhàn tênh.'],
          ['Our digital cockpit feels more like a flagship smartphone on wheels.', '/aʊr ˈdɪdʒ.ə.t̬əl ˈkɑːk.pɪt fiːlz mɔːr laɪk ə ˈflæɡ.ʃɪp ˈsmɑːrt.foʊn ɑːn wiːlz/', 'Khoang lái số của chúng tôi tạo cảm giác như một chiếc smartphone đầu bảng trên bốn bánh.'],
        ],
        roleplay: [
          ['How do software features help you sell EVs against traditional gas cars?', 'Tính năng phần mềm giúp anh bán xe điện thắng xe xăng truyền thống thế nào?', 'With over-the-air updates and a smart digital cockpit, our vehicles actually get better every month after delivery.'],
          ['Which safety feature impresses test-drive customers the most?', 'Tính năng an toàn nào làm khách lái thử ấn tượng nhất?', 'Lane-keeping assist and smart sensor fusion immediately build confidence on busy highways.'],
        ],
      }),
      makeDay({
        day: 77,
        title: 'Ứng dụng AI & Tự động hóa trong Quản trị Doanh nghiệp',
        focusSound: 'Nhấn rõ từ khóa AI & năng suất công việc',
        tip: 'Lãnh đạo thời 2026 nói về AI rất thực dụng: không nói lý thuyết chung mà nói về "workflow", "automate", "productivity".',
        vocab: [
          ['workflow', '/ˈwɝːk.floʊ/', 'noun', 'quy trình làm việc', 'AI tools automated half of our daily reporting workflow.', 'Uốn lưỡi /ɝː/ ở "work", tròn môi /oʊ/ ở "flow".'],
          ['automate', '/ˈɔː.t̬ə.meɪt/', 'verb', 'tự động hóa', 'We automated lead follow-ups so no showroom inquiry goes cold.', 'Flap-T mềm ở giữa "AW-đơ-mết".'],
          ['actionable insight', '/ˈæk.ʃən.ə.bəl ˈɪn.saɪt/', 'noun', 'phát hiện dữ liệu có thể hành động ngay', 'Dashboards are useless unless they give managers actionable insights.', 'Nhấn âm 1 ở cả "AC-shờ-nơ-bồl" và "IN-sai-t".'],
          ['predictive maintenance', '/prɪˈdɪk.tɪv ˈmeɪn.tən.əns/', 'noun', 'bảo trì dự đoán trước khi hỏng', 'Predictive maintenance alerts owners before a part ever fails.', 'Nhấn "-DIK-" và "MAIN-tơ-nờns".'],
          ['productivity', '/ˌproʊ.dʌkˈtɪv.ə.t̬i/', 'noun', 'năng suất lao động', 'Equipping reps with AI assistants lifted team productivity thirty percent.', 'Nhấn mạnh "-TIV-".'],
        ],
        sentences: [
          ['We use AI to automate routine reports and unlock actionable insights.', '/wiː juːz eɪˈaɪ tuː ˈɔː.t̬ə.meɪt ruːˈtiːn rɪˈpɔːrts ænd ʌnˈlɑːk ˈæk.ʃən.ə.bəl ˈɪn.saɪts/', 'Chúng tôi dùng AI tự động hóa báo cáo định kỳ và mở ra dữ liệu hành động ngay.'],
          ['Predictive maintenance slashes fleet downtime and boosts uptime.', '/prɪˈdɪk.tɪv ˈmeɪn.tən.əns ˈslæʃ.ɪz fliːt ˈdaʊn.taɪm ænd buːsts ˈʌp.taɪm/', 'Bảo trì dự đoán cắt mạnh thời gian xe nằm xưởng và tăng thời gian vận hành.'],
          ['Smart AI workflows let managers spend more time coaching people.', '/smɑːrt eɪˈaɪ ˈwɝːk.floʊz let ˈmæn.ə.dʒɚz spend mɔːr taɪm ˈkoʊ.tʃɪŋ ˈpiː.pəl/', 'Quy trình AI thông minh giúp quản lý có thêm thời gian dẫn dắt nhân sự.'],
        ],
        roleplay: [
          ['How are you applying AI in your EV business right now?', 'Hiện tại anh đang ứng dụng AI vào kinh doanh xe điện ra sao?', 'We automate lead follow-up and daily KPI workflows so managers get actionable insights every morning.'],
          ['How does data help your after-sales service stand out?', 'Dữ liệu giúp dịch vụ hậu mãi bên anh vượt trội ra sao?', 'Predictive maintenance warns us early before components wear out, which lifts customer trust and team productivity.'],
        ],
      }),
      makeDay({
        day: 78,
        title: 'Hệ sinh thái Trạm sạc & Hạ tầng Năng lượng Xanh',
        focusSound: 'Bật rõ /tʃ/ ở charging và /ɪk/ ở ecosystem',
        tip: 'Khi nói về hạ tầng EV, nhấn vào sự thuận tiện cho người dùng: "uptime", "seamless", "ecosystem".',
        vocab: [
          ['ecosystem', '/ˈiː.koʊˌsɪs.təm/', 'noun', 'hệ sinh thái đồng bộ', 'Customers buy into the entire charging ecosystem, not just a car.', 'Giọng Mỹ đọc "I-kôu-sis-tầm" (/ˈiː.koʊ/).'],
          ['uptime', '/ˈʌp.taɪm/', 'noun', 'tỷ lệ thời gian hoạt động ổn định', 'Keeping charger uptime above ninety-eight percent builds huge trust.', 'Nhấn âm 1 "ÂP-tai-m".'],
          ['grid capacity', '/ɡrɪd kəˈpæs.ə.t̬i/', 'noun', 'công suất lưới điện', 'We coordinate closely with utilities on local grid capacity.', 'Nhấn "-PAS-" ở "capacity".'],
          ['seamless', '/ˈsiːm.ləs/', 'adj', 'mượt mà, liền mạch không gián đoạn', 'Plug-and-charge makes paying at public stations completely seamless.', 'Kéo dài /iː/ ở "seem".'],
          ['solar canopy', '/ˈsoʊ.lɚ ˈkæn.ə.pi/', 'noun', 'mái che năng lượng mặt trời', 'Adding solar canopies lowers power costs at flagship hubs.', 'Nhấn âm 1 "KÉ-nơ-pi".'],
        ],
        sentences: [
          ['High charger uptime is the backbone of a winning EV ecosystem.', '/haɪ ˈtʃɑːr.dʒɚ ˈʌp.taɪm ɪz ðə ˈbæk.boʊn əv ə ˈwɪn.ɪŋ iːˈviː ˈiː.koʊˌsɪs.təm/', 'Tỷ lệ hoạt động ổn định của trạm sạc là xương sống của hệ sinh thái xe điện chiến thắng.'],
          ['Plug-and-charge delivers a completely seamless experience for drivers.', '/plʌɡ ænd tʃɑːrdʒ dɪˈlɪv.ɚz ə kəmˈpliːt.li ˈsiːm.ləs ɪkˈspɪr.i.əns fɔːr ˈdraɪ.vɚz/', 'Cắm-là-sạc mang lại trải nghiệm liền mạch hoàn hảo cho tài xế.'],
          ['We assess local grid capacity before approving every high-power hub.', '/wiː əˈses ˈloʊ.kəl ɡrɪd kəˈpæs.ə.t̬i bɪˈfɔːr əˈpruː.vɪŋ ˈev.ri haɪ ˈpaʊ.ɚ hʌb/', 'Chúng tôi đánh giá công suất lưới điện địa phương trước khi duyệt mỗi trạm sạc công suất cao.'],
        ],
        roleplay: [
          ['What matters more to EV buyers: more chargers or higher reliability?', 'Với người mua xe điện, nhiều trạm sạc hơn hay độ ổn định cao hơn quan trọng hơn?', 'Both matter, but high charger uptime and a seamless payment ecosystem build the deepest customer trust.'],
          ['What is your biggest technical hurdle when expanding fast-charging sites?', 'Rào cản kỹ thuật lớn nhất khi mở rộng trạm sạc nhanh là gì?', 'Checking local grid capacity early — pairing sites with solar canopies also helps balance peak power.'],
        ],
      }),
      makeDay({
        day: 79,
        title: 'An ninh mạng, Dữ liệu Khách hàng & Độ tin cậy Hệ thống',
        focusSound: 'Phát âm rõ các từ dài có đuôi -ity và -tion',
        tip: 'Với từ kết thúc bằng "-ity" (security, reliability), trọng âm LUÔN rơi ngay vào âm tiết đứng trước "-ity"!',
        vocab: [
          ['cybersecurity', '/ˌsaɪ.bɚ.sɪˈkjʊr.ə.t̬i/', 'noun', 'an ninh mạng', 'Connected vehicles demand bank-grade cybersecurity standards.', 'Nhấn "-KYUR-" (/sɪˈkjʊr.ə.t̬i/).'],
          ['data privacy', '/ˈdeɪ.t̬ə ˈpraɪ.və.si/', 'noun', 'quyền riêng tư dữ liệu khách hàng', 'Protecting customer data privacy is built into our app architecture.', 'Giọng Mỹ đọc "ĐÂY-đờ PRAI-vơ-si".'],
          ['telemetry', '/təˈlem.ə.tri/', 'noun', 'dữ liệu vận hành truyền trực tuyến từ xe', 'Live fleet telemetry helps operators optimize route energy use.', 'Nhấn âm 2 "-LEM-".'],
          ['downtime', '/ˈdaʊn.taɪm/', 'noun', 'thời gian gián đoạn / ngừng hoạt động', 'Every hour of fleet downtime directly costs our B2B partners money.', 'Nhấn âm 1 "ĐAO-n-tai-m".'],
          ['redundancy', '/rɪˈdʌn.dən.si/', 'noun', 'hệ thống dự phòng chống sự cố', 'Built-in server redundancy ensures our charging app stays online 24/7.', 'Nhấn âm 2 "-DÂN-".'],
        ],
        sentences: [
          ['Live telemetry helps commercial fleets cut downtime and save energy.', '/laɪv təˈlem.ə.tri helps kəˈmɝː.ʃəl fliːts kʌt ˈdaʊn.taɪm ænd seɪv ˈen.ɚ.dʒi/', 'Dữ liệu trực tuyến giúp đội xe thương mại giảm thời gian chết và tiết kiệm điện.'],
          ['Bank-grade cybersecurity protects both vehicle controls and data privacy.', '/bæŋk ɡreɪd ˌsaɪ.bɚ.sɪˈkjʊr.ə.t̬i prəˈtekts boʊθ ˈviː.ə.kəl kənˈtroʊlz ænd ˈdeɪ.t̬ə ˈpraɪ.və.si/', 'An ninh mạng chuẩn ngân hàng bảo vệ cả điều khiển xe lẫn dữ liệu khách hàng.'],
          ['Cloud redundancy keeps our charging network running even during peak traffic.', '/klaʊd rɪˈdʌn.dən.si kiːps aʊr ˈtʃɑːr.dʒɪŋ ˈnet.wɝːk ˈrʌn.ɪŋ ˈiː.vən ˈdʊr.ɪŋ piːk ˈtræf.ɪk/', 'Dự phòng đám mây giúp mạng lưới sạc chạy ổn định kể cả giờ cao điểm.'],
        ],
        roleplay: [
          ['European partners always ask about data privacy on connected EVs. How do you respond?', 'Đối tác châu Âu luôn hỏi về bảo mật dữ liệu trên xe kết nối. Anh trả lời sao?', 'We enforce strict cybersecurity and customer data privacy standards across every connected vehicle and app.'],
          ['How do commercial taxi fleets use your connected data?', 'Các hãng taxi dùng dữ liệu kết nối của anh thế nào?', 'Live telemetry lets them monitor battery health in real time and slash unplanned downtime.'],
        ],
      }),
      makeDay({
        day: 80,
        title: 'Thương mại Điện tử, CRM & Trải nghiệm Khách hàng Đa kênh',
        focusSound: 'Nói mượt các cụm marketing số chuẩn Mỹ',
        tip: 'Khách mua xe hiện đại bắt đầu 80% hành trình trên điện thoại trước khi đến showroom — hãy làm chủ bộ từ Omnichannel!',
        vocab: [
          ['omnichannel', '/ˌɑːm.niˈtʃæn.əl/', 'adj', 'đa kênh liền mạch (Online + Showroom)', 'Buyers expect a seamless omnichannel journey from web to test drive.', 'Nhấn "-CHAN-" (/ˌɑːm.niˈtʃæn.əl/).'],
          ['touchpoint', '/ˈtʌtʃ.pɔɪnt/', 'noun', 'điểm chạm khách hàng', 'Every digital and showroom touchpoint should feel premium.', 'Bật /tʃ/ rõ ở "touch" + /nt/ ở "point".'],
          ['funnel', '/ˈfʌn.əl/', 'noun', 'phễu bán hàng / chuyển đổi', 'Let us see where online leads drop off in our sales funnel.', 'Nhấn âm 1 "FÂN-nồl".'],
          ['referral', '/rɪˈfɝː.əl/', 'noun', 'khách hàng giới thiệu khách mới', 'Happy EV owners are our highest-converting referral channel.', 'Nhấn âm 2 "-FƠR-rồl".'],
          ['net promoter score', '/net prəˈmoʊ.t̬ɚ skɔːr/', 'noun', 'chỉ số hài lòng & sẵn sàng giới thiệu (NPS)', 'Our net promoter score climbed twelve points after revamping service.', 'Flap-T mềm ở "promoter".'],
        ],
        sentences: [
          ['Happy EV owners power our strongest organic referral funnel.', '/ˈhæp.i iːˈviː ˈoʊ.nɚz ˈpaʊ.ɚ aʊr ˈstrɔːŋ.ɡəst ɔːrˈɡæn.ɪk rɪˈfɝː.əl ˈfʌn.əl/', 'Chủ xe điện hài lòng tạo nên phễu giới thiệu tự nhiên mạnh nhất của chúng tôi.'],
          ['We mapped every customer touchpoint to create an omnichannel journey.', '/wiː mæpt ˈev.ri ˈkʌs.tə.mɚ ˈtʌtʃ.pɔɪnt tuː kriˈeɪt ən ˌɑːm.niˈtʃæn.əl ˈdʒɝː.ni/', 'Chúng tôi thiết kế từng điểm chạm để tạo hành trình đa kênh liền mạch.'],
          ['Faster service turnaround lifted our net promoter score to an all-time high.', '/ˈfæs.tɚ ˈsɝː.vɪs ˈtɝːn.ə.raʊnd ˈlɪf.tɪd aʊr net prəˈmoʊ.t̬ɚ skɔːr tuː ən ɔːl taɪm haɪ/', 'Xử lý dịch vụ nhanh hơn đẩy chỉ số hài lòng NPS lên mức cao nhất lịch sử.'],
        ],
        roleplay: [
          ['How can we lower our digital customer acquisition cost this quarter?', 'Làm sao giảm chi phí tìm khách online quý này anh?', 'Double down on owner referral programs and tighten follow-up at every touchpoint in our sales funnel.'],
          ['How do you measure whether showroom service is truly improving?', 'Anh đo lường thế nào để biết dịch vụ showroom thực sự tốt lên?', 'We track Net Promoter Score weekly across every omnichannel touchpoint from booking to handover.'],
        ],
      }),
      makeDay({
        day: 81,
        title: 'Tầm nhìn Xanh, ESG & Tương lai Giao thông Bền vững',
        focusSound: 'Tông giọng truyền cảm hứng tại hội nghị quốc tế',
        tip: 'ESG và Net-Zero là ngôn ngữ chung của mọi tập đoàn toàn cầu — nói chậm, sâu và nhấn vào "impact", "carbon footprint".',
        vocab: [
          ['carbon footprint', '/ˈkɑːr.bən ˈfʊt.prɪnt/', 'noun', 'lượng phát thải khí carbon', 'Switching delivery vans to EVs cuts corporate carbon footprint fast.', 'Uốn lưỡi /r/ ở "carbon", bật /t/ ở "footprint".'],
          ['net zero', '/ˌnetˈzɪr.oʊ/', 'noun/adj', 'phát thải ròng bằng 0', 'Global partners now tie procurement to net-zero milestones.', 'Rung rõ âm /z/ ở "zero".'],
          ['circular economy', '/ˈsɝː.kjə.lɚ ɪˈkɑː.nə.mi/', 'noun', 'kinh tế tuần hoàn (tái chế pin)', 'Battery recycling closes the loop in a true circular economy.', 'Uốn lưỡi /ɝː/ ở "circular".'],
          ['sustainability', '/səˌsteɪ.nəˈbɪl.ə.t̬i/', 'noun', 'tính bền vững lâu dài', 'Sustainability is no longer just PR — it is a core business advantage.', 'Nhấn mạnh "-BIL-" (/səˌsteɪ.nəˈbɪl.ə.t̬i/).'],
          ['pioneer', '/ˌpaɪ.əˈnɪr/', 'noun/verb', 'người tiên phong / đi đầu mở lối', 'We are proud to pioneer clean electric mobility across Southeast Asia.', 'Nhấn âm cuối "-NEER".'],
        ],
        sentences: [
          ['Battery recycling turns electric mobility into a true circular economy.', '/ˈbæt̬.ɚ.i riːˈsaɪ.klɪŋ tɝːnz ɪˈlek.trɪk moʊˈbɪl.ə.t̬i ˈɪn.tuː ə truː ˈsɝː.kjə.lɚ ɪˈkɑː.nə.mi/', 'Tái chế pin biến giao thông điện thành nền kinh tế tuần hoàn thực thụ.'],
          ['Sustainability is now a measurable commercial advantage, not just a slogan.', '/səˌsteɪ.nəˈbɪl.ə.t̬i ɪz naʊ ə ˈmeʒ.ɚ.ə.bəl kəˈmɝː.ʃəl ədˈvæn.t̬ɪdʒ nɑːt dʒʌst ə ˈsloʊ.ɡən/', 'Phát triển bền vững giờ là lợi thế thương mại đo đếm được chứ không chỉ là khẩu hiệu.'],
          ['Electrifying corporate fleets helps partners hit net-zero goals faster.', '/ɪˈlek.trə.faɪ.ɪŋ ˈkɔːr.pɚ.ət fliːts helps ˈpɑːrt.nɚz hɪt ˌnetˈzɪr.oʊ ɡoʊlz ˈfæs.tɚ/', 'Điện hóa đội xe doanh nghiệp giúp đối tác đạt mục tiêu Net-Zero nhanh hơn.'],
        ],
        roleplay: [
          ['Why is sustainability becoming a major deal-closer with international corporations?', 'Tại sao yếu tố bền vững đang trở thành điểm chốt hợp đồng với các tập đoàn quốc tế?', 'Because global buyers have strict net-zero targets — switching to EVs immediately shrinks their carbon footprint.'],
          ['What happens to EV batteries at the end of their vehicle life?', 'Pin xe điện sẽ đi đâu khi hết vòng đời sử dụng trên xe?', 'We second-life them for energy storage and recycle materials, building a true circular economy.'],
        ],
      }),
    ],
  },

  // ==================== TUẦN 13 (NGÀY 82–90): GIAO TIẾP MỸ ĐỜI SỐNG ĐỈNH CAO & THÀNH NGỮ BẢN XỨ ====================
  {
    week: 13,
    category: 'daily',
    title: 'Tuần 13: Giao tiếp Mỹ Đời sống Đỉnh cao, Small Talk & Thành ngữ Bản xứ',
    goal: 'Nói chuyện tự nhiên như người bản xứ ở mọi tình huống: nhà hàng, khách sạn, sân bay, sức khỏe, thể thao, small talk & tranh luận thông minh.',
    days: [
      makeDay({
        day: 82,
        title: 'Small Talk Đỉnh cao — Phá băng trong 30 giây',
        focusSound: 'Ngữ điệu lên xuống thân thiện, thoải mái kiểu Mỹ',
        tip: 'Người Mỹ rất thích mở đầu bằng small talk ấm áp trước khi vào việc. Dùng "How was the trip?", "First time in town?"!',
        vocab: [
          ['break the ice', '/breɪk ði aɪs/', 'idiom', 'phá băng không khí ngại ngùng', 'A warm story about local coffee always helps break the ice.', 'Nối "ði aɪs" mượt mà.'],
          ['jet lag', '/ˈdʒet læɡ/', 'noun', 'mệt mỏi lệch múi giờ sau chuyến bay dài', 'Hope the jet lag is not hitting you too hard today!', 'Bật /dʒ/ ở "jet", giữ /ɡ/ cuối "lag".'],
          ['settle in', '/ˈset̬.əl ɪn/', 'phrasal verb', 'ổn định chỗ ở / làm quen nhịp mới', 'Have you had a chance to settle in at the hotel yet?', 'Flap-T mềm ở "settle" + nối "in".'],
          ['rain check', '/ˈreɪn tʃek/', 'noun', 'hẹn dịp khác (từ chối khéo rất Mỹ)', 'Can I take a rain check on dinner tonight? I have an early flight.', 'Âm /tʃ/ bật rõ ở "check".'],
          ['catch up', '/kætʃ ʌp/', 'phrasal verb', 'gặp gỡ hàn huyên cập nhật tin tức', 'It has been way too long — let us grab coffee and catch up!', 'Nối liền "kæ-tʃʌp".'],
        ],
        sentences: [
          ['Hope the jet lag is not hitting you too hard after that long flight!', '/hoʊp ðə ˈdʒet læɡ ɪz nɑːt ˈhɪt̬.ɪŋ juː tuː hɑːrd ˈæf.tɚ ðæt lɔːŋ flaɪt/', 'Hy vọng cơn lệch múi giờ không làm anh quá mệt sau chuyến bay dài!'],
          ['Have you had a chance to settle in and explore the neighborhood?', '/hæv juː hæd ə tʃæns tuː ˈset̬.əl ɪn ænd ɪkˈsplɔːr ðə ˈneɪ.bɚ.hʊd/', 'Anh đã kịp ổn định chỗ nghỉ và dạo quanh khu này chưa?'],
          ['I would love to catch up properly over coffee tomorrow morning.', '/aɪ wʊd lʌv tuː kætʃ ʌp ˈprɑː.pɚ.li ˈoʊ.vɚ ˈkɔː.fi təˈmɑːr.oʊ ˈmɔːr.nɪŋ/', 'Tôi rất muốn ngồi hàn huyên kỹ hơn bên ly cà phê sáng mai.'],
        ],
        roleplay: [
          ['Hey! Sorry I look a little tired — I just landed from San Francisco last night.', 'Chào anh! Xin lỗi nhìn tôi hơi mệt — tôi vừa bay từ San Francisco tới tối qua.', 'No worries at all! Hope the jet lag is not too rough — have you had a chance to settle in?'],
          ['Thanks! Are you free for drinks tonight or should we meet tomorrow?', 'Cảm ơn anh! Tối nay anh rảnh đi uống chút gì hay để ngày mai nhé?', 'Let me take a rain check tonight so you can rest, and let us catch up over great Vietnamese coffee tomorrow!'],
        ],
      }),
      makeDay({
        day: 83,
        title: 'Nhà hàng Fine Dining & Mời Khách Quốc tế',
        focusSound: 'Giọng lịch thiệp, tự nhiên khi gọi món & chúc rượu',
        tip: 'Ở nhà hàng Mỹ, dùng "Could we start with...", "What do you recommend?", và "It is on me" (để tôi mời)!',
        vocab: [
          ['signature dish', '/ˈsɪɡ.nə.tʃɚ dɪʃ/', 'noun', 'món ăn đặc trưng nổi tiếng nhất quán', 'You have to try their grilled sea bass — it is the signature dish.', 'Nhấn âm 1 "SIG-nơ-chờr".'],
          ['dietary restriction', '/ˈdaɪ.ə.ter.i rɪˈstrɪk.ʃən/', 'noun', 'kiêng khem / dị ứng đồ ăn', 'Before I order for the table, do you have any dietary restrictions?', 'Đọc rõ "ĐAI-ơ-te-ri".'],
          ['on the house', '/ɑːn ðə haʊs/', 'idiom', 'nhà hàng tặng miễn phí', 'The chef sent over a dessert platter on the house.', 'Giữ rõ âm cuối /s/ ở "house".'],
          ['on me', '/ɑːn miː/', 'idiom', 'để tôi trả tiền / tôi mời', 'Put your wallet away — dinner tonight is completely on me.', 'Nhấn tự nhiên vào chữ "ME".'],
          ['split the bill', '/splɪt ðə bɪl/', 'phrase', 'chia đôi hóa đơn', 'No need to split the bill — you can get the next one in New York!', 'Cụm /spl/ gọn ở đầu "split".'],
        ],
        sentences: [
          ['Before we order, do you have any food allergies or dietary restrictions?', '/bɪˈfɔːr wiː ˈɔːr.dɚ duː juː hæv ˈen.i fuːd ˈæl.ɚ.dʒiz ɔːr ˈdaɪ.ə.ter.i rɪˈstrɪk.ʃənz/', 'Trước khi gọi món, anh có dị ứng hay kiêng món nào không?'],
          ['Let us start with their signature dish and a bottle of sparkling water.', '/lets stɑːrt wɪð ðer ˈsɪɡ.nə.tʃɚ dɪʃ ænd ə ˈbɑː.t̬əl əv ˈspɑːr.klɪŋ ˈwɑː.t̬ɚ/', 'Hãy bắt đầu bằng món đặc trưng của quán và một chai nước khoáng có ga nhé.'],
          ['Please put your card away — tonight is on me!', '/pliːz pʊt jʊr kɑːrd əˈweɪ təˈnaɪt ɪz ɑːn miː/', 'Anh cất thẻ đi — bữa tối nay để tôi mời!'],
        ],
        roleplay: [
          ['This restaurant looks amazing! What should we order?', 'Nhà hàng này đẹp quá! Mình nên gọi món gì anh?', 'First, do you have any dietary restrictions? If not, let us try their signature dish!'],
          ['That was incredible. Let me grab the check or at least split the bill!', 'Ngon tuyệt vời. Để tôi thanh toán hoặc ít nhất chia đôi hóa đơn nhé!', 'Not a chance — tonight is on me! You can grab coffee next time I visit your office.'],
        ],
      }),
      makeDay({
        day: 84,
        title: 'Khách sạn, Đổi phòng & Xử lý Sự cố Du lịch',
        focusSound: 'Giọng lịch sự nhưng rõ ràng yêu cầu',
        tip: 'Công thức yêu cầu cực khéo kiểu Mỹ: "Would it be possible to..." (Liệu có thể... giúp tôi được không?).',
        vocab: [
          ['late checkout', '/leɪt ˈtʃek.aʊt/', 'noun', 'trả phòng muộn', 'Would it be possible to arrange a late checkout at 2 PM?', 'Nối mượt "che-kaut".'],
          ['complimentary', '/ˌkɑːm.pləˈmen.t̬ɚ.i/', 'adj', 'miễn phí (dịch vụ tặng kèm)', 'Does this room include complimentary breakfast and airport shuttle?', 'Nhấn "-MEN-" (/ˌkɑːm.pləˈmen.t̬ɚ.i/).'],
          ['connecting flight', '/kəˈnek.tɪŋ flaɪt/', 'noun', 'chuyến bay nối chuyến', 'My inbound flight is delayed — will I make my connecting flight?', 'Nhấn "-NEK-" ở "connecting".'],
          ['rebook', '/ˌriːˈbʊk/', 'verb', 'đặt lại vé / đổi chuyến mới', 'Could you help me rebook onto the next direct flight to Singapore?', 'Kéo /iː/ ở "re-", nhấn "book".'],
          ['concierge', '/ˌkɑːn.siˈerʒ/', 'noun', 'nhân viên hỗ trợ dịch vụ cao cấp khách sạn', 'The hotel concierge booked a private car for our morning meeting.', 'Đọc mềm /ʒ/ cuối "kon-si-ÉRZ".'],
        ],
        sentences: [
          ['Would it be possible to get a quiet room on a higher floor?', '/wʊd ɪt biː ˈpɑː.sə.bəl tuː ɡet ə ˈkwaɪ.ət ruːm ɑːn ə ˈhaɪ.ɚ flɔːr/', 'Liệu có thể xếp giúp tôi một phòng yên tĩnh ở tầng cao hơn không?'],
          ['My flight was delayed — can you rebook me on the earliest morning option?', '/maɪ flaɪt wʌz dɪˈleɪd kæn juː ˌriːˈbʊk miː ɑːn ði ˈɝː.li.əst ˈmɔːr.nɪŋ ˈɑːp.ʃən/', 'Chuyến bay của tôi bị trễ — bạn đổi giúp sang chuyến sớm nhất sáng mai được không?'],
          ['Could the concierge arrange a late checkout and an airport transfer?', '/kʊd ðə ˌkɑːn.siˈerʒ əˈreɪndʒ ə leɪt ˈtʃek.aʊt ænd ən ˈer.pɔːrt ˈtræns.fɝː/', 'Bộ phận hỗ trợ có thể thu xếp trả phòng muộn và xe ra sân bay giúp tôi không?'],
        ],
        roleplay: [
          ['Welcome to the Grand Hotel! How can I assist you with your check-in?', 'Chào mừng quý khách tới Grand Hotel! Tôi có thể hỗ trợ nhận phòng thế nào ạ?', 'Hi, I have a reservation under Duc Nguyen. Would it be possible to get a quiet high-floor room and late checkout?'],
          ['I am sorry, your connecting flight has just been canceled due to weather.', 'Rất tiếc, chuyến bay nối chuyến của anh vừa bị hủy do thời tiết.', 'No problem, I understand. Could you please rebook me on the next available direct flight?'],
        ],
      }),
      makeDay({
        day: 85,
        title: 'Sức khỏe, Thể thao, Golf & Cân bằng Cuộc sống',
        focusSound: 'Giọng năng lượng, nói tự nhiên về sở thích cá nhân',
        tip: 'Nói về thể thao, chạy bộ, gym hay golf là cầu nối cực nhanh với sếp và đối tác Mỹ!',
        vocab: [
          ['stay in shape', '/steɪ ɪn ʃeɪp/', 'idiom', 'giữ dáng, giữ thể lực khỏe mạnh', 'I try to run three mornings a week to stay in shape.', 'Tròn môi /ʃ/ ở "shape", bật /p/ nhẹ.'],
          ['recharge', '/ˌriːˈtʃɑːrdʒ/', 'verb', 'nạp lại năng lượng tinh thần', 'Weekend family trips help me recharge for a busy Monday.', 'Bật /tʃ/ mạnh + uốn lưỡi /r/.'],
          ['work-life balance', '/wɝːk laɪf ˈbæl.əns/', 'noun', 'cân bằng giữa công việc và gia đình', 'Protecting family dinners is how I keep a healthy work-life balance.', 'Nhấn âm 1 "BÁ-lờns".'],
          ['hit the gym', '/hɪt ðə dʒɪm/', 'idiom', 'đi tập gym (cách nói rất Mỹ)', 'I usually hit the gym at 6 AM before checking emails.', 'Ngắn gọn /ɪ/ ở cả "hit" và "gym".'],
          ['under the weather', '/ˈʌn.dɚ ðə ˈweð.ɚ/', 'idiom', 'hơi mệt / cảm nhẹ trong người', 'I am feeling a bit under the weather, so I will join on Zoom today.', 'Âm /ð/ rung nhẹ ở "weather".'],
        ],
        sentences: [
          ['I try to hit the gym early so I stay in shape despite a crazy schedule.', '/aɪ traɪ tuː hɪt ðə dʒɪm ˈɝː.li soʊ aɪ steɪ ɪn ʃeɪp dɪˈspaɪt ə ˈkreɪ.zi ˈskedʒ.uːl/', 'Tôi cố đi tập gym sớm để giữ thể lực dù lịch trình rất bận rộn.'],
          ['Spending Sunday offline with my family is the best way to recharge.', '/ˈspen.dɪŋ ˈsʌn.deɪ ˌɔːfˈlaɪn wɪð maɪ ˈfæm.ə.li ɪz ðə best weɪ tuː ˌriːˈtʃɑːrdʒ/', 'Dành ngày Chủ nhật không công việc bên gia đình là cách nạp năng lượng tốt nhất.'],
          ['I am a little under the weather today, so let us keep this call brief.', '/aɪm ə ˈlɪt̬.əl ˈʌn.dɚ ðə ˈweð.ɚ təˈdeɪ soʊ lets kiːp ðɪs kɔːl briːf/', 'Hôm nay tôi hơi mệt chút trong người, mình giữ cuộc gọi ngắn gọn nhé.'],
        ],
        roleplay: [
          ['You run such a busy schedule — how do you unwind and recharge on weekends?', 'Lịch trình của anh bận thế — cuối tuần anh thư giãn nạp năng lượng kiểu gì?', 'I hit the gym early to stay in shape, and Sunday is strictly family time for real work-life balance.'],
          ['Do you play golf or any outdoor sports when hosting clients?', 'Anh có chơi golf hay môn thể thao ngoài trời nào khi tiếp khách không?', 'I love outdoor sports — a relaxed weekend round is a great way to recharge and build real friendships.'],
        ],
      }),
      makeDay({
        day: 86,
        title: 'Mua sắm, Công nghệ Cá nhân & Thương lượng Đời thường',
        focusSound: 'Lướt nhanh câu hỏi lịch sự "Do you happen to have..."',
        tip: 'Người Mỹ rất thích cụm "Do you happen to have..." (Bạn có sẵn... không?) — nghe lịch sự và tự nhiên hơn hẳn "Do you have".',
        vocab: [
          ['tax refund', '/tæks ˈriː.fʌnd/', 'noun', 'hoàn thuế khi mua sắm nước ngoài', 'Can I get a tourist tax refund receipt at the airport?', 'Bật /ks/ ở "tax", nhấn "RI-" ở "refund".'],
          ['warranty coverage', '/ˈwɔːr.ən.t̬i ˈkʌv.ɚ.ɪdʒ/', 'noun', 'phạm vi bảo hành sản phẩm', 'Does this watch come with international warranty coverage?', 'Uốn lưỡi /r/ ở "warranty", đọc "KÂ-vờ-rij".'],
          ['in stock', '/ɪn stɑːk/', 'phrase', 'còn sẵn hàng', 'Do you happen to have the midnight blue model in stock?', 'Mở rộng âm /ɑː/ ở "stock", bật /k/.'],
          ['worth every penny', '/wɝːθ ˈev.ri ˈpen.i/', 'idiom', 'đáng đồng tiền bát gạo', 'Upgrading to noise-canceling headphones was worth every penny.', 'Đặt lưỡi /θ/ ở cuối "worth".'],
          ['bang for your buck', '/bæŋ fɔːr jʊr bʌk/', 'idiom', 'đáng tiền, giá trị cao so với chi phí', 'Our mid-size EV gives families the best bang for their buck.', 'Thành ngữ Mỹ siêu bản xứ, bật /k/ cuối "buck".'],
        ],
        sentences: [
          ['Do you happen to have this jacket in a medium in stock?', '/duː juː ˈhæp.ən tuː hæv ðɪs ˈdʒæk.ɪt ɪn ə ˈmiː.di.əm ɪn stɑːk/', 'Bạn có sẵn chiếc áo khoác này size M trong kho không?'],
          ['Could you prepare the tax refund form and international warranty card?', '/kʊd juː prɪˈper ðə tæks ˈriː.fʌnd fɔːrm ænd ˌɪn.t̬ɚˈnæʃ.ən.əl ˈwɔːr.ən.t̬i kɑːrd/', 'Bạn làm giúp mình phiếu hoàn thuế và thẻ bảo hành quốc tế nhé?'],
          ['Honestly, this flagship model gives you the best bang for your buck.', '/ˈɑː.nəst.li ðɪs ˈflæɡ.ʃɪp ˈmɑː.dəl ɡɪvz juː ðə best bæŋ fɔːr jʊr bʌk/', 'Thật lòng mà nói, mẫu xe đầu bảng này cực kỳ đáng đồng tiền bát gạo.'],
        ],
        roleplay: [
          ['Hi there! Let me know if you need any help finding a gift.', 'Chào anh! Nhắn em nếu anh cần hỗ trợ chọn quà nhé.', 'Thanks! Do you happen to have this leather bag in stock, and do you offer tourist tax refund forms?'],
          ['Yes we do! Would you prefer the classic or the limited edition?', 'Có sẵn ạ! Anh thích bản cổ điển hay bản giới hạn ạ?', 'The classic looks timeless and gives the best bang for the buck — plus international warranty coverage is worth every penny.'],
        ],
      }),
      makeDay({
        day: 87,
        title: 'Kể chuyện Cuốn hút & Tóm tắt Ý nhanh kiểu Mỹ',
        focusSound: 'Nhịp kể chuyện có cao trào và điểm nhấn',
        tip: 'Dùng "Long story short..." (Nói ngắn gọn là...) để kể chuyện gọn lẹ, cuốn hút mà không bị dài dòng!',
        vocab: [
          ['long story short', '/lɔːŋ ˈstɔːr.i ʃɔːrt/', 'idiom', 'nói ngắn gọn lại là...', 'Long story short, we closed the fleet deal two days ahead of schedule.', 'Uốn lưỡi /r/ ở cả "story" và "short".'],
          ['cut to the chase', '/kʌt tuː ðə tʃeɪs/', 'idiom', 'đi thẳng vào vấn đề chính', 'Let us cut to the chase — here are the three numbers that matter.', 'Bật /tʃ/ mạnh ở "chase".'],
          ['out of the blue', '/aʊt əv ðə bluː/', 'idiom', 'bất ngờ từ trên trời rơi xuống', 'Out of the blue, a major European distributor reached out to us.', 'Nối mượt "au-təv ðə bluː".'],
          ['turn the corner', '/tɝːn ðə ˈkɔːr.nɚ/', 'idiom', 'vượt qua giai đoạn khó khăn, khởi sắc', 'After a tough Q1, our sales really turned the corner in April.', 'Uốn lưỡi /r/ ở "turn" và "corner".'],
          ['silver lining', '/ˈsɪl.vɚ ˈlaɪ.nɪŋ/', 'idiom', 'trong cái rủi có cái may', 'The silver lining of that delay was finding a much stronger supplier.', 'Nhấn âm 1 ở cả "SIL-vờr" và "LAI-nình".'],
        ],
        sentences: [
          ['Long story short, we turned the corner and beat our annual target.', '/lɔːŋ ˈstɔːr.i ʃɔːrt wiː tɝːnd ðə ˈkɔːr.nɚ ænd biːt aʊr ˈæn.ju.əl ˈtɑːr.ɡɪt/', 'Nói ngắn gọn là chúng tôi đã vượt qua giai đoạn khó và vượt chỉ tiêu năm.'],
          ['Let me cut to the chase so we make the most of your time.', '/let miː kʌt tuː ðə tʃeɪs soʊ wiː meɪk ðə moʊst əv jʊr taɪm/', 'Để tôi đi thẳng vào vấn đề chính nhằm tiết kiệm thời gian cho anh.'],
          ['The silver lining is that the team came out way stronger than before.', '/ðə ˈsɪl.vɚ ˈlaɪ.nɪŋ ɪz ðæt ðə tiːm keɪm aʊt weɪ ˈstrɔːŋ.ɡɚ ðæn bɪˈfɔːr/', 'Điểm tích cực là cả đội đã bước ra mạnh mẽ hơn trước rất nhiều.'],
        ],
        roleplay: [
          ['I heard you had a wild launch week last month! What happened?', 'Nghe nói tháng trước anh có tuần ra mắt sóng gió lắm! Chuyện gì xảy ra thế?', 'Long story short, a shipment got delayed out of the blue, but we turned the corner fast and beat our target.'],
          ['That must have been stressful! Any positive takeaway from it?', 'Chắc căng thẳng lắm! Có điểm sáng nào rút ra không anh?', 'The silver lining was discovering a backup carrier who cuts our delivery time by two full days.'],
        ],
      }),
      makeDay({
        day: 88,
        title: 'Tranh luận Thông minh & Phản biện Lịch sự kiểu Mỹ',
        focusSound: 'Giọng điềm tĩnh, chắc nịch nhưng không gây căng thẳng',
        tip: 'Người Mỹ rất thích cụm "Let me play devil\'s advocate..." (Để tôi thử nhìn ở góc phản biện nhé...) — cực kỳ thông minh trong phòng họp!',
        vocab: [
          ['devil\'s advocate', '/ˈdev.əlz ˈæd.və.kət/', 'idiom', 'đóng vai phản biện để kiểm tra lỗ hổng', 'Let me play devil\'s advocate for a minute on that pricing plan.', 'Đọc "ĐE-vồlz ÁD-vơ-kợt".'],
          ['push back', '/pʊʃ bæk/', 'phrasal verb', 'phản đối nhẹ / chất vấn lại hợp lý', 'I have to gently push back on cutting our after-sales budget.', 'Tròn môi /ʃ/ ở "push", bật /k/ ở "back".'],
          ['fair point', '/fer pɔɪnt/', 'phrase', 'điểm đó nói rất có lý', 'That is a fair point — let us test both assumptions with data.', 'Giữ rõ /nt/ ở cuối "point".'],
          ['see eye to eye', '/siː aɪ tuː aɪ/', 'idiom', 'đồng quan điểm hoàn toàn', 'We do not see eye to eye on timing, but we agree on the goal.', 'Nối mượt "ai-tơ-ai".'],
          ['meet halfway', '/miːt ˈhæf.weɪ/', 'idiom', 'nhượng bộ gặp nhau ở điểm giữa', 'If we meet halfway on delivery dates, we can sign today.', 'Nhấn nhẹ "HÁF-wây".'],
        ],
        sentences: [
          ['That is a fair point, though let me play devil\'s advocate for a second.', '/ðæts ə fer pɔɪnt ðoʊ let miː pleɪ ˈdev.əlz ˈæd.və.kət fɔːr ə ˈsek.ənd/', 'Ý đó rất có lý, nhưng để tôi thử phản biện lại một chút nhé.'],
          ['I need to push back gently on that timeline — quality comes first.', '/aɪ niːd tuː pʊʃ bæk ˈdʒent.li ɑːn ðæt ˈtaɪm.laɪn ˈkwɑː.lə.t̬i kʌmz fɝːst/', 'Tôi xin phép phản biện nhẹ về mốc thời gian đó — chất lượng phải đặt lên hàng đầu.'],
          ['Even when we do not see eye to eye, we always find a way to meet halfway.', '/ˈiː.vən wen wiː duː nɑːt siː aɪ tuː aɪ wiː ˈɔːl.weɪz faɪnd ə weɪ tuː miːt ˈhæf.weɪ/', 'Kể cả khi chưa đồng quan điểm ngay, mình luôn tìm được cách gặp nhau ở điểm giữa.'],
        ],
        roleplay: [
          ['I think we should slash our EV warranty from ten years to five to save costs. Thoughts?', 'Tôi nghĩ nên cắt bảo hành pin từ 10 năm xuống 5 năm để tiết kiệm chi phí. Anh thấy sao?', 'Fair point on saving costs, though I have to push back gently — our ten-year warranty is why buyers trust us.'],
          ['Okay, let me play devil\'s advocate — what if competitors undercut our price?', 'Rồi, để tôi phản biện thử — nhỡ đối thủ phá giá thấp hơn mình thì sao?', 'Even if we do not see eye to eye on cutting warranty, we can meet halfway with a tiered fleet rebate instead.'],
        ],
      }),
      makeDay({
        day: 89,
        title: 'Thành ngữ Công sở Mỹ Hay nghe Nhất 2026',
        focusSound: 'Tốc độ tự nhiên & nối âm trong thành ngữ',
        tip: 'Hiểu và dùng mượt 5 thành ngữ này giúp anh nghe họp với người Mỹ hiểu ngay lập tức mà không bị "ngớ người" vì dịch từng từ!',
        vocab: [
          ['hit the ground running', '/hɪt ðə ɡraʊnd ˈrʌn.ɪŋ/', 'idiom', 'bắt tay vào làm hiệu quả ngay lập tức', 'With this playbook, the new team can hit the ground running Monday.', 'Nối nhịp nhanh "hit-the-ground-running".'],
          ['play it by ear', '/pleɪ ɪt baɪ ɪr/', 'idiom', 'tùy cơ ứng biến theo tình hình', 'Let us play it by ear after we see the morning traffic.', 'Đọc gọn "play-it-by-ear".'],
          ['wrap your head around', '/ræp jʊr hed əˈraʊnd/', 'idiom', 'hiểu thấu đáo một ý tưởng phức tạp', 'Once customers wrap their head around TCO savings, they switch fast.', 'Chữ W câm ở "wrap" (/ræp/).'],
          ['move the goalpost', '/muːv ðə ˈɡoʊl.poʊst/', 'idiom', 'thay đổi luật chơi / yêu cầu giữa chừng', 'Let us lock specs now so nobody moves the goalpost later.', 'Bật /st/ cuối "goalpost".'],
          ['call it a day', '/kɔːl ɪt ə deɪ/', 'idiom', 'chốt nghỉ / kết thúc ngày làm việc', 'We covered every agenda item — let us call it a day!', 'Nối liền "kɔː-lɪt̬-ə deɪ".'],
        ],
        sentences: [
          ['Everything is prepped so our new leads can hit the ground running.', '/ˈev.ri.θɪŋ ɪz prept soʊ aʊr nuː liːdz kæn hɪt ðə ɡraʊnd ˈrʌn.ɪŋ/', 'Mọi thứ đã chuẩn bị xong để các trưởng nhóm mới vào việc hiệu quả ngay.'],
          ['Let us lock the scope now so no one moves the goalpost next month.', '/lets lɑːk ðə skoʊp naʊ soʊ noʊ wʌn muːvz ðə ˈɡoʊl.poʊst nekst mʌnθ/', 'Hãy chốt phạm vi ngay để tháng sau không ai đổi yêu cầu giữa chừng.'],
          ['Awesome progress today team — let us wrap up and call it a day!', '/ˈɔː.səm ˈprɑː.ɡres təˈdeɪ tiːm lets ræp ʌp ænd kɔːl ɪt ə deɪ/', 'Hôm nay cả đội làm cực tốt — mình chốt gọn và nghỉ thôi nhé!'],
        ],
        roleplay: [
          ['Should we lock in tomorrow\'s site visit time now or wait for the weather update?', 'Mình chốt giờ đi khảo sát ngày mai luôn hay chờ xem thời tiết anh?', 'Let us play it by ear in the morning, and once we arrive we will hit the ground running.'],
          ['We finished reviewing all five dealership proposals! Anything else tonight?', 'Mình duyệt xong cả 5 đề xuất đại lý rồi! Còn việc gì tối nay không anh?', 'That covers everything — great job today, let us call it a day!'],
        ],
      }),
      makeDay({
        day: 90,
        title: 'Ngày 90 Tốt nghiệp — Phong thái Lãnh đạo Toàn cầu Tự tin!',
        focusSound: 'Hội tụ ngữ điệu Mỹ, trọng âm sắc & phong thái làm chủ sân khấu',
        tip: 'Chúc mừng anh chạm mốc 90 ngày (450 từ cốt lõi)! Lúc này hãy nói bằng sự tự tin của người dẫn dắt — chậm rãi, rõ âm cuối và ánh mắt vững vàng.',
        vocab: [
          ['big picture', '/bɪɡ ˈpɪk.tʃɚ/', 'noun', 'bức tranh tổng thể, tầm nhìn lớn', 'Never lose sight of the big picture while solving daily details.', 'Đuôi "-ture" đọc gọn /tʃɚ/.'],
          ['thought leader', '/θɔːt ˈliː.dɚ/', 'noun', 'người dẫn dắt tư duy trong ngành', 'Sharing real EV insights positions you as an industry thought leader.', 'Đặt lưỡi /θ/ cho "thought", Flap-T ở "leader".'],
          ['sustainable edge', '/səˈsteɪ.nə.bəl edʒ/', 'noun', 'lợi thế cạnh tranh bền vững', 'Consistent daily habits build a sustainable edge nobody can copy.', 'Bật /dʒ/ rõ ở "edge".'],
          ['take the lead', '/teɪk ðə liːd/', 'idiom', 'đứng ra dẫn dắt tiên phong', 'I am confident in our team\'s ability to take the lead across the region.', 'Kéo dài /iː/ ở "lead".'],
          ['sky is the limit', '/skaɪ ɪz ðə ˈlɪm.ɪt/', 'idiom', 'không có giới hạn nào cho sự bứt phá', 'With fluent English and strong execution, the sky is the limit!', 'Nối mượt "skaɪz ðə ˈlɪm.ɪt".'],
        ],
        sentences: [
          ['Always keep the big picture in mind while executing with precision.', '/ˈɔːl.weɪz kiːp ðə bɪɡ ˈpɪk.tʃɚ ɪn maɪnd waɪl ˈek.sə.kjuː.t̬ɪŋ wɪð prɪˈsɪʒ.ən/', 'Luôn giữ tầm nhìn bức tranh tổng thể trong khi thực thi thật chuẩn xác.'],
          ['Consistent daily practice gave me a true sustainable edge in English.', '/kənˈsɪs.tənt ˈdeɪ.li ˈpræk.tɪs ɡeɪv miː ə truː səˈsteɪ.nə.bəl edʒ ɪn ˈɪŋ.ɡlɪʃ/', 'Thói quen luyện đều mỗi ngày đã mang lại cho tôi lợi thế tiếng Anh bền vững.'],
          ['When you speak with clarity and confidence, the sky is the limit!', '/wen juː spiːk wɪð ˈkler.ə.t̬i ænd ˈkɑːn.fə.dəns ðə skaɪ ɪz ðə ˈlɪm.ɪt/', 'Khi bạn nói rõ ràng và tự tin, không có giới hạn nào có thể cản bước bạn!'],
        ],
        roleplay: [
          ['Congratulations on completing the 90-day American English mastery roadmap! How do you feel speaking English now?', 'Chúc mừng anh hoàn thành lộ trình 90 ngày làm chủ tiếng Anh Mỹ! Giờ anh thấy nói tiếng Anh thế nào rồi?', 'I feel way more confident! Consistent daily speaking gave me a real sustainable edge in business meetings.'],
          ['What is your next big goal as a global EV business leader?', 'Mục tiêu lớn tiếp theo của anh trên hành trình lãnh đạo xe điện toàn cầu là gì?', 'Focusing on the big picture, helping our team take the lead internationally — the sky is the limit!'],
        ],
      }),
    ],
  },
];
