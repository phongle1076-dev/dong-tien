/* Phần phân tích bên dưới sa bàn của từng bài. Nội dung tĩnh, viết tay. */
window.GUIDE={
'3.2':{
 lead:'Fed không trực tiếp đưa tiền cho ai. Fed chỉ đổi giá của tiền, tức lãi suất qua đêm. Từ một con số đó, tiền tự chạy lại khắp nền kinh tế: rời cổ phiếu, rời vàng, về ngân hàng và trái phiếu, và đôi khi làm sụp một ngân hàng đang giữ sai loại tài sản.',
 stats:[['0,25% → 5,5%','Lãi suất Fed từ 3/2022 đến 7/2023, nhanh nhất 40 năm'],['9,1%','Lạm phát Mỹ đỉnh 6/2022'],['~620 tỷ USD','Lỗ chưa ghi nhận trên trái phiếu của các ngân hàng Mỹ cuối 2022'],['48 giờ','Thời gian Silicon Valley Bank sụp, 3/2023']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Chuyện gì xảy ra khi Fed tăng lãi suất?',html:`<p>Fed trả lãi cho tiền mà ngân hàng gửi tại Fed. Khi Fed nâng mức này, không ngân hàng nào muốn cho vay rẻ hơn, nên mọi lãi suất khác dâng theo: vay mua nhà, vay mua xe, vay kinh doanh, lợi suất trái phiếu.</p>
<p>Giá tiền tăng thì ba việc xảy ra cùng lúc: vay khó hơn nên chi tiêu co lại, gửi tiết kiệm hấp dẫn hơn nên tiền rời tài sản rủi ro, và tài sản đang có lãi suất cố định (trái phiếu cũ) mất giá. Trên sa bàn, đó là ống từ ngân hàng sang hộ gia đình gầy đi, ống sang cổ phiếu và vàng thưa xu, còn chồng trái phiếu xẹp xuống.</p>
<div class="callout teal"><b>Ý chính:</b> Fed chỉ gạt một công tắc. Mọi dòng tiền khác là phản ứng của hàng triệu người đi tìm nơi trả lãi tốt hơn.</div>`},
  {id:'buoc',kick:'Cơ chế',h:'Tiền chạy đi đâu, từng bước',html:`<ol class="steps">
<li><b>Fed nâng lãi trên dự trữ.</b> Ngân hàng được trả nhiều hơn chỉ để giữ tiền ở Fed, nên lãi cho vay ra ngoài phải cao hơn mức đó.</li>
<li><b>Vay đắt lên.</b> Lãi vay mua nhà 30 năm ở Mỹ tăng từ khoảng 3% lên gần 8% năm 2023. Cùng một khoản trả góp, người mua chỉ vay được ít hơn khoảng một phần ba.</li>
<li><b>Chi tiêu và tuyển dụng chậm lại.</b> Doanh nghiệp hoãn mở rộng, hộ gia đình hoãn mua sắm lớn. Đây là mục tiêu của Fed: hạ nhiệt cầu để lạm phát giảm.</li>
<li><b>Tài sản được định giá lại.</b> Cổ phiếu và vàng không trả lãi cố định, nên khi tiền gửi trả 5% không rủi ro, người ta đòi chúng phải rẻ hơn mới chịu giữ.</li>
<li><b>USD mạnh lên.</b> Vốn nước ngoài chảy vào Mỹ để hưởng lãi cao, đẩy giá USD lên và làm hàng nhập khẩu rẻ đi.</li>
</ol>`},
  {id:'that',kick:'Chuyện có thật',h:'2022–2023: đợt tăng nhanh nhất 40 năm và vụ SVB',html:`<ul class="tl">
<li><b>3/2022</b>Fed tăng lãi lần đầu sau đại dịch, từ gần 0%. Lạm phát lúc đó đã trên 8%.</li>
<li><b>6/2022</b>Lạm phát đạt đỉnh 9,1%. Fed tăng 0,75 điểm một lần, liên tiếp bốn kỳ họp.</li>
<li><b>Cả năm 2022</b>Chỉ số S&amp;P 500 giảm khoảng 19%, trái phiếu dài hạn mất hơn 15% giá trị. Hiếm khi cả hai cùng giảm mạnh như vậy.</li>
<li><b>10/3/2023</b>Silicon Valley Bank sụp. Ngân hàng này đã dồn tiền gửi vào trái phiếu dài hạn khi lãi suất thấp. Lãi tăng làm trái phiếu lỗ nặng, người gửi hoảng sợ rút 42 tỷ USD trong một ngày.</li>
<li><b>12/3/2023</b>Fed mở chương trình cho vay khẩn cấp, cơ quan bảo hiểm tiền gửi bảo lãnh toàn bộ tiền gửi tại SVB. Đây chính là hai "cầu chì" trong sa bàn.</li>
<li><b>7/2023</b>Lãi suất dừng ở 5,25–5,5%. Lạm phát về quanh 3% mà thất nghiệp vẫn thấp.</li>
</ul>
<div class="callout red">Thử lại trong sa bàn: bật "Ngân hàng dồn tiền vào trái phiếu dài hạn", rồi kéo lãi suất lên 5%. Đó gần như là kịch bản của SVB.</div>`},
  {id:'so',kick:'Đọc con số',h:'Vì sao trái phiếu cũ mất giá khi lãi suất tăng?',html:`<p>Một trái phiếu 10 năm phát hành khi lãi 1,6% sẽ trả 1,6 đồng mỗi năm cho mỗi 100 đồng. Khi trái phiếu mới trả 4%, không ai mua lại trái phiếu cũ giá 100. Giá của nó phải rơi đến mức người mua vẫn kiếm được 4%.</p>
<p>Quy tắc nhẩm: <b>giá giảm ≈ kỳ hạn × mức tăng lợi suất</b>. Kỳ hạn khoảng 8 năm, lợi suất tăng 2,4 điểm, giá giảm khoảng 19%. Ngân hàng có vốn đệm 8% mà giữ nhiều loại trái phiếu này thì lỗ đã vượt vốn, dù chưa bán đồng nào.</p>
<p>Tab <b>Toán</b> trong sa bàn tính đúng công thức này theo lãi suất bạn đang chọn.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Ba điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Fed tăng lãi là để làm khó người vay.</div><div><b>Thực tế</b>Mục tiêu là hạ nhiệt cầu để giá cả ngừng leo. Người vay chịu thiệt là cái giá đi kèm.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Lãi tăng hôm nay thì lạm phát giảm ngay tháng sau.</div><div><b>Thực tế</b>Độ trễ thường 12–18 tháng. Biểu đồ trong sa bàn cố ý cho thấy độ trễ này.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Trái phiếu chính phủ không bao giờ lỗ.</div><div><b>Thực tế</b>Không vỡ nợ không có nghĩa là không mất giá. SVB sụp vì đúng loại tài sản "an toàn" nhất.</div></div>`}
 ],
 faq:[['Fed có in tiền khi tăng lãi suất không?','Không. Tăng lãi suất là làm tiền đắt lên, ngược với in tiền. Fed vẫn trả lãi trên dự trữ bằng tiền mới tạo ra, nhưng tác động chính là khiến người ta vay ít đi.'],
  ['Vì sao lãi tăng thì giá vàng thường giảm?','Vàng không trả lãi. Khi gửi tiền được 5% không rủi ro, chi phí cơ hội của việc giữ vàng tăng lên. Mối quan hệ này chặt nhất với lãi suất thực (lãi trừ lạm phát).'],
  ['Ở Việt Nam có cơ chế tương tự không?','Có. Ngân hàng Nhà nước điều hành lãi suất tái cấp vốn và lãi suất qua đêm liên ngân hàng. Ngoài ra, lãi suất Fed còn tác động đến Việt Nam qua tỷ giá USD/VND và dòng vốn ngoại.'],
  ['Mô hình trong bài có dự báo được thị trường không?','Không. Đây là mô hình minh họa đơn giản để thấy hướng chảy của tiền, các con số được làm tròn cho dễ hiểu.']]
},
'4.1':{
 lead:'Tiền thuế không biến mất. Nó rời tài khoản ngân hàng của bạn, nằm một thời gian trong tài khoản của Kho bạc tại Fed, rồi chảy ngược lại vào nền kinh tế qua lương công chức, trợ cấp, hợp đồng công. Hiểu vòng này giúp đọc được vì sao tăng thuế giữa suy thoái lại nguy hiểm.',
 stats:[['~4.900 tỷ USD','Tổng thu ngân sách liên bang Mỹ năm tài khóa 2024'],['~49%','Phần đến từ thuế thu nhập cá nhân'],['~35%','Phần đến từ thuế an sinh trích từ lương'],['~11%','Phần đến từ thuế thu nhập doanh nghiệp']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Thuế là một vòng tròn, không phải một cái hố',html:`<p>Khi bạn nộp thuế, tiền đi từ tài khoản của bạn ở ngân hàng sang tài khoản chung của Kho bạc Mỹ, gọi là <b>TGA</b>, mở tại Fed. Lúc đó, ngân hàng của bạn mất đúng số tiền dự trữ tương ứng. Khi Kho bạc chi tiêu, tiền đi ngược lại: từ TGA về tài khoản của người nhận ở ngân hàng.</p>
<p>Vì vậy, điều quan trọng không phải là thu bao nhiêu, mà là thu vào và chi ra có lệch nhau không, và lệch vào lúc nào. Trên sa bàn, bồn TGA cạnh Fed là chỗ tiền tạm dừng giữa hai chiều.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Một đồng thuế đi qua những đâu',html:`<ol class="steps">
<li><b>Khấu trừ từ lương.</b> Doanh nghiệp giữ lại một phần lương và chuyển cho Kho bạc mỗi kỳ trả lương. Đây là phần lớn nhất và đều đặn nhất.</li>
<li><b>Quyết toán tháng 4.</b> Hạn nộp thuế năm ở Mỹ là giữa tháng 4. Tiền đổ về TGA dồn dập, dự trữ ngân hàng sụt theo. Chạy sa bàn đến tháng 4 để thấy bồn TGA dâng.</li>
<li><b>Kho bạc chi tiêu.</b> Lương công chức, an sinh xã hội, y tế, quốc phòng, lãi nợ. Tiền về lại tài khoản người dân và doanh nghiệp.</li>
<li><b>Phần thiếu được vay.</b> Khi chi vượt thu, Kho bạc bán trái phiếu. Đó là chủ đề của bài 4.2.</li>
</ol>`},
  {id:'that',kick:'Chuyện có thật',h:'Bộ ổn định tự động trong suy thoái 2008–2009',html:`<p>Khi suy thoái đến, thu nhập giảm nên thuế thu về tự giảm, còn trợ cấp thất nghiệp tự tăng. Không cần Quốc hội bỏ phiếu, ngân sách tự bơm thêm tiền vào nền kinh tế. Các nhà kinh tế gọi đây là <b>bộ ổn định tự động</b>.</p>
<ul class="tl"><li><b>2007</b>Thâm hụt ngân sách Mỹ khoảng 1% GDP.</li><li><b>2009</b>Thâm hụt vọt lên gần 10% GDP. Khoảng một phần ba mức tăng đến từ bộ ổn định tự động, phần còn lại từ gói kích thích.</li><li><b>1932</b>Ngược lại, giữa Đại Suy thoái, Mỹ tăng mạnh thuế thu nhập để cân bằng ngân sách. Chi tiêu co thêm, suy thoái kéo dài.</li></ul>
<div class="callout red">Thử trong sa bàn: bấm "Suy thoái ập đến", rồi bấm "Tăng thuế lên 40% để bù thâm hụt". Thất nghiệp leo nhanh hơn. Sau đó đặt lại và chỉ bật "Bộ ổn định tự động".</div>`},
  {id:'so',kick:'Đọc con số',h:'Thuế suất cao hơn có luôn thu được nhiều hơn?',html:`<p>Không hẳn. Thu thuế bằng thuế suất nhân với thu nhập chịu thuế. Tăng thuế suất làm phần chia của nhà nước lớn hơn, nhưng nếu nó làm chi tiêu và thu nhập co lại, cái bánh nhỏ đi. Trong sa bàn, kéo thuế từ 22% lên 40% sẽ thấy thu thuế tăng ít hơn bạn nghĩ, còn GDP thì giảm.</p>
<p>Ở mức thuế suất thông thường, tăng thuế vẫn thu thêm tiền. Điểm mấu chốt là thời điểm: tăng thuế khi kinh tế đang yếu gây hại nhiều hơn khi kinh tế đang nóng.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Thuế của tôi nằm trong một quỹ chờ chi.</div><div><b>Thực tế</b>TGA chỉ là tài khoản trung chuyển. Tiền vào và ra mỗi ngày, số dư dao động hàng trăm tỷ USD.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Ngày nộp thuế chẳng ảnh hưởng gì đến thị trường.</div><div><b>Thực tế</b>Tiền thuế đổ về TGA làm dự trữ ngân hàng tạm sụt. Thị trường tiền tệ theo dõi kỹ các mốc tháng 4, 6, 9, 12.</div></div>`}
 ],
 faq:[['Việt Nam có tài khoản giống TGA không?','Có. Kho bạc Nhà nước mở tài khoản tại Ngân hàng Nhà nước. Tiền thuế về và chi ra cũng làm thay đổi tiền đồng trong hệ thống ngân hàng.'],
  ['Thuế doanh nghiệp cao có làm giá cả tăng?','Một phần có thể được chuyển sang người mua hoặc người lao động. Mức chuyển phụ thuộc vào sức cạnh tranh của từng ngành.'],
  ['Vì sao trợ cấp tăng mà không cần luật mới?','Vì luật đã quy định sẵn ai đủ điều kiện nhận. Khi nhiều người mất việc hơn, số người nhận tự tăng.']]
},
'4.2':{
 lead:'Chính phủ chi nhiều hơn thu thì bán trái phiếu để vay phần thiếu. Ai mua? Người dân, quỹ hưu trí, ngân hàng, nhà đầu tư nước ngoài, và lúc nguy cấp là ngân hàng trung ương. Thâm hụt càng lớn, lợi suất càng phải cao để hút đủ người mua. Nếu thị trường mất niềm tin, mọi thứ có thể vỡ trong vài ngày.',
 stats:[['~1.800 tỷ USD','Thâm hụt ngân sách Mỹ năm tài khóa 2024, khoảng 6% GDP'],['~880 tỷ USD','Tiền lãi ròng nợ liên bang Mỹ năm tài khóa 2024'],['3,7% → trên 5%','Lợi suất trái phiếu Anh 30 năm, chỉ trong 4 ngày cuối tháng 9/2022'],['65 tỷ bảng','Hạn mức Ngân hàng Anh sẵn sàng mua để chặn khủng hoảng']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Vay bằng trái phiếu, trả bằng niềm tin',html:`<p>Trái phiếu chính phủ là một tờ giấy nhận nợ: người mua đưa tiền hôm nay, nhận lãi định kỳ và nhận lại gốc khi đáo hạn. Khi Kho bạc cần bán nhiều hơn, người mua có quyền đòi lãi cao hơn. Lãi cao hơn thì giá các trái phiếu cũ giảm, chồng trái phiếu trên sa bàn xẹp xuống.</p>
<p>Lợi suất trái phiếu chính phủ là nền của mọi lãi suất khác. Nó tăng thì vay mua nhà, vay doanh nghiệp đều đắt lên, dù ngân hàng trung ương không làm gì.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Vòng xoáy khi thâm hụt quá lớn',html:`<ol class="steps">
<li><b>Thâm hụt tăng</b>, Kho bạc phải bán nhiều trái phiếu hơn.</li>
<li><b>Lợi suất tăng</b> để hút đủ người mua.</li>
<li><b>Tiền lãi phải trả tăng</b>, làm thâm hụt năm sau lớn thêm.</li>
<li><b>Người mua lo ngại</b>, đòi lãi cao hơn nữa. Nếu vòng này tự chạy, đó là khủng hoảng nợ.</li>
</ol>
<p>Chặn vòng xoáy có hai cách: ngân hàng trung ương vào mua (mua thời gian, nhưng tạo thêm tiền), hoặc chính phủ sửa kế hoạch ngân sách (sửa gốc rễ).</p>`},
  {id:'that',kick:'Chuyện có thật',h:'Anh, tháng 9–10/2022: ngân sách nhỏ, khủng hoảng lớn',html:`<ul class="tl">
<li><b>23/9/2022</b>Chính phủ Anh công bố gói cắt thuế khoảng 45 tỷ bảng không có nguồn bù. Lợi suất trái phiếu và bảng Anh lao dốc cùng lúc.</li>
<li><b>26–27/9</b>Các quỹ hưu trí dùng chiến lược LDI (vay đòn bẩy trên trái phiếu) bị gọi ký quỹ. Họ phải bán trái phiếu để có tiền mặt, đẩy lợi suất lên tiếp. Đây là nút "Quỹ hưu trí vay đòn bẩy" trong sa bàn.</li>
<li><b>28/9</b>Ngân hàng Anh tuyên bố mua trái phiếu dài hạn khẩn cấp. Lợi suất 30 năm giảm mạnh ngay trong ngày.</li>
<li><b>14–17/10</b>Bộ trưởng Tài chính bị thay, phần lớn gói cắt thuế bị hủy.</li>
<li><b>20/10</b>Thủ tướng Liz Truss từ chức sau 45 ngày.</li>
</ul>
<div class="callout red">Thử lại: bật "Cắt thuế lớn không nguồn bù", rồi bật "Quỹ hưu trí vay đòn bẩy". Sau đó thử từng cầu chì để thấy cái nào chặn nhanh, cái nào chặn tận gốc.</div>`},
  {id:'so',kick:'Đọc con số',h:'Khi nào nợ trở nên nguy hiểm?',html:`<p>Không có ngưỡng nợ/GDP chung cho mọi nước. Nhật Bản nợ hơn 200% GDP mà lãi vay vẫn thấp, vì phần lớn nợ do người trong nước và ngân hàng trung ương giữ. Điều đáng theo dõi là ba thứ:</p>
<ul><li><b>Lãi suất so với tăng trưởng.</b> Nếu lãi vay cao hơn tốc độ tăng GDP, nợ/GDP tự phình ra dù không vay thêm.</li><li><b>Tiền lãi so với thu thuế.</b> Mỹ năm 2024 dùng gần 1/5 thu ngân sách chỉ để trả lãi.</li><li><b>Ai đang giữ nợ.</b> Nhà đầu tư nước ngoài có thể rút đi nhanh hơn người trong nước.</li></ul>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Ngân hàng trung ương mua trái phiếu thì vấn đề được giải quyết.</div><div><b>Thực tế</b>Chỉ mua được thời gian. Nợ vẫn tăng, và tiền mới tạo ra có thể đẩy lạm phát.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Nợ công giống nợ hộ gia đình, phải trả hết.</div><div><b>Thực tế</b>Chính phủ thường đảo nợ: vay mới để trả nợ cũ. Vấn đề là chi phí đảo nợ, không phải con số nợ tuyệt đối.</div></div>`}
 ],
 faq:[['Vì sao lợi suất tăng thì giá trái phiếu giảm?','Trái phiếu cũ trả lãi cố định. Khi trái phiếu mới trả nhiều hơn, giá trái phiếu cũ phải giảm để người mua lại vẫn được hưởng mức lãi mới.'],
  ['Việt Nam vay nợ bằng cách nào?','Kho bạc Nhà nước phát hành trái phiếu chính phủ, chủ yếu do ngân hàng thương mại và công ty bảo hiểm trong nước mua. Ngoài ra còn vay ODA và vay nước ngoài.'],
  ['LDI là gì?','Chiến lược của quỹ hưu trí Anh dùng phái sinh để khớp tài sản với nghĩa vụ chi trả dài hạn. Nó an toàn khi lãi ổn định, nhưng cần nộp thêm tiền mặt khi lợi suất tăng vọt.']]
},
'4.3':{
 lead:'Trần nợ là con số Quốc hội Mỹ đặt ra cho tổng nợ liên bang. Đụng trần không cắt chi tiêu đã được luật duyệt, nó chỉ cấm vay thêm. Kho bạc phải sống bằng tiền còn trong TGA và vài biện pháp kế toán. Khi những thứ đó cạn, gọi là ngày X, Mỹ có thể lỡ một khoản thanh toán lần đầu trong lịch sử.',
 stats:[['31.400 tỷ USD','Trần nợ Mỹ bị chạm vào 19/1/2023'],['~23 tỷ USD','Số dư TGA thấp nhất, đầu tháng 6/2023'],['AAA → AA+','S&P hạ tín nhiệm Mỹ sau vụ trần nợ 2011'],['78 lần','Số lần Mỹ nâng, gia hạn hoặc sửa trần nợ từ 1960']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Một luật cấm vay để trả cho chi tiêu đã duyệt',html:`<p>Quốc hội Mỹ duyệt chi tiêu và thuế trong các luật riêng. Nếu chi vượt thu, Kho bạc buộc phải vay phần chênh lệch. Trần nợ là một luật thứ ba, đặt giới hạn cho tổng số tiền được vay. Khi ba luật mâu thuẫn nhau, Kho bạc kẹt giữa: phải chi nhưng không được vay.</p>
<p>Trên sa bàn, cột nợ xanh bên tòa Quốc hội chạm thanh đỏ, ống vay từ thị trường tín phiếu bị khóa, và bồn TGA cạnh Kho bạc bắt đầu cạn.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Từ ngày đụng trần đến ngày X',html:`<ol class="steps">
<li><b>Đụng trần.</b> Kho bạc ngừng phát hành nợ ròng mới.</li>
<li><b>Biện pháp phi thường.</b> Tạm ngừng đóng góp vào một số quỹ hưu trí của công chức liên bang, tạo khoảng trống vài trăm tỷ USD để vay tiếp.</li>
<li><b>Tiêu dần TGA.</b> Mỗi tháng chi vượt thu khoảng vài trăm tỷ, số dư TGA giảm nhanh.</li>
<li><b>Ngày X.</b> Ngày ước tính Kho bạc hết tiền để trả mọi hóa đơn đúng hạn. Lỡ trả lãi trái phiếu sẽ là vỡ nợ kỹ thuật.</li>
<li><b>Nâng trần.</b> Kho bạc vay bù lại rất nhanh để làm đầy TGA. Tiền rút từ hệ thống ngân hàng, dự trữ ngân hàng giảm.</li>
</ol>`},
  {id:'that',kick:'Chuyện có thật',h:'Năm 2011 và năm 2023',html:`<ul class="tl">
<li><b>8/2011</b>Thỏa thuận được ký chỉ hai ngày trước ngày X. Dù không vỡ nợ, S&amp;P vẫn hạ tín nhiệm Mỹ từ AAA xuống AA+. Chứng khoán giảm khoảng 17% trong vài tuần.</li>
<li><b>19/1/2023</b>Nợ chạm trần 31.400 tỷ USD. Kho bạc bắt đầu biện pháp phi thường.</li>
<li><b>5/2023</b>Lãi tín phiếu kho bạc đáo hạn đầu tháng 6 vọt trên 7%, vì người ta sợ nhận tiền trễ.</li>
<li><b>3/6/2023</b>Luật Trách nhiệm Tài khóa được ký, tạm treo trần nợ đến 1/2025. TGA lúc đó còn khoảng 23 tỷ USD.</li>
<li><b>6–8/2023</b>Kho bạc phát hành hơn 1.000 tỷ USD tín phiếu để làm đầy TGA. Tháng 8, Fitch hạ tín nhiệm Mỹ xuống AA+.</li>
</ul>
<div class="callout">Thử lại: bấm "Đụng trần nợ" và chạy thời gian, không bật cầu chì nào. Xem tháng nào TGA cạn và lãi tín phiếu phản ứng ra sao.</div>`},
  {id:'so',kick:'Đọc con số',h:'Ngày X được tính thế nào?',html:`<p>Nhẩm đơn giản: <b>số tháng còn lại ≈ (TGA + phòng vay từ biện pháp phi thường) ÷ thâm hụt mỗi tháng</b>. Với TGA 350 tỷ, phòng vay 350 tỷ, mỗi tháng thiếu 250 tỷ, Kho bạc cầm cự được gần 3 tháng.</p>
<p>Thực tế khó hơn vì dòng tiền không đều: giữa tháng 6 có tiền thuế quý đổ về, nên ngày X có thể bị lùi. Kéo thanh chi tiêu trong sa bàn để thấy ngày X dịch chuyển.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Nâng trần nợ là cho phép chính phủ tiêu thêm.</div><div><b>Thực tế</b>Nâng trần chỉ cho phép trả những khoản chi đã được luật duyệt từ trước.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Mỹ chưa vỡ nợ thì không ai bị ảnh hưởng.</div><div><b>Thực tế</b>Chỉ đến gần ngày X cũng làm lãi vay ngắn hạn tăng, chứng khoán dao động và chi phí vay của Kho bạc đắt hơn.</div></div>`}
 ],
 faq:[['Nước nào khác có trần nợ?','Rất ít. Đan Mạch có trần nợ nhưng đặt rất cao nên hầu như không gây tranh cãi. Phần lớn các nước kiểm soát nợ qua luật ngân sách hằng năm.'],
  ['Vì sao lãi tín phiếu ngắn hạn tăng trước tiên?','Tín phiếu đáo hạn sát ngày X là thứ dễ bị trả trễ nhất. Người giữ đòi bù rủi ro hoặc bán đi, nên lợi suất của chúng vọt lên.'],
  ['Nâng trần nợ ảnh hưởng gì tới thị trường?','Kho bạc phát hành ồ ạt để làm đầy TGA, hút tiền ra khỏi ngân hàng và quỹ tiền tệ. Thanh khoản thị trường có thể hơi căng trong vài tháng.']]
},
'4.4':{
 lead:'Năm 2020 và 2021, Kho bạc Mỹ gửi ba đợt séc tới hầu hết người dân. Lúc phong tỏa, tiền không tiêu được nên nằm im trong ngân hàng. Khi kinh tế mở cửa, khoản tiết kiệm dư khổng lồ ùa vào mua hàng, đúng lúc cảng nghẽn và nhà máy chưa chạy hết công suất. Lạm phát bùng lên và Fed phải tăng lãi nhanh nhất 40 năm.',
 stats:[['1.200 + 600 + 1.400 USD','Ba đợt séc cho mỗi người lớn, 2020–2021'],['~800 tỷ USD','Tổng ba đợt séc'],['~2.100 tỷ USD','Tiết kiệm dư của hộ gia đình Mỹ, đỉnh 2021'],['9,1%','Lạm phát đỉnh 6/2022']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Tiền đến trước, hàng đến sau',html:`<p>Séc hỗ trợ được trả bằng tiền vay: Kho bạc bán trái phiếu, rồi chuyển tiền thẳng vào tài khoản người dân. Song song, Fed mua lại phần lớn số trái phiếu đó (QE), nên về thực chất là tiền mới vào nền kinh tế.</p>
<p>Lúc phong tỏa, người dân không đi du lịch, không ăn hàng, nên heo đất phình to. Khi mở cửa, nhu cầu bật lại rất nhanh, còn chuỗi cung ứng thì không. Quá nhiều tiền đuổi theo quá ít hàng, đó là lạm phát.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Tấm séc đi qua bốn chặng',html:`<ol class="steps">
<li><b>Kho bạc phát séc.</b> Tiền từ TGA về tài khoản ngân hàng của người dân.</li>
<li><b>Nằm im trong phong tỏa.</b> Tiền gửi ngân hàng Mỹ tăng hơn 3.000 tỷ USD trong năm 2020. Một phần chảy sang cổ phiếu.</li>
<li><b>Ùa ra khi mở cửa.</b> Người dân mua xe, đồ gia dụng, đi du lịch. Doanh nghiệp không kịp sản xuất.</li>
<li><b>Giá tăng, Fed phản ứng.</b> Lạm phát bùng lên, Fed tăng lãi từ 3/2022 để kéo cầu xuống.</li>
</ol>`},
  {id:'that',kick:'Chuyện có thật',h:'Dòng thời gian 2020–2023',html:`<ul class="tl">
<li><b>3/2020</b>Phong tỏa. Luật CARES được thông qua, séc 1.200 USD mỗi người lớn. Fed hạ lãi về 0 và mua trái phiếu không giới hạn.</li>
<li><b>4/2020</b>Tỷ lệ tiết kiệm của hộ gia đình Mỹ lên 32%, cao nhất từng ghi nhận.</li>
<li><b>12/2020</b>Đợt séc 600 USD.</li>
<li><b>3/2021</b>Đợt séc 1.400 USD trong gói Kế hoạch Giải cứu nước Mỹ 1.900 tỷ USD.</li>
<li><b>Cuối 2021</b>Tàu chờ ngoài cảng Los Angeles và Long Beach lên tới hơn 100 chiếc. Giá xe cũ tăng hơn 40% trong một năm.</li>
<li><b>6/2022</b>Lạm phát đạt đỉnh 9,1%. Fed đã tăng lãi được ba tháng.</li>
<li><b>2023</b>Chuỗi cung ứng thông dần, lạm phát về quanh 3–4%, tiết kiệm dư gần như đã tiêu hết.</li>
</ul>
<div class="callout red">Thử lại: phát séc 2.400 USD, bật QE và nghẽn chuỗi cung ứng. Sau đó thử riêng "Thông cảng" và riêng "Fed tăng lãi" xem cách nào kéo lạm phát xuống mà ít làm mất việc hơn.</div>`},
  {id:'so',kick:'Đọc con số',h:'Bao nhiêu lạm phát là do séc?',html:`<p>Các nhà kinh tế vẫn tranh luận. Phần lớn nghiên cứu cho rằng cả hai phía đều góp phần: cầu tăng mạnh vì hỗ trợ tài khóa và tiền rẻ, cung co lại vì nghẽn cảng, thiếu chip, giá năng lượng tăng sau xung đột Nga–Ukraine 2022. Một số ước tính quy khoảng 2–3 điểm phần trăm lạm phát cho gói kích thích năm 2021.</p>
<p>Sa bàn cho phép tách hai lực này: tắt nghẽn cung ứng để chỉ thấy phần do cầu, hoặc đặt séc bằng 0 để chỉ thấy phần do cung.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Séc hỗ trợ là sai lầm hoàn toàn.</div><div><b>Thực tế</b>Nó giữ hàng triệu gia đình khỏi phá sản và giúp kinh tế hồi phục nhanh. Cái giá là lạm phát khi liều quá lớn gặp nguồn cung yếu.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Lạm phát hạ nghĩa là giá quay về như cũ.</div><div><b>Thực tế</b>Lạm phát hạ chỉ có nghĩa là giá tăng chậm lại. Mặt bằng giá cao vẫn ở đó.</div></div>`}
 ],
 faq:[['Việt Nam có hỗ trợ tiền mặt như vậy không?','Có, nhưng nhỏ hơn nhiều so với quy mô nền kinh tế, chủ yếu cho người lao động mất việc và hộ khó khăn năm 2020–2021. Vì vậy áp lực lạm phát từ cầu ở Việt Nam thấp hơn Mỹ.'],
  ['QE khác séc hỗ trợ thế nào?','Séc đưa tiền thẳng cho người dân tiêu. QE là Fed mua trái phiếu, đưa tiền vào hệ thống ngân hàng và thị trường tài chính. Cùng lúc làm cả hai thì tác động mạnh nhất.'],
  ['Tiết kiệm dư là gì?','Phần tiết kiệm vượt mức bình thường so với xu hướng trước đại dịch. Ở Mỹ nó lên đỉnh khoảng 2.100 tỷ USD và được tiêu dần đến khoảng năm 2023–2024.']]
}
};
