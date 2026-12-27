// RuSpeak Daily — Giáo Trình Tiếng Nga Chuẩn Дорога в Россию + Поехали! (Full 6 Cấp TRKI A1 → C2)
// Gồm: 33 chữ cái Cyrillic + 24 bài học A1→C2 (96 từ cốt lõi có dấu trọng âm) + 6 cửa ải phát âm + 6 Cách + Gói Thực Chiến!

export const RU_ALPHABET = [
  ['А а', 'a', 'A', 'Авто́бус (xe buýt)'],
  ['Б б', 'b', 'B', 'Брат (anh/em trai)'],
  ['В в', 'v', 'V', 'Вода́ (nước)'],
  ['Г г', 'g', 'G', 'Го́род (thành phố)'],
  ['Д д', 'd', 'Đ', 'Дом (ngôi nhà)'],
  ['Е е', 'ye', 'I-e', 'Еда́ (đồ ăn)'],
  ['Ё ё', 'yo', 'I-ô (luôn mang trọng âm)', 'Ёлка (cây thông)'],
  ['Ж ж', 'zh', 'Gi (rung cổ họng)', 'Жизнь (cuộc sống)'],
  ['З з', 'z', 'Dờ (rung)', 'Зима́ (mùa đông)'],
  ['И и', 'i', 'I', 'И́мя (tên)'],
  ['Й й', 'y', 'I ngắn', 'Чай (trà)'],
  ['К к', 'k', 'K', 'Ко́фе (cà phê)'],
  ['Л л', 'l', 'L', 'Ла́мпа (đèn)'],
  ['М м', 'm', 'M', 'Ма́ма (mẹ)'],
  ['Н н', 'n', 'N', 'Ночь (đêm)'],
  ['О о', 'o / a', 'Ô (không trọng âm đọc A)', 'Окно́ (cửa sổ)'],
  ['П п', 'p', 'P (không bật hơi)', 'Приве́т (chào)'],
  ['Р р', 'r', 'R rung đầu lưỡi', 'Рабо́та (công việc)'],
  ['С с', 's', 'Xờ', 'Спаси́бо (cảm ơn)'],
  ['Т т', 't', 'Tờ', 'Такси́ (taxi)'],
  ['У у', 'u', 'U', 'У́тро (buổi sáng)'],
  ['Ф ф', 'f', 'Phờ', 'Фо́то (ảnh)'],
  ['Х х', 'kh', 'Khờ', 'Хорошо́ (tốt)'],
  ['Ц ц', 'ts', 'Tsờ', 'Цена́ (giá cả)'],
  ['Ч ч', 'ch', 'Ch nhẹ (luôn mềm)', 'Час (giờ)'],
  ['Ш ш', 'sh', 'Sờ nặng (luôn cứng)', 'Шко́ла (trường học)'],
  ['Щ щ', 'shch', 'Sờ mềm kéo dài', 'Борщ (súp củ dền)'],
  ['Ъ ъ', '—', 'Dấu cứng (tách âm)', 'Объе́кт (đối tượng)'],
  ['Ы ы', 'y', 'Ư-i (lùi lưỡi)', 'Сыр (phô mai)'],
  ['Ь ь', '’', 'Dấu mềm (làm mềm âm trước)', 'День (ngày)'],
  ['Э э', 'e', 'Ê', 'Э́то (đây là)'],
  ['Ю ю', 'yu', 'I-u', 'Юг (phương Nam)'],
  ['Я я', 'ya', 'I-a', 'Я́блоко (quả táo)'],
];

export const RU_SIX_CASES = [
  { num: 1, ru: 'Имени́тельный (Cách 1 · Danh cách)', ask: 'Кто? Что?', use: 'Chủ ngữ trong câu — dạng gốc trong từ điển.', ex: 'Э́то Москва́. (Đây là Moskva.)' },
  { num: 2, ru: 'Роди́тельный (Cách 2 · Sinh cách)', ask: 'Кого́? Чего́?', use: 'Sở hữu, phủ định (нет + C2), số lượng.', ex: 'У меня́ нет вре́мени. (Tôi không có thời gian.)' },
  { num: 3, ru: 'Да́тельный (Cách 3 · Tặng cách)', ask: 'Кому́? Чему́?', use: 'Đối tượng nhận hành động, tuổi tác, cảm giác (мне).', ex: 'Мне нра́вится э́тот го́род. (Tôi thích thành phố này.)' },
  { num: 4, ru: 'Вини́тельный (Cách 4 · Đối cách)', ask: 'Кого́? Что?', use: 'Tân ngữ trực tiếp, hướng di chuyển (в / на + C4).', ex: 'Я изуча́ю ру́сский язы́к. (Tôi học tiếng Nga.)' },
  { num: 5, ru: 'Твори́тельный (Cách 5 · Công cụ cách)', ask: 'Кем? Чем?', use: 'Đi cùng ai (с + C5), nghề nghiệp, công cụ.', ex: 'Ко́фе с молоко́м. (Cà phê sữa.)' },
  { num: 6, ru: 'Предло́жный (Cách 6 · Giới cách)', ask: 'О ком? Где?', use: 'Địa điểm tĩnh (в / на + C6) và nói về chủ đề (о + C6).', ex: 'Я живу́ во Вьетна́ме. (Tôi sống ở Việt Nam.)' },
];

export const RU_LEVEL_META = {
  a1: { tag: 'TRKI A1', badge: '🌱 A1 · ТЭУ (Nhập môn)', title: 'Дорога в Россию 1 · Nền tảng giao tiếp & 33 chữ Cyrillic', sub: 'Chào hỏi, tự giới thiệu, gia đình, quán ăn, mua sắm & Cách 6 cơ bản.' },
  a2: { tag: 'TRKI A2', badge: '🌿 A2 · ТБУ (Sơ cấp)', title: 'Дорога в Россию 2 · Đời sống, Du lịch & 6 Cách', sub: 'Thời gian, di chuyển, đặt phòng, so sánh & làm chủ 6 Cách (Падежи).' },
  b1: { tag: 'TRKI B1', badge: '📘 B1 · ТРКИ-1 (Trung cấp)', title: 'Поехали! B1 · Công việc, Quan điểm & 2 Thể động từ', sub: 'Diễn đạt quan điểm mượt mà, phỏng vấn, báo cáo & động từ chuyển động.' },
  b2: { tag: 'TRKI B2', badge: '🎓 B2 · ТРКИ-2 (Trung cao cấp)', title: 'Точка Ру B2 · Đàm phán Đối tác & Xử lý Tình huống', sub: 'Thuyết phục đối tác, trình bày KPI, xã hội & sắc thái câu phức.' },
  c1: { tag: 'TRKI C1', badge: '⚖️ C1 · ТРКИ-3 (Cao cấp)', title: 'Tiếng Nga Cao cấp · Tranh luận & Thành ngữ bản xứ', sub: 'Lập luận sắc bén, thành ngữ Nga, kinh tế và diễn thuyết chuyên nghiệp.' },
  c2: { tag: 'TRKI C2', badge: '👑 C2 · ТРКИ-4 (Tinh thông)', title: 'Tiếng Nga Tinh Thông · Phong thái Lãnh đạo & Học giả', sub: 'Ngoại giao cấp cao, tư duy vĩ mô và sắc thái ngôn từ tinh tế như người bản xứ.' },
};

function makeRuLessons(levelKey, raw) {
  return raw.map((d, i) => ({
    id: `ru-${levelKey}-${i + 1}`,
    level: levelKey,
    day: i + 1,
    title: d.title,
    grammar: d.grammar,
    drillRu: d.drillRu,
    drillTranslit: d.drillTranslit,
    drillVi: d.drillVi,
    vietTip: d.vietTip,
    words: d.words.map((w, wi) => ({
      id: `ru-${levelKey}-d${i + 1}-w${wi + 1}`,
      level: levelKey,
      day: i + 1,
      ru: w[0],
      translit: w[1],
      vi: w[2],
      exRu: w[3],
      exVi: w[4],
    })),
  }));
}

