/* Phần phân tích cho chương 2: Đo sức khỏe nền kinh tế. */
(function(){
const F=o=>window.DTChart?DTChart.fig(o):'';
const src=l=>`<ul class="src">${l.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`;
const Y15=['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
const VNGDP=F({title:'Tăng trưởng GDP thực của Việt Nam (%)',type:'bar',x:Y15,unit:'%',dec:2,h:210,
 series:[{name:'GDP thực',col:'#1e2235',data:[6.68,6.21,6.81,7.08,7.02,2.91,2.58,8.02,5.05,7.09]},{name:'Lạm phát CPI',col:'#c8371e',data:[0.63,2.66,3.53,3.54,2.79,3.23,1.84,3.15,3.25,3.63]}],
 note:'Nguồn: Tổng cục Thống kê (nay là Cục Thống kê). Năm 2020–2021 là đại dịch. Năm 2022 bật lại mạnh một phần vì so với nền thấp của 2021.'});
const PHO=F({title:'Một bát phở 40 nghìn đồng gồm những gì (minh họa)',type:'bar',x:['Thịt bò','Lương','Mặt bằng','Bánh phở','Gas, điện','Rau, gia vị','Khác'],unit:'nghìn đ',dec:1,h:200,
 series:[{name:'Chi phí',col:'#e2a72e',data:[14,8,6,4,3.2,2,2.8]}],
 note:'Tỷ trọng giả định để minh họa, dùng trong bài 2.2. Quán thật khác nhau rất nhiều tùy vị trí, quy mô.'});
const US=F({title:'Mỹ: thất nghiệp và lạm phát, trung bình năm (%)',type:'line',x:Y15,unit:'%',dec:1,h:220,
 series:[{name:'Thất nghiệp',col:'#2a8c82',data:[5.3,4.9,4.4,3.9,3.7,8.1,5.3,3.6,3.6,4.0]},{name:'Lạm phát CPI',col:'#c8371e',data:[0.1,1.3,2.1,2.4,1.8,1.2,4.7,8.0,4.1,2.9]}],
 note:'Nguồn: Cục Thống kê Lao động Mỹ (BLS). Năm 2022 thất nghiệp thấp và lạm phát cao: đúng chiều đường cong Phillips. Năm 2023–2024 lạm phát giảm mà thất nghiệp chỉ nhích nhẹ.'});
const Y73=['1973','1974','1975','1976','1977','1978','1979','1980','1981','1982'];
const STAG=F({title:'Mỹ thập niên 1970: lạm phát đình trệ (%)',type:'line',x:Y73,unit:'%',dec:1,h:210,
 series:[{name:'Thất nghiệp',col:'#2a8c82',data:[4.9,5.6,8.5,7.7,7.1,6.1,5.8,7.1,7.6,9.7]},{name:'Lạm phát CPI',col:'#c8371e',data:[6.2,11.0,9.1,5.8,6.5,7.6,11.3,13.5,10.3,6.2]}],
 note:'Nguồn: BLS, trung bình năm, làm tròn. Hai cú sốc dầu 1973 và 1979 đẩy cả hai đường cùng lên. Fed dưới thời Paul Volcker nâng lãi suất lên gần 20% (1980–1981) mới bẻ gãy được kỳ vọng.'});
const Y00=['2000','2001','2002','2003','2004','2005','2006','2007','2008','2009','2010','2011','2012','2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
const CYC=F({title:'Mỹ: tăng trưởng GDP thực mỗi năm (%)',type:'bar',x:Y00,unit:'%',dec:1,h:220,
 series:[{name:'GDP thực',col:'#1e2235',data:[4.1,1.0,1.7,2.8,3.9,3.5,2.8,2.0,0.1,-2.6,2.7,1.6,2.3,2.1,2.5,2.9,1.8,2.5,3.0,2.5,-2.2,6.1,2.5,2.9,2.8]}],
 bands:[{from:'2001',to:'2001',label:'Suy thoái 2001',col:'#c8371e'},{from:'2008',to:'2009',label:'2008–09',col:'#c8371e'},{from:'2020',to:'2020',label:'2020',col:'#c8371e'}],
 note:'Nguồn: Cục Phân tích Kinh tế Mỹ (BEA), làm tròn, có thể thay đổi sau các lần điều chỉnh số liệu. Dải đỏ là năm có suy thoái theo NBER.'});
const DXY=F({title:'Chỉ số USD (DXY) cuối năm',type:'line',x:Y15,unit:'',dec:1,h:200,
 series:[{name:'DXY',col:'#1e2235',data:[98.6,102.2,92.1,96.2,96.4,89.9,95.7,103.5,101.3,108.5]}],
 note:'Số xấp xỉ, làm tròn. Trong năm 2022 DXY lên khoảng 114 vào cuối tháng 9, cao nhất 20 năm, rồi hạ nhiệt cuối năm.'});
const VND=F({title:'Tỷ giá USD/VND cuối năm (xấp xỉ)',type:'line',x:['2018','2019','2020','2021','2022','2023','2024'],unit:'đ',dec:0,h:200,
 series:[{name:'USD/VND',col:'#c8371e',data:[23175,23170,23100,22800,23600,24250,25450]}],
 note:'Số làm tròn theo tỷ giá liên ngân hàng, niêm yết cuối năm. Giai đoạn 2018–2021 gần như đứng yên, từ 2022 tăng dần theo USD mạnh và chênh lệch lãi suất.'});
Object.assign(window.GUIDE=window.GUIDE||{},{
'2.1':{
 lead:'GDP là tổng giá trị hàng hóa và dịch vụ cuối cùng làm ra trong nước trong một năm. Con số "GDP tăng 7%" trên báo là GDP thực, đã trừ lạm phát. Nhưng túi tiền của bạn còn phụ thuộc dân số tăng bao nhiêu và phần chia cho lương lớn hay nhỏ.',
 stats:[['7,09%','Tăng trưởng GDP Việt Nam 2024'],['~4.700 USD','GDP bình quân đầu người Việt Nam 2024'],['2,58%','Mức thấp nhất gần đây, năm 2021'],['~101 triệu','Dân số Việt Nam 2024']],
 sections:[
  {id:'ba-cach',kick:'Bức tranh lớn',h:'Ba cách đo, một con số',html:`<ol class="steps"><li><b>Sản xuất:</b> cộng giá trị tăng thêm của mọi ngành (nông nghiệp, công nghiệp, dịch vụ).</li><li><b>Thu nhập:</b> cộng lương, lợi nhuận, tiền thuê, lãi và thuế sản xuất.</li><li><b>Chi tiêu:</b> tiêu dùng + đầu tư + chi tiêu chính phủ + xuất khẩu − nhập khẩu.</li></ol><p>Về lý thuyết ba cách cho cùng một kết quả, vì mỗi đồng chi tiêu là thu nhập của ai đó, và là giá trị của một món hàng đã làm ra.</p>${VNGDP}`},
  {id:'thuc',kick:'Cơ chế',h:'Danh nghĩa, thực và mỗi người',html:`<div class="cards"><div><b>GDP danh nghĩa</b><p>Tính theo giá năm nay. Tăng khi làm ra nhiều hơn hoặc khi giá tăng.</p></div><div><b>GDP thực</b><p>Tính theo giá của một năm gốc. Chỉ tăng khi thật sự làm ra nhiều hơn.</p></div><div><b>GDP thực mỗi người</b><p>GDP thực chia dân số. Đây là con số gần với mức sống hơn.</p></div></div><p>Ngay cả GDP thực mỗi người cũng chưa phải túi tiền của bạn: phần chia cho lương so với lợi nhuận có thể đổi, và thu nhập chia không đều giữa các nhóm.</p>`},
  {id:'gioi-han',kick:'Cẩn thận',h:'GDP không đo được gì',html:`<p>GDP không tính việc nhà không lương, không trừ ô nhiễm, không cho biết thu nhập chia đều hay không. Một trận lũ phải xây lại cầu đường còn làm GDP tăng. Vì vậy nên xem GDP cùng các con số khác: thu nhập bình quân, thất nghiệp, lạm phát.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Tổng cục Thống kê (Cục Thống kê): số liệu GDP, dân số','https://www.gso.gov.vn/'],['IMF: Gross Domestic Product, an economy\'s all','https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/gross-domestic-product-GDP']])}
 ],
 faq:[['GDP và GNI khác nhau thế nào?','GDP đo những gì làm ra trên lãnh thổ, kể cả của doanh nghiệp nước ngoài. GNI cộng thêm thu nhập người Việt nhận từ nước ngoài và trừ phần lợi nhuận doanh nghiệp nước ngoài chuyển về nước. Ở Việt Nam, GNI thấp hơn GDP vì khu vực FDI lớn.'],['Tại sao GDP tăng mà tôi thấy khó khăn hơn?','Có thể vì lạm phát của những thứ bạn hay mua cao hơn trung bình, vì ngành của bạn tăng chậm hơn cả nước, hoặc vì phần tăng thêm chảy nhiều vào lợi nhuận hơn lương.']]
},
'2.2':{
 lead:'Lạm phát là giá trung bình của một giỏ hàng tăng lên. Giá bát phở tăng có thể vì thịt bò, gas, mặt bằng, lương nhân viên, hoặc đơn giản vì khách đông. Tách được nguyên nhân thì biết giá có tăng tiếp hay không.',
 stats:[['~1/3','Tỷ trọng hàng ăn và dịch vụ ăn uống trong giỏ CPI Việt Nam'],['3,63%','CPI bình quân 2024'],['3,15%','CPI bình quân 2022, năm giá dầu tăng vọt'],['4–4,5%','Mục tiêu trần lạm phát của Quốc hội các năm gần đây']],
 sections:[
  {id:'gio',kick:'Bức tranh lớn',h:'Giỏ hàng CPI',html:`<p>Cơ quan thống kê theo dõi giá của vài trăm mặt hàng, mỗi tháng, ở nhiều tỉnh. Mỗi nhóm có một <b>quyền số</b> theo mức chi tiêu thực tế của hộ gia đình. Nhóm hàng ăn và dịch vụ ăn uống chiếm khoảng một phần ba, nên giá thịt lợn, gạo, rau ảnh hưởng mạnh tới CPI Việt Nam.</p>${PHO}`},
  {id:'ba-loai',kick:'Cơ chế',h:'Ba kiểu lạm phát',html:`<div class="cards"><div><b>Do chi phí đẩy</b><p>Đầu vào đắt lên: dầu, thịt, mặt bằng. Quán phở tăng giá để giữ lãi.</p></div><div><b>Do cầu kéo</b><p>Khách đông, tiền nhiều. Quán tăng giá mà vẫn bán hết.</p></div><div><b>Do kỳ vọng</b><p>Ai cũng nghĩ giá sẽ lên nên đòi lương cao hơn và tăng giá trước. Đây là vòng xoáy lương – giá.</p></div></div>`},
  {id:'vn',kick:'Chuyện có thật',h:'Thịt lợn 2019 và xăng dầu 2022',html:`<p>Cuối năm 2019, dịch tả lợn châu Phi làm đàn lợn giảm mạnh, giá thịt lợn tăng vọt và kéo CPI những tháng đó lên. Người tiêu dùng chuyển sang thịt bò, gà nên giá các loại thịt khác cũng tăng theo.</p><p>Năm 2022, giá xăng dầu thế giới tăng mạnh. Việt Nam giảm thuế bảo vệ môi trường với xăng dầu và dùng quỹ bình ổn, nhờ đó CPI cả năm giữ ở 3,15%, thấp hơn nhiều nước.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Tổng cục Thống kê (Cục Thống kê): chỉ số giá tiêu dùng','https://www.gso.gov.vn/'],['IMF: Inflation, prices on the rise','https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Inflation']])}
 ],
 faq:[['Lạm phát lõi là gì?','Là CPI sau khi bỏ những mặt hàng giá lên xuống thất thường như lương thực, năng lượng và hàng do nhà nước quản lý giá. Nó cho thấy xu hướng nền của giá cả.'],['Giá giảm (giảm phát) có tốt không?','Giảm nhẹ vài tháng thì không sao. Nhưng giảm kéo dài làm người ta hoãn chi tiêu, chờ giá rẻ hơn, và gánh nợ thực tế nặng thêm. Nhật Bản đã mắc kẹt trong tình trạng này nhiều năm.']]
},
'2.3':{
 lead:'Trong ngắn hạn, kéo cầu nóng lên thì thất nghiệp giảm nhưng giá tăng: đó là đường cong Phillips. Nhưng sự đánh đổi này không cố định. Khi mọi người tin lạm phát sẽ cao, cả đường cong dịch lên, và một cú sốc cung có thể làm thất nghiệp và lạm phát cùng tăng.',
 stats:[['1958','A.W. Phillips công bố nghiên cứu về lương và thất nghiệp ở Anh'],['13,5%','Lạm phát Mỹ năm 1980'],['3,6% và 8,0%','Thất nghiệp và lạm phát Mỹ năm 2022'],['2%','Mục tiêu lạm phát của Fed, ECB']],
 sections:[
  {id:'duong-cong',kick:'Bức tranh lớn',h:'Kéo co giữa việc làm và giá',html:`<p>Khi cầu mạnh, doanh nghiệp tranh nhau tuyển người, phải trả lương cao hơn, rồi chuyển chi phí vào giá. Khi cầu yếu, người thất nghiệp nhiều, lương và giá tăng chậm.</p>${US}`},
  {id:'ky-vong',kick:'Cơ chế',h:'Kỳ vọng là điểm xuất phát',html:`<ol class="steps"><li><b>Lạm phát cao kéo dài</b> làm mọi người tin năm sau cũng vậy.</li><li><b>Họ đòi lương</b> theo niềm tin đó, doanh nghiệp tăng giá theo.</li><li><b>Kết quả:</b> cùng một mức thất nghiệp, lạm phát cao hơn trước. Đường cong đã dịch lên.</li></ol><p>Vì thế các ngân hàng trung ương rất coi trọng uy tín: nếu người dân tin lạm phát sẽ về 2%, việc đưa nó về 2% rẻ hơn nhiều.</p>`},
  {id:'1970',kick:'Chuyện có thật',h:'Thập niên 1970 ở Mỹ',html:`${STAG}<p>Hai cú sốc giá dầu cùng với kỳ vọng đã trôi làm Mỹ chịu lạm phát đình trệ gần một thập kỷ. Bài học này thay đổi cách các NHTW điều hành: ưu tiên giữ kỳ vọng, chấp nhận gây suy thoái ngắn để tránh lạm phát dai dẳng.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['BLS: Consumer Price Index','https://www.bls.gov/cpi/'],['BLS: Labor Force Statistics (thất nghiệp)','https://www.bls.gov/cps/'],['Federal Reserve History: The Great Inflation','https://www.federalreservehistory.org/essays/great-inflation']])}
 ],
 faq:[['Việt Nam có đường cong Phillips không?','Khó thấy rõ hơn ở Mỹ, vì số liệu thất nghiệp Việt Nam thấp và ổn định (khoảng 2–2,5%), nhiều lao động phi chính thức. Lạm phát Việt Nam phụ thuộc nhiều vào giá lương thực, năng lượng và tăng trưởng tín dụng.'],['Thất nghiệp tự nhiên là gì?','Là mức thất nghiệp khi kinh tế không nóng không lạnh: vẫn có người đang chuyển việc, hoặc kỹ năng chưa khớp. Đẩy thất nghiệp thấp hơn mức này lâu dài thường chỉ làm lạm phát tăng.']]
},
'2.4':{
 lead:'Suy thoái là khi sản xuất giảm trên diện rộng và kéo dài, thường vài quý. Nó quay lại vì lúc tốt mọi người vay và đầu tư quá tay, nợ tích lại, rồi đến lúc phải trả. Một cú sốc bất ngờ có thể châm ngòi sớm hơn.',
 stats:[['4','Số lần suy thoái ở Mỹ từ 1990'],['18 tháng','Độ dài suy thoái 2008–2009, dài nhất sau Thế chiến 2'],['2 tháng','Suy thoái 2020, ngắn nhất lịch sử Mỹ'],['−2,6%','GDP thực Mỹ năm 2009']],
 sections:[
  {id:'chu-ky',kick:'Bức tranh lớn',h:'Bốn pha của chu kỳ',html:`<ol class="steps"><li><b>Phục hồi:</b> lãi suất thấp, doanh nghiệp bắt đầu tuyển lại.</li><li><b>Bùng nổ:</b> ai cũng lạc quan, tín dụng tăng nhanh, giá tài sản lên.</li><li><b>Đỉnh:</b> nợ cao, lãi suất tăng, chi phí trả nợ nặng.</li><li><b>Suy thoái:</b> mọi người cùng cắt chi tiêu, doanh nghiệp cắt giảm, thất nghiệp tăng.</li></ol>${CYC}`},
  {id:'no',kick:'Cơ chế',h:'Nợ khuếch đại chu kỳ',html:`<p>Khi kinh tế tốt, đi vay để đầu tư trông rất hợp lý. Nhưng mỗi khoản vay là một lời hứa trả từ thu nhập tương lai. Khi thu nhập chững lại, người vay phải cắt chi tiêu để trả nợ, làm thu nhập của người khác giảm theo. Nhà kinh tế Hyman Minsky gọi đây là "sự ổn định sinh ra bất ổn": thời gian yên bình càng dài, người ta càng dám vay nhiều.</p>`},
  {id:'chinh-sach',kick:'Làm gì được',h:'Làm êm chu kỳ',html:`<div class="cards"><div><b>Lãi suất ngược chu kỳ</b><p>Nâng khi nóng, hạ khi lạnh. Đây là việc chính của NHTW.</p></div><div><b>Chính sách an toàn vĩ mô</b><p>Giới hạn tỷ lệ cho vay trên giá trị nhà, hạn mức tín dụng, yêu cầu vốn đệm cao hơn lúc bùng nổ.</p></div><div><b>Chi tiêu chính phủ</b><p>Trợ cấp thất nghiệp, đầu tư công tăng khi suy thoái để đỡ cầu.</p></div></div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['NBER: US Business Cycle Expansions and Contractions','https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions'],['BEA: Gross Domestic Product','https://www.bea.gov/data/gdp/gross-domestic-product']])}
 ],
 faq:[['Hai quý GDP giảm liên tiếp có phải là suy thoái?','Đó là quy tắc kinh nghiệm hay dùng. Ở Mỹ, một hội đồng của NBER xác định suy thoái dựa trên nhiều chỉ số: việc làm, thu nhập, sản xuất, bán lẻ, không chỉ GDP.'],['Việt Nam có suy thoái không?','Việt Nam hiếm khi có GDP cả năm âm. Nhưng tăng trưởng có lúc chậm hẳn, như 2012 (khoảng 5%) hay 2020–2021 (dưới 3%), và với một nước đang phát triển nhanh, đó đã là thời kỳ khó khăn.']]
},
'2.5':{
 lead:'USD là đồng tiền thanh toán và dự trữ chính của thế giới. Khi USD mạnh lên, người Mỹ mua hàng ngoại rẻ hơn. Ở các nước khác, kể cả Việt Nam, đồng nội tệ chịu sức ép mất giá, hàng nhập đắt lên, còn doanh nghiệp xuất khẩu được lợi.',
 stats:[['~114','Đỉnh DXY tháng 9/2022, cao nhất 20 năm'],['±5%','Biên độ tỷ giá NHNN nới từ tháng 10/2022'],['~25.450','Tỷ giá USD/VND cuối 2024 (xấp xỉ)'],['57,6%','Tỷ trọng euro trong rổ DXY']],
 sections:[
  {id:'dxy',kick:'Bức tranh lớn',h:'USD mạnh lên khi nào',html:`<p>USD mạnh lên khi lãi suất Mỹ cao hơn các nước khác (vốn chảy về Mỹ), khi thế giới sợ hãi (người ta tìm đến tài sản an toàn bằng USD), hoặc khi kinh tế Mỹ tăng nhanh hơn phần còn lại.</p>${DXY}`},
  {id:'vn',kick:'Việt Nam',h:'Tỷ giá USD/VND',html:`${VND}<p>NHNN điều hành tỷ giá theo cơ chế tỷ giá trung tâm, cho phép dao động trong biên độ. Khi USD mạnh, NHNN có ba công cụ: bán USD từ dự trữ, nâng lãi suất tiền đồng để giữ tiền gửi, và chấp nhận cho tỷ giá tăng dần. Mỗi công cụ có cái giá: dự trữ không vô hạn, lãi suất cao làm doanh nghiệp khó vay.</p>`},
  {id:'ai-loi',kick:'Ai được, ai mất',html:`<div class="cards"><div><b>Được lợi</b><p>Doanh nghiệp xuất khẩu, người nhận kiều hối, người đang giữ USD.</p></div><div><b>Thiệt</b><p>Doanh nghiệp nhập nguyên liệu, người mua xăng, sữa, điện thoại nhập khẩu, doanh nghiệp vay nợ bằng USD.</p></div></div>`,h:'Ai được, ai mất'},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Ngân hàng Nhà nước Việt Nam: tỷ giá trung tâm','https://www.sbv.gov.vn/'],['ICE: U.S. Dollar Index','https://www.ice.com/forex/usdx'],['Federal Reserve: Foreign Exchange Rates (H.10)','https://www.federalreserve.gov/releases/h10/']])}
 ],
 faq:[['USD mạnh có làm lạm phát Việt Nam tăng?','Có, qua giá hàng nhập. Mức độ tùy tỷ trọng hàng nhập trong chi tiêu và việc tỷ giá tăng bao nhiêu. Ngược lại, giá hàng hóa thế giới tính bằng USD thường giảm khi USD mạnh, nên hai tác động bù trừ một phần.'],['Có nên mua USD để giữ?','Bài học không đưa ra lời khuyên đầu tư. Lưu ý rằng giữ USD tiền mặt không có lãi, trong khi tiền gửi tiền đồng có lãi; chênh lệch lãi suất đó thường bù một phần mức mất giá của tiền đồng.']]
}
});
})();
