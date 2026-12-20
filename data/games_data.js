// Ngân hàng dữ liệu cho 2 Mini-Game:
// 1) tfBank: 56 mệnh đề Đúng/Sai tự đủ nghĩa 100% (có giải thích đầu đuôi dễ hiểu)
// 2) matchPairs: 48 cặp Ghép Đôi chia 5 chủ đề rõ ràng (Trái <= 28 ký tự, Phải <= 20 ký tự, có conflictGroup + why)
(function () {
  window.QUIZ_DATA = window.QUIZ_DATA || {};

  var matchTopics = {
    1: { id: 1, name: "Chuyển thể & Nhiệt độ", intro: "6 phép đổi thể Rắn–Lỏng–Khí, thang Kelvin và chuyển động phân tử." },
    2: { id: 2, name: "Nội năng & Công – Nhiệt", intro: "Quy ước dấu ΔU = A + Q, truyền nhiệt và thực hiện công." },
    3: { id: 3, name: "Nhiệt lượng & Đơn vị", intro: "3 công thức tính nhiệt Q và đơn vị dễ nhầm của c, λ, L, C." },
    4: { id: 4, name: "Định luật Khí & Đồ thị", intro: "Boyle, Charles, Đẳng tích, Clapeyron và hình dạng đồ thị." },
    5: { id: 5, name: "Khí vi mô & Từ trường", intro: "Áp suất động học, động năng phân tử, cột thủy ngân và lực từ." }
  };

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

  function PR(id, left, right, conflictGroup, exams, cram, topic, why) {
    return {
      id: "mp-" + String(id).padStart(2, "0"),
      left: left,
      right: right,
      conflictGroup: conflictGroup,
      exams: exams,
      cram: !!cram,
      topic: topic,
      why: why
    };
  }

  // ===== 56 MỆNH ĐỀ ĐÚNG / SAI TỰ ĐỦ NGHĨA =====
  var tfBank = [
    // Nhóm 1: Cấu tạo chất, Chuyển thể, Brown & Nhiệt độ (10 mệnh đề)
    TF(1, "Khoảng cách giữa các phân tử càng lớn thì lực liên kết giữa chúng càng yếu.", true, "Tưởng tượng 2 bạn nắm tay nhau: đứng càng xa thì càng khó giữ tay → lực liên kết yếu đi (vì vậy chất khí lỏng lẻo hơn chất rắn).", [1, 4, 6], true),
    TF(2, "Giữa các phân tử cấu tạo nên vật chất chỉ tồn tại lực hút, không có lực đẩy.", false, "Sai! Giữa các phân tử LUÔN có đồng thời cả lực hút (giữ vật không tan rã) lẫn lực đẩy (ngăn vật bị ép bẹp dúm).", [5, 6], true),
    TF(3, "Quá trình chuyển từ thể khí sang thể lỏng gọi là sự ngưng kết.", false, "Sai tên gọi! Khí → Lỏng (hơi nước đọng thành giọt) gọi là NGƯNG TỤ. Còn Khí → Rắn (hơi nước thành sương muối) mới là NGƯNG KẾT.", [1, 5], true),
    TF(4, "Đá khô (CO₂ rắn) và sáp thơm chuyển thẳng từ rắn sang khí là sự thăng hoa.", true, "Đúng! Đi thẳng từ Rắn → Khí mà bỏ qua giai đoạn chảy thành nước (lỏng) gọi là sự thăng hoa.", [2, 5, 6], true),
    TF(5, "Sự bay hơi và sự sôi đều chỉ xảy ra trên bề mặt thoáng của chất lỏng.", false, "Sai! Quần áo phơi khô (bay hơi) chỉ xảy ra ở mặt thoáng; còn nồi nước SÔI thì bong bóng nổi lên từ tận đáy → xảy ra cả trong lòng chất lỏng!", [2, 5], true),
    TF(6, "Khi giảm áp suất trên mặt thoáng của nước, nhiệt độ sôi của nước giảm xuống.", true, "Đúng! Áp suất đè lên mặt nước càng nhẹ thì phân tử nước càng dễ thoát thành hơi → trên núi cao nước sôi ở dưới 100 °C.", [3, 5], true),
    TF(7, "Thang nhiệt độ Kelvin không có giá trị âm (luôn lớn hơn hoặc bằng 0 K).", true, "Đúng! 0 K (tức −273 °C) là lạnh nhất vũ trụ (độ không tuyệt đối), không thể lạnh hơn nữa nên thang Kelvin không bao giờ có số âm.", [3, 6], true),
    TF(8, "Một độ chia trên thang Celsius lớn gấp 273 lần một độ chia trên thang Kelvin.", false, "Bẫy rất hay gặp! Mỗi vạch 1 °C và 1 K có kích thước BẰNG HỆT NHAU (Δt = ΔT), chúng chỉ đặt mốc số 0 lệch nhau 273 độ thôi.", [5, 6], true),
    TF(9, "Chuyển động Brown chứng tỏ các phân tử khí/lỏng chuyển động hỗn loạn không ngừng.", true, "Đúng! Hạt khói tự giật lắc loạn xạ dưới kính hiển vi là vì bị hàng tỉ phân tử không khí vô hình chạy lung tung va vào tứ phía.", [1, 4], true),
    TF(10, "Nóng chảy, hóa hơi và thăng hoa đều là các quá trình vật tỏa nhiệt ra môi trường.", false, "Sai chiều! Đi lên từ trật tự sang tự do (Rắn → Lỏng → Khí) đều phải NẠP (thu) nhiệt lượng để bẻ gãy liên kết (giống đun đá tan thành nước rồi bốc hơi).", [1, 3, 6], true),

    // Nhóm 2: Nội năng, Truyền nhiệt & Định luật I NĐLH (11 mệnh đề)
    TF(11, "Nội năng của một vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật.", true, "Đúng định nghĩa SGK! Nhớ phải có chữ \"của CÁC PHÂN TỬ\" (còn động năng + thế năng của cả vật bay ngoài trời là cơ năng).", [5, 6], true),
    TF(12, "Khi hai vật tiếp xúc nhau, nhiệt luôn tự truyền từ vật có nội năng lớn hơn sang vật có nội năng nhỏ hơn.", false, "Bẫy kinh điển! Nhiệt chỉ tự truyền từ vật có NHIỆT ĐỘ cao hơn sang vật có nhiệt độ thấp hơn (1 cốc nước sôi nội năng nhỏ hơn cả hồ nước lạnh, nhưng vẫn truyền nhiệt sang hồ!).", [2, 4, 6], true),
    TF(13, "Hai vật có cùng nhiệt độ tiếp xúc nhau thì không có sự truyền nhiệt giữa chúng.", true, "Đúng! Cùng nhiệt độ gọi là trạng thái cân bằng nhiệt → nhiệt không truyền qua lại nữa.", [2, 4, 5], true),
    TF(14, "Khi vật nóng lên, ta nói \"nhiệt lượng của vật tăng lên\".", false, "Sai thuật ngữ! Vật chỉ chứa NỘI NĂNG (nên nói nội năng tăng), còn nhiệt lượng Q chỉ là phần năng lượng ĐANG TRUYỀN từ vật này sang vật khác.", [2, 4], true),
    TF(15, "Trong hệ thức ΔU = A + Q, khi khí giãn nở đẩy pít-tông thì công A mang dấu âm (A < 0).", true, "Đúng quy ước dấu! Coi nội năng U như ví tiền của khí: khí tự đẩy pít-tông là khí chi sức ra ngoài (sinh công) → ví bớt đi → A < 0.", [1, 4, 6], true),
    TF(16, "Cọ xát miếng kim loại lên bàn gỗ làm miếng kim loại nóng lên là do nó nhận công cơ học.", true, "Đúng! Có 2 cách làm đổi nội năng: truyền nhiệt (đặt lên bếp) và thực hiện công (cọ xát, nén, bẻ cong). Cọ xát là thực hiện công.", [3, 6], true),
    TF(17, "Khi nung nóng khối khí trong bình kín vỏ cứng (thể tích không đổi), công khí thực hiện bằng 0.", true, "Đúng! Vỏ bình cứng nên khí không giãn ra hay nén lại được (ΔV = 0) → không đẩy được gì → công A = 0, mọi nhiệt nhận vào làm tăng nội năng (ΔU = Q).", [1, 3, 6], true),
    TF(18, "Trong suốt quá trình nước đá đang tan ở 0 °C, nhiệt độ không đổi nên nội năng của nó cũng không đổi.", false, "Bẫy rất hay sai! Tuy nhiệt độ đứng yên ở 0 °C, nhưng cục đá vẫn liên tục hút nhiệt để phá liên kết rắn → thế năng phân tử tăng → NỘI NĂNG VẪN TĂNG!", [3, 4, 5, 6], true),
    TF(19, "Trong suốt quá trình nước tinh khiết đang sôi ở 100 °C, nhiệt lượng nhận vào chủ yếu làm tăng thế năng phân tử.", true, "Đúng! Lúc sôi nhiệt độ giữ nguyên 100 °C nên động năng phân tử không đổi; nhiệt bếp đun vào dùng để tách phân tử nước ra xa thành hơi → thế năng tăng.", [3, 6], true),
    TF(20, "Nén nhanh một khối khí trong xilanh làm nội năng của khối khí tăng lên.", true, "Đúng! Nén nhanh là ta ấn lực vào khí (khí nhận công A > 0), khí chưa kịp tỏa nhiệt ra ngoài nên nóng lên → nội năng tăng (như bơm xe đạp thấy nóng ống bơm).", [2, 5, 6], true),
    TF(21, "Nếu một hệ vừa nhận nhiệt (Q > 0) vừa nhận công (A > 0) thì nội năng của hệ chắc chắn tăng.", true, "Đúng! Trong ΔU = A + Q, cả A và Q đều dương giống như vừa được cho tiền vừa trúng thưởng → ΔU > 0, nội năng chắc chắn tăng.", [1, 4], true),

    // Nhóm 3: Nhiệt dung riêng, Nóng chảy, Hóa hơi & Bẫy đo λ (11 mệnh đề)
    TF(22, "Đơn vị của nhiệt dung riêng trong hệ SI là J/(kg·K).", true, "Đúng! Nhiệt dung riêng c = Q/(m·ΔT): lấy Jun (J) chia cho khối lượng (kg) và độ tăng nhiệt (K) → J/(kg·K).", [1, 6], true),
    TF(23, "Đơn vị của nhiệt nóng chảy riêng và nhiệt hóa hơi riêng trong hệ SI đều là J/kg.", true, "Đúng! Lúc nóng chảy hay hóa hơi, nhiệt độ KHÔNG đổi nên công thức Q = λ·m và Q = L·m chỉ có m (không có ΔT) → đơn vị là J/kg.", [4, 5, 6], true),
    TF(24, "Nhiệt dung riêng là nhiệt lượng cần cung cấp để làm vật bất kỳ tăng thêm 1 °C.", false, "Bẫy thiếu chữ! Phải là làm \"1 kg chất\" tăng thêm 1 °C mới là nhiệt dung RIÊNG (c). Còn cho cả vật bất kỳ gọi là nhiệt dung (C).", [4, 6], true),
    TF(25, "Nước thường được dùng làm chất làm mát động cơ vì nước có nhiệt dung riêng rất lớn.", true, "Đúng! Nhiệt dung riêng lớn (4200 J/kg·K) nghĩa là nước hút được rất nhiều nhiệt nóng từ động cơ mà bản thân nước chỉ nóng lên rất chậm.", [2, 6], true),
    TF(26, "Nhiệt nóng chảy riêng của chất rắn phụ thuộc vào khối lượng của vật rắn bị tan chảy.", false, "Sai! λ là \"tính nết riêng\" của từng chất (ví dụ nước đá luôn là 3,34·10⁵ J/kg), dù là 1 viên đá nhỏ hay tảng băng to thì λ vẫn y hệt nhau.", [1, 3], true),
    TF(27, "Nhiệt lượng Q cần cung cấp để hóa hơi hoàn toàn chất lỏng phụ thuộc vào khối lượng và bản chất chất lỏng.", true, "Đúng! Vì Q = L·m nên muốn đun cạn hết nước: nước càng nhiều (m lớn) và chất càng khó bay hơi (L lớn) thì càng tốn nhiều nhiệt Q.", [5, 6], true),
    TF(28, "Chất rắn kết tinh có nhiệt độ nóng chảy xác định, thể hiện bằng đoạn nằm ngang trên đồ thị nhiệt độ – thời gian.", true, "Đúng! Khi đá đang tan ở 0 °C, thời gian cứ trôi nhưng nhiệt độ đứng im một mức → vẽ ra 1 đoạn thẳng nằm ngang trên đồ thị.", [4, 5, 6], true),
    TF(29, "Trong quá trình nước đang sôi bay hơi đều, đồ thị khối lượng nước còn lại theo thời gian là đường dốc xuống.", true, "Đúng! Nước sôi bốc hơi bay đi dần nên lượng nước còn lại trong nồi giảm đều theo thời gian → đường thẳng đi xuống.", [3], true),
    TF(30, "Khi đo nhiệt nóng chảy riêng của nước đá, nếu quên trừ lượng đá tự tan do môi trường thì λ đo được sẽ nhỏ hơn thực tế.", true, "Đúng bẫy thí nghiệm! Công thức λ = Q/m: quên trừ đá tự tan làm mẫu số m bị to hơn thực tế → chia cho số to hơn nên kết quả λ ra NHỎ hơn thật.", [3, 6], true),
    TF(31, "Khi đun nóng một vật bằng dây điện trở công suất P, lúc nhiệt độ vật đã ổn định (đứng yên) thì nhiệt tỏa ra môi trường bằng nhiệt dây điện cung cấp.", true, "Đúng! Giống cái bể nước có vòi bơm vào và lỗ chảy ra: mực nước đứng yên khi lượng nước vào = lượng nước ra → nhiệt dây cấp = nhiệt tỏa ra phòng.", [2], false),
    TF(32, "Nhiệt lượng tỏa ra trên dây điện trở có hiệu điện thế U, dòng điện I trong thời gian Δt là Q = U·I·Δt.", true, "Đúng! Công suất điện là P = U·I (nhiệt tỏa trong 1 giây), nhân với thời gian đun Δt sẽ ra tổng nhiệt lượng Q = P·Δt = U·I·Δt.", [2, 3], false),

    // Nhóm 4: Các đẳng quá trình, Đồ thị & Công thức khí (12 mệnh đề)
    TF(33, "Khối lượng khí là một trong ba thông số trạng thái của một lượng khí lí tưởng xác định.", false, "Sai! 3 thông số trạng thái mô tả một bình khí là: áp suất p, thể tích V và nhiệt độ tuyệt đối T (còn khối lượng m đã cố định sẵn trong bình rồi).", [4, 6], true),
    TF(34, "Trong quá trình đẳng nhiệt (định luật Boyle), áp suất của khối khí tỉ lệ nghịch với thể tích.", true, "Đúng! Giữ nguyên nhiệt độ (đẳng nhiệt): bóp nhỏ quả bóng (V giảm một nửa) thì khí bên trong nén căng gấp đôi (p tăng gấp đôi) → p·V = hằng số.", [1, 2, 5, 6], true),
    TF(35, "Trong quá trình đẳng áp (định luật Charles), thể tích chất khí tỉ lệ thuận với nhiệt độ đo bằng độ Celsius (°C).", false, "Bẫy chết người! Thể tích V chỉ tỉ lệ thuận với nhiệt độ tuyệt đối KELVIN (T = t + 273), tuyệt đối KHÔNG tỉ lệ thuận với độ C (°C)!", [1, 4, 6], true),
    TF(36, "Đồ thị đẳng nhiệt trong hệ tọa độ (p, V) là một đường thẳng đi qua gốc tọa độ O.", false, "Sai hình dạng! Vì p và V tỉ lệ nghịch (p·V = const) nên trên hệ trục (p, V) nó vẽ thành ĐƯỜNG CONG hyperbol, không bao giờ cắt trục.", [2, 5], true),
    TF(37, "Đồ thị đẳng áp trong hệ tọa độ (V, T) theo thang Kelvin là đường thẳng kéo dài đi qua gốc tọa độ O(0,0).", true, "Đúng! Vì V/T = const (V tỉ lệ thuận T theo thang Kelvin), nên đường thẳng kéo dài đi thẳng qua gốc tọa độ O(0,0).", [3, 4], true),
    TF(38, "Đồ thị đẳng áp trong hệ tọa độ (V, t) theo độ Celsius cắt trục nhiệt độ Ot tại điểm xấp xỉ −273 °C.", true, "Đúng! Khi thể tích giảm về 0 thì nhiệt độ là 0 K, đổi sang độ C chính là −273 °C → đường thẳng cắt trục Ot tại −273 °C (chứ không qua 0 °C).", [1, 4, 6], true),
    TF(39, "Khi bị nén đẳng áp, nhiệt độ và nội năng của một khối khí lí tưởng xác định đều giảm.", true, "Đúng! Nén nghĩa là thể tích V giảm; mà đẳng áp có V/T = const nên T cũng giảm theo → với khí lí tưởng, T giảm là nội năng U giảm ngay.", [1, 6], true),
    TF(40, "Trong quá trình làm lạnh đẳng tích một khối khí lí tưởng xác định, áp suất khí giảm còn khối lượng riêng không đổi.", true, "Đúng! Đẳng tích là bình kín cứng (m và V đều giữ nguyên) nên khối lượng riêng ρ = m/V không đổi; làm lạnh (T giảm) thì khí đập yếu đi nên áp suất p giảm.", [1, 4], true),
    TF(41, "Hằng số trong phương trình pV/T = const không phụ thuộc vào khối lượng và bản chất chất khí.", false, "Sai! Ta có pV/T = n·R = (m/M)·R. Vậy hằng số này phụ thuộc cả vào khối lượng m lẫn khối lượng mol M (bản chất khí).", [4], true),
    TF(42, "Trên hệ tọa độ (p, V), đường biểu diễn quá trình đẳng áp là đường thẳng nằm ngang vuông góc trục Op.", true, "Đúng! Trục p dựng đứng: đẳng áp là giữ nguyên 1 mức áp suất p không đổi nên vẽ ra một đường nằm ngang song song trục V.", [5], true),
    TF(43, "Một chu trình khép kín đi ngược chiều kim đồng hồ trên đồ thị (p, V) tương ứng với quá trình khí nhận công.", true, "Đúng mẹo đồ thị! Trên hệ (p, V): đi XUÔI kim đồng hồ = khí SINH công; đi NGƯỢC kim đồng hồ = đường nén nằm trên đường giãn → khí NHẬN công.", [5, 6], true),
    TF(44, "Khi khí lí tưởng thực hiện xong một chu trình khép kín (quay về trạng thái đầu), độ biến thiên nội năng của khí bằng 0.", true, "Đúng! Đi một vòng rồi quay về đúng điểm xuất phát tức là nhiệt độ T cuối = T đầu → nội năng khí lí tưởng không thay đổi → ΔU = 0!", [3, 6], true),

    // Nhóm 5: Khí lí tưởng vi mô, Áp suất & Động năng (9 mệnh đề)
    TF(45, "Nội năng của một lượng khí lí tưởng xác định chỉ phụ thuộc vào nhiệt độ, không phụ thuộc vào thể tích.", true, "Đúng! Khí lí tưởng bỏ qua lực tương tác khi ở xa nên thế năng = 0, nội năng chỉ còn tổng động năng phân tử → chỉ phụ thuộc vào nhiệt độ T.", [2, 3, 6], true),
    TF(46, "Trong mô hình khí lí tưởng, ta có thể bỏ qua kích thước các phân tử so với khoảng cách giữa chúng.", true, "Đúng! Khoảng cách giữa các hạt khí rất rộng so với kích thước hạt nên ta coi mỗi phân tử như một chấm nhỏ (chất điểm).", [3], true),
    TF(47, "Khi phân tử khí lí tưởng va chạm vào thành bình, nó truyền động lượng cho thành bình rồi dừng lại.", false, "Sai! Phân tử khí va chạm ĐÀN HỒI như quả bóng cao su đập vào tường: nó bật ngược trở lại chứ không bao giờ nằm im dừng lại!", [3], true),
    TF(48, "Áp suất khí trong bình kín tăng khi nung nóng là do số lượng phân tử khí trong bình tăng lên.", false, "Bẫy rất hay gặp! Bình đã đóng kín nên số hạt khí giữ nguyên; nung nóng làm các hạt chạy NHANH hơn, đập vào thành bình mạnh và dày hơn nên áp suất tăng.", [2, 3, 5], true),
    TF(49, "Động năng tịnh tiến trung bình của phân tử khí lí tưởng tỉ lệ thuận với nhiệt độ tuyệt đối T (Wđ = 3/2 kT).", true, "Đúng công thức cốt lõi! Nhiệt độ Kelvin T tăng gấp đôi thì động năng trung bình Wđ của phân tử tăng gấp đôi.", [2, 5, 6], true),
    TF(50, "Hệ thức tính áp suất khí theo mô hình động học phân tử là p = (1/3) μ·m·v̄².", true, "Đúng! Nhớ cặp hệ số dễ nhầm: áp suất p có hệ số 1/3 (vì không gian có 3 chiều x, y, z), còn động năng Wđ có hệ số 3/2.", [2], true),
    TF(51, "Khi đun nóng đẳng tích khí lí tưởng trong bình kín, mật độ phân tử khí không thay đổi.", true, "Đúng! Mật độ μ = N/V (số hạt trong 1 m³). Bình kín (N giữ nguyên) và đẳng tích (V giữ nguyên) → mật độ hạt không đổi.", [4, 6], true),
    TF(52, "Khi đun nóng đẳng áp khí lí tưởng, mật độ phân tử khí giảm tỉ lệ nghịch với nhiệt độ tuyệt đối T.", true, "Đúng! Đun nóng đẳng áp làm bình khí nở to ra (V tỉ lệ thuận T), cùng số hạt N mà chia cho nhà rộng hơn → mật độ μ = N/V giảm tỉ lệ nghịch với T.", [4], true),
    TF(53, "Ở cùng nhiệt độ và mật độ phân tử, phân tử khí lí tưởng có kích thước lớn hơn sẽ gây ra áp suất lớn hơn.", false, "Sai! Công thức p = μ·k·T chỉ phụ thuộc mật độ μ và nhiệt độ T, KHÔNG phụ thuộc kích thước hay khối lượng phân tử khí lí tưởng!", [4], false),

    // Nhóm 6: Từ trường & Lực từ cơ bản (3 mệnh đề theo Đề 2)
    TF(54, "Từ trường của một nam châm thẳng giống với từ trường tạo bởi một ống dây có dòng điện chạy qua.", true, "Đúng! Khi cho dòng điện chạy qua ống dây, một đầu ống dây biến thành cực Bắc (N), đầu kia thành cực Nam (S) → từ trường bên ngoài giống hệt nam châm thẳng.", [2], true),
    TF(55, "Lực từ tác dụng lên đoạn dây dẫn mang dòng điện luôn nằm trong mặt phẳng chứa dây dẫn và cảm ứng từ B.", false, "Sai hướng! Lực từ luôn đâm VUÔNG GÓC với mặt phẳng chứa dòng điện I và đường sức từ B (theo quy tắc bàn tay trái).", [2, 6], true),
    TF(56, "Độ lớn lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện trong từ trường đều tỉ lệ thuận với cường độ dòng điện I và chiều dài l.", true, "Đúng! Công thức F = B·I·l·sinα: dòng điện I càng mạnh hoặc đoạn dây l càng dài thì lực từ F đẩy càng mạnh.", [2, 6], true)
  ];

  // ===== 48 CẶP GHÉP ĐÔI THẦN TỐC (Chia 5 chủ đề rõ ràng + Giải thích đầu đuôi 'why') =====
  var matchPairs = [
    // Chủ đề 1: Chuyển thể & Nhiệt độ (10 cặp)
    PR(1, "Khí → Lỏng (tường đổ mồ hôi)", "Ngưng tụ", "chuyen-ngung-tu", [1, 3, 5], true, 1,
      "Hơi nước trong không khí (thể khí) gặp tường mát tụ lại thành giọt nước (thể lỏng) gọi là sự NGƯNG TỤ (tỏa nhiệt)."),
    PR(2, "Khí → Rắn (sương muối)", "Ngưng kết", "chuyen-ngung-ket", [1, 5], true, 1,
      "Hơi nước (khí) gặp trời cực lạnh đóng thẳng thành tinh thể băng (rắn) bỏ qua thể lỏng gọi là sự NGƯNG KẾT."),
    PR(3, "Rắn → Khí (đá khô, sáp thơm)", "Thăng hoa", "chuyen-thang-hoa", [2, 5, 6], true, 1,
      "Viên sáp thơm hay đá khô bốc thẳng từ cục rắn thành khí bay đi (không chảy nước) gọi là sự THĂNG HOA."),
    PR(4, "Hóa hơi chỉ ở mặt thoáng", "Sự bay hơi", "bay-hoi", [2, 5], true, 1,
      "Phơi quần áo khô ở bất kỳ nhiệt độ nào, nước chỉ thoát ra từ mặt ngoài → gọi là SỰ BAY HƠI."),
    PR(5, "Hóa hơi cả trong lòng lỏng", "Sự sôi", "su-soi", [2, 3, 5], true, 1,
      "Khi nước đạt 100 °C, bong bóng hơi nổi từ tận đáy nồi lên mặt thoáng → hóa hơi cả trong lòng lẫn mặt thoáng là SỰ SÔI."),
    PR(6, "Đổi độ C sang Kelvin", "T = t + 273", "doi-kelvin", [1, 2, 3, 4, 5, 6], true, 1,
      "Thang Kelvin đặt mốc 0 K tại −273 °C, nên muốn đổi từ độ C sang Kelvin ta chỉ việc cộng thêm 273 (vd: 27 °C = 300 K)."),
    PR(7, "Thang nhiệt không có số âm", "Thang Kelvin (K)", "thang-kelvin", [3, 6], true, 1,
      "Vì 0 K là nhiệt độ thấp nhất vũ trụ (độ không tuyệt đối), không thể lạnh hơn nữa nên thang Kelvin chỉ từ 0 trở lên."),
    PR(8, "Độ chia °C và độ chia K", "Δt = ΔT", "do-chia-t", [5, 6], true, 1,
      "Mỗi vạch 1 °C rộng bằng đúng 1 K; nếu nước nóng thêm 10 °C thì cũng tăng đúng 10 K → độ chênh lệch Δt luôn bằng ΔT."),
    PR(9, "Số phân tử trong m gam chất", "N = (m/M)·Nₐ", "so-phan-tu", [1, 6], true, 1,
      "Lấy khối lượng m chia khối lượng mol M ra số mol (n = m/M), rồi nhân số hạt trong 1 mol (Nₐ = 6,02·10²³) ra tổng số hạt N."),
    PR(10, "Hạt khói giật lắc loạn xạ", "Chuyển động Brown", "brown", [1, 4], true, 1,
      "Nhà bác học Brown thấy hạt phấn hoa/hạt khói rung lắc liên tục vì bị các phân tử nước/khí vô hình va vào từ mọi phía."),

    // Chủ đề 2: Nội năng & Công – Nhiệt (9 cặp)
    PR(11, "Định luật I nhiệt động lực", "ΔU = A + Q", "dl1-ndlh", [1, 3, 4, 5, 6], true, 2,
      "Độ tăng nội năng (ΔU) của vật bằng tổng công (A) và nhiệt lượng (Q) mà vật nhận được. Coi U như ví tiền: nhận vào (+), chi ra (−)."),
    PR(12, "Khí giãn nở đẩy pít-tông", "Sinh công (A < 0)", "sinh-cong", [1, 4, 6], true, 2,
      "Khí tự phồng lên đẩy pít-tông đi là khí tự bỏ sức ra ngoài (sinh công) → năng lượng bị chi ra → quy ước A < 0."),
    PR(13, "Khí bị nén từ bên ngoài", "Nhận công (A > 0)", "nhan-cong", [1, 5, 6], true, 2,
      "Ta dùng tay ép pít-tông nén khí lại là truyền cơ năng VÀO cho khí (khí nhận công) → ví năng lượng tăng → quy ước A > 0."),
    PR(14, "Khí truyền nhiệt ra ngoài", "Tỏa nhiệt (Q < 0)", "dau-q-am", [1, 5], true, 2,
      "Khí tỏa bớt hơi nóng ra phòng là mất nhiệt lượng ra ngoài → ví năng lượng giảm → quy ước Q < 0 (ngược lại nhận nhiệt Q > 0)."),
    PR(15, "Đun nóng bình kín cứng", "A = 0, ΔU = Q", "dang-tich", [1, 3, 4, 6], true, 2,
      "Bình vỏ cứng giữ thể tích cố định (ΔV = 0) nên khí không đẩy được gì (A = 0). Do đó toàn bộ nhiệt đun vào đều tăng nội năng: ΔU = Q."),
    PR(16, "Hai vật bằng nhiệt độ", "Cân bằng nhiệt", "can-bang-nhiet", [2, 3, 4, 5, 6], true, 2,
      "Khi hai vật đã đạt cùng một nhiệt độ, chúng ngừng truyền nhiệt cho nhau → gọi là trạng thái CÂN BẰNG NHIỆT."),
    PR(17, "Cọ xát kim loại nóng lên", "Thực hiện công", "nhan-cong", [3, 6], true, 2,
      "Không hề có bếp lửa truyền nhiệt, miếng kim loại nóng lên nhờ lực ma sát khi ta cọ xát → tăng nội năng bằng THỰC HIỆN CÔNG."),
    PR(18, "Chiều tự truyền nhiệt năng", "Nhiệt độ cao → thấp", "chieu-truyen-nhiet", [2, 3, 4, 6], true, 2,
      "Nhiệt luôn tự chảy từ nơi NÓNG hơn sang nơi LẠNH hơn (theo NHIỆT ĐỘ, không phải theo vật to hay nội năng lớn!)."),
    PR(19, "Đang nóng chảy / đang sôi", "Δt = 0, U tăng", "chuyen-the-u", [3, 4, 5, 6], true, 2,
      "Trong lúc đá đang tan (0 °C) hay nước đang sôi (100 °C), nhiệt độ đứng yên (Δt = 0) nhưng vẫn hút nhiệt để gỡ liên kết nên nội năng U vẫn TĂNG."),

    // Chủ đề 3: Nhiệt lượng & Đơn vị (10 cặp)
    PR(20, "Công thức làm nóng vật", "Q = m·c·Δt", "ct-q-mc", [1, 2, 3, 4, 5, 6], true, 3,
      "Muốn đun 1 vật nặng m (kg) tăng thêm Δt độ (không chuyển thể) thì cần nhiệt lượng Q = m·c·Δt (c là nhiệt dung riêng)."),
    PR(21, "Công thức nóng chảy", "Q = λ·m", "ct-q-lam", [1, 3, 4, 5, 6], true, 3,
      "Làm tan chảy hoàn toàn m (kg) chất rắn ở đúng nhiệt độ nóng chảy cần nhiệt lượng Q = λ·m (λ là nhiệt nóng chảy riêng)."),
    PR(22, "Công thức hóa hơi", "Q = L·m", "ct-q-l", [1, 3, 5, 6], true, 3,
      "Làm bay hơi hoàn toàn m (kg) chất lỏng ở nhiệt độ sôi cần nhiệt lượng Q = L·m (L là nhiệt hóa hơi riêng — nhớ chữ L = Liquid bay hơi)."),
    PR(23, "Đơn vị nhiệt dung riêng c", "J/(kg·K)", "dv-c", [1, 4, 6], true, 3,
      "Từ Q = m·c·ΔT suy ra c = Q/(m·ΔT): lấy Jun (J) chia cho khối lượng (kg) và nhiệt độ (K) → J/(kg·K)."),
    PR(24, "Đơn vị nhiệt nóng chảy λ", "J/kg", "dv-lam-l", [1, 4, 5, 6], true, 3,
      "Từ Q = λ·m suy ra λ = Q/m. Lúc đá đang tan nhiệt độ không đổi (không có ΔT) nên đơn vị chỉ là J/kg."),
    PR(25, "Đơn vị nhiệt hóa hơi L", "J/kg", "dv-lam-l", [1, 5, 6], false, 3,
      "Từ Q = L·m suy ra L = Q/m. Lúc nước đang sôi nhiệt độ giữ nguyên 100 °C (không có ΔT) nên đơn vị chỉ là J/kg."),
    PR(26, "Đơn vị nhiệt dung cả vật C", "J/K hoặc J/°C", "dv-c-hoa", [3, 6], true, 3,
      "Nhiệt dung C (chữ hoa) tính cho CẢ VẬT (C = m·c = Q/ΔT), không chia cho kg nữa → đơn vị chỉ là J/K (hoặc J/°C)."),
    PR(27, "Nước làm mát động cơ vì", "c nước rất lớn", "nuoc-lam-mat", [2, 6], true, 3,
      "Nước có nhiệt dung riêng c = 4200 J/(kg·K) rất lớn → hút được rất nhiều nhiệt nóng từ máy mà nước chỉ ấm lên từ từ."),
    PR(28, "Hiệu suất bếp đun H", "Q_ích / Q_tp", "hieu-suat", [1, 2, 5, 6], true, 3,
      "Hiệu suất H luôn lấy phần CÓ ÍCH (nhiệt nước nhận được) chia cho TOÀN PHẦN (nhiệt bếp/điện tỏa ra), luôn nhỏ hơn 100%."),
    PR(29, "Không trừ đá tự tan khi đo λ", "λ đo nhỏ hơn thật", "sai-so-lam", [3, 6], true, 3,
      "Công thức λ = Q/m: quên trừ lượng đá tự tan do phòng làm mẫu số m bị lớn hơn thật → chia cho số lớn hơn nên λ đo ra NHỎ hơn thật."),

    // Chủ đề 4: Định luật Khí & Đồ thị (11 cặp)
    PR(30, "Định luật Boyle (T const)", "p·V = const", "boyle", [1, 2, 3, 5, 6], true, 4,
      "Đẳng nhiệt (T không đổi): bóp nhỏ thể tích V thì áp suất p tăng tương ứng, nên tích p·V luôn không đổi (p₁V₁ = p₂V₂)."),
    PR(31, "Định luật Charles (p const)", "V/T = const", "charles", [1, 2, 4, 5, 6], true, 4,
      "Đẳng áp (p không đổi): đun nóng (T Kelvin tăng) thì khí nở to ra (V tăng tỉ lệ thuận), nên thương V/T luôn không đổi."),
    PR(32, "Đẳng tích (V không đổi)", "p/T = const", "dang-tich", [1, 2, 3, 4, 6], true, 4,
      "Đẳng tích (bình kín V giữ nguyên): đun nóng (T Kelvin tăng) thì hạt đập mạnh hơn làm áp suất p tăng tỉ lệ thuận → p/T = const."),
    PR(33, "Phương trình Clapeyron", "p·V = n·R·T", "clapeyron", [1, 4, 5, 6], true, 4,
      "Phương trình trạng thái tổng quát nối cả 3 thông số p, V, T với số mol n = m/M và hằng số khí R = 8,31 J/(mol·K)."),
    PR(34, "Bộ 3 thông số trạng thái", "p, V và T (Kelvin)", "thong-so-tt", [4, 6], true, 4,
      "Để biết trọn vẹn tình trạng 1 bình khí, chỉ cần đo 3 thứ: áp suất (p), thể tích (V) và nhiệt độ tuyệt đối (T Kelvin)."),
    PR(35, "Đồ thị đẳng nhiệt (p, V)", "Đường cong hyperbol", "dt-boyle", [2, 5], true, 4,
      "Vì p và V tỉ lệ nghịch (p = const/V), đồ thị trên hệ trục (p, V) không thể là đường thẳng mà uốn thành đường cong hyperbol."),
    PR(36, "Đồ thị đẳng áp (p, V)", "Đường nằm ngang", "dt-dang-ap-pv", [5], true, 4,
      "Trục áp suất p dựng đứng: quá trình đẳng áp giữ nguyên 1 mức p không đổi nên đường đồ thị chạy nằm ngang song song trục V."),
    PR(37, "Đồ thị V–T (Kelvin) đẳng áp", "Thẳng qua gốc O", "dt-vt-k", [3, 4], true, 4,
      "Vì V tỉ lệ thuận bậc nhất với T (Kelvin): V = k·T → trên hệ trục (V, T) là đường thẳng kéo dài đi qua đúng gốc O(0,0)."),
    PR(38, "Đồ thị V–t (°C) đẳng áp", "Cắt trục tại −273 °C", "dt-vt-c", [1, 4, 6], true, 4,
      "Thể tích chỉ về 0 tại 0 K = −273 °C, nên khi vẽ theo độ C thì đường thẳng đẳng áp cắt trục nhiệt độ Ot tại −273 °C."),
    PR(39, "Chu trình p–V xuôi kim đ.hồ", "Khí sinh công", "sinh-cong", [6], true, 4,
      "Đi XUÔI kim đồng hồ trên hệ (p, V): nhánh giãn nở nằm phía trên nhánh nén → công giãn lớn hơn → cả chu trình khí SINH CÔNG."),
    PR(40, "Chu trình p–V ngược kim đ.hồ", "Khí nhận công", "nhan-cong", [5], true, 4,
      "Đi NGƯỢC kim đồng hồ trên hệ (p, V): nhánh bị nén nằm phía trên nhánh giãn → công nén lớn hơn → cả chu trình khí NHẬN CÔNG."),

    // Chủ đề 5: Khí vi mô & Từ trường (8 cặp)
    PR(41, "Áp suất khí theo động học", "p = (1/3)μ·m·v̄²", "ap-suat-vi-mo", [2], true, 5,
      "Các hạt chạy loạn xạ theo 3 chiều không gian nên có hệ số 1/3; hạt càng đông (μ), càng nặng (m), chạy càng nhanh (v̄²) thì áp suất p càng lớn."),
    PR(42, "Động năng TB phân tử khí", "Wđ = (3/2)k·T", "dong-nang-tb", [2, 3, 5, 6], true, 5,
      "Động năng trung bình mỗi phân tử khí lí tưởng chỉ phụ thuộc nhiệt độ tuyệt đối T qua hằng số Boltzmann k = 1,38·10⁻²³ J/K."),
    PR(43, "Khối lượng riêng khí ρ", "p / (ρ·T) = const", "khoi-luong-rieng", [3, 5], true, 5,
      "Vì thể tích V = m/ρ (tỉ lệ nghịch khối lượng riêng ρ), thay V vào pV/T = const ta rút ngay ra p/(ρ·T) = const."),
    PR(44, "Ống thủy ngân miệng lên", "p = p₀ + h", "ong-thuy-ngan", [4], true, 5,
      "Ống dựng đứng hướng miệng lên: khí ở đáy phải gánh CẢ áp suất khí quyển p₀ lẫn sức nặng cột thủy ngân dài h → p = p₀ + h."),
    PR(45, "Rút khí bình kín (V const)", "m₂/m₁ = p₂T₁/(p₁T₂)", "rut-khi", [1, 2], true, 5,
      "Từ pV = (m/M)RT khi thể tích V bình không đổi: khối lượng khí còn lại m tỉ lệ thuận với p/T → lập tỉ số ra ngay m₂/m₁."),
    PR(46, "Mật độ khí khi đun đẳng tích", "Không đổi (μ = N/V)", "mat-do-dt", [4, 6], true, 5,
      "Bình đóng kín nên tổng số hạt N giữ nguyên, bình cứng nên thể tích V giữ nguyên → số hạt trên 1 m³ (μ = N/V) hoàn toàn không đổi."),
    PR(47, "Từ trường nam châm thẳng", "Giống ống dây có I", "nam-cham-thang", [2], true, 5,
      "Ống dây có dòng điện chạy qua tạo ra đường sức từ đi ra cực Bắc, đi vào cực Nam — hình dạng bên ngoài giống hệt thanh nam châm thẳng."),
    PR(48, "Phương lực từ F = B·I·l·sinα", "Vuông góc mp(I, B)", "luc-tu", [2, 6], true, 5,
      "Lực từ tác dụng lên dây dẫn mang dòng điện I đặt trong từ trường B luôn hướng VUÔNG GÓC với mặt phẳng chứa dây dẫn và đường sức B.")
  ];

  window.QUIZ_DATA.games = {
    topics: matchTopics,
    tfBank: tfBank,
    matchPairs: matchPairs
  };
})();