export const RU_CURRICULUM_BY_LEVEL = {
  a1: makeRuLessons('a1', [
    {
      title: 'A1 · Bài 1: Chào hỏi & Làm quen lịch sự',
      grammar: 'Здра́вствуйте (trang trọng) vs Приве́т (thân mật)',
      drillRu: 'Здра́вствуйте! О́чень прия́тно познако́миться, меня́ зову́т Дык.',
      drillTranslit: 'Zdrástvuyte! Óchen’ priyátno poznakómit’sya, menyá zovút Dyk.',
      drillVi: 'Xin chào! Rất hân hạnh được làm quen, tôi tên là Đức.',
      vietTip: 'Chữ "в" đầu trong Здра́вствуйте đọc câm (đọc như "Zdrást-vuy-te"); chữ "о" không trọng âm đọc nhẹ thành "a".',
      words: [
        ['Здра́вствуйте', 'Zdrástvuyte', 'Xin chào (lịch sự)', 'Здра́вствуйте, как ваши дела́?', 'Xin chào, anh/chị có khỏe không?'],
        ['Спаси́бо', 'Spasíbo', 'Cảm ơn', 'Большо́е спаси́бо за по́мощь!', 'Cảm ơn rất nhiều vì sự giúp đỡ!'],
        ['Пожа́луйста', 'Pozháluysta', 'Làm ơn / Không có gì', 'Скажи́те, пожа́луйста, где метро́?', 'Làm ơn cho hỏi ga tàu điện ngầm ở đâu?'],
        ['До свида́ния', 'Do svidániya', 'Tạm biệt', 'До свида́ния, уви́димся за́втра!', 'Tạm biệt, hẹn gặp lại ngày mai!'],
      ],
    },
    {
      title: 'A1 · Bài 2: Quán cà phê & Gọi món cơ bản',
      grammar: 'Мне, пожа́луйста... (Cho tôi... làm ơn)',
      drillRu: 'Мне, пожа́луйста, оди́н ко́фе с молоко́м и стака́н воды́.',
      drillTranslit: 'Mne, pozháluysta, odín kófe s molokóm i stakán vodý.',
      drillVi: 'Làm ơn cho tôi một ly cà phê sữa và một cốc nước.',
      vietTip: 'Nhấn mạnh "мо-ло-КОМ" (2 chữ "о" đầu đọc thành "а": ma-la-kóm) — đây là quy tắc Аканье kinh điển!',
      words: [
        ['Ко́фе', 'Kófe', 'Cà phê', 'Я люблю́ пить ко́фе у́тром.', 'Tôi thích uống cà phê buổi sáng.'],
        ['Чай', 'Chay', 'Trà', 'Принеси́те, пожа́луйста, горя́чий чай.', 'Làm ơn mang cho tôi trà nóng.'],
        ['Вода́', 'Vodá', 'Nước', 'Мо́жно стака́н воды́ без га́за?', 'Cho xin một cốc nước lọc không ga nhé?'],
        ['Счёт', 'Schyot', 'Hóa đơn tính tiền', 'Принеси́те, пожа́луйста, счёт!', 'Làm ơn mang hóa đơn tính tiền giúp tôi!'],
      ],
    },
    {
      title: 'A1 · Bài 3: Hỏi đường & Địa điểm (Cách 6)',
      grammar: 'Где нахо́дится...? (Ở đâu?)',
      drillRu: 'Извини́те, скажи́те, пожа́луйста, где нахо́дится гости́ница?',
      drillTranslit: 'Izviníte, skazhíte, pozháluysta, gde nakhóditsya gostínitsa?',
      drillVi: 'Xin lỗi, làm ơn cho hỏi khách sạn nằm ở đâu ạ?',
      vietTip: 'Đuôi "-тся" trong нахо́дится luôn đọc gọn thành "-tsa" (na-khó-dit-sa).',
      words: [
        ['Извини́те', 'Izviníte', 'Xin lỗi (làm phiền)', 'Извини́те за опозда́ние.', 'Xin lỗi vì đã đến muộn.'],
        ['Гости́ница', 'Gostínitsa', 'Khách sạn', 'На́ша гости́ница в це́нтре го́рода.', 'Khách sạn của chúng tôi ở trung tâm thành phố.'],
        ['Аэропо́рт', 'Aeropórt', 'Sân bay', 'Как дое́хать до аэропо́рта?', 'Đi ra sân bay bằng cách nào?'],
        ['Пря́мо', 'Pryámo', 'Đi thẳng', 'Иди́те пря́мо, пото́м нале́во.', 'Hãy đi thẳng, sau đó rẽ trái.'],
      ],
    },
    {
      title: 'A1 · Bài 4: Mua sắm, Số đếm & Giá cả',
      grammar: 'Ско́лько сто́ит...? (Bao nhiêu tiền?)',
      drillRu: 'Скажи́те, пожа́луйста, ско́лько сто́ит э́тот сувени́р?',
      drillTranslit: 'Skazhíte, pozháluysta, skól’ko stóit étot suvenír?',
      drillVi: 'Làm ơn cho hỏi món quà lưu niệm này giá bao nhiêu ạ?',
      vietTip: 'Chữ "л" trước dấu mềm "ь" trong ско́лько uốn lưỡi mềm nhẹ; lên giọng câu hỏi ngay chữ "СКО́лько".',
      words: [
        ['Ско́лько', 'Skól’ko', 'Bao nhiêu', 'Ско́лько э́то сто́ит?', 'Cái này giá bao nhiêu?'],
        ['До́рого', 'Dórogo', 'Đắt', 'Э́то немно́го до́рого для меня́.', 'Cái này hơi đắt đối với tôi.'],
        ['Ка́рта', 'Kárta', 'Thẻ ngân hàng / Bản đồ', 'Мо́жно оплати́ть ка́ртой?', 'Tôi có thể trả bằng thẻ không?'],
        ['Хорошо́', 'Khoroshó', 'Tốt / Được rồi', 'Хорошо́, я беру́ э́то!', 'Được rồi, tôi lấy cái này!'],
      ],
    },
  ]),
  a2: makeRuLessons('a2', [
    {
      title: 'A2 · Bài 1: Lịch trình hằng ngày & Thời gian',
      grammar: 'В + Giờ (Vào lúc mấy giờ)',
      drillRu: 'Обы́чно я встаю́ в семь часо́в и начина́ю рабо́ту в де́вять.',
      drillTranslit: 'Obýchno ya vstayú v sem’ chasóv i nachináyu rabótu v dévyat’.',
      drillVi: 'Thường tôi dậy lúc 7 giờ và bắt đầu làm việc lúc 9 giờ.',
      vietTip: 'Tập tròn âm "ы" trong обы́чно (lùi lưỡi ra sau giống "ư-i") và rung nhẹ đầu lưỡi ở "рабо́ту".',
      words: [
        ['Обы́чно', 'Obýchno', 'Thông thường', 'Обы́чно мы обе́даем в час дня.', 'Thường chúng tôi ăn trưa lúc 1 giờ.'],
        ['Вре́мя', 'Vrémya', 'Thời gian', 'У вас есть свобо́дное вре́мя сего́дня?', 'Hôm nay anh/chị có thời gian rảnh không?'],
        ['Встре́ча', 'Vstrécha', 'Cuộc hẹn / Cuộc họp', 'Встре́ча начнётся ро́вно в де́сять.', 'Cuộc họp sẽ bắt đầu đúng 10 giờ.'],
        ['Сего́дня', 'Sevódnya', 'Hôm nay', 'Сего́дня отли́чная пого́да!', 'Hôm nay thời tiết thật tuyệt!'],
      ],
    },
    {
      title: 'A2 · Bài 2: Làm chủ Cách 2 (Phủ định Нет)',
      grammar: 'У меня́ нет + Danh từ Cách 2',
      drillRu: 'К сожале́нию, сего́дня у меня́ нет свобо́дного вре́мени.',
      drillTranslit: 'K sozhaléniyu, sevódnya u menyá net svobódnogo vrémeni.',
      drillVi: 'Rất tiếc, hôm nay tôi không có thời gian rảnh.',
      vietTip: 'Đuôi "-ого" trong свобо́дного đọc là "-ova" (sva-bód-na-va) — mẹo cực hay người Việt hay đọc nhầm thành "-go"!',
      words: [
        ['К сожале́нию', 'K sozhaléniyu', 'Rất tiếc là', 'К сожале́нию, биле́тов уже́ нет.', 'Rất tiếc, vé đã hết rồi.'],
        ['Свобо́дный', 'Svobódnyy', 'Rảnh rỗi / Trống', 'Э́тот сто́лик свобо́ден?', 'Bàn này có trống không?'],
        ['Пробле́ма', 'Probléma', 'Vấn đề', 'Никаки́х пробле́м, всё гото́во!', 'Không vấn đề gì, mọi thứ xong rồi!'],
        ['Отве́т', 'Otvét', 'Câu trả lời', 'Я жду ва́шего отве́та.', 'Tôi đang chờ phản hồi của anh/chị.'],
      ],
    },
    {
      title: 'A2 · Bài 3: Du lịch, Khách sạn & Check-in',
      grammar: 'Я заброни́ровал(а) но́мер (Tôi đã đặt phòng)',
      drillRu: 'Здра́вствуйте, я заброни́ровал но́мер на три но́чи.',
      drillTranslit: 'Zdrástvuyte, ya zabroníroval nómer na tri nóchi.',
      drillVi: 'Xin chào, tôi đã đặt trước một phòng cho ba đêm.',
      vietTip: 'Nhấn mạnh "за-бро-НИ́-ро-вал" và đọc mềm âm "ч" trong "но́чи".',
      words: [
        ['Заброни́ровать', 'Zabronírovat’', 'Đặt chỗ trước', 'Мы хоти́м заброни́ровать сто́лик на двои́х.', 'Chúng tôi muốn đặt bàn cho 2 người.'],
        ['Но́мер', 'Nómer', 'Phòng khách sạn / Số', 'В но́мере есть бы́стрый вайфа́й?', 'Trong phòng có Wi-Fi nhanh không?'],
        ['Бага́ж', 'Bagázh', 'Hành lý', 'Мо́жно оста́вить бага́ж на ресе́пшене?', 'Có thể gửi hành lý ở lễ tân không?'],
        ['Удо́бно', 'Udóbno', 'Tiện lợi / Thoải mái', 'Вам удо́бно поговори́ть сейча́с?', 'Bây giờ anh/chị có tiện nói chuyện không?'],
      ],
    },
    {
      title: 'A2 · Bài 4: Sở thích & Cuối tuần (Cách 3 Мне нра́вится)',
      grammar: 'Мне о́чень нра́вится + Động từ / Danh từ',
      drillRu: 'Мне о́чень нра́вится путеше́ствовать и изуча́ть но́вые языки́.',
      drillTranslit: 'Mne óchen’ nrávitsya puteshéstvovat’ i izuchát’ nóvyye yazykí.',
      drillVi: 'Tôi rất thích đi du lịch và học các ngoại ngữ mới.',
      vietTip: 'Đọc nối "мне_о́чень" mềm mại; lưu ý chữ "в" trước "с" trong "путеше́ствовать" đọc nhẹ.',
      words: [
        ['Нра́виться', 'Nrávit’sya', 'Thích', 'Мне о́чень нра́вится ру́сская культу́ра.', 'Tôi rất thích văn hóa Nga.'],
        ['Путеше́ствовать', 'Puteshéstvovat’', 'Đi du lịch', 'В э́том году́ мы плани́руем путеше́ствовать.', 'Năm nay chúng tôi dự định đi du lịch.'],
        ['Язы́к', 'Yazýk', 'Ngôn ngữ', 'Ру́сский язы́к о́чень краси́вый и бога́тый.', 'Tiếng Nga rất đẹp và giàu sắc thái.'],
        ['Отдыха́ть', 'Otdykhát’', 'Nghỉ ngơi', 'В выходны́е я люблю́ отдыха́ть с семьёй.', 'Cuối tuần tôi thích nghỉ ngơi cùng gia đình.'],
      ],
    },
  ]),
  b1: makeRuLessons('b1', [
    {
      title: 'B1 · Bài 1: Trình bày quan điểm & Giao tiếp công việc',
      grammar: 'На мой взгляд... (Theo quan điểm của tôi...)',
      drillRu: 'На мой взгляд, нам ну́жно сначала согласова́ть гла́вные приорите́ты.',
      drillTranslit: 'Na moy vzglyad, nam núzhno snachála soglasovát’ glávnyye prioritety.',
      drillVi: 'Theo quan điểm của tôi, trước tiên chúng ta cần thống nhất các ưu tiên chính.',
      vietTip: 'Cụm phụ âm "взгляд" (vzglyad) đọc dứt khoát không chèn nguyên âm thừa giữa "в-з-г-л".',
      words: [
        ['Взгляд', 'Vzglyad', 'Quan điểm / Góc nhìn', 'На мой взгляд, э́то лу́чшее реше́ние.', 'Theo tôi, đây là giải pháp tốt nhất.'],
        ['Согласова́ть', 'Soglasovát’', 'Thống nhất / Duyệt chung', 'Дава́йте согласу́ем график до пя́тницы.', 'Hãy thống nhất lịch trình trước thứ Sáu.'],
        ['Приорите́т', 'Prioritét', 'Ưu tiên hàng đầu', 'Ка́чество се́рвиса — наш гла́вный приорите́т.', 'Chất lượng dịch vụ là ưu tiên số một của chúng tôi.'],
        ['Прое́кт', 'Proyékt', 'Dự án', 'Мы успе́шно запусти́ли но́вый прое́кт.', 'Chúng tôi đã ra mắt dự án mới thành công.'],
      ],
    },
    {
      title: 'B1 · Bài 2: 2 Thể Động Từ trong Công Việc (НСВ / СВ)',
      grammar: 'Де́лать (đang/thường làm) vs Сде́лать (làm xong)',
      drillRu: 'Я обяза́тельно прове́рю все дета́ли и напишу́ вам до пяти́ часо́в.',
      drillTranslit: 'Ya obyazátel’no provéryu vse detáli i napishú vam do pyatí chasóv.',
      drillVi: 'Tôi chắc chắn sẽ kiểm tra mọi chi tiết và nhắn lại anh/chị trước 5 giờ.',
      vietTip: 'Dùng thể hoàn thành "прове́рю" & "напишу́" để thể hiện lời cam kết chắc chắn sẽ hoàn thành!',
      words: [
        ['Обяза́тельно', 'Obyazátel’no', 'Chắc chắn / Nhất định', 'Мы обяза́тельно учтём ва́ши пожела́ния.', 'Chúng tôi nhất định sẽ ghi nhận mong muốn của anh/chị.'],
        ['Прове́рить', 'Provérit’', 'Kiểm tra xong', 'Да́йте мне мину́ту, я всё прове́рю.', 'Cho tôi một phút, tôi sẽ kiểm tra hết.'],
        ['Дета́ль', 'Detál’', 'Chi tiết', 'В на́шей рабо́те важна́ ка́ждая дета́ль.', 'Trong công việc của ta, mọi chi tiết đều quan trọng.'],
        ['Резу́льтат', 'Rezul’tát', 'Kết quả', 'Мы уже́ ви́дим отли́чные результа́ты!', 'Chúng tôi đã thấy những kết quả tuyệt vời!'],
      ],
    },
    {
      title: 'B1 · Bài 3: Báo cáo Tiến độ & Doanh số',
      grammar: 'Превыси́ть план на ...% (Vượt kế hoạch ...%)',
      drillRu: 'В э́том ме́сяце на́ши прода́жи превы́сили план на двена́дцать проце́нтов.',
      drillTranslit: 'V étom mésyatse náshi prodázhi prevýsili plan na dvenádtsat’ protséntov.',
      drillVi: 'Tháng này doanh số của chúng tôi đã vượt kế hoạch 12%.',
      vietTip: 'Rung rõ "р" trong "прода́жи" và "проце́нтов"; chú ý phụ âm cuối "в" ở "проце́нтов" đọc vô thanh thành "ф" (pro-tsén-tof).',
      words: [
        ['Прода́жи', 'Prodázhi', 'Doanh số bán hàng', 'Прода́жи электромоби́лей расту́т ка́ждый ме́сяц.', 'Doanh số xe điện tăng trưởng mỗi tháng.'],
        ['Превы́сить', 'Prevýsit’', 'Vượt mức', 'Спрос значи́тельно превы́сил на́ши ожида́ния.', 'Nhu cầu đã vượt xa kỳ vọng của chúng tôi.'],
        ['Эффекти́вность', 'Effektívnost’', 'Hiệu suất / Hiệu quả', 'Но́вая систе́ма повы́сила эффекти́вность кома́нды.', 'Hệ thống mới đã nâng cao hiệu suất đội ngũ.'],
        ['Отчёт', 'Otchyót', 'Báo cáo', 'Я отпра́влю кра́ткий отчёт сра́зу по́сле встре́чи.', 'Tôi sẽ gửi báo cáo ngắn gọn ngay sau cuộc họp.'],
      ],
    },
    {
      title: 'B1 · Bài 4: Giải quyết Vấn đề & Hỗ trợ Khách hàng',
      grammar: 'Я по́лностью понима́ю ва́ше беспоко́йство',
      drillRu: 'Я по́лностью понима́ю ва́ше беспоко́йство, мы решим э́тот вопро́с максимально бы́стро.',
      drillTranslit: 'Ya pól’nost’yu ponimáyu váshe bespokóystvo, my reshím étot voprós maksimál’no býstro.',
      drillVi: 'Tôi hoàn toàn hiểu băn khoăn của anh/chị, chúng tôi sẽ giải quyết nhanh nhất có thể.',
      vietTip: 'Hạ giọng trầm ấm khi nói "по́лностью понима́ю" để tạo cảm giác đồng cảm và chuyên nghiệp.',
      words: [
        ['Беспоко́йство', 'Bespokóystvo', 'Sự băn khoăn / Lo lắng', 'Спаси́бо, что сообщи́ли о ва́шем беспоко́йстве.', 'Cảm ơn đã chia sẻ băn khoăn của anh/chị.'],
        ['Реши́ть', 'Reshít’', 'Giải quyết dứt điểm', 'Мы обяза́тельно найдём и реши́м причи́ну.', 'Chúng tôi nhất định sẽ tìm ra và giải quyết nguyên nhân.'],
        ['Подде́ржка', 'Poddérzhka', 'Sự hỗ trợ', 'На́ша слу́жба подде́ржки рабо́тает круглосу́точно.', 'Đội hỗ trợ của chúng tôi làm việc 24/7.'],
        ['Дове́рие', 'Dovérye', 'Sự tin tưởng', 'Дове́рие клие́нтов — на́ша гла́вная це́нность.', 'Niềm tin khách hàng là giá trị cốt lõi của chúng tôi.'],
      ],
    },
  ]),
  b2: makeRuLessons('b2', [
    {
      title: 'B2 · Bài 1: Đàm phán Đối tác & Phương án Win-Win',
      grammar: 'Взаимовы́годное реше́ние (Giải pháp đôi bên cùng lợi)',
      drillRu: 'Дава́йте найдём взаимовы́годное реше́ние, кото́рое защити́т и ваш бюдже́т, и сро́ки.',
      drillTranslit: 'Daváyte naydyóm vzaimovýgodnoye reshéniye, kotóroye zashchitít i vash byudzhét, i sróki.',
      drillVi: 'Hãy cùng tìm giải pháp đôi bên cùng lợi, bảo vệ cả ngân sách lẫn tiến độ của anh/chị.',
      vietTip: 'Nhấn mạnh "вза-и-мо-ВЫ́-год-но-е" — từ vựng cực kỳ ghi điểm trong đàm phán thương mại Nga!',
      words: [
        ['Взаимовы́годный', 'Vzaimovýgodnyy', 'Đôi bên cùng có lợi', 'Мы откры́ты к взаимовы́годному сотрудни́честву.', 'Chúng tôi cởi mở với hợp tác đôi bên cùng lợi.'],
        ['Сотру́дничество', 'Sotrúdnichestvo', 'Sự hợp tác', 'Благодари́м вас за долгосро́чное сотру́дничество.', 'Cảm ơn anh/chị vì sự hợp tác dài lâu.'],
        ['Бюдже́т', 'Byudzhét', 'Ngân sách', 'Мы уложи́лись в согласо́ванный бюдже́т.', 'Chúng tôi đã giữ đúng ngân sách đã thống nhất.'],
        ['Компроми́сс', 'Kompromíss', 'Sự thỏa hiệp / Dung hòa', 'О́бе стороны́ пришли́ к разу́мному компроми́ссу.', 'Cả hai bên đã đi tới thỏa thuận dung hòa hợp lý.'],
      ],
    },
    {
      title: 'B2 · Bài 2: Quản trị Rủi ro & Câu hỏi Sắc bén',
      grammar: 'Како́й гла́вный риск, е́сли...?',
      drillRu: 'Како́й гла́вный риск, е́сли мы перенесём за́пуск на две неде́ли?',
      drillTranslit: 'Kakóy glávnyy risk, yésli my perenesyóm zápusk na dve nedéli?',
      drillVi: 'Rủi ro lớn nhất là gì nếu chúng ta dời lịch ra mắt thêm hai tuần?',
      vietTip: 'Giữ rõ ngữ điệu câu hỏi từ để hỏi (nhấn mạnh "Ка-КО́Й" rồi hạ giọng tự tin cuối câu).',
      words: [
        ['Риск', 'Risk', 'Rủi ro', 'Ва́жно за́ранее оцени́ть все возмо́жные ри́ски.', 'Điều quan trọng là đánh giá trước mọi rủi ro có thể.'],
        ['Перенести́', 'Perenestí', 'Dời lịch / Chuyển sang', 'Мо́жно перенести́ встре́чу на четверг?', 'Có thể dời cuộc họp sang thứ Năm không?'],
        ['За́пуск', 'Zápusk', 'Sự ra mắt / Khởi chạy', 'За́пуск но́вой моде́ли прошёл с огро́мным успе́хом.', 'Lễ ra mắt mẫu mới đã thành công vang dội.'],
        ['Преиму́щество', 'Preimúshchestvo', 'Lợi thế cạnh tranh', 'Сеть бы́стрых заря́док — на́ше ключево́е преиму́щество.', 'Mạng lưới sạc nhanh là lợi thế then chốt của chúng tôi.'],
      ],
    },
    {
      title: 'B2 · Bài 3: Thuyết phục & Đề xuất Thử nghiệm Nhỏ',
      grammar: 'Отли́чная мысль! Мо́жно протести́ровать...',
      drillRu: 'Э́то о́чень то́чное замеча́ние. Мо́жно протести́ровать э́ту иде́ю в ма́лом масшта́бе?',
      drillTranslit: 'Éto óchen’ tóchnoye zamechániye. Mózhno protestírovat’ étu idéyu v málom masshtábe?',
      drillVi: 'Nhận xét rất sắc bén. Mình có thể thử nghiệm ý tưởng này ở quy mô nhỏ trước không?',
      vietTip: 'Trong tiếng Nga câu hỏi không có từ để hỏi ("Мо́жно...?") phải lên giọng cao rõ ở chữ trọng tâm "протес-ТИ́-ровать" (ngữ điệu ИК-3)!',
      words: [
        ['Замеча́ние', 'Zamechániye', 'Nhận xét / Góp ý', 'Спаси́бо за це́нное и конструкти́вное замеча́ние.', 'Cảm ơn góp ý giá trị và mang tính xây dựng.'],
        ['Масшта́б', 'Masshtáb', 'Quy mô', 'По́сле пи́лота мы расши́рим прое́кт на весь ры́нок.', 'Sau giai đoạn thí điểm ta sẽ mở rộng ra toàn thị trường.'],
        ['Внедри́ть', 'Vnedrít’', 'Áp dụng / Triển khai', 'Мы внедри́ли но́вый станда́рт обслу́живания.', 'Chúng tôi đã áp dụng tiêu chuẩn phục vụ mới.'],
        ['Перспекти́ва', 'Perspektíva', 'Triển vọng', 'У ры́нка электромоби́лей огро́мные перспекти́вы.', 'Thị trường xe điện có triển vọng khổng lồ.'],
      ],
    },
    {
      title: 'B2 · Bài 4: Kết nối Đối tác & Ngoại giao Chuyên nghiệp',
      grammar: 'Был о́чень рад ли́чной встре́че!',
      drillRu: 'Ещё раз спаси́бо за ва́ше вре́мя сего́дня. Бу́дем на свя́зи на э́той неде́ле!',
      drillTranslit: 'Yeshchyó raz spasíbo za váshe vrémya sevódnya. Búdem na svyázi na étoy nedéle!',
      drillVi: 'Cảm ơn lần nữa vì thời gian của anh/chị hôm nay. Mình giữ liên lạc tuần này nhé!',
      vietTip: 'Cụm "Бу́дем на свя́зи!" (Giữ liên lạc nhé!) là câu kết cực kỳ tự nhiên và thân thiện kiểu người Nga.',
      words: [
        ['На свя́зи', 'Na svyázi', 'Giữ liên lạc', 'Я всегда́ на свя́зи по телефо́ну и в телегра́ме.', 'Tôi luôn giữ liên lạc qua điện thoại và Telegram.'],
        ['Впечатле́ние', 'Vpechatléniye', 'Ấn tượng', 'Ва́ша презента́ция произвела́ си́льное впечатле́ние.', 'Bài thuyết trình của anh/chị tạo ấn tượng rất mạnh.'],
        ['Порекомендова́ть', 'Porekomendovát’', 'Giới thiệu / Gợi ý', 'Позво́льте порекомендова́ть отли́чный рестора́н ря́дом.', 'Cho phép tôi giới thiệu một nhà hàng cực ngon gần đây.'],
        ['Гостеприи́мство', 'Gostepriímstvo', 'Lòng hiếu khách', 'И́скренне благодари́м за тёплое гостеприи́мство!', 'Chân thành cảm ơn sự đón tiếp nồng hậu!'],
      ],
    },
  ]),
  c1: makeRuLessons('c1', [
    {
      title: 'C1 · Bài 1: Lập luận Đa chiều & Phản biện Sắc bén',
      grammar: 'Безусло́вно..., одна́ко... (Chắc chắn là..., tuy nhiên...)',
      drillRu: 'Безусло́вно, краткосро́чные ски́дки стимули́руют спрос, одна́ко репута́ция бре́нда решает всё в долгу́ю.',
      drillTranslit: 'Bezuslóvno, kratkosróchnyye skídki stimulíruyut spros, odnáko reputátsiya brénda resháyet vsyo v dólguyu.',
      drillVi: 'Chắc chắn giảm giá ngắn hạn kích cầu, tuy nhiên uy tín thương hiệu mới quyết định tất cả về dài hạn.',
      vietTip: 'Dừng nhịp ngắn 0.3s sau "Безусло́вно," và "одна́ко" để tạo phong thái diễn thuyết đầy uy lực.',
      words: [
        ['Безусло́вно', 'Bezuslóvno', 'Chắc chắn / Không thể phủ nhận', 'Безусло́вно, э́тот шаг тре́бует тща́тельной подгото́вки.', 'Chắc chắn bước đi này đòi hỏi chuẩn bị kỹ lưỡng.'],
        ['Репута́ция', 'Reputátsiya', 'Uy tín / Danh tiếng', 'Репута́ция стро́ится года́ми и тре́бует бере́жного отноше́ния.', 'Uy tín xây dựng qua nhiều năm và cần được trân trọng giữ gìn.'],
        ['Взве́сить', 'Vzvésit’', 'Cân nhắc kỹ lưỡng', 'Необходи́мо тре́зво взве́сить все «за» и «про́тив».', 'Cần tỉnh táo cân nhắc mọi mặt lợi và hại.'],
        ['Усто́йчивый', 'Ustóychivyy', 'Bền vững / Vững vàng', 'Мы стро́им усто́йчивую экосисте́му для клие́нтов.', 'Chúng tôi xây dựng hệ sinh thái bền vững cho khách hàng.'],
      ],
    },
    {
      title: 'C1 · Bài 2: Thành ngữ Tiếng Nga Đắt giá trong Giao tiếp',
      grammar: 'Попа́сть в то́чку · Идти́ в но́гу со вре́менем',
      drillRu: 'Чтобы остава́ться ли́дером, ну́жно идти́ в но́гу со вре́менем и постоя́нно обновля́ть подход.',
      drillTranslit: 'Chtóby ostavát’sya líderom, núzhno idtí v nógu so vrémenem i postoyánno obnovlyát’ podkhód.',
      drillVi: 'Để giữ vị thế dẫn đầu, cần tiến bước cùng thời đại và liên tục đổi mới cách tiếp cận.',
      vietTip: 'Chữ "что́бы" luôn đọc thành "shtó-by" (không đọc là "chto-by")!',
      words: [
        ['Идти́ в но́гу со вре́менем', 'Idtí v nógu so vrémenem', 'Bắt kịp thời đại', 'Современный бизнес обязан идти в ногу со временем.', 'Doanh nghiệp hiện đại bắt buộc phải bắt kịp thời đại.'],
        ['Попа́сть в то́чку', 'Popást’ v tóchku', 'Nói trúng tim đen / Chuẩn xác', 'Своим вопросом вы попали прямо в точку!', 'Câu hỏi của anh đã đánh trúng trọng tâm!'],
        ['Найти́ о́бщий язы́к', 'Naytí óbshchiy yazýk', 'Tìm được tiếng nói chung', 'Команды быстро нашли общий язык и ускорили работу.', 'Các nhóm nhanh chóng tìm được tiếng nói chung.'],
        ['В коне́чном счёте', 'V konéchnom schyóte', 'Suy cho cùng / Cuối cùng thì', 'В конечном счёте побеждает тот, кто лучше слышит клиента.', 'Suy cho cùng người chiến thắng là ai hiểu khách hàng nhất.'],
      ],
    },
    {
      title: 'C1 · Bài 3: Chuyển đổi Số & Công nghệ Hiện đại',
      grammar: 'Цифрова́я трансформа́ция · Сине́ргия',
      drillRu: 'Цифрова́я трансформа́ция — э́то не про́сто техноло́гии, а но́вая культу́ра приня́тия реше́ний.',
      drillTranslit: 'Tsifrováya transformátsiya — éto ne prósto tekhnológii, a nóvaya kul’túra prinyátiya reshéniy.',
      drillVi: 'Chuyển đổi số không chỉ là công nghệ, mà là một nền văn hóa ra quyết định mới.',
      vietTip: 'Giữ rõ âm "ц" (ts) sắc nét ở đầu "Цифрова́я" và nhấn mạnh vào "ре-ШЕ́-ний".',
      words: [
        ['Трансформа́ция', 'Transformátsiya', 'Sự chuyển đổi sâu rộng', 'Отрасль переживает глубокую технологическую трансформацию.', 'Ngành đang trải qua cuộc chuyển đổi công nghệ sâu rộng.'],
        ['Сине́ргия', 'Sinérgiya', 'Sức mạnh cộng hưởng', 'Партнёрство создаёт мощную синергию двух рынков.', 'Quan hệ đối tác tạo ra sức mạnh cộng hưởng lớn.'],
        ['Масштаби́ровать', 'Masshtabírovat’', 'Nhân rộng quy mô', 'Успешную модель легко масштабировать на регион.', 'Mô hình thành công dễ dàng nhân rộng ra khu vực.'],
        ['Прозра́чность', 'Prozráchnost’', 'Sự minh bạch', 'Прозрачность процессов укрепляет доверие партнёров.', 'Sự minh bạch quy trình củng cố niềm tin đối tác.'],
      ],
    },
    {
      title: 'C1 · Bài 4: Thuyết trình & Lãnh đạo Truyền cảm hứng',
      grammar: 'Позво́льте подвести́ ито́г... (Cho phép tôi tổng kết...)',
      drillRu: 'Позво́льте подвести́ ито́г: на́ша цель — преврати́ть ка́ждый вы́зов в то́чку ро́ста.',
      drillTranslit: 'Pozvól’te podvestí itóg: násha tsel’ — prevratít’ kázhdyy výzov v tóchku rósta.',
      drillVi: 'Cho phép tôi tổng kết: mục tiêu của chúng ta là biến mỗi thách thức thành điểm bứt phá tăng trưởng.',
      vietTip: 'Nhấn mạnh "вы́зов" (thách thức) và "то́чку ро́ста" (điểm tăng trưởng) với nhịp chậm rãi, đĩnh đạc.',
      words: [
        ['Подвести́ ито́г', 'Podvestí itóg', 'Tổng kết lại', 'Давайте подведём краткий итог сегодняшних договорённостей.', 'Hãy tổng kết ngắn gọn các thỏa thuận hôm nay.'],
        ['Вы́зов', 'Výzov', 'Thách thức', 'Мы готовы достойно ответить на любой рыночный вызов.', 'Chúng tôi sẵn sàng đáp ứng xứng tầm mọi thách thức thị trường.'],
        ['То́чка ро́ста', 'Tóchka rósta', 'Động lực tăng trưởng', 'Клиентский опыт — главная точка роста на этот год.', 'Trải nghiệm khách hàng là điểm tăng trưởng chính năm nay.'],
        ['Вдохновля́ть', 'Vdokhnovlyát’', 'Truyền cảm hứng', 'Настоящий лидер вдохновляет команду личным примером.', 'Nhà lãnh đạo thực thụ truyền cảm hứng bằng tấm gương của chính mình.'],
      ],
    },
  ]),
  c2: makeRuLessons('c2', [
    {
      title: 'C2 · Bài 1: Đàm phán Chiến lược & Tư duy Tầm Vĩ mô',
      grammar: 'Рассма́тривая ситуа́цию в стратеги́ческой перспекти́ве...',
      drillRu: 'Рассма́тривая ситуа́цию в стратеги́ческой перспекти́ве, то́лько глубо́кая коопера́ция даёт усто́йчивое преиму́щество.',
      drillTranslit: 'Rassmátrivaya situátsiyu v strategícheskoy perspektíve, tól’ko glubókaya kooperátsiya dayót ustóychivoye preimúshchestvo.',
      drillVi: 'Nhìn nhận tình thế trong tầm nhìn chiến lược, chỉ sự hợp tác sâu sắc mới mang lại lợi thế bền vững.',
      vietTip: 'Đọc mượt cụm dài bằng cách ngắt hơi chuẩn tại dấu phẩy — giữ giọng trầm ổn định kiểu phát thanh viên.',
      words: [
        ['Коопера́ция', 'Kooperátsiya', 'Hợp tác sâu rộng', 'Международная кооперация открывает доступ к новым технологиям.', 'Hợp tác quốc tế mở lối tiếp cận công nghệ mới.'],
        ['Дальнови́дность', 'Dal’novídnost’', 'Tầm nhìn xa trông rộng', 'Стратегическая дальновидность отличает сильного руководителя.', 'Tầm nhìn chiến lược tạo nên sự khác biệt của lãnh đạo bản lĩnh.'],
        ['Консолида́ция', 'Konsolidátsiya', 'Sự hợp nhất / Gắn kết', 'Консолидация ресурсов ускорила выход на международный уровень.', 'Hợp nhất nguồn lực đã đẩy nhanh bước ra tầm quốc tế.'],
        ['Парите́т', 'Paritét', 'Sự ngang hàng / Bình đẳng', 'Переговоры прошли на принципах взаимного уважения и паритета.', 'Cuộc đàm phán diễn ra trên nguyên tắc tôn trọng và bình đẳng.'],
      ],
    },
    {
      title: 'C2 · Bài 2: Ngoại giao Tinh tế & Nghệ thuật Ngôn từ',
      grammar: 'Нельзя́ не отме́тить, что... (Không thể không ghi nhận rằng...)',
      drillRu: 'Нельзя́ не отме́тить, что ва́ша инициати́ва по́лностью созву́чна на́шему долгосро́чному ви́дению.',
      drillTranslit: 'Nel’zyá ne otmétit’, chto vásha initsiatíva pól’nost’yu sozvúchna náshemu dolgosróchnomu vídeniyu.',
      drillVi: 'Không thể không ghi nhận rằng sáng kiến của anh/chị hoàn toàn đồng điệu với tầm nhìn dài hạn của chúng tôi.',
      vietTip: 'Cấu trúc phủ định kép "Нельзя́ не отме́тить" cực kỳ lịch lãm trong ngoại giao và hội nghị cấp cao Nga.',
      words: [
        ['Созву́чный', 'Sozvúchnyy', 'Đồng điệu / Hòa nhịp', 'Ваши ценности полностью созвучны нашей миссии.', 'Giá trị của anh/chị hoàn toàn đồng điệu với sứ mệnh của chúng tôi.'],
        ['Инициати́ва', 'Initsiatíva', 'Sáng kiến', 'Мы всецело поддерживаем эту перспективную инициативу.', 'Chúng tôi hoàn toàn ủng hộ sáng kiến đầy triển vọng này.'],
        ['Ви́дение', 'Vídeniye', 'Tầm nhìn', 'Чёткое видение будущего объединяет людей вокруг большой цели.', 'Tầm nhìn rõ ràng kết nối con người quanh mục tiêu lớn.'],
        ['Дипломати́чность', 'Diplomatíchnost’', 'Sự khéo léo ngoại giao', 'Его дипломатичность помогла сохранить доверие в сложный момент.', 'Sự khéo léo ngoại giao của anh ấy giúp giữ trọn niềm tin lúc khó khăn.'],
      ],
    },
    {
      title: 'C2 · Bài 3: Hùng biện Học thuật & Bản chất Vấn đề',
      grammar: 'Суть де́ла заключа́ется в том, что...',
      drillRu: 'Суть де́ла заключа́ется в том, что подлинное мастерство́ рожда́ется из ежедне́вной дисципли́ны.',
      drillTranslit: 'Sut’ déla zaklyucháyetsya v tom, chto pódlinnoye masterstvó rozhdáyetsya iz yezhednévnoy distsiplíny.',
      drillVi: 'Bản chất vấn đề nằm ở chỗ trình độ bậc thầy thực thụ sinh ra từ kỷ luật mỗi ngày.',
      vietTip: 'Mềm hóa rõ chữ "т" cuối "Суть" (sut’) và giữ trọng âm chuẩn ở "мастер-СТВО́".',
      words: [
        ['Суть', 'Sut’', 'Bản chất cốt lõi', 'Важно видеть глубинную суть, а не только внешние симптомы.', 'Cần nhìn thấu bản chất sâu xa chứ không chỉ biểu hiện bên ngoài.'],
        ['По́длинный', 'Pódlinnyy', 'Đích thực / Chân chính', 'Подлинное качество проявляется в мелочах.', 'Chất lượng đích thực bộc lộ ở những chi tiết nhỏ nhất.'],
        ['Мастерство́', 'Masterstvó', 'Trình độ bậc thầy', 'Высокое мастерство требует времени, терпения и страсти.', 'Trình độ bậc thầy đòi hỏi thời gian, kiên nhẫn và đam mê.'],
        ['Неизме́нно', 'Neizménno', 'Luôn luôn bất biến / Vững bền', 'Мы неизменно придерживаемся самых высоких стандартов.', 'Chúng tôi luôn kiên định với những tiêu chuẩn cao nhất.'],
      ],
    },
    {
      title: 'C2 · Bài 4: Đỉnh cao Bản xứ & Triết lý Tiến bước',
      grammar: 'Доро́гу оси́лит иду́щий (Đường dài sẽ khuất phục trước người bước đi)',
      drillRu: 'Как говоря́т в Росси́и, доро́гу оси́лит иду́щий — шаг за ша́гом мы достига́ем любы́х верши́н!',
      drillTranslit: 'Kak govoryát v Rossíi, dorógu osílit idúshchiy — shag za shágom my dostigáyem lyubýkh vershín!',
      drillVi: 'Như người Nga thường nói, đường dài ắt khuất phục trước người bền bỉ bước đi — từng bước một ta chinh phục mọi đỉnh cao!',
      vietTip: 'Câu tục ngữ Nga nổi tiếng nhất "Доро́гу оси́лит иду́щий" — đọc chậm rãi đầy nội lực ở chữ "иду́щий"!',
      words: [
        ['Доро́гу оси́лит иду́щий', 'Dorógu osílit idúshchiy', 'Đi mãi ắt tới đích', 'Не бойся сложных задач — дорогу осилит идущий!', 'Đừng ngại việc khó — đi mãi ắt tới đích!'],
        ['Верши́на', 'Vershína', 'Đỉnh cao', 'Впереди нас ждут новые профессиональные вершины.', 'Phía trước đang chờ ta những đỉnh cao sự nghiệp mới.'],
        ['Соверше́нство', 'Sovershénstvo', 'Sự hoàn mỹ', 'Нет предела совершенству, но стремление к нему делает нас сильнее.', 'Không có giới hạn cho sự hoàn mỹ, nhưng khát khao vươn tới giúp ta mạnh mẽ hơn.'],
        ['Свобо́дно владе́ть', 'Svobódno vladét’', 'Sử dụng thông thạo như tiếng mẹ đẻ', 'Моя цель — свободно владеть английским, китайским и русским!', 'Mục tiêu của tôi là thông thạo tiếng Anh, tiếng Trung và tiếng Nga!'],
      ],
    },
  ]),
};

