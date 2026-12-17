/* Phần phân tích cho chương 1: Tiền là gì và nó chảy qua đâu. */
(function(){
const F=o=>window.DTChart?DTChart.fig(o):'';
const src=l=>`<ul class="src">${l.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`;
const VNCPI=F({title:'Lạm phát Việt Nam, CPI bình quân năm (%)',type:'bar',x:['2007','2008','2009','2010','2011','2012','2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'],unit:'%',dec:2,h:210,
 series:[{name:'CPI bình quân',col:'#c8371e',data:[8.3,22.97,6.88,9.19,18.58,9.21,6.6,4.09,0.63,2.66,3.53,3.54,2.79,3.23,1.84,3.15,3.25,3.63]}],
 note:'Nguồn: Tổng cục Thống kê (nay là Cục Thống kê). Hai đỉnh 2008 và 2011 đi sau các năm tín dụng và cung tiền tăng rất nhanh.'});
const CREDIT=F({title:'Tăng trưởng tín dụng Việt Nam một số năm (%)',type:'bar',x:['2007','2009','2011','2012','2019','2020','2021','2022','2023','2024'],unit:'%',dec:1,h:200,
 series:[{name:'Tín dụng tăng',col:'#1e2235',data:[54,38,12,9,13.7,12.2,13.6,14.5,13.5,15.1]}],
 note:'Số xấp xỉ theo công bố của Ngân hàng Nhà nước, làm tròn. Từ sau 2011, NHNN giao hạn mức tăng trưởng tín dụng cho từng ngân hàng mỗi năm.'});
const ROUNDS=(()=>{const k=0.9*0.85*0.8,x=[],d=[];let v=100;for(let i=1;i<=8;i++){x.push('Vòng '+i);d.push(+v.toFixed(1));v*=k}
 return F({title:'100 đồng chi tiêu ban đầu đi qua các vòng (minh họa)',type:'bar',x,unit:'đồng',dec:1,h:190,series:[{name:'Thu nhập tạo ra',col:'#2a8c82',data:d}],
 note:'Giả định thuế 10%, để dành 15%, hàng nhập 20%: mỗi vòng giữ lại khoảng 61%. Cộng tất cả các vòng được khoảng 258 đồng.'})})();
const BS=F({title:'Mỗi khoản nợ là tài sản của ai đó (minh họa, đơn vị tùy ý)',type:'bar',x:['Người vay','Ngân hàng','Người gửi tiền'],unit:'',dec:0,h:200,
 series:[{name:'Tài sản tài chính',col:'#2a8c82',data:[0,100,90]},{name:'Nợ phải trả',col:'#c8371e',data:[100,90,0]}],
 note:'Người vay nợ ngân hàng 100. Ngân hàng có tài sản 100 (khoản vay) và nợ người gửi 90, phần còn lại 10 là vốn. Người gửi có tài sản 90. Cộng cả ba: tài sản tài chính 190, nợ 190.'});
Object.assign(window.GUIDE=window.GUIDE||{},{
'1.1':{
 lead:'Tờ 100.000 đồng là một lời hứa của Ngân hàng Nhà nước, không đổi được ra vàng. Nó có giá trị vì luật buộc mọi người nhận nó và vì ai cũng tin người khác sẽ nhận. Khi lượng tiền tăng nhanh hơn hàng hóa, hoặc niềm tin lung lay, giá trị đó trôi đi.',
 stats:[['1971','Mỹ ngừng đổi USD ra vàng, kết thúc hệ thống Bretton Woods'],['774,7%','Lạm phát Việt Nam năm 1986'],['22,97%','Lạm phát Việt Nam năm 2008'],['3,63%','Lạm phát Việt Nam năm 2024']],
 sections:[
  {id:'la-gi',kick:'Bức tranh lớn',h:'Tiền làm ba việc',html:`<ol class="steps"><li><b>Phương tiện trao đổi:</b> bạn đổi công sức lấy lương, rồi đổi lương lấy phở, không cần đổi hàng lấy hàng.</li><li><b>Đơn vị đo:</b> mọi giá cả đều tính bằng đồng, dễ so sánh.</li><li><b>Cất giữ giá trị:</b> để dành hôm nay, tiêu năm sau. Đây là việc khó nhất, vì lạm phát ăn mòn nó.</li></ol>
<p>Tiền ngày nay là <b>tiền pháp định</b>: giá trị không dựa vào vàng mà dựa vào luật và niềm tin. Ngân hàng Nhà nước là nơi duy nhất phát hành tiền đồng, và tờ tiền nằm ở cột nợ trên bảng cân đối của NHNN.</p>`},
  {id:'vn',kick:'Chuyện có thật',h:'Việt Nam: từ siêu lạm phát đến lạm phát thấp',html:`<ul class="tl"><li><b>1985</b>Đổi tiền và cải cách giá, lương. Tiền mới được in ra nhiều để bù chi.</li><li><b>1986</b>Lạm phát lên khoảng 774,7%. Người dân giữ vàng, đô la, hàng hóa thay vì tiền đồng.</li><li><b>1989</b>Lãi suất tiết kiệm được nâng cao hơn lạm phát, giá cả được thả nổi theo thị trường. Lạm phát giảm mạnh.</li><li><b>2008, 2011</b>Tín dụng và cung tiền tăng rất nhanh trước đó, lạm phát lên 23% và 18,6%.</li><li><b>Từ 2012</b>NHNN kiểm soát tín dụng chặt hơn. Lạm phát giữ quanh 2–4%.</li></ul>${VNCPI}`},
  {id:'co-che',kick:'Cơ chế',h:'Vì sao in tiền làm giá tăng',html:`<p>Phương trình trao đổi: <b>tiền × số vòng quay = giá × lượng hàng</b>. Nếu lượng hàng tăng 6% mà tiền tăng 30%, phần chênh sẽ hiện ra ở giá. Tệ hơn, khi người dân thấy giá tăng nhanh, họ tiêu tiền ngay khi nhận (vòng quay tăng), đẩy giá tăng nhanh hơn nữa.</p>
<div class="callout teal"><b>Ý chính:</b> cách lấy lại niềm tin là làm cho việc giữ tiền đồng có lời: lãi tiết kiệm cao hơn lạm phát, và cam kết không in tiền bù chi ngân sách. Trên sa bàn, đó là hai cầu chì.</div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Tổng cục Thống kê: chỉ số giá tiêu dùng','https://www.gso.gov.vn/'],['Ngân hàng Nhà nước Việt Nam','https://www.sbv.gov.vn/'],['Bank of England: Money in the modern economy (2014)','https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-in-the-modern-economy-an-introduction']])}
 ],
 faq:[['Sao không in thật nhiều tiền chia cho mọi người?','Vì hàng hóa không tăng theo. Mỗi người có nhiều tiền hơn nhưng cùng tranh mua một lượng hàng, nên giá tăng tới khi sức mua trở lại như cũ, hoặc tệ hơn nếu mất niềm tin.'],['Giữ vàng có an toàn hơn giữ tiền?','Vàng không mất giá vì in tiền, nhưng giá vàng dao động mạnh và không sinh lãi. Ở Việt Nam, giá vàng miếng trong nước còn có thể chênh xa giá thế giới.']]
},
'1.2':{
 lead:'Phần lớn tiền trong nền kinh tế không phải tiền mặt Ngân hàng Nhà nước in ra, mà là tiền gửi do ngân hàng thương mại tạo ra mỗi khi cho vay. Trả nợ thì tiền đó biến mất. Giới hạn thật là nhu cầu vay, vốn của ngân hàng và các quy định.',
 stats:[['~97%','Tỷ trọng tiền gửi trong tổng tiền rộng ở Anh (Bank of England, 2014)'],['8%','Tỷ lệ vốn tối thiểu theo chuẩn Basel'],['~15%','Hạn mức tăng tín dụng NHNN đặt cho năm 2024'],['54%','Tín dụng Việt Nam tăng khoảng chừng này năm 2007']],
 sections:[
  {id:'tao-tien',kick:'Cơ chế',h:'Cho vay đẻ ra tiền gửi',html:`<ol class="steps"><li><b>Bạn vay 2 tỷ mua nhà.</b> Ngân hàng ghi bên tài sản: khoản cho vay 2 tỷ. Ghi bên nợ: tiền gửi 2 tỷ vào tài khoản của bạn.</li><li><b>Bạn trả người bán nhà.</b> Tiền gửi chuyển sang tài khoản người bán, có thể ở ngân hàng khác. Tổng tiền gửi toàn hệ thống vẫn tăng 2 tỷ.</li><li><b>Ngân hàng cần dự trữ</b> để thanh toán với ngân hàng khác và giữ dự trữ bắt buộc. NHNN cung cấp ở mức lãi suất nó đặt ra.</li><li><b>Bạn trả nợ dần.</b> Mỗi đồng trả gốc xóa một đồng tiền gửi và một đồng nợ.</li></ol>`},
  {id:'gioi-han',kick:'Giới hạn',h:'Cái gì ngăn ngân hàng cho vay vô hạn',html:`<p><b>Nhu cầu vay:</b> lãi suất cao thì ít người vay. <b>Vốn:</b> mỗi khoản vay phải có vốn đỡ phía sau theo tỷ lệ tối thiểu. <b>Lợi nhuận và rủi ro:</b> cho vay người không trả được là mất vốn. Ở Việt Nam còn có <b>hạn mức tăng trưởng tín dụng</b> NHNN giao cho từng ngân hàng.</p>${CREDIT}`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Bank of England: Money creation in the modern economy (2014)','https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy'],['Ngân hàng Nhà nước Việt Nam: thống kê tiền tệ','https://www.sbv.gov.vn/']])}
 ],
 faq:[['Vậy ngân hàng có "in tiền" không?','Không in tiền mặt, nhưng tạo ra tiền gửi, và tiền gửi chính là tiền bạn dùng khi chuyển khoản, quẹt thẻ.'],['Dự trữ bắt buộc có giới hạn lượng tiền không?','Ít hơn sách giáo khoa cũ nói. Ngân hàng trung ương thường cung cấp đủ dự trữ ở mức lãi suất mục tiêu. Giới hạn chặt hơn là vốn và nhu cầu vay.']]
},
'1.3':{
 lead:'Đồng tiền bạn tiêu không mất đi: nó thành thu nhập của người bán, người đó lại tiêu một phần. Mỗi vòng có một phần rò ra tiết kiệm, thuế và hàng nhập. Vì vậy một đồng chi tiêu ban đầu có thể tạo ra hơn một đồng thu nhập.',
 stats:[['~2,6','Số nhân minh họa khi giữ lại 61% mỗi vòng'],['1936','Keynes xuất bản "Lý thuyết tổng quát"'],['3 chỗ rò','Tiết kiệm, thuế, hàng nhập'],['2020','Nhiều nước tung gói chi tiêu lớn để bù cầu sụt vì đại dịch']],
 sections:[
  {id:'vong',kick:'Cơ chế',h:'Một đồng đi nhiều vòng',html:`${ROUNDS}<p>Số nhân lớn khi người ta tiêu phần lớn thu nhập trong nước, nhỏ khi để dành nhiều, đóng thuế nhiều hoặc mua nhiều hàng ngoại.</p>`},
  {id:'nghich-ly',kick:'Nghịch lý',h:'Ai cũng tiết kiệm thì tổng tiết kiệm có thể giảm',html:`<p>Một gia đình để dành thêm thì giàu thêm. Cả nền kinh tế cùng để dành thêm lúc khó khăn thì doanh thu, lương của người khác giảm. Doanh nghiệp bán ế cắt đầu tư. Thu nhập giảm nhiều đến mức số tiền để dành được còn ít hơn mọi người định.</p><div class="callout red">Đây là lý do khi suy thoái, nhà nước thường tăng chi tiêu: để bù phần chi tiêu tư nhân đang rút về.</div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['IMF: What is the multiplier? (Finance & Development)','https://www.imf.org/external/pubs/ft/fandd/basics/']])}
 ],
 faq:[['Số nhân của Việt Nam lớn hay nhỏ?','Tương đối nhỏ so với Mỹ, vì hàng nhập chiếm tỷ trọng lớn trong chi tiêu và đầu vào sản xuất. Một phần tiền chi ra rò sang nước ngoài ngay vòng đầu.'],['Vậy tiết kiệm là xấu?','Không. Về dài hạn tiết kiệm cấp vốn cho đầu tư. Nghịch lý chỉ xảy ra khi mọi người cùng rút chi tiêu lúc kinh tế đang yếu và không ai vay để đầu tư.']]
},
'1.4':{
 lead:'Mỗi khoản nợ có hai mặt: là nghĩa vụ của người vay và là tài sản của người cho vay. Cộng cả nền kinh tế lại, nợ và tài sản tài chính triệt tiêu nhau. Rủi ro không nằm ở tổng nợ mà ở chỗ mất mát lan đi khi một mắt xích không trả được.',
 stats:[['0','Tổng tài sản tài chính trừ tổng nợ, cộng cả thế giới'],['125 triệu đồng','Mức bảo hiểm tiền gửi tối đa ở Việt Nam mỗi người mỗi ngân hàng'],['2008','Nợ mua nhà xấu ở Mỹ lan thành khủng hoảng tài chính toàn cầu'],['2022','Khủng hoảng trái phiếu doanh nghiệp bất động sản ở Việt Nam']],
 sections:[
  {id:'hai-mat',kick:'Bức tranh lớn',h:'Bảng cân đối nối vào nhau',html:`${BS}<p>Tài chính là một mạng lưới lời hứa. Của cải thật của xã hội là nhà cửa, máy móc, đất đai, con người và kiến thức. Giấy nợ chỉ quyết định ai có quyền với của cải đó.</p>`},
  {id:'lan',kick:'Cơ chế',h:'Mất mát lan qua mạng lưới',html:`<ol class="steps"><li><b>Giá nhà giảm.</b> Người vay có nhà rẻ hơn khoản nợ, một số ngừng trả.</li><li><b>Ngân hàng mất vốn.</b> Khoản cho vay là tài sản của ngân hàng, giờ mất giá.</li><li><b>Ngân hàng cắt cho vay.</b> Doanh nghiệp thiếu vốn, cắt việc.</li><li><b>Người vay khác mất thu nhập</b> và cũng vỡ nợ. Vòng xoáy tiếp diễn nếu không có cầu chì.</li></ol><p>Cầu chì: ngân hàng có vốn đệm dày, giãn nợ để người vay qua lúc khó, hoặc nhà nước bơm vốn.</p>`},
  {id:'vn',kick:'Chuyện có thật',h:'Trái phiếu doanh nghiệp Việt Nam 2022',html:`<p>Năm 2022, sau các vụ việc ở một số tập đoàn, niềm tin vào trái phiếu doanh nghiệp bất động sản sụp đổ. Nhiều người mua trái phiếu, vốn nghĩ là "gửi tiết kiệm lãi cao", không được trả đúng hạn. Chính phủ ban hành Nghị định 08/2023 cho phép doanh nghiệp đàm phán gia hạn trả nợ trái phiếu. NHNN cũng ban hành Thông tư 02/2023 cho phép ngân hàng cơ cấu lại thời hạn trả nợ.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Bảo hiểm tiền gửi Việt Nam','https://div.gov.vn/'],['Ngân hàng Nhà nước Việt Nam: văn bản pháp quy','https://www.sbv.gov.vn/']])}
 ],
 faq:[['Nợ công cao có phải là ai đó đang giàu lên?','Đúng một phần: trái phiếu chính phủ là tài sản của người mua, thường là ngân hàng, quỹ hưu trí, người dân. Nhưng nếu nợ do nước ngoài nắm, tiền lãi chảy ra ngoài.'],['Tại sao lại có khủng hoảng nếu nợ bằng tài sản?','Vì nợ và tài sản nằm ở những người khác nhau. Khi người nợ không trả được, người giữ tài sản bị mất, và họ có thể lại là người nợ của ai đó.']]
}
});
})();
