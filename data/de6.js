// Đề Tổng Hợp Số 6 — Quét toàn diện 100% khuôn đề của 5 đề Cuối kì 1 (28 câu chuẩn thang 2025)
(function () {
  var P1 = QH.p1, P2 = QH.p2, P3 = QH.p3, D = 6;

  function svgUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
  }

  // Đồ thị 1 (Phần II - Câu 2): Nung nóng & nóng chảy mẫu kim loại (32 -> 132 -> 232 °C, 0 -> 4 -> 8 -> 14 phút)
  var SVG_MELT = svgUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 268" width="440" height="268">' +
      '<rect width="440" height="268" fill="#FFFFFF"/>' +
      '<g stroke="#1F2937" stroke-width="2" fill="none">' +
        '<line x1="62" y1="220" x2="412" y2="220"/>' +
        '<polygon points="412,220 402,215 402,225" fill="#1F2937" stroke="none"/>' +
        '<line x1="62" y1="220" x2="62" y2="22"/>' +
        '<polygon points="62,22 57,32 67,32" fill="#1F2937" stroke="none"/>' +
      '</g>' +
      '<g stroke="#B45309" stroke-width="1.3" stroke-dasharray="5,4">' +
        '<line x1="62" y1="135" x2="142" y2="135"/>' +
        '<line x1="142" y1="135" x2="142" y2="220"/>' +
        '<line x1="62" y1="65" x2="222" y2="65"/>' +
        '<line x1="222" y1="65" x2="222" y2="220"/>' +
        '<line x1="322" y1="65" x2="322" y2="220"/>' +
      '</g>' +
      '<polyline points="62,205 222,65 322,65" fill="none" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="62" cy="205" r="4" fill="#0F766E"/>' +
      '<circle cx="142" cy="135" r="4" fill="#0F766E"/>' +
      '<circle cx="222" cy="65" r="4.5" fill="#0F766E"/>' +
      '<circle cx="322" cy="65" r="4.5" fill="#0F766E"/>' +
      '<g font-family="sans-serif" font-size="14" font-weight="700" fill="#1F2937">' +
        '<text x="12" y="32">t (°C)</text>' +
        '<text x="364" y="246">τ (phút)</text>' +
        '<text x="48" y="240">0</text>' +
        '<text x="137" y="240">4</text>' +
        '<text x="217" y="240">8</text>' +
        '<text x="313" y="240">14</text>' +
        '<text x="34" y="210">32</text>' +
        '<text x="26" y="140">132</text>' +
        '<text x="26" y="70">232</text>' +
        '<text x="122" y="124" fill="#0F766E">A</text>' +
        '<text x="216" y="52" fill="#0F766E">B</text>' +
        '<text x="316" y="52" fill="#0F766E">C</text>' +
      '</g>' +
    '</svg>'
  );

  // Đồ thị 2 (Phần II - Câu 4): Chu trình khép kín xuôi chiều kim đồng hồ (1)->(2)->(3)->(4)->(1)
  var SVG_CYCLE = svgUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 265" width="420" height="265">' +
      '<rect width="420" height="265" fill="#FFFFFF"/>' +
      '<g stroke="#1F2937" stroke-width="2" fill="none">' +
        '<line x1="64" y1="224" x2="386" y2="224"/>' +
        '<polygon points="386,224 376,219 376,229" fill="#1F2937" stroke="none"/>' +
        '<line x1="64" y1="224" x2="64" y2="22"/>' +
        '<polygon points="64,22 59,32 69,32" fill="#1F2937" stroke="none"/>' +
      '</g>' +
      '<g stroke="#B45309" stroke-width="1.3" stroke-dasharray="5,4">' +
        '<line x1="64" y1="68" x2="144" y2="68"/>' +
        '<line x1="64" y1="168" x2="144" y2="168"/>' +
        '<line x1="144" y1="168" x2="144" y2="224"/>' +
        '<line x1="314" y1="168" x2="314" y2="224"/>' +
      '</g>' +
      '<rect x="144" y="68" width="170" height="100" fill="#E6F4F1" fill-opacity="0.45" stroke="#0F766E" stroke-width="3"/>' +
      '<g fill="#0F766E">' +
        '<polygon points="144,110 138,122 150,122"/>' +
        '<polygon points="236,68 224,62 224,74"/>' +
        '<polygon points="314,126 308,114 320,114"/>' +
        '<polygon points="222,168 234,162 234,174"/>' +
      '</g>' +
      '<g font-family="sans-serif" font-size="14" font-weight="700" fill="#1F2937">' +
        '<text x="34" y="34">p</text>' +
        '<text x="372" y="246">V</text>' +
        '<text x="48" y="240">O</text>' +
        '<text x="32" y="73">3p₀</text>' +
        '<text x="38" y="173">p₀</text>' +
        '<text x="136" y="244">V₀</text>' +
        '<text x="302" y="244">2V₀</text>' +
        '<text x="116" y="186" fill="#0F766E">(1)</text>' +
        '<text x="116" y="60" fill="#0F766E">(2)</text>' +
        '<text x="320" y="60" fill="#0F766E">(3)</text>' +
        '<text x="320" y="186" fill="#0F766E">(4)</text>' +
      '</g>' +
    '</svg>'
  );

  window.QUIZ_DATA.exams[6] = {
    id: 6,
    title: "Đề 6 · Tổng Hợp Quét Toàn Diện 5 Đề",
    subtitle: "28 câu mới · Mô phỏng đủ 100% khuôn đề Cuối kì 1",
    constants: "Cho biết: π = 3,14; T(K) = t(°C) + 273; R = 8,31 J·mol⁻¹·K⁻¹; Nₐ = 6,02·10²³ hạt/mol.",
    questions: [
      // ===== PHẦN I (18 câu) =====
      P1(D, 1, "cau-tao-chat",
        "Đặt viên băng phiến (long não) rắn trong tủ quần áo, sau một thời gian viên băng phiến nhỏ dần và mất hẳn mà không hề chảy thành nước. Đây là hiện tượng",
        ["sự nóng chảy.", "sự thăng hoa.", "sự ngưng kết.", "sự bay hơi."],
        1,
        "Cục rắn biến thẳng thành mùi khí bay đi mà không qua thể lỏng = sự thăng hoa (y hệt đá khô và sáp thơm)!",
        "Đừng nhầm với bay hơi (lỏng → khí) hay ngưng kết (khí → rắn).",
        { kid_extra: "Mẹo 3 ví dụ thăng hoa hay ra thi nhất: đá khô (CO₂ rắn), sáp thơm, băng phiến." }),
      P1(D, 2, "cau-tao-chat",
        "Theo mô hình động học phân tử, khi khoảng cách trung bình giữa các phân tử giảm xuống (chất chuyển từ khí sang lỏng rồi sang rắn) thì lực liên kết giữa chúng",
        ["mạnh lên.", "yếu đi.", "không thay đổi.", "giảm về 0."],
        0,
        "Các bạn nhỏ đứng càng sát gần nhau thì càng nắm tay nhau chặt hơn → lực liên kết mạnh lên!",
        "Xa → yếu; Gần → mạnh.",
        { kid_extra: "Vì vậy chất rắn (hạt ở sát nhau) có lực liên kết mạnh nhất, chất khí (hạt xa nhau) yếu nhất." }),
      P1(D, 3, "cau-tao-chat",
        "Số phân tử chứa trong $16\\text{ g}$ khí Oxygen ($\\text{O}_2$, có khối lượng mol $M = 32\\text{ g/mol}$) xấp xỉ bằng",
        ["$6,02\\cdot 10^{23}$ phân tử.", "$1,204\\cdot 10^{24}$ phân tử.", "$3,01\\cdot 10^{23}$ phân tử.", "$1,505\\cdot 10^{23}$ phân tử."],
        2,
        "Một mol $\\text{O}_2$ nặng $32\\text{ g}$, ta có $16\\text{ g}$ tức là đúng một nửa mol ($0,5\\text{ mol}$) → lấy nửa số Avogadro là $3,01\\cdot 10^{23}$ hạt!",
        "Nhớ công thức $N = \\frac{m}{M}N_A$, đừng đảo ngược thành $M/m$!",
        { formula: "N = \\frac{m}{M}N_A = \\frac{16}{32}\\cdot 6,02\\cdot 10^{23} = 3,01\\cdot 10^{23}", kid_extra: "n = 16 / 32 = 0,5 mol; nhân 6,02·10²³ ra 3,01·10²³." }),
      P1(D, 4, "noi-nang",
        "Cho vật (A) ở $70\\text{ }°\\text{C}$ tiếp xúc với vật (B) ở $30\\text{ }°\\text{C}$ trong một bình cách nhiệt. Phát biểu nào sau đây là **sai**?",
        ["Nhiệt năng tự truyền từ vật (A) sang vật (B).", "Khi đạt cân bằng nhiệt, nhiệt độ chung nằm trong khoảng từ $30\\text{ }°\\text{C}$ đến $70\\text{ }°\\text{C}$.", "Khi đạt cân bằng nhiệt thì không còn nhiệt lượng trao đổi giữa hai vật.", "Vật (A) chắc chắn có nội năng lớn hơn vật (B)."],
        3,
        "Nhiệt chỉ đi từ nơi NÓNG hơn sang nơi LẠNH hơn — không liên quan đến chuyện ai \"giàu nội năng\" hơn! Một giọt nước $70\\text{ }°\\text{C}$ có ít nội năng hơn hẳn một chậu nước $30\\text{ }°\\text{C}$!",
        "Hỏi phát biểu SAI! Đừng bao giờ suy ra \"nhiệt độ cao hơn ⇒ nội năng lớn hơn\" khi chưa biết khối lượng và chất.",
        { kid_extra: "Nội năng phụ thuộc cả khối lượng, bản chất và nhiệt độ; còn chiều truyền nhiệt CHỈ phụ thuộc nhiệt độ." }),
      P1(D, 5, "noi-nang",
        "Một khối khí nhận nhiệt lượng $50\\text{ J}$ và giãn nở thực hiện công $20\\text{ J}$. Độ biến thiên nội năng của khối khí là",
        ["giảm $30\\text{ J}$.", "tăng $30\\text{ J}$.", "tăng $70\\text{ J}$.", "giảm $70\\text{ J}$."],
        1,
        "Ví tiền nhận vào $+50$ đồng ($Q = +50\\text{ J}$), phải chi ra $20$ đồng để đẩy pit-tông ($A = -20\\text{ J}$) → trong ví tăng thêm $+30$ đồng!",
        "Khí giãn nở thực hiện công → $A = -20\\text{ J}$ (dấu âm), đừng cộng thành $50 + 20 = 70\\text{ J}$!",
        { formula: "\\Delta U = A + Q = -20 + 50 = +30\\text{ J}", kid_extra: "Nhận nhiệt (+50) trừ phần sinh công (−20) = +30 J." }),
      P1(D, 6, "noi-nang",
        "Khi dùng bơm tay bơm xe đạp thật nhanh, ta thấy đầu ống bơm nóng lên rõ rệt. Giải thích nào sau đây đúng?",
        ["Không khí trong ống bị nén nhanh nhận công nên nội năng tăng lên.", "Ống bơm hấp thụ nhiệt lượng từ không khí bên ngoài.", "Số phân tử khí tăng lên làm thế năng phân tử giảm.", "Nhiệt lượng tự chảy từ không khí lạnh vào đầu bơm."],
        0,
        "Đẩy bơm thật nhanh là đang **thực hiện công** nén khí; khí không kịp tỏa nhiệt ra ngoài nên toàn bộ công đó làm các hạt chạy nhanh hơn (nóng lên)!",
        "Đây là làm tăng nội năng bằng THỰC HIỆN CÔNG, không phải truyền nhiệt.",
        { kid_extra: "Giống như xoa hai tay vào nhau thấy ấm — đều là chuyển công cơ học thành nội năng." }),
      P1(D, 7, "nhiet-luong",
        "Trong hệ đơn vị SI, đơn vị của **nhiệt dung $C$** của một vật và **nhiệt dung riêng $c$** của chất làm vật lần lượt là",
        ["$\\text{J/kg}$ và $\\text{J/(kg}\\cdot\\text{K)}$.", "$\\text{J/(kg}\\cdot\\text{K)}$ và $\\text{J/K}$.", "$\\text{J/K}$ và $\\text{J/(kg}\\cdot\\text{K)}$.", "$\\text{J/K}$ và $\\text{J/kg}$."],
        2,
        "Nhiệt dung $C$ tính cho CẢ VẬT tăng 1 K → $\\text{J/K}$. Nhiệt dung RIÊNG $c$ tính cho ĐÚNG 1 KG tăng 1 K → $\\text{J/(kg}\\cdot\\text{K)}$!",
        "Cẩn thận thứ tự \"lần lượt\": $C$ trước ($\\text{J/K}$), $c$ sau ($\\text{J/(kg}\\cdot\\text{K)}$).",
        { formula: "C = \\frac{Q}{\\Delta T}\\;(\\text{J/K}) \\qquad c = \\frac{Q}{m\\Delta T}\\;(\\text{J/(kg}\\cdot\\text{K)})", kid_extra: "Hễ thấy chữ \"riêng\" là phải chia cho kg!" }),
      P1(D, 8, "nhiet-luong",
        "Truyền cùng một nhiệt lượng $Q$ cho hai vật rắn kết tinh làm từ hai chất khác nhau khi cả hai đang trong quá trình nóng chảy (bỏ qua hao phí và giãn nở). Phát biểu nào sau đây đúng?",
        ["Vật có nhiệt độ nóng chảy thấp hơn luôn tăng nội năng nhiều hơn.", "Nhiệt độ của cả hai vật đều tăng đều.", "Nội năng của cả hai vật đều không đổi.", "Nhiệt độ của cả hai vật đều không đổi và độ tăng nội năng của chúng bằng nhau."],
        3,
        "Đang nóng chảy nên nhiệt độ cả hai đều ĐỨNG YÊN; cả hai cùng nhận đúng một số tiền nhiệt $Q$ (không sinh công) nên nội năng tăng thêm đều đúng bằng $Q$!",
        "Đừng nhầm \"nhiệt độ không đổi\" với \"nội năng không đổi\"!",
        { formula: "\\Delta t = 0,\\quad \\Delta U_1 = \\Delta U_2 = Q", kid_extra: "Cả hai cùng được nạp lượng nhiệt Q như nhau nên độ tăng nội năng bằng nhau." }),
      P1(D, 9, "nhiet-luong",
        "Biết nhiệt hóa hơi riêng của nước ở $100\\text{ }°\\text{C}$ là $L = 2,3\\cdot 10^6\\text{ J/kg}$. Nhiệt lượng cần cung cấp để $2\\text{ kg}$ nước đang sôi ở $100\\text{ }°\\text{C}$ hóa hơi hoàn toàn là",
        ["$1,15\\text{ MJ}$.", "$4,6\\text{ MJ}$.", "$2,3\\text{ MJ}$.", "$4,6\\text{ kJ}$."],
        1,
        "Mỗi 1 kg nước sôi bay hơi tốn $2,3\\text{ MJ}$, vậy 2 kg tốn gấp đôi: $2 \\times 2,3 = 4,6\\text{ MJ}$!",
        "Cẩn thận đơn vị $10^6\\text{ J} = 1\\text{ MJ}$ (chứ không phải kJ).",
        { formula: "Q = mL = 2 \\cdot 2,3\\cdot 10^6 = 4,6\\cdot 10^6\\text{ J} = 4,6\\text{ MJ}", kid_extra: "Mua 2 kg, mỗi kg giá 2,3 triệu Jun → hết 4,6 triệu Jun = 4,6 MJ." }),
      P1(D, 10, "nhiet-luong",
        "Hai vật rắn X và Y có khối lượng $m_X = 2m_Y$. Khi truyền cho hai vật cùng một nhiệt lượng $Q$ (không chuyển thể, không tỏa nhiệt), độ tăng nhiệt độ của chúng bằng nhau. So sánh nhiệt dung riêng $c_X$ và $c_Y$:",
        ["$c_X = 0,5\\,c_Y$.", "$c_X = 2\\,c_Y$.", "$c_X = c_Y$.", "$c_X = 4\\,c_Y$."],
        0,
        "Cùng ăn 1 lượng nhiệt, cùng nóng thêm bằng nhau → tích $m\\cdot c$ của hai vật phải bằng nhau. Vật X nặng gấp đôi thì nhiệt dung riêng mỗi kg chỉ bằng một nửa ($0,5\\,c_Y$)!",
        "Khối lượng càng lớn thì nhiệt dung riêng càng nhỏ để giữ tích $m\\cdot c$ bằng nhau.",
        { formula: "m_X c_X = m_Y c_Y \\Rightarrow 2 m_Y c_X = m_Y c_Y \\Rightarrow c_X = 0,5 c_Y", kid_extra: "Thay số cho dễ thấy: 2 kg × 500 = 1 kg × 1000 → c_X bằng một nửa c_Y." }),
      P1(D, 11, "khi-li-tuong",
        "Đại lượng nào sau đây **không phải** là thông số trạng thái của một lượng khí lí tưởng xác định?",
        ["Áp suất khí $p$.", "Thể tích khí $V$.", "Nhiệt độ tuyệt đối $T$.", "Khối lượng khí $m$."],
        3,
        "\"Chứng minh thư\" trạng thái của khối khí xác định chỉ có 3 món $(p, V, T)$; khối lượng $m$ đã cố định sẵn rồi!",
        "Bộ 3 thông số trạng thái luôn là $(p, V, T)$.",
        { kid_extra: "Khối lượng chỉ thay đổi khi ta bơm thêm hoặc rút bớt khí ra khỏi bình." }),
      P1(D, 12, "khi-li-tuong",
        "Nén đẳng nhiệt một khối khí lí tưởng xác định để thể tích của nó giảm đi $3$ lần thì áp suất của khối khí sẽ",
        ["giảm đi $3$ lần.", "không thay đổi.", "tăng lên $3$ lần.", "tăng lên $9$ lần."],
        2,
        "Định luật Boyle: giữ nguyên nhiệt độ mà ép thể tích nhỏ đi 3 lần thì các hạt chật gấp 3 lần → đập tường mạnh gấp 3 lần (áp suất tăng 3 lần)!",
        "Tỉ lệ nghịch bậc nhất (không có bình phương thành 9 lần).",
        { formula: "p_1 V_1 = p_2 V_2 \\Rightarrow V_2 = \\frac{V_1}{3} \\Rightarrow p_2 = 3 p_1", kid_extra: "Tích p × V luôn giữ nguyên: V chia 3 thì p nhân 3." }),
      P1(D, 13, "khi-li-tuong",
        "Đường biểu diễn quá trình đẳng áp của một lượng khí lí tưởng xác định trong hệ trục tọa độ $(V, t)$ với $t$ đo bằng độ Celsius ($°\\text{C}$) là",
        ["đường thẳng đi qua gốc tọa độ $O(0,0)$.", "đường thẳng kéo dài cắt trục $Ot$ tại điểm $-273\\text{ }°\\text{C}$.", "đường cong hyperbol.", "đường thẳng song song với trục $Ot$."],
        1,
        "Cẩn thận trục hoành là độ C ($t$ thường)! Ở $0\\text{ }°\\text{C}$ khí vẫn còn thể tích lớn, kéo dài về phía âm tận $-273\\text{ }°\\text{C}$ (tức $0\\text{ K}$) đường mới chạm trục hoành!",
        "Chỉ đồ thị $V - T$ (Kelvin, chữ $T$ hoa) mới kéo dài đi qua gốc $O(0,0)$!",
        { formula: "V = 0 \\Leftrightarrow T = 0\\text{ K} \\Leftrightarrow t = -273\\text{ }°\\text{C}", kid_extra: "Nhìn chữ thường t (°C) → cắt −273 °C; nhìn chữ hoa T (K) → qua O(0,0)." }),
      P1(D, 14, "khi-li-tuong",
        "Một bình kín chứa khí lí tưởng ở nhiệt độ $27\\text{ }°\\text{C}$ và áp suất $1,5\\text{ atm}$. Nung nóng đẳng tích khối khí lên $127\\text{ }°\\text{C}$ thì áp suất mới bằng",
        ["$2,0\\text{ atm}$.", "$7,1\\text{ atm}$.", "$1,125\\text{ atm}$.", "$3,0\\text{ atm}$."],
        0,
        "Đổi sang Kelvin trước: từ $300\\text{ K}$ lên $400\\text{ K}$ (tăng $4/3$ lần) → áp suất đẳng tích cũng tăng $4/3$ lần: $1,5 \\times 4/3 = 2,0\\text{ atm}$!",
        "Đừng lấy $1,5 \\times 127/27 = 7,1\\text{ atm}$ — bẫy quên đổi °C sang K!",
        { formula: "\\frac{p_2}{p_1} = \\frac{T_2}{T_1} = \\frac{400}{300} \\Rightarrow p_2 = 1,5\\cdot\\frac{4}{3} = 2,0\\text{ atm}", kid_extra: "27 + 273 = 300 K; 127 + 273 = 400 K." }),
      P1(D, 15, "khi-li-tuong",
        "Khi làm lạnh **đẳng áp** một khối khí lí tưởng xác định thì khối lượng riêng và nội năng của khối khí thay đổi như thế nào?",
        ["Khối lượng riêng giảm, nội năng giảm.", "Khối lượng riêng không đổi, nội năng giảm.", "Khối lượng riêng tăng, nội năng tăng.", "Khối lượng riêng tăng, nội năng giảm."],
        3,
        "Làm lạnh đẳng áp ($T$ giảm) → khí co nhỏ lại ($V$ giảm) nên cùng khối lượng $m$ mà chỗ nhỏ hơn → khí đặc hơn (khối lượng riêng $\\rho = m/V$ tăng); đồng thời lạnh đi nên nội năng giảm!",
        "Phân biệt với làm lạnh ĐẲNG TÍCH (khối lượng riêng không đổi).",
        { formula: "T\\downarrow \\Rightarrow V\\downarrow \\Rightarrow \\rho = \\frac{m}{V}\\uparrow,\\quad U\\downarrow", kid_extra: "Lạnh thì co lại (đặc hơn → ρ tăng) và hạt chạy chậm lại (U giảm)." }),
      P1(D, 16, "dong-hoc-khi",
        "Nếu tăng nhiệt độ tuyệt đối của một khối khí lí tưởng lên $2$ lần thì động năng tịnh tiến trung bình của mỗi phân tử khí sẽ",
        ["tăng lên $4$ lần.", "tăng lên $2$ lần.", "tăng lên $\\sqrt{2}$ lần.", "không thay đổi."],
        1,
        "Từ $W_{\\text{đ}} = \\frac{3}{2}kT$: động năng trung bình tỉ lệ thuận bậc nhất với nhiệt độ tuyệt đối $T$ → $T$ gấp đôi thì $W_{\\text{đ}}$ gấp đôi!",
        "Không phải bình phương $T$ (loại 4 lần) và không phải căn bậc hai (căn bậc hai là của tốc độ $v$, không phải động năng!).",
        { formula: "W_{\\text{đ}} = \\frac{3}{2}kT", kid_extra: "T tăng 2 lần → động năng tăng 2 lần, còn tốc độ chỉ tăng √2 lần." }),
      P1(D, 17, "dong-hoc-khi",
        "Khi nung nóng đẳng tích một lượng khí lí tưởng trong bình kín, phát biểu nào sau đây là **sai**?",
        ["Áp suất khí tăng tỉ lệ thuận với nhiệt độ tuyệt đối.", "Động năng trung bình của phân tử khí tăng lên.", "Mật độ phân tử khí tăng tỉ lệ thuận với nhiệt độ tuyệt đối.", "Tần suất và lực va chạm của phân tử lên thành bình tăng lên."],
        2,
        "Bình kín (số hạt $N$ giữ nguyên) và bình cứng đẳng tích (thể tích $V$ giữ nguyên) → mật độ phân tử $\\mu = N/V$ KHÔNG ĐỔI!",
        "Hỏi phát biểu SAI! Đừng bị lừa bởi chữ \"nung nóng\" — bình cứng thì mật độ hạt đứng yên.",
        { formula: "\\mu = \\frac{N}{V} = \\text{const}", kid_extra: "Đẳng tích là V không đổi, bình kín là N không đổi → N/V không thể tăng." }),
      P1(D, 18, "tu-truong",
        "Đặt một đoạn dây dẫn thẳng mang dòng điện không đổi $I$ trong từ trường đều có cảm ứng từ $\\vec{B}$. Lực từ tác dụng lên đoạn dây luôn",
        ["vuông góc với mặt phẳng chứa đoạn dây dẫn và cảm ứng từ $\\vec{B}$.", "nằm trong mặt phẳng chứa đoạn dây dẫn và cảm ứng từ $\\vec{B}$.", "cùng chiều với dòng điện chạy trong dây dẫn.", "tỉ lệ nghịch với chiều dài đoạn dây."],
        0,
        "Lực từ giống như cú đẩy ngang vuông góc bật ra khỏi mặt phẳng chứa dây dẫn và đường sức từ $\\vec{B}$!",
        "Bẫy Đề 2 I.5: lực từ KHÔNG nằm trong mặt phẳng chứa dây và $\\vec{B}$, mà VUÔNG GÓC với mặt phẳng đó.",
        { formula: "F = B I l \\sin\\alpha,\\quad \\vec{F} \\perp \\text{mp}(I, \\vec{B})", kid_extra: "Lực từ tỉ lệ thuận với I và l, và luôn vuông góc với cả dây lẫn B." }),

      // ===== PHẦN II (4 câu Đúng/Sai) =====
      P2(D, 1, "nhiet-luong",
        "Một nhóm học sinh làm thí nghiệm đo nhiệt nóng chảy riêng của nước đá bằng dây điện trở có công suất $P = 20\\text{ W}$ và cân điện tử. Khối lượng chiếc cốc hứng rỗng là $10\\text{ g}$. Giả sử toàn bộ công suất nguồn truyền cho nước đá và lượng nước đá tan do nhận nhiệt từ môi trường trong mỗi phút là như nhau ở cả hai bước:\n- **Bước 1:** Chưa bật nguồn điện, sau $4\\text{ phút}$ nước đá tan chảy xuống cốc, số chỉ hiện trên cân là $13\\text{ g}$.\n- **Bước 2:** Bật nguồn điện, sau $4\\text{ phút}$ tiếp theo, số chỉ hiện trên cân là $31\\text{ g}$ **(tính tổng từ đầu thí nghiệm)**.",
        [
          "Trong $4\\text{ phút}$ đầu tiên, khối lượng nước đá tan do nhận nhiệt từ môi trường là $3\\text{ g}$.",
          "Trong $4\\text{ phút}$ bật nguồn điện, khối lượng nước đá đã tan thêm là $31\\text{ g}$.",
          "Nếu không trừ lượng nước đá tan tự nhiên do môi trường thì giá trị $\\lambda$ tính ra sẽ nhỏ hơn giá trị thực tế.",
          "Nhiệt nóng chảy riêng của nước đá đo được trong thí nghiệm này là $320\\text{ kJ/kg}$."
        ],
        [true, false, true, true],
        [
          "Số chỉ $13\\text{ g}$ gồm cả cốc rỗng $10\\text{ g}$ → đá tự tan do phòng là $13 - 10 = 3\\text{ g}$.",
          "$31\\text{ g}$ là tổng từ đầu (gồm cả cốc và nước bước 1); lượng tan thêm ở bước 2 chỉ là $31 - 13 = 18\\text{ g}$.",
          "Không trừ đá tự tan thì mẫu số $m$ lớn hơn thật → phân số $\\lambda = Q/m$ ra nhỏ hơn thật.",
          "Riêng dây điện làm tan $18 - 3 = 15\\text{ g} = 0,015\\text{ kg}$ trong $240\\text{ s}$ → $\\lambda = \\dfrac{20\\cdot 240}{0,015} = 320\\,000\\text{ J/kg} = 320\\text{ kJ/kg}$."
        ],
        "Cứ nhớ trừ 2 lớp: (1) trừ cái cốc 10 g để tìm đá tự tan 4 phút đầu ($13 - 10 = 3\\text{ g}$); (2) bước 2 chảy thêm $31 - 13 = 18\\text{ g}$, trừ tiếp $3\\text{ g}$ tự tan → dây điện làm tan đúng $15\\text{ g}$!",
        {
          kid_extra: "Phân biệt với Đề 1 II.1: câu này có ghi rõ \"(tính tổng từ đầu thí nghiệm)\" nên $31\\text{ g}$ là số cộng dồn cả cốc lẫn bước 1!",
          formula: "\\lambda = \\frac{P t}{m_{\\text{điện}}} = \\frac{20 \\cdot 240}{0,015} = 320\\text{ kJ/kg}",
          trap: "Đừng quên trừ cốc $10\\text{ g}$ và trừ lượng đá tự tan $3\\text{ g}$ ở bước 2!"
        }),
      P2(D, 2, "nhiet-luong",
        "Đồ thị hình bên biểu diễn sự biến thiên nhiệt độ $t\\text{ }(°\\text{C})$ theo thời gian $\\tau\\text{ (phút)}$ khi nung nóng một mẫu kim loại khối lượng $0,5\\text{ kg}$ bằng nguồn nhiệt có công suất không đổi. Biết nhiệt dung riêng của kim loại ở thể rắn là $c = 250\\text{ J/(kg}\\cdot\\text{K)}$, bỏ qua sự nở vì nhiệt và hao phí nhiệt.",
        [
          "Nhiệt độ nóng chảy của mẫu kim loại này là $232\\text{ }°\\text{C}$.",
          "Trong $4\\text{ phút}$ đầu nung nóng, nội năng của mẫu kim loại tăng thêm $12\\,500\\text{ J}$.",
          "Tại điểm B trên đồ thị, mẫu kim loại đã chuyển hoàn toàn sang thể lỏng.",
          "Trong suốt quá trình chuyển từ B sang C, nhiệt độ không đổi nên nội năng của mẫu kim loại không thay đổi."
        ],
        [true, true, false, false],
        [
          "Đoạn nằm ngang BC ứng với mức $232\\text{ }°\\text{C}$ chính là nhiệt độ nóng chảy của kim loại.",
          "Sau 4 phút, nhiệt độ tăng từ $32$ lên $132\\text{ }°\\text{C}$ ($\\Delta t = 100\\text{ }°\\text{C}$); bỏ qua nở nhiệt ($A=0$) → $\\Delta U = Q = 0,5\\cdot 250\\cdot 100 = 12\\,500\\text{ J}$.",
          "Tại B kim loại mới BẮT ĐẦU nóng chảy nên vẫn ở thể rắn (tới điểm C mới chảy lỏng hoàn toàn).",
          "Đoạn BC đang nóng chảy, nhiệt độ đứng yên nhưng mẫu vẫn liên tục nhận nhiệt để phá liên kết rắn → nội năng VẪN TĂNG!"
        ],
        "Đoạn dốc lên OB là lúc kim loại rắn nóng dần từ 32 °C lên 232 °C (mỗi 4 phút tăng 100 độ). Chạm tới đỉnh B nó mới bắt đầu tan chảy sang C — trong lúc tan nhiệt độ đứng yên nhưng nội năng vẫn tăng đều!",
        {
          image: SVG_MELT,
          kid_extra: "Cặp bẫy siêu quen của đồ thị nóng chảy: tại B vẫn còn RẮN (mới bắt đầu tan), và trên BC nội năng VẪN TĂNG.",
          formula: "\\Delta U = Q = m c \\Delta t = 0,5\\cdot 250\\cdot 100 = 12\\,500\\text{ J}",
          trap: "Nhìn kỹ: $32\\text{ }°\\text{C}$ là nhiệt độ ban đầu, KHÔNG phải nhiệt độ nóng chảy!"
        }),
      P2(D, 3, "khi-li-tuong",
        "Một nhóm học sinh khảo sát mối liên hệ giữa thể tích $V$ và nhiệt độ $t$ của một lượng khí lí tưởng xác định khi giữ áp suất không đổi ở $p = 1,0\\cdot 10^5\\text{ Pa}$. Kết quả đo ghi lại trong bảng dưới đây:",
        [
          "Từ bảng số liệu, ta kết luận thể tích $V\\text{ (ml)}$ tỉ lệ thuận với nhiệt độ $t\\text{ }(°\\text{C})$.",
          "Với kết quả thu được ở bảng trên, công thức liên hệ giữa thể tích theo nhiệt độ tuyệt đối là $V = 0,20\\,T$ ($V$ đo bằng ml, $T$ đo bằng K).",
          "Đồ thị biểu diễn sự phụ thuộc của $V$ vào $t\\text{ }(°\\text{C})$ trong hệ tọa độ $(VOt)$ là đường thẳng đi qua gốc tọa độ $O(0,0)$.",
          "Nếu thực hiện thí nghiệm với cùng lượng khí đó ở áp suất lớn hơn ($p' > p$) thì đồ thị $V - T$ sẽ có độ dốc nhỏ hơn."
        ],
        [false, true, false, true],
        [
          "Thử chia: $60/27 \\approx 2,22 \\neq 72/87 \\approx 0,83$ → $V$ không tỉ lệ thuận với °C.",
          "Đổi sang K: $60/300 = 64/320 = 68/340 = 72/360 = 0,20$ → đúng $V = 0,20\\,T$!",
          "Hệ $(VOt)$ vẽ theo °C nên đường thẳng kéo dài cắt trục $Ot$ ở $-273\\text{ }°\\text{C}$, KHÔNG qua gốc $O(0,0)$.",
          "Độ dốc là $V/T = nR/p$: áp suất $p$ càng lớn thì thương $nR/p$ càng nhỏ → đường đồ thị thoải hơn (độ dốc nhỏ hơn)."
        ],
        "Chia $V$ cho °C thì lệch tùm lum, nhưng cộng 273 đổi sang Kelvin thì mọi dòng đều ra đúng 0,20! Đó chính là định luật Charles.",
        {
          table: {
            headers: ["Lần đo", "Nhiệt độ t (°C)", "Thể tích V (ml)"],
            rows: [
              ["1", "27", "60"],
              ["2", "47", "64"],
              ["3", "67", "68"],
              ["4", "87", "72"]
            ]
          },
          kid_extra: "Khi áp suất ngoài lớn hơn, khí bị đè gọn nhỏ lại nên cùng nhiệt độ thì thể tích nhỏ hơn → đường đồ thị nằm thấp hơn và thoải hơn.",
          formula: "\\frac{V}{T} = \\frac{nR}{p} = 0,20\\text{ ml/K}",
          trap: "Đừng mắc bẫy 2 câu kinh điển: $V$ tỉ lệ với K (không với °C), và hệ $(VOt)$ không qua gốc $O(0,0)$!"
        }),
      P2(D, 4, "khi-li-tuong",
        "Một lượng khí lí tưởng xác định thực hiện chu trình khép kín $(1) \\to (2) \\to (3) \\to (4) \\to (1)$ biểu diễn trên hệ tọa độ $(p, V)$ như hình vẽ.",
        [
          "Trong quá trình $(1) \\to (2)$, khối khí nhận nhiệt lượng và không thực hiện công.",
          "Nhiệt độ tuyệt đối và động năng tịnh tiến trung bình của các phân tử khí lớn nhất tại trạng thái $(3)$.",
          "Trong quá trình $(2) \\to (3)$, khối khí thực hiện công có độ lớn $3p_0 V_0$ và nội năng của khí tăng.",
          "Sau một chu trình khép kín, khối khí đã nhận công có độ lớn bằng $2p_0 V_0$."
        ],
        [true, true, true, false],
        [
          "Đoạn $(1)\\to(2)$ thẳng đứng (đẳng tích $V_0$ nên $A = 0$), áp suất tăng từ $p_0$ lên $3p_0$ → khí nóng lên → nhận nhiệt.",
          "$T \\propto p\\cdot V$; tại góc trên-phải $(3)$ có $p\\cdot V = 3p_0\\cdot 2V_0 = 6p_0 V_0$ lớn nhất → $T$ và động năng lớn nhất.",
          "Đoạn $(2)\\to(3)$ đẳng áp ở $3p_0$, khí giãn từ $V_0$ lên $2V_0$ → sinh công $|A| = 3p_0(2V_0 - V_0) = 3p_0 V_0$ và $T$ tăng nên nội năng tăng.",
          "Mũi tên chạy XUÔI CHIỀU KIM ĐỒNG HỒ → khí SINH công $2p_0 V_0$, không phải nhận công!"
        ],
        "Mẹo đọc nhanh chu trình hình chữ nhật trên đồ thị $p - V$: góc trên-phải $(3)$ luôn nóng nhất; mũi tên chạy XUÔI chiều kim đồng hồ thì khí SINH công (bằng diện tích hình chữ nhật), chạy NGƯỢC thì khí NHẬN công!",
        {
          image: SVG_CYCLE,
          kid_extra: "Cạnh trên (2)→(3) giãn nở ở áp suất cao $3p_0$ sinh công $3p_0 V_0$; cạnh dưới (4)→(1) nén ở áp suất thấp $p_0$ nhận công $p_0 V_0$ → tổng cộng khí SINH công ròng $3p_0 V_0 - p_0 V_0 = 2p_0 V_0$.",
          formula: "|A_{\\text{chu trình}}| = (3p_0 - p_0)(2V_0 - V_0) = 2p_0 V_0",
          trap: "Chú ý chiều mũi tên: xuôi kim đồng hồ = SINH công; ngược kim đồng hồ (như Đề 5 II.4) = NHẬN công!"
        }),

      // ===== PHẦN III (6 câu trả lời ngắn) =====
      P3(D, 1, "nhiet-luong",
        "Một ấm điện đun sôi $1,5\\text{ kg}$ nước từ $20\\text{ }°\\text{C}$ lên $100\\text{ }°\\text{C}$ trong thời gian $5\\text{ phút}$. Biết nhiệt dung riêng của nước là $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$ và hiệu suất của ấm là $80\\%$. Công suất của ấm điện bằng bao nhiêu Oát (W)?",
        2100, "W", "làm tròn đến chữ số hàng đơn vị", 0.01,
        "Tính tiền nhiệt cần để đun $1,5\\text{ kg}$ nước nóng thêm 80 độ. Vì ấm chỉ tận dụng được 80% điện nên chia cho 0,8 ra tổng tiền điện, rồi chia cho 300 giây!",
        [
          "Nhiệt lượng nước thu vào: $Q_{\\text{ích}} = m c \\Delta t = 1,5 \\cdot 4200 \\cdot (100 - 20) = 504\\,000\\text{ J}$.",
          "Đổi thời gian: $t = 5\\text{ phút} = 300\\text{ s}$; hiệu suất $H = 0,8$.",
          "Công suất ấm điện: $P = \\dfrac{Q_{\\text{ích}}}{H \\cdot t} = \\dfrac{504\\,000}{0,8 \\cdot 300} = 2100\\text{ W}$."
        ],
        {
          kid_extra: "504 000 J chia 0,8 = 630 000 J điện tiêu thụ trong 300 giây → mỗi giây tiêu 630 000 / 300 = 2100 W.",
          formula: "P = \\frac{m c \\Delta t}{H \\cdot t}",
          trap: "Nhớ đổi 5 phút = 300 giây và CHIA cho hiệu suất 0,8 (đừng nhân 0,8)!"
        }),
      P3(D, 2, "nhiet-luong",
        "Cung cấp nhiệt lượng $105\\text{ kJ}$ cho một khối nước đá khối lượng $0,25\\text{ kg}$ ở $0\\text{ }°\\text{C}$. Biết nhiệt nóng chảy riêng của nước đá là $\\lambda = 3,36\\cdot 10^5\\text{ J/kg}$, nhiệt dung riêng của nước là $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$, bỏ qua sự trao đổi nhiệt với môi trường. Nhiệt độ cuối cùng của nước bằng bao nhiêu $°\\text{C}$?",
        20, "°C", "làm tròn đến chữ số hàng đơn vị", 0.01,
        "Có 105 000 đồng tiền nhiệt: trả 84 000 đồng để làm cục đá tan hết thành nước 0 °C trước đã, còn thừa 21 000 đồng mới đem đun nước nóng lên 20 °C!",
        [
          "Đổi nhiệt lượng: $Q = 105\\text{ kJ} = 105\\,000\\text{ J}$.",
          "Nhiệt cần để làm tan hoàn toàn $0,25\\text{ kg}$ đá ở $0\\text{ }°\\text{C}$: $Q_1 = \\lambda m = 3,36\\cdot 10^5 \\cdot 0,25 = 84\\,000\\text{ J}$.",
          "Nhiệt còn dư để đun nóng nước: $Q_2 = 105\\,000 - 84\\,000 = 21\\,000\\text{ J}$.",
          "Nhiệt độ cuối của nước: $t = \\dfrac{Q_2}{m c} = \\dfrac{21\\,000}{0,25 \\cdot 4200} = 20\\text{ }°\\text{C}$."
        ],
        {
          kid_extra: "0,25 kg nước cần $0,25\\cdot 4200 = 1050\\text{ J}$ để nóng thêm 1 độ; có 21 000 J dư nên nóng thêm đúng $21\\,000 / 1050 = 20\\text{ }°\\text{C}$.",
          formula: "Q = \\lambda m + m c (t - 0)",
          trap: "Đừng quên đổi $105\\text{ kJ} = 105\\,000\\text{ J}$ và trừ nhiệt tan đá trước!"
        }),
      P3(D, 3, "nhiet-luong",
        "Muốn pha được $12\\text{ lít}$ nước ấm ở $45\\text{ }°\\text{C}$ (bỏ qua trao đổi nhiệt với môi trường và bình chứa, coi khối lượng riêng của nước không đổi), cần đổ bao nhiêu lít nước sôi ở $100\\text{ }°\\text{C}$ vào nước lạnh ở $25\\text{ }°\\text{C}$?",
        3.2, "lít", "làm tròn đến chữ số hàng phần mười", 0.05,
        "Nước sôi $100\\text{ }°\\text{C}$ tụt xuống $45\\text{ }°\\text{C}$ nhả ra $55$ độ; nước lạnh $25\\text{ }°\\text{C}$ tăng lên $45\\text{ }°\\text{C}$ nhận vào $20$ độ. Cho nhiệt tỏa bằng nhiệt thu là tìm ra ngay số lít nước sôi!",
        [
          "Gọi $V_1$ (lít) là nước sôi $100\\text{ }°\\text{C}$, suy ra nước lạnh $25\\text{ }°\\text{C}$ là $12 - V_1$ (lít).",
          "Phương trình cân bằng nhiệt: $V_1(100 - 45) = (12 - V_1)(45 - 25)$.",
          "Giải: $55 V_1 = 240 - 20 V_1 \\Rightarrow 75 V_1 = 240 \\Rightarrow V_1 = 3,2\\text{ lít}$."
        ],
        {
          kid_extra: "Thử lại: $3,2 \\times 55 = 176$; nước lạnh $12 - 3,2 = 8,8\\text{ lít}$, $8,8 \\times 20 = 176$ → khớp hoàn toàn!",
          formula: "V_1(t_1 - t) = (V - V_1)(t - t_2)",
          trap: "Đề hỏi lượng nước sôi $100\\text{ }°\\text{C}$ (3,2 lít), đừng nhập nhầm lượng nước lạnh (8,8 lít)!"
        }),
      P3(D, 4, "khi-li-tuong",
        "Một lượng khí lí tưởng xác định chứa trong xilanh có pít-tông chuyển động không ma sát (áp suất khí không đổi). Ban đầu khí ở nhiệt độ $27\\text{ }°\\text{C}$ chiếm thể tích $6\\text{ lít}$. Hơ nóng khối khí sao cho thể tích tăng thêm $2\\text{ lít}$. Nhiệt độ của khối khí lúc sau bằng bao nhiêu $°\\text{C}$?",
        127, "°C", "làm tròn đến chữ số hàng đơn vị", 0.01,
        "Thể tích từ 6 lít tăng thêm 2 lít thành 8 lít (phồng gấp $8/6$ lần). Giữ áp suất không đổi (Charles) nên nhiệt độ Kelvin từ 300 K cũng tăng gấp $8/6$ lần lên 400 K → trừ 273 ra 127 °C!",
        [
          "Đổi sang Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$; thể tích lúc sau $V_2 = 6 + 2 = 8\\text{ lít}$.",
          "Định luật Charles (đẳng áp): $T_2 = T_1 \\cdot \\dfrac{V_2}{V_1} = 300 \\cdot \\dfrac{8}{6} = 400\\text{ K}$.",
          "Đổi sang °C: $t_2 = 400 - 273 = 127\\text{ }°\\text{C}$."
        ],
        {
          kid_extra: "Đọc kỹ chữ \"tăng thêm 2 lít\" nghĩa là $V_2 = 6 + 2 = 8\\text{ lít}$ chứ không phải $V_2 = 2\\text{ lít}$!",
          formula: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
          trap: "Hai bẫy cùng lúc: \"tăng thêm 2 lít\" → $V_2 = 8\\text{ lít}$, và nhớ đổi K → trừ 273 về °C!"
        }),
      P3(D, 5, "khi-li-tuong",
        "Một bình kín dung tích $10\\text{ lít}$ chứa khí Oxygen ($\\text{O}_2$, có khối lượng mol $M = 32\\text{ g/mol}$) ở áp suất $2,493\\cdot 10^5\\text{ Pa}$ và nhiệt độ $27\\text{ }°\\text{C}$. Lấy $R = 8,31\\text{ J/(mol}\\cdot\\text{K)}$. Khối lượng khí $\\text{O}_2$ trong bình bằng bao nhiêu gam?",
        32, "g", "làm tròn đến chữ số hàng đơn vị", 0.01,
        "Lắp $p, V, T$ vào $pV = nRT$ để đếm xem trong bình có mấy \"tá\" (mol) khí $\\text{O}_2$, ra đúng $1\\text{ mol}$ → nhân $32\\text{ g/mol}$ là ra $32\\text{ g}$!",
        [
          "Đổi đơn vị SI: $V = 10\\text{ lít} = 0,01\\text{ m}^3$; $T = 27 + 273 = 300\\text{ K}$.",
          "Số mol khí: $n = \\dfrac{pV}{RT} = \\dfrac{2,493\\cdot 10^5 \\cdot 0,01}{8,31 \\cdot 300} = \\dfrac{2493}{2493} = 1\\text{ mol}$.",
          "Khối lượng khí $\\text{O}_2$: $m = n \\cdot M = 1 \\cdot 32 = 32\\text{ g}$."
        ],
        {
          kid_extra: "Nhớ đổi 10 lít = 0,01 m³ (chia 1000) và 27 °C = 300 K trước khi bấm máy!",
          formula: "pV = \\frac{m}{M}RT \\Rightarrow m = \\frac{pVM}{RT}",
          trap: "Quên đổi lít sang $\\text{m}^3$ ($\\times 10^{-3}$) là sai lệch ngay 1000 lần!"
        }),
      P3(D, 6, "noi-nang",
        "Đốt đèn cồn cung cấp tổng nhiệt lượng $250\\text{ J}$ cho một khối khí trong xilanh, biết $20\\%$ nhiệt lượng bị thất thoát ra môi trường xung quanh. Khối khí nở ra đẩy pít-tông thực hiện công $65\\text{ J}$. Độ biến thiên nội năng của khối khí bằng bao nhiêu Jun?",
        135, "J", "làm tròn đến chữ số hàng đơn vị", 0.01,
        "Đèn cồn cho 250 đồng nhưng rơi vãi ra ngoài 20% (50 đồng), khí chỉ nhận thực 200 đồng ($Q = +200\\text{ J}$). Khí chi 65 đồng đẩy pit-tông ($A = -65\\text{ J}$) → trong ví còn lời $+135$ đồng!",
        [
          "Nhiệt lượng khí thực nhận (80%): $Q = 250 \\cdot (1 - 20\\%) = +200\\text{ J}$.",
          "Khối khí giãn nở sinh công nên $A = -65\\text{ J}$.",
          "Độ biến thiên nội năng: $\\Delta U = A + Q = -65 + 200 = 135\\text{ J}$."
        ],
        {
          kid_extra: "Mẹo kiểm nhanh: $20\\%$ của 250 là 50 → khí nhận 200; lấy $200 - 65 = 135\\text{ J}$.",
          formula: "\\Delta U = A + Q = -65 + 200 = +135\\text{ J}",
          trap: "Bẫy 2 tầng: nhớ trừ 20% thất thoát VÀ nhớ khí sinh công phải ghi dấu âm $A = -65\\text{ J}$!"
        })
    ]
  };
})();