export const RU_PRONUNCIATION_DRILLS = [
  { id: 'ru-akanye', badge: 'Cửa ải 1', title: 'Quy tắc Аканье (О không trọng âm → đọc А)', tip: 'Trong tiếng Nga, chỉ chữ О mang trọng âm mới đọc là Ô; mọi chữ О không mang trọng âm đều đọc nhẹ thành A! VD: хорошо́ → kha-ra-SHÓ, молоко́ → ma-la-KÓ.', phrases: ['Хорошо́, спаси́бо!', 'Ко́фе с молоко́м, пожа́луйста.', 'Го́род Москва́ о́чень краси́вый.'] },
  { id: 'ru-r', badge: 'Cửa ải 2', title: 'Âm rung đầu lưỡi Р (R Nga)', tip: 'Đặt đầu lưỡi thả lỏng chạm nhẹ chân răng trên rồi đẩy hơi ra để đầu lưỡi rung 1–2 nhịp gọn gàng.', phrases: ['Рабо́та идёт хорошо́.', 'У́тром я пью горя́чий чай.', 'Рад с ва́ми познако́миться!'] },
  { id: 'ru-y', badge: 'Cửa ải 3', title: 'Nguyên âm đặc trưng Ы', tip: 'Kéo nhẹ khóe miệng sang hai bên giống chữ "i" nhưng tụt cuống lưỡi ra sau giống chữ "ư" → ra âm Ы chuẩn Nga!', phrases: ['Мы говори́м по-ру́сски.', 'Э́то наш но́вый прое́кт.', 'Вы уже́ бы́ли в Москве́?'] },
  { id: 'ru-soft', badge: 'Cửa ải 4', title: 'Dấu mềm Ь & Phụ âm mềm', tip: 'Khi có dấu Ь phía sau, nâng mặt giữa lưỡi lên vòm miệng (giống sắp phát âm "i") để âm cuối mềm mại, không bị cứng.', phrases: ['О́чень прия́тно!', 'Како́й прекра́сный день!', 'Мне нра́вится э́та дета́ль.'] },
  { id: 'ru-ik3', badge: 'Cửa ải 5', title: 'Ngữ điệu Câu hỏi ИК-3', tip: 'Câu hỏi Có/Không trong tiếng Nga KHÔNG đổi trật tự từ — chỉ cần vút cao giọng rõ rệt ngay âm tiết trọng âm của từ cần hỏi!', phrases: ['Вы говори́те по-ру́сски?', 'Вам удо́бно сейча́с?', 'Э́то ваш но́вый прое́кт?'] },
];

