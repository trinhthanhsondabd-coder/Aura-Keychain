/* Danh sách sản phẩm của Aura KeyChain. Muốn đổi giá, thêm món hay thêm ảnh: sửa tệp này.
   - gia: giá bán (đồng), ví dụ 28000 hiển thị thành 28.000đ.
   - moTa: mô tả ngắn hiển thị trong hộp xem ảnh lớn (khoảng 30 đến 55 từ). Đổi kích thước, chất liệu hay giá thì sửa cả ở đây và trong bài blog tương ứng.
   - soLuong: chỉ dùng cho combo (ví dụ 4 nghĩa là "100.000đ / 4 cái").
   - ton: số còn trong kho theo Shopee (chỉ điền khi có số thật; bỏ trống thì ẩn).
   - anh: tên ảnh trong thư mục anh/ (mỗi ảnh có hai cỡ: -480.webp và -960.webp).
     cao: chiều cao của ảnh cỡ 960, để trang không bị nhảy khi ảnh tải. */
const GROUPS = [
  {
    id: "ca-chua-meo", ten: "Cà Chua mèo",
    sanPham: [
      { slug: "combo-ca-chua-meo", ten: "Combo Cà Chua mèo", moTa: "Bộ bốn chú mèo trong quả cà chua nhỏ gồm tam thể, vàng, đen và cam, mỗi mẫu cỡ 4,5 × 5,5 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Mua trọn bộ rẻ hơn mua lẻ từng chiếc, vừa đủ để giữ một chiếc và chia cho ba người bạn.", gia: 110000, soLuong: 4, ton: 15, anh: [{ f: "ca-chua-combo-1", cao: 1280 }] },
      { slug: "ca-chua-meo-tam-the", ten: "Cà chua mèo tam thể", moTa: "Quả cà chua nhỏ mang gương mặt mèo tam thể, cỡ 4,5 × 5,5 cm, khâu tay bằng vải nỉ và nhồi bông mềm. Khoen hợp kim chắc để treo balo, túi xách hoặc chùm chìa khóa. Gọn nhẹ, dễ ghép cùng ba màu còn lại trong bộ.", gia: 30000, ton: 20, anh: [{ f: "ca-chua-tam-the-1", cao: 1280 }] },
      { slug: "ca-chua-meo-vang", ten: "Cà chua mèo vàng", moTa: "Mèo vàng ló mặt trong quả cà chua nhỏ, cỡ 4,5 × 5,5 cm. Làm thủ công từ vải nỉ, nhồi bông, gắn khoen hợp kim. Tông vàng ấm nổi bật trên balo màu tối và hợp để tặng người thích mèo.", gia: 30000, ton: 20, anh: [{ f: "ca-chua-vang-1", cao: 1280 }] },
      { slug: "ca-chua-meo-den", ten: "Cà chua mèo đen", moTa: "Chú mèo đen trong quả cà chua đỏ, cỡ 4,5 × 5,5 cm, khâu tay bằng vải nỉ và nhồi bông. Khoen hợp kim gắn chắc tay. Màu đen gọn gàng, dễ phối với túi sáng hoặc đồ tông trung tính.", gia: 30000, ton: 20, anh: [{ f: "ca-chua-den-1", cao: 1280 }] },
      { slug: "ca-chua-meo-cam", ten: "Cà chua mèo cam", moTa: "Mèo cam tròn trịa trong quả cà chua nhỏ, cỡ 4,5 × 5,5 cm. Vải nỉ khâu tay, nhồi bông mềm, khoen hợp kim. Gam cam ấm tạo điểm nhấn vui mắt cho balo, túi tote hoặc chùm chìa khóa.", gia: 30000, ton: 20, anh: [{ f: "ca-chua-cam-1", cao: 1280 }] }
    ]
  },
  {
    id: "pudding-meo", ten: "Pudding mèo",
    sanPham: [
      { slug: "combo-pudding-meo", ten: "Combo Pudding mèo", moTa: "Hai chú mèo pudding gồm tam thể và vàng, mỗi mẫu cỡ 5 × 4,5 cm, làm từ vải nỉ khâu tay, nhồi bông, gắn khoen hợp kim. Mua theo cặp rẻ hơn mua lẻ, hợp để tặng bạn thân hoặc người yêu mỗi người một chiếc.", gia: 55000, soLuong: 2, anh: [{ f: "pudding-combo-1", cao: 1280 }] },
      { slug: "pudding-meo-tam-the", ten: "Pudding mèo tam thể", moTa: "Mèo tam thể dáng bánh pudding nhỏ xinh, cỡ 5 × 4,5 cm. Vải nỉ khâu tay, nhồi bông êm, khoen hợp kim. Tông màu pastel ngọt ngào, hợp treo balo hoặc túi nhỏ.", gia: 30000, anh: [{ f: "pudding-tam-the-1", cao: 1280 }] },
      { slug: "pudding-meo-vang", ten: "Pudding mèo vàng", moTa: "Mèo vàng dáng bánh pudding, cỡ 5 × 4,5 cm, khâu tay bằng vải nỉ và nhồi bông mềm. Gắn khoen hợp kim chắc chắn. Màu vàng dịu mắt, dễ đi cùng mẫu tam thể thành một cặp.", gia: 30000, anh: [{ f: "pudding-vang-1", cao: 1280 }] }
    ]
  },
  {
    id: "ngoi-sao-meo", ten: "Ngôi sao mèo",
    sanPham: [
      { slug: "ngoi-sao-meo-hello-kitty", ten: "Ngôi sao mèo Hello Kitty", moTa: "Ngôi sao năm cánh màu hồng mang gương mặt mèo với nơ đỏ, cỡ 7 × 8 cm, thuộc nhóm lớn nhất trong bộ Ngôi sao mèo. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Nổi bật trên túi kem, trắng hoặc đen.", gia: 35000, anh: [{ f: "sao-hello-kitty-2", cao: 1280 }, { f: "sao-hello-kitty-1", cao: 983 }] },
      { slug: "ngoi-sao-meo-cam-trang", ten: "Ngôi sao mèo cam trắng", moTa: "Ngôi sao năm cánh với mèo cam trắng tông sáng, cỡ vừa 6 × 7 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Màu ấm hợp túi tote trắng ngà hoặc túi đeo chéo màu kem, dễ ghép thành đôi cùng sao mèo đen.", gia: 35000, anh: [{ f: "sao-cam-trang-1", cao: 1280 }] },
      { slug: "ngoi-sao-meo-den", ten: "Ngôi sao mèo đen", moTa: "Mẫu nhỏ gọn nhất của bộ Ngôi sao mèo, cỡ 5 × 6 cm: mặt mèo đen nằm trên nền sao vàng. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Dễ nhận ra trên túi tối màu và dễ tìm khi để trong túi xách.", gia: 32000, anh: [{ f: "sao-den-1", cao: 1280 }] }
    ]
  },
  {
    id: "peanuts", ten: "Peanuts",
    sanPham: [
      { slug: "combo-peanuts", ten: "Combo Peanuts", moTa: "Bộ đôi Snoopy và Woodstock, hai nhân vật quen mặt của truyện tranh Peanuts, làm từ vải nỉ nhồi bông gắn khoen hợp kim. Mua theo cặp rẻ hơn mua lẻ từng chiếc, hợp để tặng hai người bạn thân.", gia: 50000, anh: [{ f: "peanuts-combo-1", cao: 1199 }] },
      { slug: "snoopy", ten: "Snoopy", moTa: "Chú chó Snoopy trắng đen cỡ 6 × 9 cm, thu nhỏ từ truyện tranh Peanuts bằng vải nỉ nhồi bông. Khoen hợp kim gắn chắc. Dáng cao gọn, dễ nhận ra khi treo balo hoặc chùm chìa khóa.", gia: 30000, anh: [{ f: "snoopy-1", cao: 1199 }] },
      { slug: "woodstock", ten: "Woodstock", moTa: "Chú chim vàng Woodstock, người bạn nhỏ của Snoopy, cỡ 5 × 7,5 cm. Vải nỉ nhồi bông, khoen hợp kim. Có thể treo riêng hoặc ghép cùng Snoopy thành một cặp.", gia: 25000, anh: [{ f: "woodstock-1", cao: 1199 }] }
    ]
  },
  {
    id: "may-man-ech", ten: "Cỏ may mắn & Ếch ộp",
    sanPham: [
      { slug: "co-xoay-may-man", ten: "Cỏ xoáy may mắn", moTa: "Móc khóa dáng cỏ bốn lá với họa tiết xoáy xanh khâu nổi ở giữa, cỡ 5 × 6 cm. Vải nỉ khâu tay tỉ mỉ, nhồi bông, khoen hợp kim. Mẫu có giá cao nhất của shop nhờ phần họa tiết cầu kỳ, hợp làm quà chúc may mắn trước ngày thi hoặc phỏng vấn.", gia: 45000, anh: [{ f: "co-xoay-1", cao: 1280 }, { f: "co-xoay-2", cao: 1280 }, { f: "co-xoay-3", cao: 1280 }] },
      { slug: "meo-co-bon-la", ten: "Mèo cỏ bốn lá", moTa: "Gương mặt mèo đáng yêu kết hợp cỏ xanh bốn lá và bông hoa vàng nhỏ, cỡ vuông gọn 5,5 × 5,5 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Hợp làm quà chúc đi làm, thực tập hoặc chuyển trường.", gia: 30000, anh: [{ f: "co-bon-la-1", cao: 1280 }, { f: "co-bon-la-2", cao: 960 }] },
      { slug: "ech-op", ten: "Ếch ộp", moTa: "Chú ếch xanh với hai má hồng tươi tắn, cỡ 6,5 × 6 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Thêm một điểm xanh vui mắt cho balo trơn hoặc túi ví nhỏ, và là món quà vui vẻ cho bạn bè.", gia: 35000, anh: [{ f: "ech-op-1", cao: 1280 }] },
      { slug: "gau-co-bon-la", ten: "Gấu cỏ bốn lá", moTa: "Gương mặt gấu nâu trên nền cỏ xanh nhạt, bản lớn cỡ 7 × 8 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Dễ nhận ra balo đi học giữa nhiều chiếc giống nhau và hợp làm quà động viên bạn cùng lớp.", gia: 35000, anh: [{ f: "gau-co-1", cao: 1280 }, { f: "gau-co-2", cao: 960 }] },
      { slug: "bong-hoa", ten: "Bông hoa", moTa: "Bông hoa cánh đỏ rực, nhụy sáng màu và lá xanh bên dưới, bản lớn cỡ 7 × 8 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Thêm sắc đỏ cho túi vải trơn như tote kem hoặc trắng, và dễ gắn lên hộp quà sinh nhật.", gia: 35000, anh: [{ f: "bong-hoa-1", cao: 1280 }, { f: "bong-hoa-2", cao: 960 }] }
    ]
  },
  {
    id: "giang-sinh", ten: "Giáng sinh",
    sanPham: [
      { slug: "banh-quy-gau", ten: "Bánh quy gấu", moTa: "Chiếc bánh quy hình gấu tông nâu ấm thuộc bộ Giáng sinh, cỡ 7 × 8 cm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Dễ đính lên hộp quà Noel rồi tiếp tục treo balo hoặc túi xách sau mùa lễ.", gia: 35000, anh: [{ f: "banh-quy-gau-1", cao: 1280 }, { f: "banh-quy-gau-2", cao: 960 }] },
      { slug: "ngoi-sao-hy-vong", ten: "Ngôi sao hy vọng", moTa: "Ngôi sao vàng thuộc bộ Giáng sinh, cỡ 7 × 8 cm, mang lời chúc ấm áp cuối năm. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Hợp tặng người vừa hoàn thành kỳ thi hoặc bắt đầu một kế hoạch mới.", gia: 35000, anh: [{ f: "sao-hy-vong-1", cao: 1280 }] },
      { slug: "cay-thong-gau", ten: "Cây thông gấu", moTa: "Cây thông xanh với mặt gấu ở giữa, bản cao cỡ 7 × 9 cm, thuộc bộ Giáng sinh. Vải nỉ khâu tay, nhồi bông, khoen hợp kim. Nổi bật trên balo màu kem, trắng hoặc xám và hợp làm quà trao đổi Noel.", gia: 35000, anh: [{ f: "cay-thong-gau-1", cao: 1280 }] }
    ]
  },
  {
    id: "hop-qua", ten: "Hộp quà",
    sanPham: [
      { slug: "hop-qua-bling-bling", ten: "Hộp quà bling bling", moTa: "Hộp quà dùng để gói kèm một chiếc móc khóa hoặc một cặp móc khóa vải nỉ, tiện làm quà sinh nhật, kỷ niệm, ngày thi hay Giáng sinh mà không cần mua thêm giấy gói.", gia: 10000, anh: [{ f: "hop-qua-bling-bling-1", cao: 1280 }, { f: "hop-qua-bling-bling-2", cao: 1280 }] }
    ]
  }
];
