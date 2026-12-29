// RuSpeak Daily — Chương Trình Tiếng Nga Từ Con Số 0 (A0 · Người Mới Chưa Biết Gì)
// Thiết kế riêng cho người Việt mới bắt đầu: Học 33 chữ Cyrillic qua 4 nhóm liên tưởng thông minh,
// ghép vần từ dễ đến thật, 10 bài học 5 phút có phiên âm kiểu Việt + hội thoại mini + trắc nghiệm nhanh,
// mini-game giải mã mặt chữ & 15 câu sinh tồn bật miệng ngay từ ngày đầu tiên!
// 100% Node-safe (không dùng DOM/window) để scripts/generate-studio-audio.mjs tự sinh giọng Studio Moskva.

export const RU_CYRILLIC_GROUPS = [
  {
    id: 'friends',
    badge: 'Nhóm 1 · Siêu dễ (5 chữ)',
    icon: '🤝',
    title: 'Chữ "Bạn Thân" — Nhìn sao đọc y như tiếng Việt/Anh!',
    desc: 'Chỉ cần 30 giây là thuộc sạch 5 chữ này và đọc ngay được các từ tiếng Nga đầu tiên như МАМА, КОТ, ТАК!',
    letters: [
      { char: 'А а', soundVi: 'A', latin: 'a', mnemonic: 'Giống hệt chữ A Việt Nam.', sample: 'Ма́ма', sampleVi: 'Mẹ (Ma-ma)' },
      { char: 'К к', soundVi: 'K / C', latin: 'k', mnemonic: 'Giống chữ K, đọc dứt khoát không bật hơi mạnh.', sample: 'Кот', sampleVi: 'Con mèo (Kốt)' },
      { char: 'М м', soundVi: 'M', latin: 'm', mnemonic: 'Giống hệt chữ M.', sample: 'Метро́', sampleVi: 'Tàu điện ngầm (Mê-trô)' },
      { char: 'О о', soundVi: 'Ô (hoặc A)', latin: 'o / a', mnemonic: 'Có trọng âm đọc Ô; KHÔNG trọng âm đọc nhẹ thành A!', sample: 'Окно́', sampleVi: 'Cửa sổ (Ak-nô)' },
      { char: 'Т т', soundVi: 'Tờ', latin: 't', mnemonic: 'Giống hệt chữ T.', sample: 'Такси́', sampleVi: 'Xe taxi (Tak-xi)' },
    ],
  },
  {
    id: 'false-friends',
    badge: 'Nhóm 2 · Bẫy số 1 (7 chữ)',
    icon: '⚠️',
    title: 'Chữ "Bạn Giả" — Viết giống Latin nhưng đọc HOÀN TOÀN KHÁC!',
    desc: 'Phá tan 7 cái bẫy này là anh/chị đã vượt qua 80% nỗi sợ bảng chữ cái Nga rồi!',
    letters: [
      { char: 'В в', soundVi: 'Vờ (KHÔNG phải B!)', latin: 'v', mnemonic: 'Trông như chữ B nhưng đọc là V (nhớ từ Вода́ = Va-đa = Nước).', sample: 'Вода́', sampleVi: 'Nước (Va-đa)' },
      { char: 'Н н', soundVi: 'Nờ (KHÔNG phải H!)', latin: 'n', mnemonic: 'Trông như chữ H nhưng đọc là N (nhớ Нос = Nốt = Cái mũi).', sample: 'Нос', sampleVi: 'Cái mũi (Nốt)' },
      { char: 'Р р', soundVi: 'R rung (KHÔNG phải P!)', latin: 'r', mnemonic: 'Trông như chữ P nhưng đọc là R rung đầu lưỡi!', sample: 'Рестора́н', sampleVi: 'Nhà hàng (Rét-xta-ran)' },
      { char: 'С с', soundVi: 'Xờ / S (KHÔNG phải C!)', latin: 's', mnemonic: 'Trông như chữ C nhưng luôn đọc là Xờ (nhớ Спаси́бо = Xpa-xi-ba).', sample: 'Спаси́бо', sampleVi: 'Cảm ơn (Xpa-xi-ba)' },
      { char: 'У у', soundVi: 'U (KHÔNG phải Y!)', latin: 'u', mnemonic: 'Trông như chữ Y nhưng đọc là U (nhớ У́тро = U-tra = Buổi sáng).', sample: 'У́тро', sampleVi: 'Buổi sáng (U-tra)' },
      { char: 'Х х', soundVi: 'Khờ (KHÔNG phải X!)', latin: 'kh', mnemonic: 'Trông như chữ X nhưng đọc là Khờ nhẹ (như chữ "kh" trong "không").', sample: 'Хорошо́', sampleVi: 'Tốt / Ổn (Kha-ra-sô)' },
      { char: 'Е е', soundVi: 'I-e (Dê/Iê)', latin: 'ye', mnemonic: 'Đọc là "iê" (hoặc "ê" mềm sau phụ âm), không đọc là "i" như tiếng Anh.', sample: 'Еда́', sampleVi: 'Đồ ăn (Iê-đa)' },
    ],
  },
  {
    id: 'visual-cyrillic',
    badge: 'Nhóm 3 · Nhớ bằng hình ảnh (18 chữ)',
    icon: '🎨',
    title: 'Chữ Cyrillic Độc Quyền — Mẹo Nhớ Hình Ảnh Siêu Nhanh',
    desc: 'Mỗi chữ đều gắn với một hình ảnh quen thuộc của người Việt, nhìn 2 lần là đọc vanh vách!',
    letters: [
      { char: 'Б б', soundVi: 'Bờ', latin: 'b', mnemonic: 'Giống số 6 bụng tròn = Bụng Bự (B).', sample: 'Банк', sampleVi: 'Ngân hàng (Ban-k)' },
      { char: 'Г г', soundVi: 'Gờ', latin: 'g', mnemonic: 'Giống cái Góc vuông / Gậy chống = G.', sample: 'Го́род', sampleVi: 'Thành phố (Gô-rớt)' },
      { char: 'Д д', soundVi: 'Đờ', latin: 'd', mnemonic: 'Trông như mái nhà có 2 chân = Дом (Ngôi nhà = Đôm).', sample: 'Дом', sampleVi: 'Ngôi nhà (Đôm)' },
      { char: 'П п', soundVi: 'Pờ', latin: 'p', mnemonic: 'Giống cánh cổng / khung cửa (Portal) = P.', sample: 'Па́па', sampleVi: 'Bố (Pa-pa)' },
      { char: 'Л л', soundVi: 'Lờ', latin: 'l', mnemonic: 'Giống mái Lều / chiếc thang chữ A = L.', sample: 'Ла́мпа', sampleVi: 'Cái đèn (Lam-pa)' },
      { char: 'И и', soundVi: 'I', latin: 'i', mnemonic: 'Chữ N viết ngược lại = I.', sample: 'И́мя', sampleVi: 'Tên (I-mia)' },
      { char: 'Й й', soundVi: 'I ngắn (y)', latin: 'y', mnemonic: 'Chữ И đội thêm cái mũ nhỏ ở trên → đọc nhanh như "y" trong "chay".', sample: 'Чай', sampleVi: 'Trà (Chai)' },
      { char: 'Ф ф', soundVi: 'Phờ (F)', latin: 'f', mnemonic: 'Trông như hình bóng đèn / cây Phượng tròn = Ph (F).', sample: 'Ко́фе', sampleVi: 'Cà phê (Kô-phê)' },
      { char: 'З з', soundVi: 'Dờ (Z rung)', latin: 'z', mnemonic: 'Giống số 3 = âm Z rung nhẹ (không phải số 3!).', sample: 'Зима́', sampleVi: 'Mùa đông (Di-ma)' },
      { char: 'Ё ё', soundVi: 'I-ô (luôn nhấn!)', latin: 'yo', mnemonic: 'Chữ E có 2 chấm trên đầu → đọc I-Ô và LUÔN mang trọng âm.', sample: 'Ёлка', sampleVi: 'Cây thông Noel (Iôl-ka)' },
      { char: 'Ж ж', soundVi: 'Gi (rung)', latin: 'zh', mnemonic: 'Trông như con bọ cánh cứng đang vo ve "zhhh" = Gi rung.', sample: 'Жизнь', sampleVi: 'Cuộc sống (Gi-zn)' },
      { char: 'Ш ш', soundVi: 'Sờ nặng', latin: 'sh', mnemonic: 'Giống cây lược 3 răng tròn = Sờ nặng (uốn lưỡi).', sample: 'Шко́ла', sampleVi: 'Trường học (Skô-la)' },
      { char: 'Щ щ', soundVi: 'Sờ mềm dài', latin: 'shch', mnemonic: 'Giống Ш nhưng có thêm cái đuôi móc bên phải → đọc S nhẹ, kéo dài.', sample: 'Борщ', sampleVi: 'Súp củ dền Nga (Bo-sơ)' },
      { char: 'Ч ч', soundVi: 'Chờ nhẹ', latin: 'ch', mnemonic: 'Giống số 4 (Четы́ре = số 4) → luôn đọc Ch nhẹ mềm.', sample: 'Час', sampleVi: 'Giờ đồng hồ (Chát)' },
      { char: 'Ц ц', soundVi: 'Tsờ', latin: 'ts', mnemonic: 'Giống chữ U có đuôi móc → đọc "t + x" gọn nhanh.', sample: 'Цена́', sampleVi: 'Giá cả (Txê-na)' },
      { char: 'Э э', soundVi: 'Ê', latin: 'e', mnemonic: 'Chữ E quay ngược sang trái → đọc thẳng là Ê cứng.', sample: 'Э́то', sampleVi: 'Đây là (Ê-ta)' },
      { char: 'Ю ю', soundVi: 'I-u', latin: 'yu', mnemonic: 'Ghép chữ I + O (10) → đọc là I-U.', sample: 'Юг', sampleVi: 'Phương Nam (Iuk)' },
      { char: 'Я я', soundVi: 'I-a', latin: 'ya', mnemonic: 'Chữ R quay ngược → đọc là I-A (và tự nó nghĩa là "Tôi"!).', sample: 'Я́блоко', sampleVi: 'Quả táo (Ia-bla-ka)' },
    ],
  },
  {
    id: 'special-3',
    badge: 'Nhóm 4 · Chất Nga đặc trưng (3 ký tự)',
    icon: '💎',
    title: '3 Ký Tự Đặc Biệt Tạo Nên "Chất Giọng Moskva"',
    desc: 'Không khó như lời đồn! Chỉ cần nhớ đúng 1 mẹo đặt lưỡi là nghe sang hẳn lên.',
    letters: [
      { char: 'Ы ы', soundVi: 'Ư-i (lùi lưỡi)', latin: 'y', mnemonic: 'Đặt miệng cười như đọc "i", nhưng lùi cuống lưỡi ra sau như đọc "ư" của tiếng Việt!', sample: 'Сыр', sampleVi: 'Phô mai (Xư-ir)' },
      { char: 'Ь ь', soundVi: 'Dấu mềm (không đọc riêng)', latin: '’', mnemonic: 'Làm phụ âm đứng ngay trước nó mềm ra (đẩy giữa lưỡi lên vòm miệng).', sample: 'День', sampleVi: 'Ngày (Đên’ nhẹ)' },
      { char: 'Ъ ъ', soundVi: 'Dấu cứng (tách âm)', latin: '—', mnemonic: 'Rất ít gặp! Chỉ dùng để ngắt nhẹ phụ âm cứng trước Я/Е/Ё/Ю.', sample: 'Объе́кт', sampleVi: 'Đối tượng (Ap-iêkt)' },
    ],
  },
];

