/* Phần phân tích cho chương 3 (trừ bài 3.2, nằm trong guides.js). */
Object.assign(window.GUIDE=window.GUIDE||{},{
'3.1':{
 lead:'Fed là ngân hàng trung ương của Mỹ: ngân hàng của các ngân hàng và của chính phủ. Quốc hội giao cho Fed hai việc là giữ việc làm và giữ giá cả ổn định, rồi để Fed tự quyết lãi suất. Lịch sử thập niên 1970 cho thấy vì sao sự độc lập đó quan trọng: khi Fed nghe theo chính trị, lạm phát lên hai chữ số và phải trả giá bằng một cuộc suy thoái sâu để kéo xuống.',
 stats:[['1913','Năm Quốc hội lập ra Fed, sau loạt hoảng loạn ngân hàng'],['12 + 7','12 ngân hàng Dự trữ khu vực và Hội đồng Thống đốc 7 người'],['14,8%','Lạm phát Mỹ tháng 3/1980'],['~20%','Lãi suất qua đêm dưới thời Volcker, 1980–1981']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Fed không thuộc ai, nhưng phải trả lời cho Quốc hội',html:`<p>Fed có ba phần. <b>Hội đồng Thống đốc</b> ở Washington gồm 7 người do Tổng thống đề cử, Thượng viện phê chuẩn, nhiệm kỳ 14 năm. <b>12 ngân hàng Dự trữ Liên bang khu vực</b> (New York, Chicago, San Francisco...) làm việc với các ngân hàng trong vùng. <b>Ủy ban Thị trường Mở (FOMC)</b> gồm 7 thống đốc và 5 chủ tịch ngân hàng khu vực, họp 8 lần một năm để quyết lãi suất.</p>
<p>Fed tự trang trải chi phí bằng tiền lãi từ trái phiếu đang giữ, không cần ngân sách do Quốc hội cấp. Phần lãi dư được nộp lại cho Kho bạc. Nhiệm kỳ dài và nguồn tiền riêng là hai thứ giữ cho Fed khỏi bị kéo theo từng kỳ bầu cử.</p>
<div class="callout teal"><b>Ý chính:</b> Fed có hai nhiệm vụ (việc làm tối đa, giá cả ổn định) nhưng chỉ một công cụ chính (lãi suất). Thứ giúp một công cụ làm được hai việc là niềm tin của công chúng.</div>`},
  {id:'buoc',kick:'Cơ chế',h:'Vì sao niềm tin lại là công cụ',html:`<ol class="steps">
<li><b>Mọi người đoán lạm phát năm tới.</b> Công nhân đòi tăng lương theo đó, doanh nghiệp đặt giá theo đó.</li>
<li><b>Lời đoán tự thành sự thật.</b> Nếu ai cũng tin giá tăng 8%, lương và giá cùng tăng 8%, lạm phát thành 8%.</li>
<li><b>Fed neo lời đoán ở 2%.</b> Từ năm 2012 Fed công bố mục tiêu 2%. Khi công chúng tin Fed sẽ làm mọi cách để quay về 2%, một cú sốc giá dầu chỉ đẩy lạm phát lên một thời gian rồi tự lùi.</li>
<li><b>Mất niềm tin thì phải trả giá.</b> Khi kỳ vọng đã trôi lên cao, Fed chỉ kéo xuống được bằng lãi suất rất cao và thất nghiệp tăng, cho đến khi mọi người tin lại.</li>
</ol>
<p>Trên sa bàn, bồn cạnh Fed chính là niềm tin này. Đường vàng trên biểu đồ là lạm phát kỳ vọng.</p>`},
  {id:'that',kick:'Chuyện có thật',h:'Từ Burns đến Volcker: mười năm mất niềm tin',html:`<ul class="tl">
<li><b>1971–1972</b>Tổng thống Nixon gây sức ép lên Chủ tịch Fed Arthur Burns để giữ lãi thấp trước bầu cử. Băng ghi âm Nhà Trắng sau này xác nhận điều đó.</li>
<li><b>1973–1974</b>Cấm vận dầu mỏ, giá dầu tăng gấp bốn. Lạm phát vượt 12%.</li>
<li><b>1977</b>Quốc hội sửa luật, giao cho Fed nhiệm vụ kép: việc làm tối đa và giá cả ổn định.</li>
<li><b>1979</b>Cú sốc dầu lần hai. Tháng 8, Paul Volcker làm Chủ tịch Fed.</li>
<li><b>3/1980</b>Lạm phát đạt 14,8%. Fed để lãi suất qua đêm lên gần 20%.</li>
<li><b>1981–1982</b>Suy thoái kép. Thất nghiệp lên 10,8% cuối năm 1982.</li>
<li><b>1983</b>Lạm phát về quanh 3%. Fed lấy lại niềm tin và giữ được nó trong suốt hai thập niên sau.</li>
</ul>
<div class="callout red">Thử lại trong sa bàn: bật cú sốc dầu và để chính trị ép Fed. Rồi bảo vệ tính độc lập, kéo lãi lên 16% và xem thất nghiệp phải trả giá bao nhiêu.</div>`},
  {id:'so',kick:'Đọc con số',h:'Lãi trung tính và quy tắc Taylor',html:`<p><b>Lãi trung tính</b> là mức lãi không hãm cũng không đạp ga nền kinh tế. Nó xấp xỉ bằng lãi thực trung tính (bài này dùng 0,5%) cộng kỳ vọng lạm phát. Kỳ vọng 2% thì trung tính khoảng 2,5%. Kỳ vọng 10% thì Fed phải đặt trên 10,5% mới bắt đầu hãm.</p>
<p><b>Quy tắc Taylor</b> (John Taylor, 1993) gợi ý mức lãi dựa trên lạm phát và độ nóng của thị trường lao động. Fed không làm theo máy móc, nhưng giới phân tích dùng nó để xem Fed đang quá lỏng hay quá chặt. Tab <b>Toán</b> tính cả hai theo số liệu trên sa bàn.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Ba điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Fed là cơ quan tư nhân do các ngân hàng điều khiển.</div><div><b>Thực tế</b>Ngân hàng thành viên góp vốn vào ngân hàng Dự trữ khu vực nhưng không quyết định chính sách. Thống đốc do Tổng thống đề cử và Thượng viện phê chuẩn.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Fed in tiền cho chính phủ tiêu.</div><div><b>Thực tế</b>Luật không cho Fed mua trái phiếu trực tiếp từ Kho bạc. Fed chỉ mua lại trên thị trường, như ở bài QE.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Fed muốn lạm phát bằng 0.</div><div><b>Thực tế</b>Mục tiêu là 2%. Lạm phát quá thấp khiến lãi suất cũng thấp, Fed còn ít chỗ để hạ khi suy thoái.</div></div>`}
 ],
 faq:[['Ai đang là Chủ tịch Fed?','Chủ tịch Fed có nhiệm kỳ 4 năm, do Tổng thống đề cử và Thượng viện phê chuẩn. Hãy xem trang federalreserve.gov để biết người đang giữ chức, vì bài học này không cập nhật theo thời sự.'],
  ['Ngân hàng Nhà nước Việt Nam có độc lập như Fed không?','Không. Ngân hàng Nhà nước là cơ quan thuộc Chính phủ, Thống đốc là thành viên Chính phủ. Mục tiêu điều hành do Quốc hội và Chính phủ đặt hằng năm, gồm cả lạm phát và tăng trưởng.'],
  ['Vì sao Fed nộp tiền cho Kho bạc?','Fed có lãi từ trái phiếu đang giữ. Trừ chi phí và lãi trả trên dự trữ, phần dư được nộp cho Kho bạc. Năm 2021 con số này khoảng 107 tỷ USD. Từ cuối năm 2022, khi lãi trả trên dự trữ vượt thu nhập, Fed tạm ngừng nộp.'],
  ['Kỳ vọng lạm phát được đo bằng cách nào?','Bằng khảo sát người tiêu dùng và chuyên gia, và bằng chênh lệch giữa lợi suất trái phiếu thường và trái phiếu chống lạm phát (TIPS) của Kho bạc Mỹ.']]
},
'3.3':{
 lead:'Khi lãi suất đã về 0 mà kinh tế vẫn rơi, Fed dùng đến QE: mua trái phiếu với khối lượng lớn. Fed không in tờ tiền nào. Fed trả bằng cách ghi thêm số dư vào tài khoản dự trữ của ngân hàng. Kết quả là lợi suất dài hạn giảm, vay rẻ hơn, giá tài sản tăng. Năm 2020 QE cứu thị trường khỏi tê liệt, nhưng chạy quá lâu thì góp phần vào lạm phát.',
 stats:[['4.200 → ~9.000 tỷ','Tài sản của Fed, từ đầu 2020 đến giữa 2022'],['120 tỷ USD','Mức mua mỗi tháng từ giữa 2020 đến cuối 2021'],['2,65%','Lãi vay nhà 30 năm thấp kỷ lục, tháng 1/2021'],['23/3/2020','Ngày Fed tuyên bố mua "với số lượng cần thiết"']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'In tiền mà không có tờ tiền nào',html:`<p>Khi Fed mua 1 tỷ USD trái phiếu từ một ngân hàng, hai dòng thay đổi trên sổ sách. Bên tài sản của Fed có thêm 1 tỷ trái phiếu. Bên nợ của Fed, tài khoản dự trữ của ngân hàng đó tăng 1 tỷ. Số dự trữ này trước đó chưa tồn tại: Fed tạo ra nó bằng một lệnh ghi sổ.</p>
<p>Dự trữ chỉ lưu thông giữa ngân hàng với nhau và với Fed. Người dân không tiêu trực tiếp được. QE tác động đến kinh tế qua <b>giá</b>: Fed hút bớt trái phiếu khỏi thị trường, giá trái phiếu lên, lợi suất xuống, mọi khoản vay dài hạn rẻ theo. Người bán trái phiếu cầm tiền lãi thấp nên đổ sang cổ phiếu, bất động sản.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Bốn kênh truyền của QE',html:`<ol class="steps">
<li><b>Kênh lợi suất.</b> Fed là người mua lớn nhất, đẩy lợi suất trái phiếu dài hạn xuống.</li>
<li><b>Kênh tái cân bằng danh mục.</b> Nhà đầu tư bán trái phiếu cho Fed phải tìm chỗ khác sinh lời, kéo giá cổ phiếu và trái phiếu doanh nghiệp lên.</li>
<li><b>Kênh tín hiệu.</b> QE cho thị trường thấy Fed sẽ giữ lãi thấp rất lâu.</li>
<li><b>Kênh thanh khoản.</b> Lúc hoảng loạn, Fed là người mua cuối cùng, giúp thị trường không bị kẹt.</li>
</ol>`},
  {id:'that',kick:'Chuyện có thật',h:'Từ 2008 đến 2022',html:`<ul class="tl">
<li><b>11/2008</b>QE1: Fed mua trái phiếu thế chấp nhà ở và nợ của các công ty bảo lãnh nhà ở giữa khủng hoảng tài chính.</li>
<li><b>2010 và 2012</b>QE2 (600 tỷ USD trái phiếu chính phủ) và QE3 (mua hằng tháng, không hẹn ngày dừng).</li>
<li><b>9–18/3/2020</b>"Tháo chạy về tiền mặt". Lợi suất 10 năm tăng từ khoảng 0,5% lên khoảng 1,2% giữa lúc khủng hoảng, vì ai cũng bán để lấy tiền mặt.</li>
<li><b>23/3/2020</b>Fed tuyên bố mua "với số lượng cần thiết". Trong khoảng 3 tháng, tài sản của Fed tăng gần 3.000 tỷ USD.</li>
<li><b>6/2020 – 11/2021</b>Fed mua đều 120 tỷ USD mỗi tháng: 80 tỷ trái phiếu chính phủ và 40 tỷ trái phiếu thế chấp.</li>
<li><b>11/2021 – 3/2022</b>Giảm dần tốc độ mua (taper) rồi dừng. Lạm phát lúc đó đã vượt 7%.</li>
</ul>
<div class="callout red">Thử lại: gây hoảng loạn rồi thử chặn bằng QE 40 tỷ/tháng. Sau đó đặt lại và dùng "mua không giới hạn". Khác biệt nằm ở lời cam kết, không chỉ ở con số.</div>`},
  {id:'so',kick:'Đọc con số',h:'Bảng cân đối của Fed',html:`<p>Bảng cân đối của Fed luôn cân: <b>tài sản = dự trữ ngân hàng + tiền mặt lưu hành + các khoản khác</b> (tài khoản Kho bạc, repo ngược). Mỗi đồng QE thêm vào bên trái thì cũng thêm đúng một đồng vào bên phải, phần lớn là dự trữ.</p>
<p>Các nghiên cứu ước tính mỗi 1.000 tỷ USD QE kéo lợi suất 10 năm xuống khoảng 0,1–0,3 điểm phần trăm, tùy thời điểm. Bài này dùng 0,26 điểm. Tác động lớn nhất khi thị trường đang hoảng loạn.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>QE là in tiền phát cho dân, chắc chắn gây lạm phát.</div><div><b>Thực tế</b>QE 2008–2014 tạo ra hàng nghìn tỷ dự trữ mà lạm phát vẫn dưới 2%. Năm 2021 khác vì QE đi cùng chi tiêu lớn của chính phủ và nguồn cung bị nghẽn.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Fed mua trái phiếu trực tiếp từ chính phủ.</div><div><b>Thực tế</b>Fed mua lại trên thị trường thứ cấp. Tuy vậy, khi Fed mua khối lượng gần bằng lượng Kho bạc phát hành, ranh giới trở nên mỏng.</div></div>`}
 ],
 faq:[['QE có làm người giàu giàu thêm?','QE đẩy giá cổ phiếu và nhà đất lên, mà người giàu sở hữu phần lớn những tài sản này. Đổi lại QE giữ việc làm khi suy thoái. Tác động lên bất bình đẳng vẫn đang được tranh luận.'],
  ['Ngân hàng có đem dự trữ đi cho vay không?','Không trực tiếp. Ngân hàng cho vay bằng cách tạo tiền gửi mới cho người vay. Dự trữ chỉ dùng để thanh toán giữa các ngân hàng. QE làm vay rẻ hơn, chứ không "đẩy" tiền ra.'],
  ['Các nước khác có làm QE không?','Có. Nhật Bản làm từ năm 2001 và mạnh nhất từ năm 2013. Ngân hàng Trung ương châu Âu và Ngân hàng Anh cũng làm, nhất là sau 2008 và năm 2020.']]
},
'3.4':{
 lead:'QT (thắt chặt định lượng) là QE chạy ngược. Fed để trái phiếu đáo hạn mà không mua lại, và số tiền Kho bạc trả cho Fed biến khỏi hệ thống. Câu hỏi khó nhất của QT không phải là bắt đầu thế nào, mà là dừng ở đâu: rút quá tay, dự trữ ngân hàng thành khan hiếm và thị trường cho vay qua đêm co giật, như tháng 9/2019.',
 stats:[['95 tỷ USD','Mức QT tối đa mỗi tháng, 9/2022 – 5/2024'],['~2.550 tỷ','Tiền quỹ tiền tệ gửi tại Fed qua RRP, đỉnh cuối 2022'],['~10%','Lãi repo trong ngày 17/9/2019, khi lãi Fed quanh 2%'],['1/12/2025','Ngày Fed dừng QT lần thứ hai']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Tiền đi đâu khi Fed thu nhỏ',html:`<p>Khi một trái phiếu Fed đang giữ đáo hạn, Kho bạc trả tiền cho Fed. Để có tiền trả, Kho bạc bán trái phiếu mới cho tư nhân. Người mua trả bằng tiền trong ngân hàng, nên ở đâu đó trong hệ thống, tiền phải giảm. Có ba nơi có thể giảm:</p>
<ul><li><b>RRP</b>: tiền thừa của quỹ tiền tệ gửi qua đêm tại Fed. Đây là vùng đệm.</li><li><b>TGA</b>: tài khoản của Kho bạc tại Fed.</li><li><b>Dự trữ ngân hàng</b>: thứ hệ thống thật sự cần để vận hành.</li></ul>
<p>Năm 2022–2024, phần lớn QT được RRP gánh. Dự trữ ngân hàng gần như không giảm, nên thị trường êm. Khi RRP cạn, mỗi đồng QT rút thẳng vào dự trữ.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Từ dồi dào tới khan hiếm',html:`<ol class="steps">
<li><b>Dự trữ dồi dào.</b> Ngân hàng không cần vay nhau, lãi qua đêm nằm yên quanh mức Fed trả trên dự trữ.</li>
<li><b>Dự trữ vừa đủ.</b> Một số ngân hàng bắt đầu phải vay qua đêm, lãi repo nhích lên trên mức Fed trả.</li>
<li><b>Dự trữ khan hiếm.</b> Ngân hàng giữ khư khư tiền mặt để phòng thân. Ai cần tiền qua đêm phải trả lãi rất cao. Lãi suất Fed đặt mất kiểm soát.</li>
</ol>
<p>Không ai biết chính xác mức "đủ dùng" là bao nhiêu. Fed chỉ thấy khi thị trường bắt đầu căng, vì vậy Fed giảm tốc QT từ sớm và dựng sẵn van an toàn.</p>`},
  {id:'that',kick:'Chuyện có thật',h:'Hai lần QT của Fed',html:`<ul class="tl">
<li><b>10/2017</b>QT lần một bắt đầu. Tài sản Fed giảm từ khoảng 4.500 tỷ xuống khoảng 3.800 tỷ USD.</li>
<li><b>17/9/2019</b>Đúng ngày nộp thuế doanh nghiệp và thanh toán trái phiếu mới, dự trữ tụt mạnh. Lãi repo trong ngày vọt lên khoảng 10%. Fed phải bơm repo khẩn cấp, rồi mua lại tín phiếu từ tháng 10.</li>
<li><b>7/2021</b>Fed lập cửa repo thường trực (SRF): ngân hàng đủ điều kiện được vay qua đêm từ Fed với lãi trần, để 2019 không lặp lại.</li>
<li><b>6/2022</b>QT lần hai bắt đầu, lên 95 tỷ USD mỗi tháng từ tháng 9.</li>
<li><b>6/2023</b>Sau khi nâng trần nợ, Kho bạc làm đầy TGA hơn 1.000 tỷ USD. RRP còn dày nên gánh phần lớn, thị trường êm.</li>
<li><b>6/2024 và 4/2025</b>Fed giảm trần QT với trái phiếu chính phủ từ 60 tỷ xuống 25 tỷ, rồi 5 tỷ mỗi tháng.</li>
<li><b>1/12/2025</b>Fed dừng QT. Tài sản của Fed lúc đó khoảng 6.500 tỷ USD.</li>
</ul>`},
  {id:'so',kick:'Đọc con số',h:'Phương trình dự trữ',html:`<p><b>Dự trữ = Tài sản Fed − RRP − TGA − tiền mặt lưu hành và khác.</b> QT làm giảm vế đầu. Kho bạc gom tiền về TGA cũng làm giảm dự trữ, giống hệt QT. Vì vậy những tháng nộp thuế hay sau khi nâng trần nợ là lúc dễ căng nhất.</p>
<p>Mức "đủ dùng" 3.000 tỷ USD trong bài là con số minh họa. Ngoài đời, mức này phụ thuộc vào quy định thanh khoản và thói quen giữ tiền của ngân hàng, và có xu hướng tăng theo quy mô hệ thống.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>QT là Fed bán tháo trái phiếu ra thị trường.</div><div><b>Thực tế</b>Fed chủ yếu để trái phiếu đáo hạn mà không mua lại. Fed tránh bán chủ động vì sợ gây sốc giá.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>QT và tăng lãi suất là một.</div><div><b>Thực tế</b>Lãi suất là công cụ chính, QT chạy nền phía sau. Fed có thể vừa hạ lãi vừa còn QT, như nửa cuối năm 2024.</div></div>`}
 ],
 faq:[['RRP là gì?','Repo ngược qua đêm: quỹ tiền tệ cho Fed vay tiền qua đêm, lấy trái phiếu của Fed làm đảm bảo, và nhận lãi. Đây là chỗ đỗ tiền thừa của hệ thống.'],
  ['Vì sao Fed không thu nhỏ về mức trước 2008?','Từ sau 2008, Fed điều hành theo cơ chế "dự trữ dồi dào": trả lãi trên dự trữ để đặt sàn lãi suất. Cơ chế này cần dự trữ lớn. Hệ thống ngân hàng và tiền mặt lưu hành cũng đã lớn hơn nhiều.'],
  ['QT ảnh hưởng gì tới nhà đầu tư cá nhân?','Gián tiếp: lợi suất dài hạn có thể cao hơn một chút, thanh khoản thị trường mỏng hơn. Phần lớn tác động đến từ lãi suất, không phải từ QT.']]
},
'3.5':{
 lead:'Ngân hàng nào cũng có thể sụp nếu tất cả người gửi cùng rút một lúc, vì tiền đã được đem cho vay và mua trái phiếu dài hạn. Tháng 3/2023, Silicon Valley Bank mất 42 tỷ USD tiền gửi chỉ trong một ngày. Bài này dựng lại tuần lễ đó và ba lớp bảo vệ: bảo hiểm tiền gửi, Fed là người cho vay cuối cùng, và việc xử lý ngân hàng hỏng một cách trật tự.',
 stats:[['42 tỷ USD','Tiền gửi rút khỏi SVB trong ngày 9/3/2023'],['~94%','Phần tiền gửi của SVB vượt mức bảo hiểm'],['250.000 USD','Mức bảo hiểm cho mỗi người gửi, mỗi ngân hàng ở Mỹ'],['~9.000','Ngân hàng Mỹ đóng cửa giai đoạn 1930–1933, trước khi có bảo hiểm tiền gửi']],
 sections:[
  {id:'chuyen',kick:'Bức tranh lớn',h:'Ngân hàng nào cũng thiếu tiền mặt nếu ai cũng rút',html:`<p>Ngân hàng nhận tiền gửi rút được ngay, rồi đem cho vay 5 năm, 30 năm và mua trái phiếu. Đó là việc chính của ngân hàng: biến tiền ngắn hạn thành vốn dài hạn. Cái giá là chỉ một phần nhỏ tiền gửi nằm sẵn dưới dạng tiền mặt.</p>
<p>Rút tiền ồ ạt là một trò chơi tự hoàn thành: người rút trước lấy đủ tiền, người rút sau có thể mất. Chỉ cần nghi ngờ ngân hàng có vấn đề là mỗi người đều có lý do để chạy, và cuộc chạy làm ngân hàng thật sự sụp. Mạng xã hội và ngân hàng điện tử khiến chuyện này giờ xảy ra trong vài giờ.</p>`},
  {id:'buoc',kick:'Cơ chế',h:'Ba lớp bảo vệ',html:`<ol class="steps">
<li><b>Bảo hiểm tiền gửi.</b> FDIC bảo hiểm mỗi người gửi tới 250.000 USD tại mỗi ngân hàng. Người gửi nhỏ không cần chạy. Lỗ hổng: tiền gửi lớn của doanh nghiệp vượt xa mức này.</li>
<li><b>Người cho vay cuối cùng.</b> Fed cho ngân hàng vay, lấy tài sản tốt làm đảm bảo, để ngân hàng trả người gửi mà không phải bán tháo. Đây là nguyên tắc Walter Bagehot viết từ năm 1873.</li>
<li><b>Xử lý trật tự.</b> Nếu ngân hàng thật sự hỏng, FDIC tiếp quản, thường là trong một ngày cuối tuần, rồi bán cho ngân hàng khác. Người gửi sáng thứ Hai vẫn rút được tiền.</li>
</ol>`},
  {id:'that',kick:'Chuyện có thật',h:'Tuần lễ Silicon Valley Bank, tháng 3/2023',html:`<ul class="tl">
<li><b>2020–2021</b>Tiền gửi của SVB tăng gấp ba lên gần 190 tỷ USD, chủ yếu từ công ty khởi nghiệp. Ngân hàng đem phần lớn mua trái phiếu dài hạn khi lãi gần 0.</li>
<li><b>2022</b>Fed tăng lãi nhanh. Trái phiếu của SVB lỗ chưa ghi nhận khoảng 15 tỷ USD, gần bằng toàn bộ vốn.</li>
<li><b>8/3/2023</b>SVB công bố đã bán 21 tỷ USD trái phiếu, chịu lỗ 1,8 tỷ, và cần huy động thêm vốn.</li>
<li><b>9/3</b>Các quỹ đầu tư khuyên công ty rút tiền. 42 tỷ USD rời ngân hàng trong một ngày. Khoảng 100 tỷ USD nữa xếp hàng rút cho ngày hôm sau.</li>
<li><b>10/3</b>Cơ quan quản lý bang California đóng cửa SVB, FDIC tiếp quản.</li>
<li><b>12/3</b>Chính phủ tuyên bố bảo lãnh toàn bộ tiền gửi tại SVB và Signature Bank. Fed mở chương trình BTFP: cho vay một năm, nhận trái phiếu làm đảm bảo theo mệnh giá.</li>
<li><b>1/5/2023</b>First Republic sụp và được bán cho JPMorgan. Sau đó làn sóng lắng xuống.</li>
</ul>
<div class="callout red">Thử lại: giữ 94% tiền gửi không bảo hiểm và tung tin đồn, đếm số ngày đến khi sụp. Rồi hạ xuống 30% và làm lại: cùng một tin đồn nhưng kết quả khác hẳn.</div>`},
  {id:'so',kick:'Đọc con số',h:'Vốn, thanh khoản và nỗi sợ',html:`<p>Một ngân hàng có thể sụp vì hai lý do khác nhau. <b>Mất khả năng thanh toán</b>: tài sản thật sự nhỏ hơn nợ. <b>Thiếu thanh khoản</b>: tài sản đủ, nhưng không biến thành tiền mặt kịp. SVB có cả hai: lỗ trái phiếu ăn gần hết vốn, và khi phải bán gấp thì lỗ thành thật.</p>
<p>Trong bài, tiền rút mỗi ngày phụ thuộc vào ba thứ: tiền gửi còn lại, mức độ sợ hãi, và tỷ lệ tiền gửi không được bảo hiểm. Tab <b>Toán</b> cho thấy vì sao con số cuối cùng quyết định mọi thứ.</p>`},
  {id:'hieulam',kick:'Hiểu lầm thường gặp',h:'Hai điều hay bị hiểu sai',html:`<div class="myth"><div><b>Hiểu lầm</b>Cứu ngân hàng là lấy tiền thuế cứu chủ ngân hàng.</div><div><b>Thực tế</b>Ở SVB, cổ đông và trái chủ mất trắng. Người gửi được bảo vệ, và khoản lỗ của quỹ bảo hiểm được bù bằng phí đặc biệt thu từ các ngân hàng lớn.</div></div>
<div class="myth" style="margin-top:10px"><div><b>Hiểu lầm</b>Ngân hàng giữ trái phiếu chính phủ là an toàn tuyệt đối.</div><div><b>Thực tế</b>Không vỡ nợ nhưng vẫn mất giá khi lãi tăng. Bán gấp lúc đó là chốt lỗ thật.</div></div>`}
 ],
 faq:[['Ở Việt Nam tiền gửi được bảo hiểm bao nhiêu?','Bảo hiểm tiền gửi Việt Nam chi trả tối đa 125 triệu đồng cho mỗi người gửi tại mỗi tổ chức tín dụng (mức áp dụng từ năm 2021). Nên kiểm tra lại mức hiện hành trên trang của Bảo hiểm tiền gửi Việt Nam.'],
  ['Chia tiền ra nhiều ngân hàng có giúp gì?','Có. Mức bảo hiểm tính theo mỗi người gửi tại mỗi ngân hàng. Doanh nghiệp lớn ở Mỹ thường dùng dịch vụ chia tiền gửi qua nhiều ngân hàng để mọi phần đều được bảo hiểm.'],
  ['Vì sao không bảo hiểm toàn bộ tiền gửi luôn?','Vì khi đó người gửi không còn để ý ngân hàng có quản lý rủi ro tốt hay không, và ngân hàng có thể liều hơn. Các nhà kinh tế gọi đây là rủi ro đạo đức.'],
  ['Còn vụ rút tiền ồ ạt nào nổi tiếng khác?','Northern Rock ở Anh năm 2007 là vụ đầu tiên ở Anh sau hơn 140 năm. Ở Việt Nam, tháng 10/2022 có làn sóng rút tiền tại Ngân hàng SCB sau khi lãnh đạo Tập đoàn Vạn Thịnh Phát bị bắt.']]
}
});