export const RU_PRO_REALWORLD_PACKS = [
  {
    id: 'ru-daily',
    icon: '☕',
    badge: 'A1–A2 · ĐỜI SỐNG',
    title: 'Giao Tiếp Đời Sống & Làm Quen Tại Nga',
    subtitle: 'Mở lời ấm áp, tự nhiên theo chuẩn Поехали!',
    phrases: [
      { id: 'ru-pro-1', text: 'Здра́вствуйте! О́чень прия́тно познако́миться.', ipa: 'Zdrástvuyte! Óchen’ priyátno poznakómit’sya.', vi: 'Xin chào! Rất hân hạnh được làm quen.', chunk: 'О́чень прия́тно познако́миться', vietTip: 'Đọc câm chữ "в" đầu trong Здра́вствуйте; đuôi "-ться" đọc gọn "-tsa".', promptQuestion: 'Здра́вствуйте! Как вас зову́т?' },
      { id: 'ru-pro-2', text: 'Мне, пожа́луйста, ко́фе с молоко́м и стака́н воды́.', ipa: 'Mne, pozháluysta, kófe s molokóm i stakán vodý.', vi: 'Làm ơn cho tôi cà phê sữa và một cốc nước.', chunk: 'Мне, пожа́луйста...', vietTip: 'Áp dụng quy tắc Аканье: молоко́м đọc thành "ma-la-KÓM".', promptQuestion: 'Что вы бу́дете зака́зывать?' },
      { id: 'ru-pro-3', text: 'Извини́те, скажи́те, пожа́луйста, где нахо́дится метро́?', ipa: 'Izviníte, skazhíte, pozháluysta, gde nakhóditsya metró?', vi: 'Xin lỗi, làm ơn cho hỏi ga tàu điện ngầm ở đâu ạ?', chunk: 'где нахо́дится...', vietTip: 'Nhấn rõ "на-ХО́-дит-са", hạ giọng nhẹ ở "метро́".', promptQuestion: 'Вам помо́чь найти́ доро́гу?' },
      { id: 'ru-pro-4', text: 'Мо́жно оплати́ть ка́ртой? Большо́е спаси́бо!', ipa: 'Mózhno oplatít’ kártoy? Bol’shóye spasíbo!', vi: 'Tôi trả bằng thẻ được không? Cảm ơn nhiều!', chunk: 'Мо́жно оплати́ть ка́ртой?', vietTip: 'Vút cao giọng ở "опла-ТИ́ТЬ" để tạo ngữ điệu hỏi chuẩn Nga ИК-3.', promptQuestion: 'Как вы бу́дете опла́чивать?' },
    ],
  },
  {
    id: 'ru-business',
    icon: '💼',
    badge: 'B1–B2 · ĐỐI TÁC',
    title: 'Họp Đối Tác, Báo Cáo & Đàm Phán',
    subtitle: 'Phong thái chuyên nghiệp chuẩn Дорога в Россию & Точка Ру',
    phrases: [
      { id: 'ru-pro-5', text: 'На мой взгляд, нам ну́жно сначала согласова́ть гла́вные приорите́ты.', ipa: 'Na moy vzglyad, nam núzhno snachála soglasovát’ glávnyye prioritety.', vi: 'Theo tôi, trước tiên mình cần thống nhất các ưu tiên chính.', chunk: 'На мой взгляд / согласова́ть приорите́ты', vietTip: 'Đọc gọn cụm phụ âm "взгляд" không chèn âm thừa.', promptQuestion: 'С чего́ мы начнём на́шу встре́чу?' },
      { id: 'ru-pro-6', text: 'В э́том ме́сяце на́ши прода́жи превы́сили план на двена́дцать проце́нтов.', ipa: 'V étom mésyatse náshi prodázhi prevýsili plan na dvenádtsat’ protséntov.', vi: 'Tháng này doanh số của chúng tôi vượt kế hoạch 12%.', chunk: 'превы́сили план на ... проце́нтов', vietTip: 'Chữ "в" cuối "проце́нтов" đọc thành âm "ф" (pro-tsén-tof).', promptQuestion: 'Каки́е результа́ты за э́тот ме́сяц?' },
      { id: 'ru-pro-7', text: 'Дава́йте найдём взаимовы́годное реше́ние для о́беих сторо́н.', ipa: 'Daváyte naydyóm vzaimovýgodnoye reshéniye dlya óbeikh storón.', vi: 'Hãy cùng tìm giải pháp đôi bên cùng có lợi.', chunk: 'взаимовы́годное реше́ние', vietTip: 'Nhấn mạnh "вза-и-мо-ВЫ́-год-но-е", giọng điềm tĩnh tự tin.', promptQuestion: 'Ва́ше предложе́ние немно́го вы́ше на́шего бюдже́та.' },
      { id: 'ru-pro-8', text: 'Я обяза́тельно прове́рю все дета́ли и напишу́ вам до пяти́.', ipa: 'Ya obyazátel’no provéryu vse detáli i napishú vam do pyatí.', vi: 'Tôi nhất định sẽ kiểm tra mọi chi tiết và nhắn lại anh/chị trước 5 giờ.', chunk: 'обяза́тельно прове́рю и напишу́', vietTip: 'Rung nhẹ âm "р" ở "прове́рю", làm mềm chữ "л" trong "дета́ли".', promptQuestion: 'Когда́ вы смо́жете подтверди́ть информа́цию?' },
    ],
  },
  {
    id: 'ru-mastery',
    icon: '👑',
    badge: 'C1–C2 · TINH THÔNG',
    title: 'Tranh Luận Sắc Bén & Diễn Thuyết Bản Xứ',
    subtitle: 'Thành ngữ Nga & ngôn từ lãnh đạo chuẩn TRKI C1–C2',
    phrases: [
      { id: 'ru-pro-9', text: 'Безусло́вно, ски́дки важны́, одна́ко репута́ция бре́нда решает всё в долгу́ю.', ipa: 'Bezuslóvno, skídki vazhný, odnáko reputátsiya brénda resháyet vsyo v dólguyu.', vi: 'Chắc chắn giảm giá quan trọng, tuy nhiên uy tín thương hiệu mới quyết định lâu dài.', chunk: 'Безусло́вно... одна́ко...', vietTip: 'Dừng 0.3s sau "Безусло́вно" để tạo trọng lượng cho lập luận.', promptQuestion: 'Сто́ит ли сейчас де́лать больши́е ски́дки?' },
      { id: 'ru-pro-10', text: 'Чтобы остава́ться ли́дером, ну́жно идти́ в но́гу со вре́менем.', ipa: 'Shtóby ostavát’sya líderom, núzhno idtí v nógu so vrémenem.', vi: 'Để giữ vị thế dẫn đầu, cần tiến bước cùng thời đại.', chunk: 'идти́ в но́гу со вре́менем', vietTip: 'Chữ "что́бы" đọc thành "shtó-by" chuẩn Moskva.', promptQuestion: 'В чём секре́т долгосро́чного успе́ха?' },
      { id: 'ru-pro-11', text: 'Нельзя́ не отме́тить, что ва́ша иде́я по́лностью созву́чна на́шему ви́дению.', ipa: 'Nel’zyá ne otmétit’, chto vásha idéya pól’nost’yu sozvúchna náshemu vídeniyu.', vi: 'Không thể không ghi nhận rằng ý tưởng của anh hoàn toàn đồng điệu với tầm nhìn chúng tôi.', chunk: 'Нельзя́ не отме́тить, что...', vietTip: 'Nhấn êm chữ "со-ЗВУ́Ч-на" và "ВИ́-де-ни-ю".', promptQuestion: 'Как вы оце́ниваете на́шу но́вую страте́гию?' },
      { id: 'ru-pro-12', text: 'Как говоря́т в Росси́и, доро́гу оси́лит иду́щий!', ipa: 'Kak govoryát v Rossíi, dorógu osílit idúshchiy!', vi: 'Như người Nga thường nói, đường dài ắt khuất phục trước người bước đi!', chunk: 'доро́гу оси́лит иду́щий', vietTip: 'Đọc mềm kéo dài âm "щ" trong "иду́щий".', promptQuestion: 'Сло́жно ли вы́учить ру́сский язы́к до свобо́дного у́ровня?' },
    ],
  },
];

export function getAllRuProPhrases() {
  return RU_PRO_REALWORLD_PACKS.flatMap((p) =>
    p.phrases.map((item) => ({ ...item, packId: p.id, packTitle: p.title, packIcon: p.icon, packBadge: p.badge }))
  );
}

export function getAllRuVocab(level = null) {
  if (level && RU_CURRICULUM_BY_LEVEL[level]) {
    return RU_CURRICULUM_BY_LEVEL[level].flatMap((l) => l.words);
  }
  return Object.values(RU_CURRICULUM_BY_LEVEL).flatMap((arr) => arr.flatMap((l) => l.words));
}
