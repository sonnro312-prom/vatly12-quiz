window.QUIZ_DATA = window.QUIZ_DATA || { exams: {}, coreCards: [], symbolDict: [], cheatTraps: [], topics: {} };

window.QUIZ_DATA.topics = {
  "cau-tao-chat": "Cấu tạo chất & Chuyển thể",
  "noi-nang": "Nội năng & Định luật I NĐLH",
  "nhiet-luong": "Nhiệt lượng, Nóng chảy & Hóa hơi",
  "khi-li-tuong": "Khí lí tưởng & Các định luật",
  "dong-hoc-khi": "Áp suất & Động năng phân tử",
  "tu-truong": "Từ trường & Lực từ"
};

window.QUIZ_DATA.coreCards = [
  {
    id: 1,
    tag: "Thẻ 1 / 9 · Cấu tạo chất",
    title: "Mọi thứ đều làm từ hạt tí hon (phân tử)",
    kid: "Hãy tưởng tượng mọi vật đều là một sân trường đầy học sinh tí hon:\n• Thể RẮN: Các bạn đứng xếp hàng ngay ngắn, nắm chặt tay nhau, chỉ đứng tại chỗ nhún nhảy (dao động).\n• Thể LỎNG: Các bạn đi lại chen chúc, vẫn bám gần nhau nên có thể trượt qua nhau.\n• Thể KHÍ: Các bạn chạy loạn khắp sân trường, gần như không nắm tay nhau, đập vào tường liên tục!",
    formula: "\\text{Khoảng cách tăng} \\Rightarrow \\text{Lực liên kết yếu đi}",
    remember: "Cả 3 thể đều có các hạt chuyển động KHÔNG NGỪNG. Giữa chúng luôn có CẢ lực hút LẪN lực đẩy."
  },
  {
    id: 2,
    tag: "Thẻ 2 / 9 · Nhiệt độ",
    title: "Nhiệt độ = Độ \"hăng hái\" của các hạt",
    kid: "Trời càng nóng, các hạt chạy càng nhanh (hăng hái hơn). Trời lạnh, chúng chạy chậm lại. Thang Kelvin (K) bắt đầu từ \"lạnh nhất vũ trụ\" nên KHÔNG BAO GIỜ CÓ SỐ ÂM. Một bước nhảy 1 °C dài y hệt 1 K, chỉ lệch nhau mốc số 0 đúng 273 bậc.",
    formula: "T(\\text{K}) = t(^\\circ\\text{C}) + 273 \\qquad \\Delta T = \\Delta t",
    remember: "Hễ gặp bài KHÍ LÍ TƯỞNG (Boyle, Charles, pV = nRT): BẮT BUỘC đổi °C sang K trước khi tính!"
  },
  {
    id: 3,
    tag: "Thẻ 3 / 9 · Nội năng",
    title: "Nội năng (U) = Tổng \"tài sản năng lượng\" bên trong",
    kid: "Mỗi hạt có 2 thứ: năng lượng CHẠY (động năng, phụ thuộc nhiệt độ) và năng lượng NẮM TAY NHAU (thế năng, phụ thuộc khoảng cách/thể tích). Cộng hết của tất cả các hạt lại ra Nội năng U.\nRiêng với MỘT LƯỢNG KHÍ LÍ TƯỞNG XÁC ĐỊNH (số mol không đổi): các hạt không nắm tay nhau nên nội năng CHỈ phụ thuộc nhiệt độ!",
    formula: "U = W_{\\text{đ, phân tử}} + W_{\\text{t, phân tử}}",
    remember: "Khi đá đang tan hay nước đang sôi: nhiệt độ ĐỨNG YÊN nhưng nội năng VẪN TĂNG (vì nhiệt dùng để gỡ tay các hạt → thế năng tăng)."
  },
  {
    id: 4,
    tag: "Thẻ 4 / 9 · Nhiệt lượng",
    title: "Nhiệt lượng (Q) là \"tiền chuyển khoản\", KHÔNG phải tiền trong ví",
    kid: "Nội năng giống tiền nằm sẵn trong ví. Còn Nhiệt lượng Q là số tiền ĐƯỢC CHUYỂN từ vật nóng sang vật lạnh. Nhiệt luôn tự chảy từ vật NÓNG HƠN sang vật LẠNH HƠN (bất kể vật nào to hay nhiều nội năng hơn). Khi hai vật bằng nhiệt độ → cân bằng nhiệt → KHÔNG truyền nhiệt nữa.",
    formula: "t_1 > t_2 \\Rightarrow \\text{Nhiệt truyền từ (1) sang (2)}",
    remember: "Cấm nói \"nhiệt lượng của vật tăng/giảm\"! Cái tăng/giảm của vật là NỘI NĂNG, không phải nhiệt lượng."
  },
  {
    id: 5,
    tag: "Thẻ 5 / 9 · Định luật I NĐLH",
    title: "ΔU = A + Q — Quy tắc chiếc ví tiền",
    kid: "Coi khối khí như cái ví tiền:\n• Được nhận nhiệt (Q > 0) hoặc bị ép vào (nhận công, A > 0) → tiền trong ví TĂNG (+).\n• Bị mất nhiệt (tỏa nhiệt, Q < 0) hoặc tự đi đẩy pit-tông (sinh công, A < 0) → tiền trong ví GIẢM (−).",
    formula: "\\Delta U = A + Q \\qquad (A_{\\text{nhận}} > 0,\\; A_{\\text{sinh}} < 0,\\; Q_{\\text{nhận}} > 0,\\; Q_{\\text{tỏa}} < 0)",
    remember: "Bình kín cứng (đẳng tích): không đẩy pit-tông → A = 0 → ΔU = Q."
  },
  {
    id: 6,
    tag: "Thẻ 6 / 9 · Ba công thức tính nhiệt",
    title: "Làm nóng · Làm tan · Làm bay hơi",
    kid: "Nấu ăn có 3 giai đoạn tính tiền nhiệt:\n1. Làm vật nóng lên: nặng bao nhiêu (m) × chất gì (c) × tăng mấy độ (Δt).\n2. Làm vật tan chảy ở đúng nhiệt độ nóng chảy: m × \"giá vé tan chảy\" λ.\n3. Làm nước hóa hơi ở nhiệt độ sôi: m × \"giá vé hóa hơi\" L.",
    formula: "Q = m c \\Delta t \\qquad Q = \\lambda m \\qquad Q = L m \\qquad H = \\frac{Q_{\\text{ích}}}{Q_{\\text{tp}}}",
    remember: "Đơn vị SI: c là J/(kg·K); λ và L là J/kg. Nhớ đổi gam → kg, phút → giây!"
  },
  {
    id: 7,
    tag: "Thẻ 7 / 9 · Bản đồ chuyển thể",
    title: "6 phép biến hình của vật chất",
    kid: "Đi lên (từ trật tự sang tự do) cần NẠP nhiệt: Rắn → Lỏng (Nóng chảy), Lỏng → Khí (Hóa hơi), Rắn → Khí (Thăng hoa, như đá khô/sáp thơm).\nĐi xuống (gọn gàng lại) thì TỎA nhiệt: Khí → Lỏng (Ngưng tụ, như tường đổ mồ hôi), Lỏng → Rắn (Đông đặc), Khí → Rắn (Ngưng kết, như sương muối).",
    formula: "\\text{Bay hơi: chỉ ở mặt thoáng, mọi } t \\quad|\\quad \\text{Sôi: cả trong lòng, ở } t_{\\text{sôi}}",
    remember: "Đừng nhầm NGƯNG TỤ (khí→lỏng) với NGƯNG KẾT (khí→rắn)!"
  },
  {
    id: 8,
    tag: "Thẻ 8 / 9 · Khí lí tưởng",
    title: "Bộ tứ quyền năng: Boyle · Charles · Trạng thái · Động năng",
    kid: "Hãy tưởng tượng một quả bóng bay chứa khí:\n• Bóp nhỏ (T giữ nguyên – Boyle): hạt chật chội, đập tường dữ dội → áp suất tăng (pV = hằng số).\n• Hơ nóng (p giữ nguyên – Charles): hạt chạy khỏe đẩy bóng phồng to (V/T = hằng số).\n• Bình cứng hơ nóng (V giữ nguyên): hạt đập tường mạnh hơn → áp suất tăng (p/T = hằng số).",
    formula: "\\frac{pV}{T} = \\text{const} \\quad|\\quad pV = nRT \\quad|\\quad p = \\frac{1}{3}\\mu m \\overline{v^2} \\quad|\\quad W_{\\text{đ}} = \\frac{3}{2}kT",
    remember: "Số phân tử N = (m/M)·N_A. Đồ thị đẳng áp V–T kéo dài đi qua gốc O(0,0); đồ thị V–t(°C) cắt trục ở −273 °C!"
  },
  {
    id: 9,
    tag: "Thẻ 9 / 9 · Từ trường & Lực từ (Đề 2)",
    title: "Nam châm, Ống dây & Lực từ",
    kid: "Hai nam châm đẩy hoặc hút nhau mà không cần chạm vào nhau nhờ vùng vô hình gọi là Từ trường. Một ỐNG DÂY có dòng điện chạy qua tạo ra từ trường Y HỆT một nam châm thẳng! Khi đặt đoạn dây có dòng điện vào từ trường, nó bị đẩy sang bên bởi Lực từ.",
    formula: "F = B I l \\sin\\alpha",
    remember: "Lực từ tỉ lệ thuận với I và l, và LUÔN VUÔNG GÓC với mặt phẳng chứa dây dẫn và đường cảm ứng từ B (KHÔNG nằm trong mặt phẳng đó!)."
  }
];