export const RU_ZERO_LESSONS = [
  {
    id: 'ru-zero-1',
    day: 1,
    badge: 'Số 0 · Bài 1 (5 phút)',
    title: '5 Chữ "Bạn Thân" & Đọc Được Ngay Từ Đầu Tiên',
    goalVi: 'Thuộc 5 chữ giống hệt tiếng Việt (А, К, М, О, Т), ghép vần và đọc được 6 từ tiếng Nga thật sự!',
    lettersFocus: [
      { ch: 'А', read: 'A', note: 'Y hệt chữ A' },
      { ch: 'К', read: 'K', note: 'Y hệt chữ K' },
      { ch: 'М', read: 'M', note: 'Y hệt chữ M' },
      { ch: 'О', read: 'Ô / A', note: 'Nhấn đọc Ô, nhẹ đọc A' },
      { ch: 'Т', read: 'T', note: 'Y hệt chữ T' },
    ],
    syllables: ['ма', 'мо', 'ка', 'ко', 'та', 'то', 'ам', 'ом', 'ак', 'от'],
    words: [
      { ru: 'Ма́ма', translit: 'Má-ma', viRead: 'Ma-ma', vi: 'Mẹ' },
      { ru: 'Кот', translit: 'Kot', viRead: 'Kốt', vi: 'Con mèo' },
      { ru: 'Там', translit: 'Tam', viRead: 'Tam', vi: 'Ở đằng kia' },
      { ru: 'Так', translit: 'Tak', viRead: 'Tak', vi: 'Như vậy / Đúng rồi' },
      { ru: 'Кто', translit: 'Kto', viRead: 'K-tô', vi: 'Ai?' },
      { ru: 'Тома́т', translit: 'To-mát', viRead: 'Ta-mát', vi: 'Quả cà chua' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Кто там?', viRead: 'K-tô tam?', vi: 'Ai ở đằng kia thế?' },
      { speaker: 'B', ru: 'Там ма́ма и кот!', viRead: 'Tam ma-ma i kốt!', vi: 'Ở kia có mẹ và con mèo!' },
    ],
    miniQuiz: [
      { prompt: 'Từ "КОТ" đọc là gì và nghĩa là gì?', options: ['Kốt (Con mèo)', 'Kớt (Cái cốc)', 'Mốt (Một)'], answerIdx: 0 },
      { prompt: 'Chữ "Кто" trong tiếng Nga có nghĩa là gì?', options: ['Ở đâu?', 'Ai?', 'Cái gì?'], answerIdx: 1 },
    ],
  },
  {
    id: 'ru-zero-2',
    day: 2,
    badge: 'Số 0 · Bài 2 (5 phút)',
    title: 'Phá Bẫy 7 Chữ "Bạn Giả" (В · Н · Р · С · У · Х · Е)',
    goalVi: 'Gỡ sạch bẫy đọc nhầm kiểu Latin để nhìn biển hiệu МЕТРО, РЕСТОРАН đọc trúng phóc trong 2 giây!',
    lettersFocus: [
      { ch: 'В', read: 'V (≠ B)', note: 'Đọc là Vờ' },
      { ch: 'Н', read: 'N (≠ H)', note: 'Đọc là Nờ' },
      { ch: 'Р', read: 'R (≠ P)', note: 'R rung lưỡi' },
      { ch: 'С', read: 'X (≠ C)', note: 'Đọc là Xờ' },
      { ch: 'У', read: 'U (≠ Y)', note: 'Đọc là U' },
      { ch: 'Х', read: 'Kh (≠ X)', note: 'Đọc là Khờ' },
      { ch: 'Е', read: 'I-e', note: 'Đọc là Iê' },
    ],
    syllables: ['ва', 'но', 'ра', 'ро', 'са', 'су', 'ха', 'хо', 'ме', 'не'],
    words: [
      { ru: 'Метро́', translit: 'Me-tró', viRead: 'Mê-trô', vi: 'Tàu điện ngầm' },
      { ru: 'Рестора́н', translit: 'Re-sto-rán', viRead: 'Rét-xta-ran', vi: 'Nhà hàng' },
      { ru: 'Нос', translit: 'Nos', viRead: 'Nốt', vi: 'Cái mũi' },
      { ru: 'У́тро', translit: 'Ú-tro', viRead: 'U-tra', vi: 'Buổi sáng' },
      { ru: 'Сестра́', translit: 'Se-strá', viRead: 'Xiết-xtra', vi: 'Chị / Em gái' },
      { ru: 'Хорошо́', translit: 'Kho-ro-shó', viRead: 'Kha-ra-sô', vi: 'Tốt / Được rồi' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Там метро́?', viRead: 'Tam mê-trô?', vi: 'Ở đằng kia là tàu điện ngầm phải không?' },
      { speaker: 'B', ru: 'Нет, там рестора́н!', viRead: 'Niết, tam rét-xta-ran!', vi: 'Không, ở đằng kia là nhà hàng!' },
    ],
    miniQuiz: [
      { prompt: 'Chữ "Р" trong tiếng Nga đọc là âm gì?', options: ['Pờ', 'R rung', 'Bờ'], answerIdx: 1 },
      { prompt: 'Từ "РЕСТОРАН" có nghĩa là gì?', options: ['Nhà hàng', 'Bệnh viện', 'Khách sạn'], answerIdx: 0 },
    ],
  },
  {
    id: 'ru-zero-3',
    day: 3,
    badge: 'Số 0 · Bài 3 (5 phút)',
    title: 'Chữ Hình Ảnh & Đọc Biển Hiệu Thật Ở Moskva',
    goalVi: 'Học 8 chữ hình ảnh (Д, П, Л, Б, Г, Ф, И, Й) và đọc vanh vách biển hiệu ngoài phố Nga!',
    lettersFocus: [
      { ch: 'Д', read: 'Đ', note: 'Mái nhà = Дом' },
      { ch: 'П', read: 'P', note: 'Cánh cổng = Парк' },
      { ch: 'Л', read: 'L', note: 'Mái lều = Лампа' },
      { ch: 'Б', read: 'B', note: 'Số 6 bụng bự = Банк' },
      { ch: 'Г', read: 'G', note: 'Góc vuông = Город' },
      { ch: 'Ф', read: 'Ph', note: 'Bóng đèn = Кофе' },
      { ch: 'И', read: 'I', note: 'N ngược = Имя' },
    ],
    syllables: ['да', 'до', 'па', 'по', 'ла', 'ба', 'га', 'фа', 'пи', 'ди'],
    words: [
      { ru: 'Дом', translit: 'Dom', viRead: 'Đôm', vi: 'Ngôi nhà' },
      { ru: 'Па́па', translit: 'Pá-pa', viRead: 'Pa-pa', vi: 'Bố' },
      { ru: 'Банк', translit: 'Bank', viRead: 'Ban-k', vi: 'Ngân hàng' },
      { ru: 'Парк', translit: 'Park', viRead: 'Pác-k', vi: 'Công viên' },
      { ru: 'Ко́фе', translit: 'Kó-fe', viRead: 'Kô-phê', vi: 'Cà phê' },
      { ru: 'Го́род', translit: 'Gó-rod', viRead: 'Gô-rớt', vi: 'Thành phố' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Где банк и парк?', viRead: 'G-đê ban-k i pác-k?', vi: 'Ngân hàng và công viên ở đâu?' },
      { speaker: 'B', ru: 'Банк тут, а парк там!', viRead: 'Ban-k tút, a pác-k tam!', vi: 'Ngân hàng ở đây, còn công viên ở đằng kia!' },
    ],
    miniQuiz: [
      { prompt: 'Chữ "П" trông như khung cửa đọc là gì?', options: ['Nờ', 'Pờ', 'Lờ'], answerIdx: 1 },
      { prompt: 'Biển hiệu "КОФЕ" nghĩa là gì?', options: ['Cà phê', 'Hiệu thuốc', 'Sân bay'], answerIdx: 0 },
    ],
  },
  {
    id: 'ru-zero-4',
    day: 4,
    badge: 'Số 0 · Bài 4 (5 phút)',
    title: 'Bí Mật Trọng Âm & Quy Tắc Аканье (о → а)',
    goalVi: 'Hiểu 1 quy tắc vàng giúp phát âm giống người Moskva ngay lập tức: chữ О không nhấn đọc thành A!',
    lettersFocus: [
      { ch: 'О́', read: 'Ô (nhấn)', note: 'Có dấu sắc trọng âm → đọc rõ Ô' },
      { ch: 'о', read: 'A (lướt)', note: 'KHÔNG có trọng âm → đọc nhẹ thành A' },
      { ch: 'Ё', read: 'I-Ô', note: 'Luôn mang trọng âm, không bao giờ đọc A' },
    ],
    syllables: ['ма-ла-ко́', 'ха-ра-шо́', 'ва-да́', 'ак-но́', 'ма-сква́'],
    words: [
      { ru: 'Молоко́', translit: 'Ma-la-kó', viRead: 'Ma-la-kô', vi: 'Sữa (3 chữ о → 2 chữ đầu đọc A!)' },
      { ru: 'Вода́', translit: 'Va-dá', viRead: 'Va-đa', vi: 'Nước uống' },
      { ru: 'Окно́', translit: 'Ak-nó', viRead: 'Ak-nô', vi: 'Cửa sổ' },
      { ru: 'Москва́', translit: 'Ma-skvá', viRead: 'Ma-xkva', vi: 'Thủ đô Moskva' },
      { ru: 'Спаси́бо', translit: 'Spa-sí-ba', viRead: 'Xpa-xi-ba', vi: 'Cảm ơn' },
      { ru: 'Э́то хорошо́', translit: 'É-ta kha-ra-shó', viRead: 'Ê-ta kha-ra-sô', vi: 'Điều này tốt lắm' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Э́то вода́ и́ли молоко́?', viRead: 'Ê-ta va-đa i-li ma-la-kô?', vi: 'Đây là nước hay sữa vậy?' },
      { speaker: 'B', ru: 'Э́то молоко́! О́чень вку́сно!', viRead: 'Ê-ta ma-la-kô! Ô-chen v-kút-xna!', vi: 'Đây là sữa! Rất ngon!' },
    ],
    miniQuiz: [
      { prompt: 'Từ "Молоко́" (trọng âm ở cuối) người Nga đọc thế nào?', options: ['Mô-lô-kô', 'Ma-la-kô', 'Ma-lô-ka'], answerIdx: 1 },
      { prompt: 'Từ "Спаси́бо" chữ "о" cuối không nhấn đọc nhẹ thành gì?', options: ['Xpa-xi-bô', 'Xpa-xi-ba', 'Xpa-xi-bư'], answerIdx: 1 },
    ],
  },
  {
    id: 'ru-zero-5',
    day: 5,
    badge: 'Số 0 · Bài 5 (5 phút)',
    title: 'Các Âm Xì (Ж · Ш · Щ · Ч · Ц) & Dấu Mềm Ь · Âm Ы',
    goalVi: 'Hoàn thành nốt những chữ cuối cùng để chính thức đọc được 100% bảng chữ cái 33 chữ Cyrillic!',
    lettersFocus: [
      { ch: 'Ж', read: 'Gi rung', note: 'Con bọ vo ve' },
      { ch: 'Ш', read: 'S nặng', note: 'Lược 3 răng' },
      { ch: 'Щ', read: 'S mềm', note: 'Lược có móc đuôi' },
      { ch: 'Ч', read: 'Ch nhẹ', note: 'Giống số 4' },
      { ch: 'Ы', read: 'Ư-i', note: 'Lùi lưỡi ra sau' },
      { ch: 'Ь', read: 'Dấu mềm', note: 'Làm mềm phụ âm trước' },
      { ch: 'Я / Ю', read: 'I-a / I-u', note: 'Я = Tôi' },
    ],
    syllables: ['жа', 'ша', 'ща', 'ча', 'ца', 'сы', 'мы', 'ты', 'я', 'ю'],
    words: [
      { ru: 'Чай', translit: 'Chay', viRead: 'Chai', vi: 'Trà' },
      { ru: 'Сыр', translit: 'Syr', viRead: 'Xư-ir', vi: 'Phô mai' },
      { ru: 'Борщ', translit: 'Borshch', viRead: 'Bo-sơ', vi: 'Súp củ dền Nga' },
      { ru: 'День', translit: 'Den’', viRead: 'Đên’ (mềm)', vi: 'Ngày / Ban ngày' },
      { ru: 'Шко́ла', translit: 'Shkó-la', viRead: 'Skô-la', vi: 'Trường học' },
      { ru: 'Я́блоко', translit: 'Yá-bla-ka', viRead: 'Ia-bla-ka', vi: 'Quả táo' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'До́брый день! Хоти́те чай и сыр?', viRead: 'Đô-brưi đên’! Kha-ti-tê chai i xư-ir?', vi: 'Chào buổi trưa! Bạn muốn uống trà và ăn phô mai không?' },
      { speaker: 'B', ru: 'Да, спаси́бо большо́е!', viRead: 'Đa, xpa-xi-ba ban-sôi-ê!', vi: 'Vâng, cảm ơn rất nhiều!' },
    ],
    miniQuiz: [
      { prompt: 'Từ "ЧАЙ" có nghĩa là gì?', options: ['Cà phê', 'Trà', 'Nước cam'], answerIdx: 1 },
      { prompt: 'Chữ "Я" đứng một mình trong tiếng Nga nghĩa là gì?', options: ['Bạn', 'Tôi', 'Chúng tôi'], answerIdx: 1 },
    ],
  },
  {
    id: 'ru-zero-6',
    day: 6,
    badge: 'Số 0 · Bài 6 (5 phút)',
    title: 'Chào Hỏi & Phép Lịch Sự Sống Còn Ngày Đầu',
    goalVi: 'Biết chào đúng ngữ cảnh (thân mật vs lịch sự), cảm ơn, xin lỗi và tạm biệt chuẩn người Nga!',
    lettersFocus: [
      { ch: 'Приве́т', read: 'Pri-viết', note: 'Chào bạn bè, người thân' },
      { ch: 'Здра́вствуйте', read: 'Zdrát-xtvui-tê', note: 'Chào lịch sự (mọi đối tượng)' },
    ],
    syllables: ['при-ве́т', 'спа-си́-бо', 'по-жа́-луй-ста', 'из-ви-ни́-те'],
    words: [
      { ru: 'Приве́т!', translit: 'Pri-vét!', viRead: 'Pri-viết!', vi: 'Chào bạn! (Thân mật)' },
      { ru: 'Здра́вствуйте!', translit: 'Zdrást-vuy-te!', viRead: 'Zdrát-xtvui-tê!', vi: 'Xin chào! (Lịch sự)' },
      { ru: 'До́брое у́тро!', translit: 'Dó-bra-ye ú-tra!', viRead: 'Đô-bra-iê u-tra!', vi: 'Chào buổi sáng!' },
      { ru: 'Пожа́луйста', translit: 'Pa-zhá-luy-sta', viRead: 'Pa-gia-lui-xta', vi: 'Làm ơn / Không có gì' },
      { ru: 'Извини́те', translit: 'Iz-vi-ní-te', viRead: 'Iz-vi-ni-tê', vi: 'Xin lỗi (khi làm phiền)' },
      { ru: 'До свида́ния!', translit: 'Da svi-dá-ni-ya!', viRead: 'Đa x-vi-đa-ni-ia!', vi: 'Tạm biệt!' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'До́брое у́тро! Как дела́?', viRead: 'Đô-bra-iê u-tra! Kak đê-la?', vi: 'Chào buổi sáng! Dạo này thế nào?' },
      { speaker: 'B', ru: 'Спаси́бо, хорошо́! А у вас?', viRead: 'Xpa-xi-ba, kha-ra-sô! A u vát?', vi: 'Cảm ơn, rất tốt! Còn bạn thì sao?' },
    ],
    miniQuiz: [
      { prompt: 'Gặp người lớn tuổi hoặc đối tác Nga lần đầu nên chào câu nào?', options: ['Приве́т!', 'Здра́вствуйте!', 'Пока́!'], answerIdx: 1 },
      { prompt: '"Пожа́луйста" dùng trong tình huống nào?', options: ['Làm ơn / Không có gì', 'Tạm biệt', 'Tôi đói bụng'], answerIdx: 0 },
    ],
  },
  {
    id: 'ru-zero-7',
    day: 7,
    badge: 'Số 0 · Bài 7 (5 phút)',
    title: 'Tự Giới Thiệu Bản Thân Trong 15 Giây',
    goalVi: 'Nói được tên, quê hương Việt Nam, nơi sinh sống và hỏi tên người đối diện cực tự nhiên.',
    lettersFocus: [
      { ch: 'Меня́ зову́т…', read: 'Mê-nia za-vút…', note: 'Tôi tên là… (nghĩa đen: Người ta gọi tôi là…)' },
      { ch: 'Я из Вьетна́ма', read: 'Ia iz Viết-na-ma', note: 'Tôi đến từ Việt Nam' },
    ],
    syllables: ['ме-ня́', 'зо-ву́т', 'вьет-на́м', 'о́-чень', 'при-я́т-но'],
    words: [
      { ru: 'Меня́ зову́т…', translit: 'Me-nyá za-vút…', viRead: 'Mê-nia za-vút…', vi: 'Tôi tên là…' },
      { ru: 'Как вас зову́т?', translit: 'Kak vas za-vút?', viRead: 'Kak vát za-vút?', vi: 'Anh/chị tên là gì? (lịch sự)' },
      { ru: 'Я из Вьетна́ма', translit: 'Ya iz V’yet-ná-ma', viRead: 'Ia iz Viết-na-ma', vi: 'Tôi đến từ Việt Nam' },
      { ru: 'О́чень прия́тно!', translit: 'Ó-chen’ pri-yát-na!', viRead: 'Ô-chen pri-iát-na!', vi: 'Rất vui được làm quen!' },
      { ru: 'Я говорю́ чуть-чу́ть', translit: 'Ya ga-va-ryú chut’-chút’', viRead: 'Ia ga-va-riu chút-chút', vi: 'Tôi nói được một chút thôi' },
      { ru: 'Я учу́ ру́сский язы́к', translit: 'Ya u-chú rús-kiy ya-zýk', viRead: 'Ia u-chu rút-xki ia-zưk', vi: 'Tôi đang học tiếng Nga' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Здра́вствуйте! Как вас зову́т?', viRead: 'Zdrát-xtvui-tê! Kak vát za-vút?', vi: 'Xin chào! Anh/chị tên là gì ạ?' },
      { speaker: 'B', ru: 'Меня́ зову́т Дык, я из Вьетна́ма. О́чень прия́тно!', viRead: 'Mê-nia za-vút Đức, ia iz Viết-na-ma. Ô-chen pri-iát-na!', vi: 'Tôi tên là Đức, tôi đến từ Việt Nam. Rất hân hạnh!' },
    ],
    miniQuiz: [
      { prompt: 'Muốn nói "Tôi đến từ Việt Nam" bằng tiếng Nga là câu nào?', options: ['Я из Вьетна́ма', 'Я во Вьетна́ме', 'Э́то Вьетна́м'], answerIdx: 0 },
      { prompt: '"О́чень прия́тно!" dùng khi nào?', options: ['Khi tính tiền', 'Khi mới làm quen ai đó', 'Khi bị lạc đường'], answerIdx: 1 },
    ],
  },
  {
    id: 'ru-zero-8',
    day: 8,
    badge: 'Số 0 · Bài 8 (5 phút)',
    title: 'Số Đếm 0–100 & Hỏi Giá Tiền Khi Mua Sắm',
    goalVi: 'Đếm số nhanh 1–10, chục 20–100 và hỏi giá "Bao nhiêu tiền?" + thanh toán bằng thẻ.',
    lettersFocus: [
      { ch: '1–5', read: 'a-đin · đva · tri · chê-tư-rê · piát', note: 'оди́н, два, три, четы́ре, пять' },
      { ch: '6–10', read: 'sét · xiêm · vô-xiêm · đê-viát · đê-xiát', note: 'шесть, семь, во́семь, де́вять, де́сять' },
    ],
    syllables: ['о-ди́н', 'два', 'три', 'пять', 'де́-сять', 'сто'],
    words: [
      { ru: 'Оди́н, два, три', translit: 'A-dín, dva, tri', viRead: 'A-đin, đva, tri', vi: 'Một, hai, ba' },
      { ru: 'Пять, де́сять, сто', translit: 'Pyat’, dé-syat’, sto', viRead: 'Piát, đê-xiát, xtô', vi: 'Năm, mười, một trăm' },
      { ru: 'Ско́лько э́то сто́ит?', translit: 'Skól’-ka é-ta stó-it?', viRead: 'Xkôn-ka ê-ta xtô-ít?', vi: 'Cái này giá bao nhiêu?' },
      { ru: 'До́рого / Дёшево', translit: 'Dó-ra-ga / Dyó-she-va', viRead: 'Đô-ra-ga / Điô-sê-va', vi: 'Đắt / Rẻ' },
      { ru: 'Мо́жно ка́ртой?', translit: 'Mózh-na kár-toy?', viRead: 'Mô-giơ-na kác-tôi?', vi: 'Trả bằng thẻ được không?' },
      { ru: 'Хорошо́, я беру́!', translit: 'Kha-ra-shó, ya be-rú!', viRead: 'Kha-ra-sô, ia bê-ru!', vi: 'Được rồi, tôi lấy cái này!' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Ско́лько э́то сто́ит?', viRead: 'Xkôn-ka ê-ta xtô-ít?', vi: 'Cái này bao nhiêu tiền ạ?' },
      { speaker: 'B', ru: 'Сто рубле́й. Мо́жно ка́ртой!', viRead: 'Xtô ru-blêi. Mô-giơ-na kác-tôi!', vi: 'Một trăm rúp. Trả bằng thẻ được ạ!' },
    ],
    miniQuiz: [
      { prompt: 'Câu hỏi "Ско́лько э́то сто́ит?" nghĩa là gì?', options: ['Mấy giờ rồi?', 'Cái này giá bao nhiêu?', 'Bạn đi đâu đấy?'], answerIdx: 1 },
      { prompt: 'Số "100" trong tiếng Nga đọc là gì?', options: ['Сто (Xtô)', 'Де́сять (Đê-xiát)', 'Пять (Piát)'], answerIdx: 0 },
    ],
  },
  {
    id: 'ru-zero-9',
    day: 9,
    badge: 'Số 0 · Bài 9 (5 phút)',
    title: 'Gọi Món Quán Cà Phê & Nhà Hàng Cực Dễ',
    goalVi: 'Chỉ cần công thức thần thánh "Мне, пожа́луйста…" là gọi được mọi đồ ăn, thức uống ở Nga!',
    lettersFocus: [
      { ch: 'Мне, пожа́луйста…', read: 'M-nê, pa-gia-lui-xta…', note: 'Làm ơn cho tôi… (dùng được cho MỌI món!)' },
      { ch: 'Счёт', read: 'S-chốt', note: 'Hóa đơn tính tiền' },
    ],
    syllables: ['мне', 'ко́-фе', 'чай', 'са́-хар', 'вку́с-но', 'счёт'],
    words: [
      { ru: 'Мне, пожа́луйста…', translit: 'Mne, pa-zhá-luy-sta…', viRead: 'M-nê, pa-gia-lui-xta…', vi: 'Làm ơn cho tôi…' },
      { ru: 'Ко́фе с молоко́м', translit: 'Kó-fe s ma-la-kóm', viRead: 'Kô-phê x ma-la-kôm', vi: 'Cà phê sữa' },
      { ru: 'Без са́хара', translit: 'Bez sá-kha-ra', viRead: 'Bết xa-kha-ra', vi: 'Không đường' },
      { ru: 'Меню́, пожа́луйста', translit: 'Me-nyú, pa-zhá-luy-sta', viRead: 'Mê-niu, pa-gia-lui-xta', vi: 'Cho xin thực đơn ạ' },
      { ru: 'О́чень вку́сно!', translit: 'Ó-chen’ vkús-na!', viRead: 'Ô-chen v-kút-xna!', vi: 'Ngon quá!' },
      { ru: 'Счёт, пожа́луйста!', translit: 'Schyot, pa-zhá-luy-sta!', viRead: 'S-chốt, pa-gia-lui-xta!', vi: 'Làm ơn tính tiền giúp tôi!' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Что вы бу́дете зака́зывать?', viRead: 'Stô vư bu-đê-tê za-ka-zư-vát?', vi: 'Quý khách gọi món gì ạ?' },
      { speaker: 'B', ru: 'Мне, пожа́луйста, ко́фе с молоко́м без са́хара!', viRead: 'M-nê, pa-gia-lui-xta, kô-phê x ma-la-kôm bết xa-kha-ra!', vi: 'Làm ơn cho tôi cà phê sữa không đường nhé!' },
    ],
    miniQuiz: [
      { prompt: 'Muốn dặn quán "không đường" bạn nói cụm nào?', options: ['С молоко́м', 'Без са́хара', 'О́чень вку́сно'], answerIdx: 1 },
      { prompt: 'Ăn xong muốn gọi tính tiền nói câu nào?', options: ['Меню́, пожа́луйста!', 'Счёт, пожа́луйста!', 'До́брое у́тро!'], answerIdx: 1 },
    ],
  },
  {
    id: 'ru-zero-10',
    day: 10,
    badge: 'Số 0 · Bài 10 · Tốt nghiệp A0! 🎓',
    title: '3 Giống Danh Từ (Đực · Cái · Trung) & Cầu Nối Lên A1',
    goalVi: 'Hiểu quy tắc nhìn đuôi đoán giống cực dễ của tiếng Nga — chìa khóa vàng mở cửa vào trình độ TRKI A1!',
    lettersFocus: [
      { ch: 'Giống Đực', read: 'Kết bằng Phụ âm', note: 'дом, стол, чай → Мой (của tôi)' },
      { ch: 'Giống Cái', read: 'Kết bằng -а / -я', note: 'ма́ма, вода́, кни́га → Моя́' },
      { ch: 'Giống Trung', read: 'Kết bằng -о / -е', note: 'окно́, мо́ре, ко́фе* → Моё' },
    ],
    syllables: ['мой дом', 'мо-я́ кни́-га', 'мо-ё ок-но́', 'где э́-то'],
    words: [
      { ru: 'Э́то мой дом', translit: 'É-ta moy dom', viRead: 'Ê-ta môi đôm', vi: 'Đây là nhà của tôi (Giống đực)' },
      { ru: 'Э́то моя́ кни́га', translit: 'É-ta ma-yá kní-ga', viRead: 'Ê-ta ma-ia k-ni-ga', vi: 'Đây là sách của tôi (Giống cái)' },
      { ru: 'Э́то моё окно́', translit: 'É-ta ma-yó ak-nó', viRead: 'Ê-ta ma-iô ak-nô', vi: 'Đây là cửa sổ của tôi (Giống trung)' },
      { ru: 'Где метро́?', translit: 'Gde me-tró?', viRead: 'G-đê mê-trô?', vi: 'Ga tàu điện ngầm ở đâu?' },
      { ru: 'Я не понима́ю', translit: 'Ya ne pa-ni-má-yu', viRead: 'Ia nê pa-ni-ma-iu', vi: 'Tôi không hiểu' },
      { ru: 'Повтори́те ме́дленнее', translit: 'Paf-ta-rí-te méd-len-ne-ye', viRead: 'Páp-ta-ri-tê mét-lên-nê-iê', vi: 'Làm ơn nhắc lại chậm hơn chút' },
    ],
    miniDialogue: [
      { speaker: 'A', ru: 'Извини́те, я не понима́ю. Повтори́те ме́дленнее, пожа́луйста!', viRead: 'Iz-vi-ni-tê, ia nê pa-ni-ma-iu. Páp-ta-ri-tê mét-lên-nê-iê!', vi: 'Xin lỗi, tôi không hiểu. Làm ơn nhắc lại chậm hơn giúp tôi!' },
      { speaker: 'B', ru: 'Коне́чно! Метро́ пря́мо и нале́во.', viRead: 'Ka-niết-na! Mê-trô pria-ma i na-lê-va.', vi: 'Tất nhiên rồi! Tàu điện ngầm đi thẳng rồi rẽ trái.' },
    ],
    miniQuiz: [
      { prompt: 'Danh từ kết thúc bằng "-а / -я" (như вода́, кни́га) thường là giống gì?', options: ['Giống Đực', 'Giống Cái', 'Giống Trung'], answerIdx: 1 },
      { prompt: 'Nghe người Nga nói nhanh quá, bạn dùng câu cứu nguy nào?', options: ['Я не понима́ю, повтори́те ме́дленнее', 'Счёт, пожа́луйста', 'Меня́ зову́т Дык'], answerIdx: 0 },
    ],
  },
];

export const RU_CYRILLIC_QUIZ_POOL = [
  { display: 'В', hint: 'Chữ "bạn giả" số 1', options: ['Vờ (V)', 'Bờ (B)', 'R rung'], answerIdx: 0, explain: 'В trong tiếng Nga luôn đọc là V (như Вода́ = Va-đa).' },
  { display: 'Н', hint: 'Chữ "bạn giả" hay nhầm nhất', options: ['Hờ (H)', 'Nờ (N)', 'Mờ (M)'], answerIdx: 1, explain: 'Н viết giống H nhưng luôn đọc là N (như Нос = Nốt).' },
  { display: 'Р', hint: 'Chữ "bạn giả" ở biển РЕСТОРАН', options: ['Pờ (P)', 'R rung (R)', 'Bờ (B)'], answerIdx: 1, explain: 'Р đọc là R rung đầu lưỡi! Chữ P tiếng Nga là П.' },
  { display: 'С', hint: 'Chữ đầu trong Спаси́бо', options: ['Cờ / K', 'Xờ (S)', 'Chờ'], answerIdx: 1, explain: 'С luôn đọc là Xờ (Спаси́бо = Xpa-xi-ba).' },
  { display: 'У', hint: 'Nguyên âm quen thuộc', options: ['Y dài', 'U', 'I ngắn'], answerIdx: 1, explain: 'У trông như chữ Y nhưng đọc là U (У́тро = U-tra).' },
  { display: 'Х', hint: 'Chữ đầu trong Хорошо́', options: ['Xờ', 'Khờ (kh)', 'Hờ câm'], answerIdx: 1, explain: 'Х đọc là Khờ nhẹ (Хорошо́ = Kha-ra-sô).' },
  { display: 'Д', hint: 'Hình mái nhà có 2 chân', options: ['Đờ (D)', 'Lờ (L)', 'Pờ (P)'], answerIdx: 0, explain: 'Д trông như mái nhà = Дом (Đôm = Ngôi nhà).' },
  { display: 'П', hint: 'Hình khung cửa / cánh cổng', options: ['Nờ', 'Pờ (P)', 'Gờ'], answerIdx: 1, explain: 'П giống cánh cổng = Па́па (Pa-pa = Bố), Парк (Công viên).' },
  { display: 'Ж', hint: 'Hình con bọ cánh cứng', options: ['Gi rung (zh)', 'Kờ', 'Sờ nặng'], answerIdx: 0, explain: 'Ж đọc là Gi rung cổ họng (Жизнь = Cuộc sống).' },
  { display: 'Ш', hint: 'Hình cái lược 3 răng', options: ['Wờ', 'Sờ nặng (sh)', 'Mờ'], answerIdx: 1, explain: 'Ш đọc là Sờ nặng (Шко́ла = Trường học).' },
  { display: 'Я', hint: 'Chữ R quay ngược', options: ['I-a (và nghĩa là "Tôi")', 'R rung', 'I-u'], answerIdx: 0, explain: 'Я đọc là I-a và tự nó mang nghĩa đại từ "Tôi"!' },
  { display: 'МЕТРО', hint: 'Đọc nhanh biển hiệu Moskva', options: ['Mê-trô (Tàu điện ngầm)', 'Mê-pô', 'Nê-trô'], answerIdx: 0, explain: 'М-Е-Т-Р-О = Mê-trô (Tàu điện ngầm)!' },
  { display: 'КОФЕ', hint: 'Biển hiệu quán quen thuộc', options: ['Kô-phê (Cà phê)', 'Kô-bê', 'Xô-phê'], answerIdx: 0, explain: 'К-О-Ф-Е = Kô-phê (Cà phê)!' },
  { display: 'ТАКСИ', hint: 'Biển xe ngoài sân bay', options: ['Tak-xi (Xe taxi)', 'Tak-ci', 'Ta-kư'], answerIdx: 0, explain: 'Т-А-К-С-И = Tak-xi (И là chữ I)!' },
  { display: 'ПАРК', hint: 'Đọc bảng chỉ dẫn ngoài phố', options: ['Pác-k (Công viên)', 'Nác-k', 'Bác-k'], answerIdx: 0, explain: 'П (P) + А (A) + Р (R) + К (K) = Park (Công viên)!' },
  { display: 'БАНК', hint: 'Biển hiệu tài chính', options: ['Ban-k (Ngân hàng)', 'Đan-k', 'Gan-k'], answerIdx: 0, explain: 'Б (B bụng bự) + А + Н (N) + К = Bank (Ngân hàng)!' },
];

export const RU_SURVIVAL_PHRASES_ZERO = [
  { tag: 'Chào lịch sự', ru: 'Здра́вствуйте!', viRead: 'Zdrát-xtvui-tê!', vi: 'Xin chào! (An toàn mọi tình huống)' },
  { tag: 'Chào thân mật', ru: 'Приве́т!', viRead: 'Pri-viết!', vi: 'Chào bạn!' },
  { tag: 'Cảm ơn', ru: 'Спаси́бо большо́е!', viRead: 'Xpa-xi-ba ban-sôi-ê!', vi: 'Cảm ơn rất nhiều!' },
  { tag: 'Làm ơn / Không có gì', ru: 'Пожа́луйста', viRead: 'Pa-gia-lui-xta', vi: 'Làm ơn / Không có gì ạ' },
  { tag: 'Xin lỗi', ru: 'Извини́те, пожа́луйста', viRead: 'Iz-vi-ni-tê, pa-gia-lui-xta', vi: 'Xin lỗi cho tôi hỏi chút' },
  { tag: 'Có / Không', ru: 'Да / Нет', viRead: 'Đa / Niết', vi: 'Vâng (Có) / Không' },
  { tag: 'Giới thiệu', ru: 'Я из Вьетна́ма', viRead: 'Ia iz Viết-na-ma', vi: 'Tôi đến từ Việt Nam' },
  { tag: 'Cứu nguy nghe', ru: 'Я не понима́ю', viRead: 'Ia nê pa-ni-ma-iu', vi: 'Tôi không hiểu' },
  { tag: 'Xin nói chậm', ru: 'Повтори́те ме́дленнее, пожа́луйста', viRead: 'Páp-ta-ri-tê mét-lên-nê-iê', vi: 'Làm ơn nhắc lại chậm hơn giúp tôi' },
  { tag: 'Hỏi đường', ru: 'Где туале́т / метро́?', viRead: 'G-đê tua-lết / mê-trô?', vi: 'Nhà vệ sinh / Tàu điện ngầm ở đâu?' },
  { tag: 'Hỏi giá', ru: 'Ско́лько э́то сто́ит?', viRead: 'Xkôn-ka ê-ta xtô-ít?', vi: 'Cái này bao nhiêu tiền?' },
  { tag: 'Gọi món', ru: 'Мне, пожа́луйста, ко́фе', viRead: 'M-nê, pa-gia-lui-xta, kô-phê', vi: 'Làm ơn cho tôi một ly cà phê' },
  { tag: 'Tính tiền', ru: 'Счёт, пожа́луйста!', viRead: 'S-chốt, pa-gia-lui-xta!', vi: 'Làm ơn tính tiền!' },
  { tag: 'Đồng ý / Ổn', ru: 'Хорошо́! Отли́чно!', viRead: 'Kha-ra-sô! Át-lít-na!', vi: 'Được rồi! Tuyệt vời!' },
  { tag: 'Tạm biệt', ru: 'До свида́ния! Уда́чи!', viRead: 'Đa x-vi-đa-ni-ia! U-đa-chi!', vi: 'Tạm biệt! Chúc may mắn!' },
];

export function getAllRuZeroStudioSentences() {
  const out = [];
  const add = (t) => {
    const clean = String(t || '').replace(/[\u0301]/g, '').trim();
    if (clean && clean.length >= 2) out.push(clean);
  };
  for (const grp of RU_CYRILLIC_GROUPS) {
    for (const lt of grp.letters) add(lt.sample);
  }
  for (const ls of RU_ZERO_LESSONS) {
    for (const w of ls.words || []) add(w.ru);
    for (const d of ls.miniDialogue || []) add(d.ru);
  }
  for (const sp of RU_SURVIVAL_PHRASES_ZERO) {
    for (const part of sp.ru.split('/')) add(part);
  }
  return out;
}
