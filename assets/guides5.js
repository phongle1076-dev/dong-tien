/* Phần phân tích cho chương 5: Ngân hàng và hệ thống tài chính. */
(function(){
const F=o=>window.DTChart?DTChart.fig(o):'';
const src=l=>`<ul class="src">${l.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`;
const WHERE=F({title:'100 đồng bạn gửi đi đâu (minh họa)',type:'bar',x:['Cho vay doanh nghiệp','Cho vay cá nhân, mua nhà','Trái phiếu chính phủ','Tiền mặt, dự trữ tại NHNN'],unit:'đồng',dec:0,h:200,
 series:[{name:'Phân bổ',col:'#2a8c82',data:[45,30,13,12]}],
 note:'Tỷ lệ giả định để minh họa. Ở Việt Nam, NHNN giới hạn tỷ lệ cho vay so với tiền gửi (LDR) ở mức tối đa 85% với ngân hàng thương mại.'});
const BASEL=F({title:'Basel III: các lớp vốn tối thiểu (% tài sản theo rủi ro)',type:'bar',x:['Vốn cấp 1 cơ bản','Vốn cấp 1 bổ sung','Vốn cấp 2','Đệm bảo toàn vốn'],unit:'%',dec:1,h:200,
 series:[{name:'Yêu cầu',col:'#1e2235',data:[4.5,1.5,2.0,2.5]}],
 note:'Cộng ba lớp đầu được tỷ lệ tối thiểu 8%, cộng đệm bảo toàn được 10,5%. Ngân hàng lớn mang tính hệ thống phải giữ thêm. Nguồn: Ủy ban Basel về Giám sát Ngân hàng (BIS).'});
const MMF=F({title:'Tài sản các quỹ thị trường tiền tệ Mỹ cuối năm (nghìn tỷ USD)',type:'bar',x:['2007','2008','2009','2019','2020','2021','2022','2023','2024'],unit:'nghìn tỷ USD',dec:2,h:200,
 series:[{name:'Tổng tài sản',col:'#2a8c82',data:[3.10,3.83,3.32,3.63,4.34,4.68,4.81,5.92,6.85]}],
 note:'Số xấp xỉ theo Viện Công ty Đầu tư Mỹ (ICI), làm tròn. Các năm lãi suất cao như 2023–2024, tiền chảy mạnh vào quỹ vì lợi suất cao hơn tiền gửi.'});
const Y06=['2006','2007','2008','2009','2010','2011','2012'];
const CRASH=F({title:'Mỹ 2006–2012: giá nhà và thất nghiệp',type:'line',x:Y06,unit:'',dec:1,h:220,
 series:[{name:'Giá nhà (đỉnh 2006 = 100)',col:'#1e2235',data:[100,98,88,78,77,74,74]},{name:'Thất nghiệp % (×10)',col:'#c8371e',data:[46,46,58,93,96,89,81]}],
 note:'Giá nhà theo chỉ số S&P Case-Shiller toàn quốc, trung bình năm, quy về đỉnh 2006 = 100, xấp xỉ. Thất nghiệp theo BLS, trung bình năm, nhân 10 để cùng trục (46 = 4,6%).'});
Object.assign(window.GUIDE=window.GUIDE||{},{
'5.1':{
 lead:'Ngân hàng nhận tiền gửi kỳ hạn ngắn và cho vay kỳ hạn dài. Nó kiếm tiền từ chênh lệch lãi suất và chỉ giữ một phần nhỏ tiền mặt. Cách làm này nuôi cả nền kinh tế, nhưng cũng là lý do ngân hàng sợ nhất cảnh người gửi cùng lúc kéo đến rút.',
 stats:[['125 triệu đồng','Hạn mức bảo hiểm tiền gửi mỗi người, mỗi ngân hàng ở Việt Nam'],['42 tỷ USD','Tiền rút khỏi Silicon Valley Bank trong ngày 9/3/2023'],['85%','Tỷ lệ cho vay trên tiền gửi tối đa của ngân hàng thương mại Việt Nam'],['250.000 USD','Hạn mức bảo hiểm tiền gửi ở Mỹ (FDIC)']],
 sections:[
  {id:'di-dau',kick:'Bức tranh lớn',h:'Tiền gửi của bạn đi đâu',html:`${WHERE}<p>Khi bạn gửi 100 triệu, ngân hàng ghi một khoản nợ bạn 100 triệu. Rồi nó cho vay phần lớn số đó, mua trái phiếu, và giữ một ít tiền mặt cùng dự trữ bắt buộc tại NHNN.</p>`},
  {id:'chuyen-doi',kick:'Cơ chế',h:'Chuyển đổi kỳ hạn',html:`<div class="cards"><div><b>Giá trị</b><p>Người gửi muốn rút lúc nào cũng được, người vay cần vốn 20 năm. Ngân hàng nối hai nhu cầu đó.</p></div><div><b>Rủi ro</b><p>Nếu quá nhiều người cùng rút, ngân hàng không thể đòi ngay khoản vay 20 năm. Nó phải bán tài sản rẻ hoặc vay khẩn cấp.</p></div><div><b>Lưới an toàn</b><p>Bảo hiểm tiền gửi làm người gửi yên tâm. NHTW là người cho vay cuối cùng khi ngân hàng thiếu tiền mặt tạm thời.</p></div></div>`},
  {id:'svb',kick:'Chuyện có thật',h:'Silicon Valley Bank, tháng 3/2023',html:`<p>SVB nhận nhiều tiền gửi từ các công ty công nghệ, phần lớn vượt hạn mức bảo hiểm. Ngân hàng đem tiền mua trái phiếu dài hạn khi lãi suất thấp. Năm 2022 lãi suất tăng, trái phiếu mất giá. Khi SVB phải bán lỗ để có tiền mặt, tin lan qua mạng xã hội và nhóm chat, khách hàng rút 42 tỷ USD trong một ngày. Ngày 10/3/2023 ngân hàng bị đóng cửa.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Bảo hiểm tiền gửi Việt Nam','https://div.gov.vn/'],['Federal Reserve: Review of the Federal Reserve\'s Supervision and Regulation of Silicon Valley Bank (2023)','https://www.federalreserve.gov/publications/review-of-the-federal-reserves-supervision-and-regulation-of-silicon-valley-bank.htm'],['FDIC: Deposit Insurance','https://www.fdic.gov/resources/deposit-insurance']])}
 ],
 faq:[['Gửi nhiều hơn 125 triệu ở một ngân hàng có sao không?','Phần vượt hạn mức không được bảo hiểm chi trả nếu ngân hàng đổ vỡ. Trên thực tế, ở Việt Nam nhà nước thường tái cơ cấu ngân hàng yếu thay vì để chúng phá sản, nhưng không có cam kết nào bằng luật cho phần vượt hạn mức.'],['Ngân hàng có lãi thì sao lại sụp?','Có lãi là chuyện của bảng kết quả kinh doanh. Sụp vì rút tiền là chuyện thanh khoản: không có đủ tiền mặt đúng lúc. Hai thứ khác nhau.']]
},
'5.2':{
 lead:'Vốn đệm là tiền của cổ đông, nằm giữa khoản lỗ và tiền của người gửi. Ngân hàng muốn giữ ít vốn để lãi trên vốn cao. Người gửi và cơ quan giám sát muốn ngược lại, vì vốn mỏng thì một cú lỗ nhỏ cũng đủ làm ngân hàng đổ.',
 stats:[['8%','Tỷ lệ an toàn vốn tối thiểu theo Basel và Thông tư 41/2016 của NHNN'],['10,5%','Tối thiểu cộng đệm bảo toàn theo Basel III'],['~30 lần','Đòn bẩy của Lehman Brothers năm 2007'],['1988','Năm ra đời Hiệp ước Basel I']],
 sections:[
  {id:'don-bay',kick:'Bức tranh lớn',h:'Đòn bẩy cắt hai chiều',html:`<p>Ngân hàng có 100 đồng tài sản, 10 đồng vốn. Lãi 1% tài sản là 1 đồng, bằng 10% trên vốn. Giảm vốn xuống 5 đồng, cùng khoản lãi đó thành 20% trên vốn. Nhưng nếu lỗ 5% tài sản, ngân hàng thứ nhất còn nửa vốn, ngân hàng thứ hai mất sạch.</p>${BASEL}`},
  {id:'tin-dung',kick:'Cơ chế',h:'Mất vốn thì siết cho vay',html:`<ol class="steps"><li><b>Lỗ làm vốn giảm.</b> Tỷ lệ vốn tụt gần mức tối thiểu.</li><li><b>Ngân hàng thu hẹp tài sản</b> để giữ tỷ lệ: ngừng cho vay mới, không gia hạn khoản cũ.</li><li><b>Doanh nghiệp thiếu vốn</b>, cắt giảm, sa thải. Nợ xấu tăng thêm, vòng lặp tiếp tục.</li></ol><p>Vì thế các chuẩn mới yêu cầu đệm vốn "ngược chu kỳ": giữ thêm lúc kinh tế tốt, được dùng bớt lúc khó khăn.</p>`},
  {id:'vn',kick:'Việt Nam',h:'Tăng vốn ngân hàng Việt Nam',html:`<p>Từ năm 2020, các ngân hàng Việt Nam áp dụng Thông tư 41/2016 về tỷ lệ an toàn vốn theo chuẩn Basel II. Nhiều ngân hàng phải tăng vốn bằng cách giữ lại lợi nhuận (trả cổ tức bằng cổ phiếu) hoặc bán cổ phần cho nhà đầu tư nước ngoài.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['BIS: Basel III, khung pháp lý quốc tế cho ngân hàng','https://www.bis.org/bcbs/basel3.htm'],['Ngân hàng Nhà nước Việt Nam: văn bản pháp quy','https://www.sbv.gov.vn/']])}
 ],
 faq:[['Tỷ lệ an toàn vốn tính thế nào?','Lấy vốn tự có chia cho tổng tài sản đã nhân hệ số rủi ro. Cho vay bất động sản có hệ số cao hơn trái phiếu chính phủ, nên cùng một lượng vốn, ngân hàng cho vay bất động sản nhiều sẽ có tỷ lệ thấp hơn.'],['Sao không bắt ngân hàng giữ 30% vốn cho an toàn?','Vốn đắt hơn tiền gửi. Giữ quá nhiều vốn thì lãi cho vay phải cao hơn để cổ đông chấp nhận, tín dụng cho nền kinh tế đắt lên. Quy định là sự cân bằng giữa an toàn và chi phí.']]
},
'5.3':{
 lead:'Quỹ thị trường tiền tệ trông giống tài khoản tiết kiệm: giá mỗi chứng chỉ quanh 1 USD, rút gần như bất cứ lúc nào, lãi khá. Nhưng nó là khoản đầu tư, không có bảo hiểm tiền gửi. Năm 2008 cho thấy chỉ cần lỗ vài xu là đủ gây ra cơn rút tiền.',
 stats:[['0,97 USD','Giá chứng chỉ Reserve Primary Fund ngày 16/9/2008'],['~7.000 tỷ USD','Tài sản quỹ tiền tệ Mỹ năm 2025'],['19/9/2008','Bộ Tài chính Mỹ bảo lãnh tạm thời toàn ngành'],['0','Mức bảo hiểm tiền gửi cho chứng chỉ quỹ']],
 sections:[
  {id:'quy',kick:'Bức tranh lớn',h:'Quỹ tiền tệ làm gì',html:`<p>Quỹ gom tiền của nhiều người, mua tài sản kỳ hạn rất ngắn: tín phiếu kho bạc, thương phiếu doanh nghiệp, hợp đồng mua lại. Lợi suất theo sát lãi suất ngắn hạn, nên khi Fed nâng lãi suất, tiền đổ vào quỹ.</p>${MMF}`},
  {id:'1usd',kick:'Cơ chế',h:'Lời hứa 1 USD',html:`<ol class="steps"><li><b>Quỹ giữ giá 1 USD</b> bằng cách hạch toán theo giá gốc, miễn là tài sản không lỗ đáng kể.</li><li><b>Một tổ chức phát hành vỡ nợ</b>, quỹ lỗ, giá xuống dưới 1.</li><li><b>Ai rút trước được 1 USD</b>, ai rút sau nhận ít hơn. Mọi người có lý do để chạy trước.</li><li><b>Rút ồ ạt</b> buộc quỹ bán tháo, lỗ thêm, và các quỹ khác cũng bị nghi ngờ.</li></ol>`},
  {id:'2008',kick:'Chuyện có thật',h:'Tuần lễ tháng 9/2008',html:`<p>Reserve Primary Fund, quỹ tiền tệ đầu tiên của Mỹ, nắm khoảng 785 triệu USD thương phiếu Lehman. Khi Lehman phá sản, quỹ phải hạ giá chứng chỉ xuống 0,97 USD. Nhà đầu tư rút hàng trăm tỷ USD khỏi các quỹ đầu tư vào thương phiếu chỉ trong vài ngày, làm thị trường thương phiếu, nơi doanh nghiệp vay ngắn hạn để trả lương, gần như tê liệt. Tháng 3/2020 cảnh tương tự lặp lại ở quy mô nhỏ hơn, Fed lại phải lập chương trình hỗ trợ.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['ICI: Money Market Fund Assets','https://www.ici.org/research/stats/mmf'],['Federal Reserve History: The Great Recession','https://www.federalreservehistory.org/essays/great-recession-of-200709']])}
 ],
 faq:[['Quỹ tiền tệ ở Việt Nam có giống không?','Việt Nam có quỹ mở trái phiếu và quỹ thị trường tiền tệ do các công ty quản lý quỹ phát hành. Giá chứng chỉ thả nổi theo giá trị tài sản, không có bảo hiểm tiền gửi, và có thể lỗ.'],['Vậy có nên bỏ tiền vào quỹ tiền tệ?','Bài học không đưa ra lời khuyên đầu tư. Điều cần hiểu là lợi suất cao hơn đi kèm rủi ro khác, dù nhỏ, và tính thanh khoản có thể biến mất đúng lúc bạn cần.']]
},
'5.4':{
 lead:'Khủng hoảng 2008 bắt đầu từ các khoản vay mua nhà kém chất lượng ở Mỹ. Nó lan ra toàn thế giới vì những khoản vay đó được gói thành chứng khoán, nằm trong các ngân hàng vay nợ gấp 30 lần vốn, và vì không ai biết chính xác ai đang giữ tài sản xấu.',
 stats:[['15/9/2008','Lehman Brothers phá sản'],['700 tỷ USD','Quy mô chương trình TARP của Quốc hội Mỹ'],['10%','Đỉnh thất nghiệp Mỹ, tháng 10/2009'],['~27%','Giá nhà Mỹ giảm từ đỉnh 2006 đến đáy 2012']],
 sections:[
  {id:'chuoi',kick:'Bức tranh lớn',h:'Chuỗi lây lan',html:`<ol class="steps"><li><b>Giá nhà giảm</b>, người vay dưới chuẩn ngừng trả.</li><li><b>Chứng khoán nhà đất (MBS)</b> mất giá, kể cả loại được xếp hạng AAA.</li><li><b>Ngân hàng đòn bẩy cao</b> mất vốn: Bear Stearns được cứu tháng 3/2008, Lehman phá sản tháng 9.</li><li><b>Liên ngân hàng đóng băng:</b> không ai dám cho ai vay.</li><li><b>Quỹ tiền tệ bị rút</b>, thương phiếu tê liệt, doanh nghiệp khỏe cũng không vay được.</li><li><b>Kinh tế thực:</b> sa thải, thất nghiệp lên 10%, thương mại thế giới giảm mạnh.</li></ol>${CRASH}`},
  {id:'cuu',kick:'Phản ứng',h:'Nhà nước làm gì',html:`<div class="cards"><div><b>Fed</b><p>Hạ lãi suất về 0–0,25% tháng 12/2008, cho vay khẩn cấp, hoán đổi USD với các NHTW khác, rồi mua trái phiếu (QE).</p></div><div><b>Bộ Tài chính</b><p>TARP bơm vốn vào ngân hàng, bảo lãnh quỹ tiền tệ, tiếp quản Fannie Mae và Freddie Mac.</p></div><div><b>Quốc tế</b><p>G20 phối hợp kích thích. Trung Quốc tung gói 4.000 tỷ nhân dân tệ.</p></div></div>`},
  {id:'vn',kick:'Việt Nam',h:'Việt Nam năm 2008–2009',html:`<p>Việt Nam đã chịu lạm phát 22,97% năm 2008 trước khi khủng hoảng thế giới ập đến. Xuất khẩu năm 2009 giảm, VN-Index giảm khoảng 66% trong năm 2008. Chính phủ tung gói hỗ trợ lãi suất 4% cho doanh nghiệp vay vốn năm 2009, giúp tăng trưởng giữ ở khoảng 5,3%, nhưng góp phần làm lạm phát quay lại năm 2010–2011.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Financial Crisis Inquiry Commission: báo cáo cuối cùng (2011)','https://www.govinfo.gov/app/details/GPO-FCIC'],['Federal Reserve History: The Great Recession','https://www.federalreservehistory.org/essays/great-recession-of-200709'],['S&P Case-Shiller U.S. National Home Price Index (FRED)','https://fred.stlouisfed.org/series/CSUSHPINSA']])}
 ],
 faq:[['Sao không cứu Lehman như đã cứu Bear Stearns?','Chính quyền Mỹ khi đó nói không có cơ sở pháp lý để cho vay một ngân hàng mất khả năng thanh toán mà không có tài sản đảm bảo đủ, và không tìm được bên mua. Các nhà kinh tế vẫn tranh luận liệu có lựa chọn khác.'],['Có thể xảy ra lần nữa không?','Ngân hàng ngày nay giữ vốn nhiều hơn và bị kiểm tra sức chịu đựng hàng năm. Nhưng rủi ro chuyển sang nơi khác, như quỹ đầu tư, tín dụng tư nhân, và những thứ chưa được giám sát kỹ.']]
}
});
})();