window.QUIZ_DATA.symbolDict = [
  { sym: "mol", name: "Mol", meaning: "Một \"tá khổng lồ\" dùng để đếm hạt tí hon. 1 mol = 6,02·10²³ hạt." },
  { sym: "N_A", name: "Số Avogadro", meaning: "Số hạt trong đúng 1 mol: 6,02·10²³ hạt/mol." },
  { sym: "M", name: "Khối lượng mol", meaning: "Cân nặng của 1 mol chất (g/mol). Ví dụ: không khí ≈ 29 g/mol, O₂ = 32 g/mol." },
  { sym: "R", name: "Hằng số khí lí tưởng", meaning: "Số cố định R = 8,31 J/(mol·K) dùng trong pV = nRT." },
  { sym: "k", name: "Hằng số Boltzmann", meaning: "Bằng R chia cho N_A (≈ 1,38·10⁻²³ J/K) — hiểu nôm na là \"R tính cho 1 hạt\"." },
  { sym: "μ", name: "Mật độ phân tử", meaning: "Có bao nhiêu hạt phân tử trong 1 mét khối (μ = N/V)." },
  { sym: "C", name: "Nhiệt dung (C hoa)", meaning: "Nhiệt cần cho CẢ VẬT nóng thêm 1 độ (đơn vị J/K hoặc J/°C). C = m·c." },
  { sym: "c", name: "Nhiệt dung riêng (c thường)", meaning: "Nhiệt cần cho ĐÚNG 1 KG chất đó nóng thêm 1 độ (đơn vị J/(kg·K))." },
  { sym: "λ", name: "Nhiệt nóng chảy riêng", meaning: "\"Giá vé\" nhiệt để làm tan hoàn toàn 1 kg chất rắn (J/kg)." },
  { sym: "L", name: "Nhiệt hóa hơi riêng", meaning: "\"Giá vé\" nhiệt để hóa hơi hoàn toàn 1 kg chất lỏng (J/kg)." },
  { sym: "bar / kPa", name: "Đơn vị áp suất", meaning: "1 bar = 10⁵ Pa; 1 kPa = 1000 Pa; áp suất khí quyển ≈ 1,013·10⁵ Pa ≈ 76 cmHg." },
  { sym: "cmHg", name: "Xentimét thủy ngân", meaning: "Đo áp suất bằng chiều cao cột thủy ngân (76 cmHg = 760 mmHg = 1 atm)." },
  { sym: "MJ", name: "Mêga-Jun", meaning: "1 MJ = 1 000 000 J = 10⁶ J. (Còn 1 kJ = 1000 J)." },
  { sym: "p₀, V₀, T₀", name: "Trạng thái ban đầu", meaning: "Ký hiệu có số 0 ở chân luôn có nghĩa là \"lúc mới bắt đầu\"." }
];

