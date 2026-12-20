// Ngân hàng dữ liệu cho 2 Mini-Game:
// 1) tfBank: 56 mệnh đề Đúng/Sai tự đủ nghĩa 100% (không phụ thuộc hình/bảng)
// 2) matchPairs: 48 cặp Ghép Đôi (Trái <= 28 ký tự, Phải <= 20 ký tự, có conflictGroup chống trùng)
(function () {
  window.QUIZ_DATA = window.QUIZ_DATA || {};

  function TF(id, text, answer, explain, exams, cram) {
    return {
      id: "tf-" + String(id).padStart(2, "0"),
      text: text,
      answer: !!answer,
      explain: explain,
      exams: exams,
      cram: !!cram
    };
  }

  function PR(id, left, right, conflictGroup, exams, cram) {
    return {
      id: "mp-" + String(id).padStart(2, "0"),
      left: left,
      right: right,
      conflictGroup: conflictGroup,
      exams: exams,
      cram: !!cram
    };
  }

  // ===== 56 MỆNH ĐỀ ĐÚNG / SAI TỰ ĐỦ NGHĨA =====
  var tfBank = [
    // Nhóm 1: Cấu tạo chất, Chuyển thể, Brown & Nhiệt độ (10 mệnh đề)
    TF(1, "Khoảng cách giữa các phân tử càng lớn thì lực liên kết giữa chúng càng yếu.", true, "Đứng càng xa thì khó nắm tay nhau → lực liên kết yếu đi.", [1, 4, 6], true),
    TF(2, "Giữa các phân tử cấu tạo nên vật chất chỉ tồn tại lực hút, không có lực đẩy.", false, "Luôn có ĐỒNG THỜI cả lực hút lẫn lực đẩy giữa các phân tử!", [5, 6], true),
    TF(3, "Quá trình chuyển từ thể khí sang thể lỏng gọi là sự ngưng kết.", false, "Khí → Lỏng là NGƯNG TỤ; Khí → Rắn (sương muối) mới là ngưng kết!", [1, 5], true),
    TF(4, "Đá khô (CO₂ rắn) và sáp thơm chuyển thẳng từ rắn sang khí là sự thăng hoa.", true, "Rắn → Khí trực tiếp (bỏ qua lỏng) = thăng hoa.", [2, 5, 6], true),
    TF(5, "Sự bay hơi và sự sôi đều chỉ xảy ra trên bề mặt thoáng của chất lỏng.", false, "Bay hơi chỉ ở mặt thoáng; SÔI xảy ra cả trong lòng chất lỏng!", [2, 5], true),
    TF(6, "Khi giảm áp suất trên mặt thoáng của nước, nhiệt độ sôi của nước giảm xuống.", true, "Trên núi cao áp suất thấp nên nước sôi dưới 100 °C.", [3, 5], true),
    TF(7, "Thang nhiệt độ Kelvin không có giá trị âm (luôn lớn hơn hoặc bằng 0 K).", true, "0 K là độ không tuyệt đối (−273 °C) nên không có số âm.", [3, 6], true),
    TF(8, "Một độ chia trên thang Celsius lớn gấp 273 lần một độ chia trên thang Kelvin.", false, "Mỗi vạch chia bằng nhau (Δt = ΔT), chỉ lệch mốc 0 đúng 273!", [5, 6], true),
    TF(9, "Chuyển động Brown chứng tỏ các phân tử khí/lỏng chuyển động hỗn loạn không ngừng.", true, "Hạt khói/phấn hoa giật lắc vì bị phân tử vô hình va vào tứ phía.", [1, 4], true),
    TF(10, "Nóng chảy, hóa hơi và thăng hoa đều là các quá trình vật tỏa nhiệt ra môi trường.", false, "Chiều đi lên (Rắn → Lỏng → Khí) đều NHẬN (thu) nhiệt lượng!", [1, 3, 6], true),

    // Nhóm 2: Nội năng, Truyền nhiệt & Định luật I NĐLH (11 mệnh đề)
    TF(11, "Nội năng của một vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật.", true, "Nhớ rõ: của CÁC PHÂN TỬ (còn của cả vật là cơ năng).", [5, 6], true),
    TF(12, "Khi hai vật tiếp xúc nhau, nhiệt luôn tự truyền từ vật có nội năng lớn hơn sang vật có nội năng nhỏ hơn.", false, "Nhiệt chỉ truyền từ vật có NHIỆT ĐỘ cao hơn sang thấp hơn!", [2, 4, 6], true),
    TF(13, "Hai vật có cùng nhiệt độ tiếp xúc nhau thì không có sự truyền nhiệt giữa chúng.", true, "Bằng nhiệt độ = cân bằng nhiệt → ngừng truyền nhiệt.", [2, 4, 5], true),
    TF(14, "Khi vật nóng lên, ta nói \"nhiệt lượng của vật tăng lên\".", false, "Sai khái niệm! Phải nói \"NỘI NĂNG của vật tăng\"; nhiệt lượng chỉ là phần truyền đi.", [2, 4], true),
    TF(15, "Trong hệ thức ΔU = A + Q, khi khí giãn nở đẩy pít-tông thì công A mang dấu âm (A < 0).", true, "Khí tự sinh công (cho năng lượng ra ngoài) → A < 0.", [1, 4, 6], true),
    TF(16, "Cọ xát miếng kim loại lên bàn gỗ làm miếng kim loại nóng lên là do nó nhận công cơ học.", true, "Cọ xát/nén khí là cách làm tăng nội năng bằng THỰC HIỆN CÔNG.", [3, 6], true),
    TF(17, "Khi nung nóng khối khí trong bình kín vỏ cứng (thể tích không đổi), công khí thực hiện bằng 0.", true, "Đẳng tích (ΔV = 0) → không đẩy dịch chuyển → A = 0 và ΔU = Q.", [1, 3, 6], true),
    TF(18, "Trong suốt quá trình nước đá đang tan ở 0 °C, nhiệt độ không đổi nên nội năng của nó cũng không đổi.", false, "Nhiệt độ đứng yên nhưng đá vẫn nhận nhiệt để gỡ liên kết → NỘI NĂNG VẪN TĂNG!", [3, 4, 5, 6], true),
    TF(19, "Trong suốt quá trình nước tinh khiết đang sôi ở 100 °C, nhiệt lượng nhận vào chủ yếu làm tăng thế năng phân tử.", true, "Nhiệt dùng để tách phân tử nước thành hơi → thế năng tăng.", [3, 6], true),
    TF(20, "Nén nhanh một khối khí trong xilanh làm nội năng của khối khí tăng lên.", true, "Nén nhanh: khí nhận công (A > 0), chưa kịp tỏa nhiệt → nóng lên, U tăng.", [2, 5, 6], true),
    TF(21, "Nếu một hệ vừa nhận nhiệt (Q > 0) vừa nhận công (A > 0) thì nội năng của hệ chắc chắn tăng.", true, "ΔU = A + Q > 0 → ví tiền tăng chắc chắn!", [1, 4], true),

    // Nhóm 3: Nhiệt dung riêng, Nóng chảy, Hóa hơi & Bẫy đo λ (11 mệnh đề)
    TF(22, "Đơn vị của nhiệt dung riêng trong hệ SI là J/(kg·K).", true, "Nhiệt cho 1 kg chất nóng thêm 1 K → J/(kg·K).", [1, 6], true),
    TF(23, "Đơn vị của nhiệt nóng chảy riêng và nhiệt hóa hơi riêng trong hệ SI đều là J/kg.", true, "Chuyển thể không đổi nhiệt độ nên chỉ chia cho kg → J/kg.", [4, 5, 6], true),
    TF(24, "Nhiệt dung riêng là nhiệt lượng cần cung cấp để làm vật bất kỳ tăng thêm 1 °C.", false, "Thiếu chữ \"1 kg\"! Cho vật bất kỳ là nhiệt dung C (J/K), không phải c.", [4, 6], true),
    TF(25, "Nước thường được dùng làm chất làm mát động cơ vì nước có nhiệt dung riêng rất lớn.", true, "Nước hút được nhiều nhiệt mà chính nó tăng nhiệt độ ít.", [2, 6], true),
    TF(26, "Nhiệt nóng chảy riêng của chất rắn phụ thuộc vào khối lượng của vật rắn bị tan chảy.", false, "λ chỉ phụ thuộc bản chất chất rắn, KHÔNG phụ thuộc khối lượng m!", [1, 3], true),
    TF(27, "Nhiệt lượng Q cần cung cấp để hóa hơi hoàn toàn chất lỏng phụ thuộc vào khối lượng và bản chất chất lỏng.", true, "Q = m·L nên phụ thuộc cả m (khối lượng) lẫn L (bản chất).", [5, 6], true),
    TF(28, "Chất rắn kết tinh có nhiệt độ nóng chảy xác định, thể hiện bằng đoạn nằm ngang trên đồ thị nhiệt độ – thời gian.", true, "Đoạn ngang là lúc đang nóng chảy/đông đặc ở nhiệt độ cố định.", [4, 5, 6], true),
    TF(29, "Trong quá trình nước đang sôi bay hơi đều, đồ thị khối lượng nước còn lại theo thời gian là đường dốc xuống.", true, "Nước hóa hơi dần nên lượng nước còn lại giảm đều theo thời gian.", [3], true),
    TF(30, "Khi đo nhiệt nóng chảy riêng của nước đá, nếu quên trừ lượng đá tự tan do môi trường thì λ đo được sẽ nhỏ hơn thực tế.", true, "Mẫu số m bị tính lớn hơn thật → λ = Q/m ra NHỎ hơn thật!", [3, 6], true),
    TF(31, "Khi đun nóng một vật bằng dây điện trở công suất P, lúc nhiệt độ vật đã ổn định (đứng yên) thì nhiệt tỏa ra môi trường bằng nhiệt dây điện cung cấp.", true, "Nhiệt vào = nhiệt ra thì nhiệt độ mới đứng yên.", [2], false),
    TF(32, "Nhiệt lượng tỏa ra trên dây điện trở có hiệu điện thế U, dòng điện I trong thời gian Δt là Q = U·I·Δt.", true, "Công suất điện P = U·I, nhân thời gian Δt ra Q = U·I·Δt.", [2, 3], false),

    // Nhóm 4: Các đẳng quá trình, Đồ thị & Công thức khí (12 mệnh đề)
    TF(33, "Khối lượng khí là một trong ba thông số trạng thái của một lượng khí lí tưởng xác định.", false, "3 thông số trạng thái là áp suất p, thể tích V và nhiệt độ tuyệt đối T!", [4, 6], true),
    TF(34, "Trong quá trình đẳng nhiệt (định luật Boyle), áp suất của khối khí tỉ lệ nghịch với thể tích.", true, "T không đổi → p·V = hằng số → bóp nhỏ V thì p tăng.", [1, 2, 5, 6], true),
    TF(35, "Trong quá trình đẳng áp (định luật Charles), thể tích chất khí tỉ lệ thuận với nhiệt độ đo bằng độ Celsius (°C).", false, "BẪY KINH ĐIỂN! V tỉ lệ thuận với Kelvin (T), KHÔNG tỉ lệ với °C!", [1, 4, 6], true),
    TF(36, "Đồ thị đẳng nhiệt trong hệ tọa độ (p, V) là một đường thẳng đi qua gốc tọa độ O.", false, "p·V = const nên đồ thị (p, V) là đường CONG hyperbol!", [2, 5], true),
    TF(37, "Đồ thị đẳng áp trong hệ tọa độ (V, T) theo thang Kelvin là đường thẳng kéo dài đi qua gốc tọa độ O(0,0).", true, "V = const·T → kéo dài đi qua O(0,0).", [3, 4], true),
    TF(38, "Đồ thị đẳng áp trong hệ tọa độ (V, t) theo độ Celsius cắt trục nhiệt độ Ot tại điểm xấp xỉ −273 °C.", true, "V = 0 ứng với 0 K = −273 °C, không đi qua gốc (0 °C).", [1, 4, 6], true),
    TF(39, "Khi bị nén đẳng áp, nhiệt độ và nội năng của một khối khí lí tưởng xác định đều giảm.", true, "Đẳng áp: V giảm → T giảm → nội năng khí lí tưởng giảm.", [1, 6], true),
    TF(40, "Trong quá trình làm lạnh đẳng tích một khối khí lí tưởng xác định, áp suất khí giảm còn khối lượng riêng không đổi.", true, "Bình cứng (V giữ) nên ρ = m/V giữ nguyên; T giảm nên p giảm.", [1, 4], true),
    TF(41, "Hằng số trong phương trình pV/T = const không phụ thuộc vào khối lượng và bản chất chất khí.", false, "pV/T = nR = (m/M)R → phụ thuộc cả khối lượng m và bản chất M!", [4], true),
    TF(42, "Trên hệ tọa độ (p, V), đường biểu diễn quá trình đẳng áp là đường thẳng nằm ngang vuông góc trục Op.", true, "p giữ nguyên một mức cao → đường nằm ngang!", [5], true),
    TF(43, "Một chu trình khép kín đi ngược chiều kim đồng hồ trên đồ thị (p, V) tương ứng với quá trình khí nhận công.", true, "Xuôi kim đồng hồ = khí sinh công; Ngược kim đồng hồ = khí nhận công!", [5, 6], true),
    TF(44, "Khi khí lí tưởng thực hiện xong một chu trình khép kín (quay về trạng thái đầu), độ biến thiên nội năng của khí bằng 0.", true, "Quay về đúng nhiệt độ ban đầu → ΔU = 0!", [3, 6], true),

    // Nhóm 5: Khí lí tưởng vi mô, Áp suất & Động năng (9 mệnh đề)
    TF(45, "Nội năng của một lượng khí lí tưởng xác định chỉ phụ thuộc vào nhiệt độ, không phụ thuộc vào thể tích.", true, "Khí lí tưởng bỏ qua tương tác ở xa → thế năng = 0 → U chỉ theo T.", [2, 3, 6], true),
    TF(46, "Trong mô hình khí lí tưởng, ta có thể bỏ qua kích thước các phân tử so với khoảng cách giữa chúng.", true, "Phân tử khí lí tưởng được coi như chất điểm.", [3], true),
    TF(47, "Khi phân tử khí lí tưởng va chạm vào thành bình, nó truyền động lượng cho thành bình rồi dừng lại.", false, "Va chạm đàn hồi: phân tử BẬT NGƯỢC LẠI chứ không dừng lại!", [3], true),
    TF(48, "Áp suất khí trong bình kín tăng khi nung nóng là do số lượng phân tử khí trong bình tăng lên.", false, "Số hạt giữ nguyên; áp suất tăng vì hạt chạy NHANH hơn, đập mạnh & nhiều hơn!", [2, 3, 5], true),
    TF(49, "Động năng tịnh tiến trung bình của phân tử khí lí tưởng tỉ lệ thuận với nhiệt độ tuyệt đối T (Wđ = 3/2 kT).", true, "Chỉ phụ thuộc bậc nhất vào T (Kelvin).", [2, 5, 6], true),
    TF(50, "Hệ thức tính áp suất khí theo mô hình động học phân tử là p = (1/3) μ·m·v̄².", true, "Nhớ đúng hệ số 1/3 cho áp suất (và 3/2 cho động năng).", [2], true),
    TF(51, "Khi đun nóng đẳng tích khí lí tưởng trong bình kín, mật độ phân tử khí không thay đổi.", true, "Số hạt N giữ nguyên, thể tích V giữ nguyên → μ = N/V không đổi.", [4, 6], true),
    TF(52, "Khi đun nóng đẳng áp khí lí tưởng, mật độ phân tử khí giảm tỉ lệ nghịch với nhiệt độ tuyệt đối T.", true, "Nóng thì V nở tỉ lệ thuận T → mật độ μ = N/V giảm tỉ lệ nghịch T.", [4], true),
    TF(53, "Ở cùng nhiệt độ và mật độ phân tử, phân tử khí lí tưởng có kích thước lớn hơn sẽ gây ra áp suất lớn hơn.", false, "p = μkT: áp suất khí lí tưởng KHÔNG phụ thuộc kích thước phân tử!", [4], false),

    // Nhóm 6: Từ trường & Lực từ cơ bản (3 mệnh đề theo Đề 2)
    TF(54, "Từ trường của một nam châm thẳng giống với từ trường tạo bởi một ống dây có dòng điện chạy qua.", true, "Ống dây có dòng điện tạo từ trường giống hệt nam châm thẳng.", [2], true),
    TF(55, "Lực từ tác dụng lên đoạn dây dẫn mang dòng điện luôn nằm trong mặt phẳng chứa dây dẫn và cảm ứng từ B.", false, "SAI! Lực từ luôn VUÔNG GÓC với mặt phẳng chứa dây và B!", [2, 6], true),
    TF(56, "Độ lớn lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện trong từ trường đều tỉ lệ thuận với cường độ dòng điện I và chiều dài l.", true, "F = B·I·l·sinα → tỉ lệ thuận với cả I và l.", [2, 6], true)
  ];

  // ===== 48 CẶP GHÉP ĐÔI THẦN TỐC (Trái <= 28 ký tự, Phải <= 20 ký tự) =====
  var matchPairs = [
    // Cấu tạo chất & 6 chuyển thể & Nhiệt độ (10 cặp)
    PR(1, "Khí → Lỏng (tường đổ mồ hôi)", "Ngưng tụ", "chuyen-ngung-tu", [1, 3, 5], true),
    PR(2, "Khí → Rắn (sương muối)", "Ngưng kết", "chuyen-ngung-ket", [1, 5], true),
    PR(3, "Rắn → Khí (đá khô, sáp thơm)", "Thăng hoa", "chuyen-thang-hoa", [2, 5, 6], true),
    PR(4, "Hóa hơi chỉ ở mặt thoáng", "Sự bay hơi", "bay-hoi", [2, 5], true),
    PR(5, "Hóa hơi cả trong lòng lỏng", "Sự sôi", "su-soi", [2, 3, 5], true),
    PR(6, "Đổi độ C sang Kelvin", "T = t + 273", "doi-kelvin", [1, 2, 3, 4, 5, 6], true),
    PR(7, "Thang nhiệt không có số âm", "Thang Kelvin (K)", "thang-kelvin", [3, 6], true),
    PR(8, "Độ chia °C và độ chia K", "Δt = ΔT", "do-chia-t", [5, 6], true),
    PR(9, "Số phân tử trong m gam chất", "N = (m/M)·Nₐ", "so-phan-tu", [1, 6], true),
    PR(10, "Hạt khói giật lắc loạn xạ", "Chuyển động Brown", "brown", [1, 4], true),

    // Nội năng & Định luật I NĐLH (9 cặp)
    PR(11, "Định luật I nhiệt động lực", "ΔU = A + Q", "dl1-ndlh", [1, 3, 4, 5, 6], true),
    PR(12, "Khí giãn nở đẩy pít-tông", "Sinh công (A < 0)", "sinh-cong", [1, 4, 6], true),
    PR(13, "Khí bị nén từ bên ngoài", "Nhận công (A > 0)", "nhan-cong", [1, 5, 6], true),
    PR(14, "Khí truyền nhiệt ra ngoài", "Tỏa nhiệt (Q < 0)", "dau-q-am", [1, 5], true),
    PR(15, "Đun nóng bình kín cứng", "A = 0, ΔU = Q", "dang-tich", [1, 3, 4, 6], true),
    PR(16, "Hai vật bằng nhiệt độ", "Cân bằng nhiệt", "can-bang-nhiet", [2, 3, 4, 5, 6], true),
    PR(17, "Cọ xát kim loại nóng lên", "Thực hiện công", "nhan-cong", [3, 6], true),
    PR(18, "Chiều tự truyền nhiệt năng", "Nhiệt độ cao → thấp", "chieu-truyen-nhiet", [2, 3, 4, 6], true),
    PR(19, "Đang nóng chảy / đang sôi", "Δt = 0, U tăng", "chuyen-the-u", [3, 4, 5, 6], true),

    // Nhiệt lượng, Nhiệt dung, Nóng chảy, Hóa hơi (10 cặp)
    PR(20, "Công thức làm nóng vật", "Q = m·c·Δt", "ct-q-mc", [1, 2, 3, 4, 5, 6], true),
    PR(21, "Công thức nóng chảy", "Q = λ·m", "ct-q-lam", [1, 3, 4, 5, 6], true),
    PR(22, "Công thức hóa hơi", "Q = L·m", "ct-q-l", [1, 3, 5, 6], true),
    PR(23, "Đơn vị nhiệt dung riêng c", "J/(kg·K)", "dv-c", [1, 4, 6], true),
    PR(24, "Đơn vị nhiệt nóng chảy λ", "J/kg", "dv-lam-l", [1, 4, 5, 6], true),
    PR(25, "Đơn vị nhiệt hóa hơi L", "J/kg", "dv-lam-l", [1, 5, 6], false),
    PR(26, "Đơn vị nhiệt dung cả vật C", "J/K hoặc J/°C", "dv-c-hoa", [3, 6], true),
    PR(27, "Nước làm mát động cơ vì", "c nước rất lớn", "nuoc-lam-mat", [2, 6], true),
    PR(28, "Hiệu suất bếp đun H", "Q_ích / Q_tp", "hieu-suat", [1, 2, 5, 6], true),
    PR(29, "Không trừ đá tự tan khi đo λ", "λ đo nhỏ hơn thật", "sai-so-lam", [3, 6], true),

    // Khí lí tưởng & Các định luật & Đồ thị (11 cặp)
    PR(30, "Định luật Boyle (T const)", "p·V = const", "boyle", [1, 2, 3, 5, 6], true),
    PR(31, "Định luật Charles (p const)", "V/T = const", "charles", [1, 2, 4, 5, 6], true),
    PR(32, "Đẳng tích (V không đổi)", "p/T = const", "dang-tich", [1, 2, 3, 4, 6], true),
    PR(33, "Phương trình Clapeyron", "p·V = n·R·T", "clapeyron", [1, 4, 5, 6], true),
    PR(34, "Bộ 3 thông số trạng thái", "p, V và T (Kelvin)", "thong-so-tt", [4, 6], true),
    PR(35, "Đồ thị đẳng nhiệt (p, V)", "Đường cong hyperbol", "dt-boyle", [2, 5], true),
    PR(36, "Đồ thị đẳng áp (p, V)", "Đường nằm ngang", "dt-dang-ap-pv", [5], true),
    PR(37, "Đồ thị V–T (Kelvin) đẳng áp", "Thẳng qua gốc O", "dt-vt-k", [3, 4], true),
    PR(38, "Đồ thị V–t (°C) đẳng áp", "Cắt trục tại −273 °C", "dt-vt-c", [1, 4, 6], true),
    PR(39, "Chu trình p–V xuôi kim đ.hồ", "Khí sinh công", "sinh-cong", [6], true),
    PR(40, "Chu trình p–V ngược kim đ.hồ", "Khí nhận công", "nhan-cong", [5], true),

    // Áp suất vi mô, Động năng, Mật độ & Từ trường (8 cặp)
    PR(41, "Áp suất khí theo động học", "p = (1/3)μ·m·v̄²", "ap-suat-vi-mo", [2], true),
    PR(42, "Động năng TB phân tử khí", "Wđ = (3/2)k·T", "dong-nang-tb", [2, 3, 5, 6], true),
    PR(43, "Khối lượng riêng khí ρ", "p / (ρ·T) = const", "khoi-luong-rieng", [3, 5], true),
    PR(44, "Ống thủy ngân miệng lên", "p = p₀ + h", "ong-thuy-ngan", [4], true),
    PR(45, "Rút khí bình kín (V const)", "m₂/m₁ = p₂T₁/(p₁T₂)", "rut-khi", [1, 2], true),
    PR(46, "Mật độ khí khi đun đẳng tích", "Không đổi (μ = N/V)", "mat-do-dt", [4, 6], true),
    PR(47, "Từ trường nam châm thẳng", "Giống ống dây có I", "nam-cham-thang", [2], true),
    PR(48, "Phương lực từ F = B·I·l·sinα", "Vuông góc mp(I, B)", "luc-tu", [2, 6], true)
  ];

  window.QUIZ_DATA.games = {
    tfBank: tfBank,
    matchPairs: matchPairs
  };
})();
