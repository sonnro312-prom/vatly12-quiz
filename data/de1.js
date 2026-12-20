window.QUIZ_DATA = window.QUIZ_DATA || { exams: {} };

window.QUIZ_DATA.exams[1] = {
  id: 1,
  title: "Đề ôn tập thi Cuối kì 1 – Đề 1",
  subtitle: "28 câu · 18 Trắc nghiệm · 4 Đúng/Sai · 6 Trả lời ngắn",
  constants: "Cho biết: π = 3,14; T(K) = t(°C) + 273; R = 8,31 J·mol⁻¹·K⁻¹; Nₐ = 6,02·10²³ hạt/mol.",
  questions: [
    // ===== PHẦN I (18 câu) =====
    {
      id: "d1-p1-c1",
      part: 1,
      num: 1,
      topic: "nhiet-luong",
      question: "Nhiệt độ nóng chảy riêng của vật rắn phụ thuộc vào những yếu tố nào?",
      image: null,
      options: [
        "Phụ thuộc bản chất và nhiệt độ của vật rắn, đồng thời phụ thuộc áp suất ngoài.",
        "Phụ thuộc bản chất và nhiệt độ của vật rắn.",
        "Phụ thuộc bản chất của vật rắn.",
        "Phụ thuộc vào nhiệt độ của vật rắn và áp suất ngoài."
      ],
      answer: 2,
      explain: {
        kid: "Mỗi chất có một \"giá vé tan chảy\" riêng: làm tan 1 kg nước đá cần một số tiền nhiệt cố định, làm tan 1 kg sắt cần số khác — chỉ phụ thuộc chất đó là chất gì.",
        kid_extra: "Giống như vé vào công viên của mỗi nơi có một mức giá riêng. Đá là đá, chì là chì, bản chất chất nào thì có nhiệt nóng chảy riêng λ của chất ấy.",
        formula: "\\lambda = \\frac{Q}{m}",
        steps: [],
        trap: "Cả 3 phương án A, B, D đều sai vì nói \"phụ thuộc nhiệt độ của vật rắn\"."
      },
      note: "Ghi chú đề gốc: Đề in dư chữ \"độ\" thành \"nhiệt độ nóng chảy riêng\" (ý đề hỏi nhiệt nóng chảy riêng λ). Dù xét cách nào thì A, B, D đều sai vì ghi phụ thuộc nhiệt độ vật rắn → chốt C."
    },
    {
      id: "d1-p1-c2",
      part: 1,
      num: 2,
      topic: "cau-tao-chat",
      question: "Gọi $M$ là khối lượng mol, $N_A$ là số Avogadro, $m$ là khối lượng của một chất nào đó. Biểu thức xác định số phân tử hay nguyên tử chứa trong khối lượng $m$ của chất đó là:",
      image: null,
      options: [
        "$N = \\dfrac{m N_A}{M}$",
        "$N = \\dfrac{M N_A}{m}$",
        "$N = M m N_A$",
        "$N = \\dfrac{N_A}{m M}$"
      ],
      answer: 0,
      explain: {
        kid: "Muốn đếm xem có bao nhiêu cái kẹo: lấy tổng cân nặng chia cho cân nặng 1 hộp (ra số hộp = số mol), rồi nhân với số kẹo trong mỗi hộp ($N_A$).",
        kid_extra: "Ví dụ: 1 hộp nặng 10 g chứa 100 cái kẹo. Bạn có 30 g → có 30/10 = 3 hộp → 3 × 100 = 300 cái kẹo. Y hệt $N = (m/M)\\cdot N_A$!",
        formula: "n = \\frac{m}{M} \\Rightarrow N = n \\cdot N_A = \\frac{m N_A}{M}",
        steps: [],
        trap: "Đừng đảo ngược thành $M/m$: khối lượng đang có ($m$) phải ở trên tử số!"
      },
      note: ""
    },
    {
      id: "d1-p1-c3",
      part: 1,
      num: 3,
      topic: "noi-nang",
      question: "Một khối khí lí tưởng xác định biến đổi theo quá trình thể tích không đổi từ trạng thái 1 sang trạng thái 2, phát biểu nào sau đây là đúng?",
      image: null,
      options: [
        "Khoảng cách trung bình giữa các phân tử tăng lên.",
        "Công mà khối khí nhận được bằng không.",
        "Nhiệt độ của khối khí không đổi.",
        "Mật độ phân tử của khối khí tăng lên."
      ],
      answer: 1,
      explain: {
        kid: "Thể tích không đổi giống như cái bình sắt cứng đờ, không phồng ra cũng chẳng xẹp vào — không ai đẩy được ai dịch chuyển nên công bằng 0!",
        kid_extra: "Trong vật lý, có dịch chuyển pit-tông (thay đổi thể tích) mới có công. Thể tích giữ nguyên thì số hạt cũng giữ nguyên, nên khoảng cách và mật độ hạt đều không đổi.",
        formula: "\\Delta V = 0 \\Rightarrow A = 0",
        steps: [],
        trap: "Vì V và N không đổi nên khoảng cách trung bình và mật độ phân tử đều KHÔNG đổi (loại A, D)."
      },
      note: ""
    },
    {
      id: "d1-p1-c4",
      part: 1,
      num: 4,
      topic: "khi-li-tuong",
      question: "Khi một khối khí lí tưởng xác định bị nén đẳng áp thì",
      image: null,
      options: [
        "nhiệt độ của khối khí tăng.",
        "nội năng của khối khí không đổi.",
        "nội năng của khối khí giảm.",
        "nhiệt độ của khối khí không đổi."
      ],
      answer: 2,
      explain: {
        kid: "\"Nén\" là làm thể tích nhỏ lại. Muốn ép khí nhỏ lại mà lực đẩy (áp suất) không tăng lên thì các hạt phải chạy chậm lại (nguội đi) → nội năng giảm!",
        kid_extra: "Hãy nhớ định luật Charles: $V/T = \\text{hằng số}$. Khi $V$ giảm (bị nén) thì $T$ phải giảm theo. Với lượng khí lí tưởng xác định, nhiệt độ giảm thì nội năng giảm.",
        formula: "\\frac{V}{T} = \\text{const};\\; V\\downarrow \\Rightarrow T\\downarrow \\Rightarrow U\\downarrow",
        steps: [],
        trap: "Đừng tưởng cứ \"nén\" là nóng lên! Nén nhanh/đoạn nhiệt mới nóng, còn nén ĐẲNG ÁP (giữ nguyên p) bắt buộc phải làm lạnh nên T giảm."
      },
      note: ""
    },
    {
      id: "d1-p1-c5",
      part: 1,
      num: 5,
      topic: "cau-tao-chat",
      question: "Quá trình một chất chuyển từ thể khí sang thể lỏng được gọi là quá trình",
      image: null,
      options: ["ngưng tụ.", "ngưng kết.", "hóa lỏng.", "đông đặc."],
      answer: 0,
      explain: {
        kid: "Hơi nước bay lên gặp nắp nồi lạnh liền tụ lại thành giọt nước lỏng — gọi là sự ngưng tụ!",
        kid_extra: "Mẹo nhớ chữ: \"Tụ\" = tụ thành giọt nước (khí → lỏng). Còn \"Kết\" = kết thành băng cứng như sương muối (khí → rắn).",
        formula: "\\text{Khí} \\xrightarrow{\\text{ngưng tụ}} \\text{Lỏng}",
        steps: [],
        trap: "Rất dễ nhầm giữa \"ngưng tụ\" (khí→lỏng) và \"ngưng kết\" (khí→rắn)."
      },
      note: ""
    },
    {
      id: "d1-p1-c6",
      part: 1,
      num: 6,
      topic: "khi-li-tuong",
      question: "Một khối khí lí tưởng xác định có áp suất bằng áp suất khí quyển. Nếu giữ thể tích của khối khí đó không đổi và làm cho áp suất của nó bằng hai lần áp suất khí quyển thì nhiệt độ tuyệt đối của khối khí",
      image: null,
      options: [
        "bằng một nửa giá trị ban đầu.",
        "bằng hai lần giá trị ban đầu.",
        "bằng giá trị ban đầu.",
        "bằng bốn lần giá trị ban đầu."
      ],
      answer: 1,
      explain: {
        kid: "Trong bình cứng (thể tích giữ nguyên), muốn các hạt đập vào tường mạnh gấp đôi (áp suất gấp 2) thì độ \"hăng hái\" (nhiệt độ tuyệt đối K) cũng phải tăng gấp đôi!",
        kid_extra: "Thể tích cố định → áp suất tỉ lệ thuận với nhiệt độ tuyệt đối T: $p$ tăng 2 lần thì $T$ cũng tăng đúng 2 lần.",
        formula: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\Rightarrow p_2 = 2p_1 \\Rightarrow T_2 = 2T_1",
        steps: [],
        trap: "Nhớ rằng chỉ tỉ lệ thuận với nhiệt độ TUYỆT ĐỐI (Kelvin), không tỉ lệ thuận với độ C!"
      },
      note: ""
    },
    {
      id: "d1-p1-c7",
      part: 1,
      num: 7,
      topic: "khi-li-tuong",
      question: "Gọi $p$, $V$ và $T$ lần lượt là áp suất, thể tích và nhiệt độ tuyệt đối của một khối khí lí tưởng xác định. Công thức nào sau đây mô tả đúng định luật Boyle?",
      image: null,
      options: [
        "$pV = \\text{hằng số}.$",
        "$\\dfrac{V}{T} = \\text{hằng số}.$",
        "$VT = \\text{hằng số}.$",
        "$\\dfrac{p}{T} = \\text{hằng số}.$"
      ],
      answer: 0,
      explain: {
        kid: "Định luật Boyle nói về cái ống tiêm bịt đầu: bóp nhỏ thể tích V lại thì khí đẩy tay (áp suất p) càng mạnh → p tăng bao nhiêu lần thì V giảm bấy nhiêu lần, nên tích p × V luôn không đổi!",
        kid_extra: "Mẹo nhớ tên: Boyle = \"Bóp\" (bóp nhỏ V thì p tăng, giữ nguyên nhiệt độ T) → $pV = \\text{hằng số}$.",
        formula: "p \\cdot V = \\text{hằng số} \\quad (T = \\text{const})",
        steps: [],
        trap: "Đừng nhầm với Charles ($V/T = \\text{const}$)."
      },
      note: ""
    },
    {
      id: "d1-p1-c8",
      part: 1,
      num: 8,
      topic: "khi-li-tuong",
      question: "Với một khối khí lí tưởng xác định, định luật Charles mô tả mối liên hệ giữa",
      image: null,
      options: [
        "áp suất và thể tích của khối khí khi nhiệt độ tuyệt đối không đổi.",
        "áp suất và nhiệt độ tuyệt đối của khối khí khi thể tích không đổi.",
        "thể tích và nhiệt độ tuyệt đối của khối khí khi áp suất không đổi.",
        "áp suất và khối lượng của khối khí khi nhiệt độ tuyệt đối không đổi."
      ],
      answer: 2,
      explain: {
        kid: "Định luật Charles nói về quả bóng bay gặp trời nắng: khi áp suất giữ nguyên, trời càng nóng (T tăng) thì bóng càng phồng to (V tăng).",
        kid_extra: "Mẹo nhớ 2 ông: Boyle (p và V, đẳng nhiệt) – Charles (V và T, đẳng áp).",
        formula: "\\frac{V}{T} = \\text{hằng số} \\quad (p = \\text{const})",
        steps: [],
        trap: "Câu A là định luật Boyle, đừng chọn nhầm!"
      },
      note: ""
    },
    {
      id: "d1-p1-c9",
      part: 1,
      num: 9,
      topic: "nhiet-luong",
      question: "Gọi $Q$ là nhiệt lượng cần thiết để làm một lượng chất có khối lượng $m$ chuyển hoàn toàn từ thể rắn sang thể lỏng ở nhiệt độ nóng chảy. Công thức xác định nhiệt hóa hơi riêng của chất này là",
      image: null,
      options: [
        "$\\dfrac{Q}{2m}$",
        "$\\dfrac{Q}{m}$",
        "$\\dfrac{m}{Q}$",
        "$\\dfrac{2Q}{m}$"
      ],
      answer: 1,
      explain: {
        kid: "Cần tổng số tiền nhiệt là $Q$ để làm chuyển thể $m$ kilôgam chất, vậy \"giá cho mỗi 1 kg\" chỉ việc lấy tổng $Q$ chia cho $m$!",
        kid_extra: "Mua 3 kg táo hết 90 nghìn → giá 1 kg là 90 / 3 = 30 nghìn. Y hệt: $\\lambda = Q/m$ (hay $L = Q/m$).",
        formula: "\\lambda = \\frac{Q}{m}",
        steps: [],
        trap: "Đừng đảo ngược thành $m/Q$: chữ \"riêng\" luôn có nghĩa là \"chia cho khối lượng $m$\"."
      },
      note: "Ghi chú đề gốc: Đề in nhầm chữ \"nhiệt hóa hơi riêng\" — vế đầu là rắn sang lỏng nên đúng ra phải gọi là \"nhiệt nóng chảy riêng\". Tuy nhiên công thức đều là Q/m → chốt B."
    },
    {
      id: "d1-p1-c10",
      part: 1,
      num: 10,
      topic: "nhiet-luong",
      question: "Trong hệ đơn vị SI, đơn vị của nhiệt dung riêng là",
      image: null,
      options: ["J/K.", "J/(kg.K).", "J/°C.", "J/kg."],
      answer: 1,
      explain: {
        kid: "Nhiệt dung riêng là số Jun cần để làm **1 kg** chất nóng thêm **1 độ K**, nên đơn vị là Jun chia cho (kg nhân K): J/(kg·K).",
        kid_extra: "Nhìn công thức $Q = m c \\Delta T \\Rightarrow c = Q/(m\\Delta T)$ → lắp đơn vị vào: J / (kg·K).",
        formula: "c = \\frac{Q}{m\\Delta T} \\Rightarrow \\text{J/(kg}\\cdot\\text{K)}",
        steps: [],
        trap: "J/K là của nhiệt dung C (cả vật); J/kg là của λ và L (nóng chảy / hóa hơi riêng)."
      },
      note: ""
    },
    {
      id: "d1-p1-c11",
      part: 1,
      num: 11,
      topic: "cau-tao-chat",
      question: "Những quá trình chuyển thể nào sau đây nhận nhiệt lượng?",
      image: null,
      options: [
        "Nóng chảy và ngưng tụ.",
        "Nóng chảy và sôi.",
        "Đông đặc và ngưng tụ.",
        "Đông đặc và sôi."
      ],
      answer: 1,
      explain: {
        kid: "Muốn cục đá tan chảy hay nồi nước sôi sùng sục, ta đều phải đặt lên bếp \"bón\" nhiệt cho nó — cả hai đều nhận nhiệt!",
        kid_extra: "Ngược lại: nước muốn đóng băng (đông đặc) phải cho vào tủ đá để nhả nhiệt ra; hơi nước ngưng tụ cũng nhả nhiệt.",
        formula: "\\text{Rắn} \\xrightarrow{+Q\\text{ (nóng chảy)}} \\text{Lỏng} \\xrightarrow{+Q\\text{ (sôi)}} \\text{Khí}",
        steps: [],
        trap: "Nhớ chiều đi lên (Rắn → Lỏng → Khí) là NHẬN nhiệt; chiều đi xuống là TỎA nhiệt."
      },
      note: ""
    },
    {
      id: "d1-p1-c12",
      part: 1,
      num: 12,
      topic: "dong-hoc-khi",
      question: "Phát biểu nào sau đây là **sai** về các phân tử của một lượng khí lí tưởng trong một bình kín có nhiệt độ không đổi?",
      image: null,
      options: [
        "Vận tốc trung bình của các phân tử bằng không đổi.",
        "Trong khoảng thời gian giữa hai lần va chạm liên tiếp, tốc độ của phân tử không đổi.",
        "Các phân tử đẩy nhau khi đến gần thành bình.",
        "Các phân tử không ngừng va chạm với nhau và với thành bình nên tốc độ của chúng không ngừng thay đổi."
      ],
      answer: 2,
      explain: {
        kid: "Hạt khí lí tưởng giống những viên bi tí hon không có nam châm: chúng KHÔNG đẩy nhau từ xa khi lại gần thành bình, mà chỉ chạy tới **đập thẳng vào tường rồi nảy ra**!",
        kid_extra: "Mô hình khí lí tưởng bỏ qua lực tương tác khi các phân tử không va chạm. Chỉ khi đâm trực tiếp vào nhau hoặc vào thành bình mới có va chạm đàn hồi.",
        formula: "\\text{Khí lí tưởng: chỉ tương tác khi va chạm}",
        steps: [],
        trap: "Đọc kỹ đề hỏi phát biểu SAI! Câu A ghi hơi gãy chữ (\"bằng không đổi\"), ý là vận tốc trung bình bằng 0 (không đổi), nên C là câu sai rõ nhất."
      },
      note: ""
    },
    {
      id: "d1-p1-c13",
      part: 1,
      num: 13,
      topic: "cau-tao-chat",
      question: "Theo mô hình động học phân tử, khoảng cách giữa các phân tử càng lớn thì",
      image: null,
      options: [
        "lực liên kết giữa chúng càng yếu.",
        "lực liên kết giữa chúng càng mạnh.",
        "chúng hút nhau càng mạnh.",
        "chúng đẩy nhau càng mạnh."
      ],
      answer: 0,
      explain: {
        kid: "Hai bạn đứng càng xa nhau thì càng khó với tay nắm nhau được → lực liên kết càng yếu!",
        kid_extra: "Cũng như hai cục nam châm để càng xa nhau thì hút nhau càng yếu đi. Vì thế chất khí (hạt ở xa nhau) có lực liên kết rất yếu.",
        formula: "r\\uparrow \\Rightarrow F_{\\text{liên kết}}\\downarrow",
        steps: [],
        trap: "Đừng nhầm giữa khoảng cách lớn và nhỏ: xa thì yếu, gần thì mạnh."
      },
      note: ""
    },
    {
      id: "d1-p1-c14",
      part: 1,
      num: 14,
      topic: "noi-nang",
      question: "Theo định luật I nhiệt động lực học, độ biến thiên nội năng được xác định bằng công thức $\\Delta U = A + Q$. Khi $Q > 0$ và $A > 0$ mô tả quá trình",
      image: null,
      options: [
        "hệ truyền nhiệt và sinh công.",
        "hệ nhận nhiệt và sinh công.",
        "hệ truyền nhiệt và nhận công.",
        "hệ nhận nhiệt và nhận công."
      ],
      answer: 3,
      explain: {
        kid: "Cứ nhớ chiếc ví tiền: dấu dương (+) là **được nhận vào**. $Q > 0$ là nhận nhiệt, $A > 0$ là nhận công!",
        kid_extra: "Dương = nhận (tiền vào ví); Âm = cho đi (tỏa nhiệt, sinh công = tiền ra khỏi ví).",
        formula: "Q > 0: \\text{nhận nhiệt}; \\quad A > 0: \\text{nhận công}",
        steps: [],
        trap: "Đừng nhầm: \"truyền nhiệt\" (tỏa) và \"sinh công\" đều mang dấu ÂM (< 0)."
      },
      note: ""
    },
    {
      id: "d1-p1-c15",
      part: 1,
      num: 15,
      topic: "nhiet-luong",
      question: "Khi truyền cùng một nhiệt lượng cho hai vật rắn kết tinh được làm từ hai chất khác nhau, đang xảy ra sự chuyển thể từ thể rắn sang thể lỏng, phát biểu nào sau đây là **sai**?",
      image: null,
      options: [
        "Vật được làm từ chất có nhiệt độ nóng chảy nhỏ hơn thì quá trình chuyển thể nhanh hơn.",
        "Độ tăng nội năng của hai vật bằng nhau.",
        "Hai vật không thay đổi nhiệt độ.",
        "Vật được làm từ chất có nhiệt nóng chảy nhỏ hơn thì quá trình chuyển thể nhanh hơn."
      ],
      answer: 0,
      explain: {
        kid: "Đang tan rồi thì tan nhanh hay chậm phụ thuộc \"giá vé tan chảy\" $\\lambda$ (ít tốn tiền hơn thì tan xong nhanh hơn — câu D đúng), KHÔNG phụ thuộc việc nó bắt đầu tan ở bao nhiêu độ C!",
        kid_extra: "Giống như 2 người đã đứng trước quầy vé: ai mua vé rẻ hơn thì xong nhanh hơn, chẳng liên quan đến chuyện cửa hàng mở lúc 7 giờ hay 8 giờ (nhiệt độ nóng chảy).",
        formula: "Q = \\lambda m \\quad (\\Delta t = 0,\\; \\Delta U = Q)",
        steps: [],
        trap: "Nhìn kỹ sự khác nhau đúng 1 chữ giữa câu A (\"nhiệt ĐỘ nóng chảy\" → sai) và câu D (\"nhiệt nóng chảy\" → đúng)!"
      },
      note: ""
    },
    {
      id: "d1-p1-c16",
      part: 1,
      num: 16,
      topic: "nhiet-luong",
      question: "Khi nói về nhiệt hóa hơi riêng, phát biểu nào sau đây đúng?",
      image: null,
      options: [
        "Nhiệt hóa hơi riêng của một chất lỏng tăng khi nhiệt độ giảm.",
        "Nhiệt hóa hơi riêng của một chất lỏng là nhiệt lượng cần để làm cho chất lỏng đó hóa hơi hoàn toàn ở nhiệt độ xác định.",
        "Chất lỏng chỉ hóa hơi ở nhiệt độ sôi.",
        "Nhiệt hóa hơi riêng phụ thuộc vào bản chất của chất lỏng đó."
      ],
      answer: 3,
      explain: {
        kid: "Mỗi chất lỏng có một \"giá vé bay hơi\" khác nhau: hóa hơi 1 kg nước tốn nhiều nhiệt hơn hóa hơi 1 kg cồn rất nhiều — tức là phụ thuộc vào bản chất chất lỏng!",
        kid_extra: "Câu B sai vì thiếu chữ \"1 kg\" (hoặc \"một đơn vị khối lượng\"). Câu C sai vì quần áo phơi nắng vẫn khô (bay hơi ở mọi nhiệt độ, đâu cần 100 °C!).",
        formula: "L = \\frac{Q}{m}",
        steps: [],
        trap: "Câu B bẫy siêu quen: định nghĩa nhiệt hóa hơi RIÊNG mà thiếu \"1 kg\" là SAI ngay!"
      },
      note: "🔎 Câu cần giáo viên xác nhận: Đáp án chuẩn theo ý đề là D (vì D không có chữ \"chỉ\" nên đúng). Tuy nhiên câu A (\"L tăng khi nhiệt độ giảm\") thực tế cũng đúng theo bảng số liệu SGK Kết nối tri thức (nước ở 20 °C có L lớn hơn ở 100 °C) — đây là lỗi đề gốc có 2 đáp án đúng."
    },
    {
      id: "d1-p1-c17",
      part: 1,
      num: 17,
      topic: "dong-hoc-khi",
      question: "Các phân tử khí lí tưởng chuyển động hỗn loạn",
      image: null,
      options: [
        "làm tăng tốc độ trung bình của các phân tử.",
        "làm nhiệt độ của khối khí tăng lên.",
        "va chạm vào thành bình gây ra áp suất.",
        "hút nhau khi chuyển động lại gần nhau."
      ],
      answer: 2,
      explain: {
        kid: "Hàng tỉ tỉ hạt khí chạy loạn đập lốp bốp vào mặt trong của quả bóng bay — lực đập liên tục ấy làm quả bóng căng lên, chính là áp suất!",
        kid_extra: "Cứ chuyển động bình thường không tự làm khí nóng thêm (loại A, B), và khí lí tưởng bỏ qua lực hút ở xa (loại D).",
        formula: "p = \\frac{1}{3}\\mu m \\overline{v^2}",
        steps: [],
        trap: "Bản thân chuyển động hỗn loạn KHÔNG tự làm tăng nhiệt độ — phải nhận nhiệt hoặc nhận công mới tăng."
      },
      note: ""
    },
    {
      id: "d1-p1-c18",
      part: 1,
      num: 18,
      topic: "khi-li-tuong",
      question: "Trong quá trình làm lạnh đẳng tích một khối khí lý tưởng xác định,",
      image: null,
      options: [
        "khối lượng riêng của khối khí tăng.",
        "khối lượng riêng của khối khí giảm.",
        "áp suất của khối khí giảm.",
        "áp suất của khối khí tăng."
      ],
      answer: 2,
      explain: {
        kid: "Để bình khí cứng (đẳng tích) vào tủ lạnh: các hạt khí bị lạnh nên chạy uể oải hơn, đập vào thành bình nhẹ hẳn đi → áp suất giảm!",
        kid_extra: "Khối lượng khí $m$ không mất đi, thể tích bình $V$ không đổi → khối lượng riêng $\\rho = m/V$ giữ nguyên (loại A, B).",
        formula: "\\frac{p}{T} = \\text{const};\\; T\\downarrow \\Rightarrow p\\downarrow",
        steps: [],
        trap: "Nhiều bạn nhầm \"lạnh thì nặng/đặc hơn\" → đó là đẳng áp, còn đây là bình cứng (đẳng tích) nên khối lượng riêng KHÔNG đổi."
      },
      note: ""
    },

    // ===== PHẦN II (4 câu Đúng/Sai) =====
    {
      id: "d1-p2-c1",
      part: 2,
      num: 1,
      topic: "nhiet-luong",
      question: "Một nhóm học sinh thực hiện thí nghiệm đo nhiệt nóng chảy riêng của nước đá.\n- Họ dùng các dụng cụ: Phễu chứa nước đá (1), dây điện trở (2) có công suất tỏa nhiệt $P$, cốc (3), cân điện tử (4) như hình vẽ. Phương án thí nghiệm của họ gồm hai giai đoạn:\n- **Giai đoạn 1.** Chưa cấp điện cho dây điện trở: nước đá tan và đã chảy từ phễu vào cốc trong khoảng thời gian $t_1$ có khối lượng là $m_1$.\n- **Giai đoạn 2.** Cấp điện cho dây điện trở: tiếp tục cho nước đá tan và đã chảy từ phễu vào cốc trong khoảng thời gian $t_2 = 2t_1$ có khối lượng $m_2$.\nỞ cả hai giai đoạn, coi rằng khối lượng nước đá tan do nhiệt lượng nhận từ môi trường trong những khoảng thời gian bằng nhau là như nhau và bỏ qua các ảnh hưởng khác.",
      image: "assets/d1_p2_c1.png",
      statements: [
        { key: "a", text: "Ở giai đoạn 1, nước đá tan do nhận nhiệt lượng từ môi trường." },
        { key: "b", text: "Ở giai đoạn 2, nước đá tan do nhận nhiệt lượng từ dây điện trở và từ môi trường." },
        { key: "c", text: "Nước đá tan do nhận nhiệt lượng từ dây điện trở là $m_2 - 2m_1$." },
        { key: "d", text: "Nhiệt nóng chảy riêng của nước đá là $\\lambda = \\dfrac{P t_2}{m_2 - 2m_1}$." }
      ],
      answer: [true, true, true, true],
      explain: {
        kid: "Cục đá để ngoài phòng thì tự tan nhờ không khí ấm trong phòng. Khi bật thêm dây điện nóng, cục đá tan nhanh hơn nhờ CẢ dây điện LẪN không khí phòng. Muốn biết riêng dây điện làm tan bao nhiêu, ta phải trừ phần tự tan của phòng ra!",
        kid_extra: "Ví dụ: mỗi 1 phút phòng làm tan 10 g. Vậy trong 2 phút (giai đoạn 2), phòng tự làm tan 20 g. Nếu cân được 70 g thì riêng dây điện làm tan 70 − 20 = 50 g!",
        formula: "Q_{\\text{điện}} = P t_2 = \\lambda (m_2 - 2m_1) \\Rightarrow \\lambda = \\frac{P t_2}{m_2 - 2m_1}",
        steps: [],
        trap: "Nhớ nhìn tỉ lệ thời gian: $t_2 = 2t_1$ nên lượng đá tan do môi trường ở giai đoạn 2 là $2m_1$ chứ không phải $m_1$!"
      },
      explain_items: {
        a: { kid: "ĐÚNG. Chưa cắm điện mà đá vẫn tan → chỉ có nhiệt từ không khí phòng làm nó tan." },
        b: { kid: "ĐÚNG. Khi bật dây điện, không khí phòng vẫn bao quanh phễu nên đá nhận nhiệt từ CẢ hai nguồn." },
        c: { kid: "ĐÚNG. Thời gian $t_2 = 2t_1$ (gấp đôi) → riêng phòng làm tan $2m_1$. Lấy tổng $m_2$ trừ $2m_1$ ra phần của dây điện." },
        d: { kid: "ĐÚNG. Nhiệt dây điện tỏa ra là $Q = P t_2$, chia cho khối lượng đá nó làm tan $(m_2 - 2m_1)$ ra đúng $\\lambda$." }
      },
      note: ""
    },
    {
      id: "d1-p2-c2",
      part: 2,
      num: 2,
      topic: "noi-nang",
      question: "Thực hiện thí nghiệm khảo sát mối liên hệ giữa nội năng của một khối khí với năng lượng của các phân tử khí. Thí nghiệm được bố trí như hình vẽ, dùng đèn cồn nung nóng ống nghiệm cho đến khi nút bấc bật ra.",
      image: "assets/d1_p2_c2.png",
      statements: [
        { key: "a", text: "Khi nút bấc chưa bật ra, khoảng cách trung bình giữa các phân tử khí tăng." },
        { key: "b", text: "Khi nút bấc chưa bật ra, nội năng của khí trong ống nghiệm tăng do thế năng phân tử khí tăng." },
        { key: "c", text: "Nút bấc bật ra, chứng tỏ động năng của các phân tử khí trong ống nghiệm tăng." },
        { key: "d", text: "Nút bấc bật ra, chứng tỏ lực do các phân tử chuyển động tác dụng lên nút đã tăng lên, thắng được lực ma sát giữa nút và thành ống nghiệm." }
      ],
      answer: [false, false, true, true],
      explain: {
        kid: "Ống nghiệm bị nút chặt như căn phòng khóa cửa: các hạt khí không có thêm chỗ chạy (khoảng cách không đổi). Hơ lửa làm các hạt chạy điên cuồng hơn (động năng tăng), húc mạnh vào nút bấc đến lúc bật tung ra!",
        kid_extra: "Chỉ khi phòng rộng ra (thể tích tăng) thì khoảng cách và thế năng mới đổi. Trước khi nút bật, thể tích không đổi → nội năng tăng hoàn toàn nhờ ĐỘNG NĂNG tăng.",
        formula: "V = \\text{const} \\Rightarrow \\Delta U = \\Delta W_{\\text{đ}} > 0",
        steps: [],
        trap: "Đừng nghĩ hơ nóng là hạt \"dãn xa nhau ra\" khi ống còn bị nút kín!"
      },
      explain_items: {
        a: { kid: "SAI. Nút chưa bật thì thể tích ống vẫn y nguyên, số hạt y nguyên → khoảng cách trung bình KHÔNG đổi." },
        b: { kid: "SAI. Nội năng tăng vì hạt chạy nhanh hơn (ĐỘNG năng tăng), không phải thế năng." },
        c: { kid: "ĐÚNG. Nhiệt độ tăng → hạt chạy hăng hơn → động năng phân tử tăng." },
        d: { kid: "ĐÚNG. Hạt chạy nhanh húc vào đáy nút mạnh hơn → áp lực tăng thắng lực ma sát giữ nút → nút bật \"bụp\"!" }
      },
      note: ""
    },
    {
      id: "d1-p2-c3",
      part: 2,
      num: 3,
      topic: "khi-li-tuong",
      question: "Để khảo sát mối liên hệ giữa thể tích và nhiệt độ của một lượng khí xác định khi giữ áp suất không đổi người ta bố trí thí nghiệm như hình vẽ. Cho biết áp kế có đơn vị đo Bar ($1\\text{ Bar} = 10^5\\text{ Pa}$). Đổ nước nóng vào hộp chứa để xilanh ngập hoàn toàn trong nước. Dịch chuyển pittong thật chậm sao cho số chỉ áp kế không đổi. Kết quả đo sau mỗi phút ghi ở bảng dưới đây:",
      image: "assets/d1_p2_c3.png",
      table: {
        headers: ["Lần đo", "Nhiệt độ t (°C)", "Thể tích V (ml)"],
        rows: [
          ["1", "45", "75"],
          ["2", "41", "74"],
          ["3", "37", "73"],
          ["4", "32", "72"],
          ["5", "28", "71"]
        ]
      },
      statements: [
        { key: "a", text: "Từ bảng số liệu, ta kết luận thể tích $V\\text{ (ml)}$ của khối khí chứa trong xilanh tỉ lệ thuận với nhiệt độ $t\\text{ }(°\\text{C})$." },
        { key: "b", text: "Với kết quả thu được ở bảng trên, công thức liên hệ giữa thể tích theo nhiệt độ tuyệt đối là $V \\approx 0,24T$." },
        { key: "c", text: "Đồ thị biểu diễn sự phụ thuộc của thể tích $V$ vào nhiệt độ $t(°\\text{C})$ trong hệ trục tọa độ $(OtV)$ là đường thẳng cắt trục $Ot$ tại điểm có nhiệt độ xấp xỉ $-273\\text{ }°\\text{C}$." },
        { key: "d", text: "Nếu thí nghiệm thực hiện ở áp suất lớn hơn thì độ dốc của đồ thị sẽ lớn hơn." }
      ],
      answer: [false, true, true, false],
      explain: {
        kid: "Thử lấy $V$ chia cho °C ở bảng: 75/45 = 1,67 nhưng 71/28 = 2,54 (lệch tùm lum!). Nhưng cộng thêm 273 để đổi sang Kelvin thì 75/318 ≈ 71/301 ≈ 0,24 đều tăm tắp! Đó chính là định luật Charles.",
        kid_extra: "Nếu bóp khí ở áp suất lớn hơn, khí bị nén gọn hơn nên ở cùng nhiệt độ thì $V$ nhỏ hơn → đồ thị nằm thấp hơn và THOẢI HƠN (độ dốc nhỏ hơn).",
        formula: "\\frac{V}{T} = \\frac{nR}{p} \\approx 0,24\\text{ ml/K}",
        steps: [],
        trap: "Bẫy kinh điển nhất chương: V tỉ lệ thuận với T (Kelvin), TUYỆT ĐỐI KHÔNG tỉ lệ thuận với t (°C)!"
      },
      explain_items: {
        a: { kid: "SAI. Kiểm tra nhanh: 75/45 ≈ 1,67 ≠ 71/28 ≈ 2,54 → không tỉ lệ thuận với °C." },
        b: { kid: "ĐÚNG. Đổi sang K: 75/(45+273) = 0,236; 74/314 = 0,236; 71/301 = 0,236 → làm tròn $V \\approx 0,24T$." },
        c: { kid: "ĐÚNG. Khi $V = 0$ thì $T = 0\\text{ K} = -273\\text{ }°\\text{C}$ nên đường kéo dài cắt trục $Ot$ tại khoảng $-273\\text{ }°\\text{C}$." },
        d: { kid: "SAI. Độ dốc là $V/T = nR/p$. Nếu $p$ lớn hơn thì phân số $nR/p$ NHỎ hơn → đồ thị thoải hơn." }
      },
      note: ""
    },
    {
      id: "d1-p2-c4",
      part: 2,
      num: 4,
      topic: "cau-tao-chat",
      question: "Hình vẽ bên là sơ đồ thí nghiệm dùng để quan sát chuyển động Brown trong chất khí. Kết quả thí nghiệm cho thấy:",
      image: "assets/d1_p2_c4.png",
      statements: [
        { key: "a", text: "Chất khí cấu tạo từ các phân tử chuyển động hỗn loạn, không ngừng." },
        { key: "b", text: "Nhiệt độ của khí càng cao thì tốc độ chuyển động hỗn loạn của các phân tử càng lớn." },
        { key: "c", text: "Trong khi chuyển động hỗn loạn các phân tử khí không ngừng va chạm với nhau và với thành bình nên tốc độ của chúng không ngừng thay đổi." },
        { key: "d", text: "Các hạt khói chuyển động hỗn loạn không ngừng là do các phân tử không khí chuyển động hỗn loạn va chạm vào." }
      ],
      answer: [true, false, true, true],
      explain: {
        kid: "Hãy tưởng tượng một quả bóng hơi to (hạt khói) thả giữa sân trường đầy trẻ con vô hình (phân tử không khí) chạy loạn: các bạn nhỏ xô đẩy tứ phía làm quả bóng lắc lư ngoằn ngoèo mãi không dừng!",
        kid_extra: "Soi kính hiển vi chỉ thấy hạt khói giật lắc loạn xạ ở một nhiệt độ phòng cố định — thí nghiệm trong hình KHÔNG hề có đèn cồn hay thiết bị thay đổi nhiệt độ nên chưa chứng minh được ý b.",
        formula: "\\text{Hạt khói lắc lư} \\Leftarrow \\text{Phân tử khí vô hình va chạm hỗn loạn}",
        steps: [],
        trap: "Đọc kỹ cụm \"Kết quả thí nghiệm cho thấy\": ý b đúng về mặt kiến thức chung nhưng sơ đồ thí nghiệm này KHÔNG có nguồn thay đổi nhiệt độ!"
      },
      explain_items: {
        a: { kid: "ĐÚNG. Hạt khói giật lắc không ngừng chứng tỏ xung quanh nó có các hạt khí chuyển động hỗn loạn." },
        b: { kid: "SAI (trong phạm vi thí nghiệm này). Sơ đồ không có bước đốt nóng/làm lạnh nên thí nghiệm này chưa cho thấy ảnh hưởng của nhiệt độ." },
        c: { kid: "ĐÚNG. Quỹ đạo gãy khúc liên tục cho thấy các hạt không ngừng va chạm và đổi hướng/tốc độ." },
        d: { kid: "ĐÚNG. Đây chính là bản chất trực tiếp của chuyển động Brown trong chất khí." }
      },
      note: "🔎 Lưu ý: Ý b và c có thể tùy quan điểm chấm của từng trường (xem là kết luận trực tiếp từ hình hay kiến thức mở rộng). Hãy đối chiếu thêm với đáp án thầy/cô dạy trên lớp."
    },

    // ===== PHẦN III (6 câu Trả lời ngắn) =====
    {
      id: "d1-p3-c1",
      part: 3,
      num: 1,
      topic: "khi-li-tuong",
      question: "Một bình hình trụ dung tích $8\\text{ lít}$, đặt thẳng đứng đậy kín bằng một nắp khối lượng $2\\text{ kg}$, đường kính $20\\text{ cm}$. Trong bình chứa khí ở nhiệt độ $27\\text{ }°\\text{C}$ và áp suất bằng áp suất khí quyển $1,013\\cdot 10^5\\text{ Pa}$. Lấy $g = 9,8\\text{ m/s}^2$.\n**Câu 1.** Khối lượng khí trong bình bằng bao nhiêu gam?",
      image: null,
      answer: 9.43,
      unit: "g",
      rounding_hint: "làm tròn kết quả đến hàng phần trăm",
      tolerance: 0.02,
      explain: {
        kid: "Dùng công thức \"đếm số tá khí\" $pV = nRT$ để biết trong bình có bao nhiêu mol khí, rồi nhân với cân nặng của 1 mol không khí (29 gam) là ra khối lượng!",
        kid_extra: "Đổi hết về đơn vị chuẩn trước khi bấm máy: 8 lít = 0,008 m³; 27 °C = 27 + 273 = 300 K.",
        formula: "pV = nRT = \\frac{m}{M}RT \\Rightarrow m = \\frac{pVM}{RT}",
        steps: [
          "Đổi đơn vị: $V = 8\\text{ lít} = 8\\cdot 10^{-3}\\text{ m}^3$; $T = 27 + 273 = 300\\text{ K}$.",
          "Số mol khí: $n = \\dfrac{pV}{RT} = \\dfrac{1,013\\cdot 10^5 \\cdot 8\\cdot 10^{-3}}{8,31 \\cdot 300} \\approx 0,32507\\text{ mol}$.",
          "Đề ngầm hiểu là không khí có $M = 29\\text{ g/mol}$ → $m = 0,32507 \\cdot 29 \\approx 9,43\\text{ g}$."
        ],
        trap: "Quên đổi 8 lít → $0,008\\text{ m}^3$ hoặc quên đổi $27\\text{ }°\\text{C} \\to 300\\text{ K}$."
      },
      note: "Ghi chú đề gốc: Đề không ghi rõ tên khí nhưng ngầm hiểu là không khí có $M = 29\\text{ g/mol}$ (khớp ĐS: 9,43 in sẵn trong đề)."
    },
    {
      id: "d1-p3-c2",
      part: 3,
      num: 2,
      topic: "khi-li-tuong",
      question: "(Cùng dữ kiện Câu 1: bình trụ dung tích $8\\text{ lít}$, nắp nặng $2\\text{ kg}$, đường kính $20\\text{ cm}$, khí ban đầu ở $27\\text{ }°\\text{C}$, $p_0 = 1,013\\cdot 10^5\\text{ Pa}$, $g = 9,8\\text{ m/s}^2$, $\\pi = 3,14$.)\n**Câu 2.** Muốn mở nắp bình cần tăng nhiệt độ của khí trong bình đến giá trị tối thiểu bằng bao nhiêu độ Celsius?",
      image: null,
      answer: 29,
      unit: "°C",
      rounding_hint: "làm tròn kết quả đến hàng đơn vị",
      tolerance: 0.01,
      explain: {
        kid: "Cái nắp bị 2 thứ đè xuống: không khí bên ngoài + sức nặng của chính cái nắp. Hơ nóng bình để khí bên trong đẩy mạnh vừa bằng tổng 2 thứ đó thì nắp bật lên!",
        kid_extra: "Tính diện tích hình tròn cái nắp ($r = 10\\text{ cm} = 0,1\\text{ m}$), lấy trọng lượng nắp chia diện tích ra phần áp suất cần tăng thêm $\\Delta p$. Rồi dùng đẳng tích $p/T = \\text{const}$.",
        formula: "p_2 = p_0 + \\frac{mg}{\\pi r^2}; \\qquad \\frac{p_1}{T_1} = \\frac{p_2}{T_2}",
        steps: [
          "Bán kính nắp: $r = 10\\text{ cm} = 0,1\\text{ m} \\Rightarrow S = 3,14 \\cdot 0,1^2 = 0,0314\\text{ m}^2$.",
          "Áp suất do trọng lượng nắp gây thêm: $\\Delta p = \\dfrac{mg}{S} = \\dfrac{2 \\cdot 9,8}{0,0314} \\approx 624,2\\text{ Pa}$.",
          "Áp suất tối thiểu để mở nắp: $p_2 = 101300 + 624,2 = 101924,2\\text{ Pa}$.",
          "Đẳng tích: $T_2 = T_1 \\cdot \\dfrac{p_2}{p_1} = 300 \\cdot \\dfrac{101924,2}{101300} \\approx 301,85\\text{ K}$.",
          "Đổi sang °C: $t_2 = 301,85 - 273 = 28,85 \\approx 29\\text{ }°\\text{C}$."
        ],
        trap: "Đề cho ĐƯỜNG KÍNH $20\\text{ cm}$ → phải chia đôi ra bán kính $r = 10\\text{ cm} = 0,1\\text{ m}$!"
      },
      note: ""
    },
    {
      id: "d1-p3-c3",
      part: 3,
      num: 3,
      topic: "khi-li-tuong",
      question: "Cung cấp nhiệt lượng $1,5\\text{ J}$ cho khối khí trong một xilanh cách nhiệt nằm ngang. Khối khí nở ra đẩy pit-tông di chuyển đều một đoạn $6,0\\text{ cm}$. Lực ma sát giữa xilanh và pit-tông là $20,0\\text{ N}$. Diện tích tiết diện của pit-tông là $1,0\\text{ cm}^2$.\n**Câu 3.** Trong quá trình giãn nở áp suất khí bằng $x\\cdot 10^5\\text{ Pa}$. Tìm $x$.",
      image: null,
      answer: 2,
      unit: "",
      rounding_hint: "nhập giá trị của x",
      tolerance: 0.01,
      explain: {
        kid: "Pit-tông trượt đều nghĩa là lực khí đẩy sang phải vừa bằng lực ma sát giữ lại (20 N). Lấy lực đẩy chia cho diện tích mặt pit-tông là ra áp suất!",
        kid_extra: "Cẩn thận đổi $1,0\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ (vì $1\\text{ m} = 100\\text{ cm} \\Rightarrow 1\\text{ m}^2 = 10000\\text{ cm}^2$).",
        formula: "p = \\frac{F}{S}",
        steps: [
          "Pit-tông chuyển động đều → lực đẩy của khí $F = F_{\\text{ms}} = 20,0\\text{ N}$.",
          "Đổi diện tích: $S = 1,0\\text{ cm}^2 = 10^{-4}\\text{ m}^2$.",
          "Áp suất khí: $p = \\dfrac{20}{10^{-4}} = 2\\cdot 10^5\\text{ Pa} \\Rightarrow x = 2$."
        ],
        trap: "Đổi sai $\\text{cm}^2$ sang $\\text{m}^2$: nhớ nhân $10^{-4}$ chứ không phải $10^{-2}$!"
      },
      note: "Ghi chú đề gốc: PDF in sẵn ĐS: 2 (bài toán bỏ qua áp suất khí quyển bên ngoài pit-tông)."
    },
    {
      id: "d1-p3-c4",
      part: 3,
      num: 4,
      topic: "noi-nang",
      question: "(Cùng dữ kiện Câu 3: cung cấp $1,5\\text{ J}$, khí đẩy pit-tông đi đều $6,0\\text{ cm}$ ngược lực ma sát $20,0\\text{ N}$.)\n**Câu 4.** Độ biến thiên nội năng của khối khí bằng bao nhiêu Jun?",
      image: null,
      answer: 0.3,
      unit: "J",
      rounding_hint: "nhập số thập phân (dùng . hoặc ,)",
      tolerance: 0.01,
      explain: {
        kid: "Khối khí được cho 1,5 đồng (nhận nhiệt $Q = +1,5\\text{ J}$), nhưng nó phải bỏ ra 1,2 đồng để đẩy pit-tông đi (sinh công $A = -1,2\\text{ J}$). Vậy trong ví còn dư thêm 0,3 đồng!",
        kid_extra: "Công khí đẩy pit-tông có độ lớn $F\\cdot s = 20 \\cdot 0,06 = 1,2\\text{ J}$. Vì khí TỰ ĐẨY (sinh công) nên theo quy ước $A = -1,2\\text{ J}$.",
        formula: "\\Delta U = A + Q \\quad (A = -F\\cdot s < 0)",
        steps: [
          "Đổi quãng đường: $s = 6,0\\text{ cm} = 0,06\\text{ m}$.",
          "Khí giãn nở sinh công nên $A = -F\\cdot s = -20 \\cdot 0,06 = -1,2\\text{ J}$.",
          "Khí nhận nhiệt nên $Q = +1,5\\text{ J}$.",
          "Độ biến thiên nội năng: $\\Delta U = A + Q = -1,2 + 1,5 = 0,3\\text{ J}$."
        ],
        trap: "Nhớ quy ước dấu $\\Delta U = A + Q$: khí SINH công phải ghi $A = -1,2\\text{ J}$ (dấu âm), đừng cộng thành $1,5 + 1,2 = 2,7$!"
      },
      note: ""
    },
    {
      id: "d1-p3-c5",
      part: 3,
      num: 5,
      topic: "nhiet-luong",
      question: "Một ấm nhôm khối lượng $500\\text{ g}$ chứa $2\\text{ kg}$ nước ở $30\\text{ }°\\text{C}$. Hiệu suất của bếp là $80\\%$. Sau $30\\text{ phút}$ đun, có $600\\text{ g}$ nước đã hóa hơi ở $100\\text{ }°\\text{C}$. Cho $c_{\\text{nhôm}} = 880\\text{ J/(kg.K)}$, $c_{\\text{nước}} = 4200\\text{ J/(kg.K)}$, $L = 2,2\\cdot 10^6\\text{ J/kg}$. Công suất của bếp đun bằng bao nhiêu Oát (W)?",
      image: null,
      answer: 1346,
      unit: "W",
      rounding_hint: "làm tròn đến chữ số hàng đơn vị",
      tolerance: 0.01,
      explain: {
        kid: "Bếp phải trả tiền nhiệt cho 3 việc: làm ấm cái vỏ nhôm lên 100 °C + làm nước nóng lên 100 °C + làm 0,6 kg nước bay hơi. Vì bếp chỉ tận dụng được 80% điện nên phải chia cho 0,8 rồi chia cho tổng số giây đun!",
        kid_extra: "Cứ tưởng tượng mỗi giây bếp chạy hết $P$ đồng tiền điện. Trong 30 phút = 1800 giây, bếp tiêu $P\\cdot 1800$ đồng, trong đó 80% đi vào ấm và nước.",
        formula: "Q_{\\text{ích}} = (m_1 c_1 + m_2 c_2)\\Delta t + m_{\\text{hơi}} L; \\quad P = \\frac{Q_{\\text{ích}}}{H \\cdot t}",
        steps: [
          "Nhiệt làm nóng ấm nhôm (0,5 kg, tăng 70 °C): $Q_1 = 0,5 \\cdot 880 \\cdot 70 = 30\\,800\\text{ J}$.",
          "Nhiệt làm nóng nước (2 kg, tăng 70 °C): $Q_2 = 2 \\cdot 4200 \\cdot 70 = 588\\,000\\text{ J}$.",
          "Nhiệt làm hóa hơi 0,6 kg nước: $Q_3 = 0,6 \\cdot 2,2\\cdot 10^6 = 1\\,320\\,000\\text{ J}$.",
          "Tổng nhiệt có ích: $Q_{\\text{ích}} = 30\\,800 + 588\\,000 + 1\\,320\\,000 = 1\\,938\\,800\\text{ J}$.",
          "Điện năng bếp tiêu thụ ($H = 0,8$): $Q_{\\text{tp}} = \\dfrac{1\\,938\\,800}{0,8} = 2\\,423\\,500\\text{ J}$.",
          "Công suất (30 phút = 1800 s): $P = \\dfrac{2\\,423\\,500}{1800} \\approx 1346,39 \\approx 1346\\text{ W}$."
        ],
        trap: "Đừng quên tính nhiệt làm nóng VỎ ẤM NHÔM (0,5 kg), và nhớ đổi 30 phút = 1800 giây!"
      },
      note: ""
    },
    {
      id: "d1-p3-c6",
      part: 3,
      num: 6,
      topic: "khi-li-tuong",
      question: "Khi một lượng khí $\\text{O}_2$ được rút ra để sử dụng thì áp suất khí trong bình chứa khí $\\text{O}_2$ bằng $36\\%$ áp suất khí khi chưa rút, nhiệt độ của bình khí không đổi. Khối lượng $\\text{O}_2$ đã được rút ra khỏi bình là bao nhiêu phần trăm so với khi chưa rút?",
      image: null,
      answer: 64,
      unit: "%",
      rounding_hint: "nhập số phần trăm (ví dụ 64)",
      tolerance: 0.01,
      explain: {
        kid: "Bình vẫn thế, nhiệt độ vẫn thế → áp suất đo thẳng xem trong bình còn lại bao nhiêu phần trăm số hạt! Áp suất còn 36% nghĩa là khí còn 36%, vậy đã rút ra 100% − 36% = 64%!",
        kid_extra: "Từ $pV = (m/M)RT$, khi $V, T, M$ không đổi thì $p$ tỉ lệ thuận trực tiếp với khối lượng $m$ trong bình.",
        formula: "\\frac{m_2}{m_1} = \\frac{p_2}{p_1} = 36\\% \\Rightarrow \\text{Đã rút} = 100\\% - 36\\% = 64\\%",
        steps: [
          "Vì $V$ và $T$ không đổi nên $m$ tỉ lệ thuận với $p$: $m_{\\text{còn}} = 36\\%\\, m_{\\text{đầu}}$.",
          "Phần trăm khối lượng đã rút ra: $100\\% - 36\\% = 64\\%$."
        ],
        trap: "Đề hỏi lượng ĐÃ RÚT RA chứ không phải lượng còn lại — đừng điền 36!"
      },
      note: ""
    }
  ]
};