window.QUIZ_DATA.cheatTraps = [
  "Quên đổi °C sang Kelvin (T = t + 273) trong Boyle, Charles, pV = nRT.",
  "Nhầm tỉ lệ thuận với °C: thể tích V tỉ lệ thuận với T (Kelvin), KHÔNG tỉ lệ với t (°C).",
  "Đồ thị V–T (Kelvin) kéo dài đi qua O(0,0); nhưng đồ thị V–t (°C) cắt trục ở −273 °C.",
  "Nhầm quy ước dấu ΔU = A + Q: khí SINH công → A < 0; khí TỎA nhiệt → Q < 0.",
  "Nói \"nhiệt lượng của vật tăng/giảm\" → SAI! Nhiệt lượng chỉ là phần truyền đi, phải nói NỘI NĂNG.",
  "Tưởng vật có nội năng lớn hơn sẽ truyền nhiệt sang vật nội năng nhỏ hơn → SAI! Nhiệt đi từ NHIỆT ĐỘ cao sang thấp.",
  "Tưởng khi đang tan chảy hoặc đang sôi thì nội năng không đổi → SAI! Nhiệt độ không đổi nhưng NỘI NĂNG VẪN TĂNG.",
  "Nhầm Ngưng tụ (khí→lỏng) với Ngưng kết (khí→rắn, như sương muối) và Thăng hoa (rắn→khí, đá khô/sáp thơm).",
  "Nhầm Bay hơi (chỉ ở mặt thoáng, mọi nhiệt độ) với Sôi (cả trong lòng chất lỏng, ở nhiệt độ sôi).",
  "Nhầm nhiệt dung C (J/K, cả vật) với nhiệt dung riêng c (J/kg·K, cho 1 kg).",
  "Quên trừ khối lượng cốc cân hoặc quên trừ lượng đá tan tự nhiên do môi trường trong thí nghiệm đo λ.",
  "Quên đổi đơn vị: 1 lít = 1 dm³ = 10⁻³ m³; 1 cm² = 10⁻⁴ m²; 1 phút = 60 s; 1 kJ = 10³ J; 1 MJ = 10⁶ J.",
  "Đồ thị p–T của đẳng tích: đường nào DỐC HƠN thì thể tích NHỎ HƠN (vì p/T = nR/V).",
  "Chu trình trên đồ thị p–V: đi theo chiều kim đồng hồ → khí SINH công; ngược chiều kim đồng hồ → khí NHẬN công.",
  "Lực từ VUÔNG GÓC với mặt phẳng chứa dây dẫn và cảm ứng từ B (KHÔNG nằm trong mặt phẳng đó)."
];
