/* Phần phân tích cho chương 7: Cổ phiếu, trái phiếu, vàng, bạc. */
(function(){
const F=o=>window.DTChart?DTChart.fig(o):'';
const src=l=>`<ul class="src">${l.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`;
const Y18=['2018','2019','2020','2021','2022','2023','2024'];
const VNI=F({title:'VN-Index cuối năm (điểm)',type:'line',x:Y18,unit:'điểm',dec:0,h:200,
 series:[{name:'VN-Index',col:'#1e2235',data:[892.5,961.0,1103.9,1498.3,1007.1,1129.9,1266.8]}],
 note:'Nguồn: Sở Giao dịch Chứng khoán TP.HCM (HOSE), làm tròn. Năm 2021 lãi suất thấp và dòng tiền mới đẩy chỉ số lên gần 1.500; năm 2022 lãi suất tăng, chỉ số giảm khoảng 33%.'});
const PE=(()=>{const x=[],d=[];for(let rf=1;rf<=8;rf++){const r=rf+5,g=4;x.push(rf+'%');d.push(+(0.6*1.04/((r-g)/100)).toFixed(1))}
 return F({title:'P/E hợp lý theo lãi suất phi rủi ro (mô hình bài 7.1)',type:'bar',x,unit:'lần',dec:1,h:190,series:[{name:'P/E hợp lý',col:'#2a8c82',data:d}],
 note:'Giả định phần bù rủi ro 5%, lợi nhuận tăng 4%/năm, chia 60% làm cổ tức. Lãi suất từ 1% lên 5% làm P/E hợp lý giảm hơn một nửa.'})})();
const UST=F({title:'Lợi suất trái phiếu chính phủ Mỹ cuối năm (%)',type:'line',x:['2019','2020','2021','2022','2023','2024'],unit:'%',dec:2,h:210,
 series:[{name:'10 năm',col:'#1e2235',data:[1.92,0.93,1.52,3.88,3.88,4.57]},{name:'2 năm',col:'#c8371e',data:[1.58,0.13,0.73,4.43,4.23,4.24]}],
 note:'Nguồn: Bộ Tài chính Mỹ, lợi suất ngày giao dịch cuối năm, làm tròn. Cuối 2022 và 2023, lợi suất 2 năm cao hơn 10 năm: đường cong đảo ngược.'});
const SPR=F({title:'Chênh lệch lợi suất 10 năm − 2 năm của Mỹ, cuối năm (điểm %)',type:'bar',x:['2019','2020','2021','2022','2023','2024'],unit:'điểm',dec:2,h:190,
 series:[{name:'10 năm − 2 năm',col:'#2a8c82',data:[0.34,0.80,0.79,-0.55,-0.35,0.33]}],
 note:'Tính từ số liệu Bộ Tài chính Mỹ. Đảo ngược từ tháng 7/2022 đến tháng 9/2024.'});
const GOLD=F({title:'Giá vàng trung bình năm (USD/ounce)',type:'bar',x:['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'],unit:'USD',dec:0,h:210,
 series:[{name:'Vàng',col:'#e2a72e',data:[1160,1251,1257,1268,1393,1770,1799,1800,1943,2386]}],
 note:'Giá LBMA trung bình năm, xấp xỉ. Năm 2022 vàng đi ngang dù có chiến tranh vì lãi suất thực tăng mạnh; năm 2024 tăng mạnh nhờ NHTW mua và lo ngại địa chính trị. Năm 2025 giá vượt 4.000 USD/ounce.'});
const DIV=(()=>{const x=[],a=[],b=[];for(const n of [1,2,5,10,20,30,50]){x.push(n+' mã');a.push(+(100*Math.sqrt(0.3+0.7/n)).toFixed(0));b.push(+(100*Math.sqrt(0.6+0.4/n)).toFixed(0))}
 return F({title:'Biến động của rổ so với một cổ phiếu (%)',type:'line',x,unit:'%',dec:0,h:200,series:[{name:'Tương quan 30% (bình thường)',col:'#2a8c82',data:a},{name:'Tương quan 60% (căng thẳng)',col:'#c8371e',data:b}],
 note:'Tính theo công thức σ√(ρ + (1 − ρ)/N). Lợi ích lớn nhất đến từ 10–20 mã đầu tiên. Khi tương quan tăng, mức sàn cao hơn.'})})();
Object.assign(window.GUIDE=window.GUIDE||{},{
'7.1':{
 lead:'Một cổ phiếu là một phần nhỏ của công ty, gồm quyền với lợi nhuận trong mọi năm tương lai. Giá của nó phụ thuộc lợi nhuận lớn cỡ nào, tăng nhanh cỡ nào, và lãi suất nhà đầu tư có thể kiếm ở nơi an toàn hơn. Trong ngắn hạn, tâm lý đám đông có thể kéo giá đi rất xa.',
 stats:[['~33%','Mức giảm của VN-Index năm 2022'],['~33%','Mức giảm của Nasdaq năm 2022'],['P/E','Giá chia lợi nhuận mỗi cổ phiếu'],['1/P/E','Lợi suất lợi nhuận, để so với lãi trái phiếu']],
 sections:[
  {id:'gia-tri',kick:'Bức tranh lớn',h:'Giá trị đến từ lợi nhuận tương lai',html:`${PE}<p>Nếu trái phiếu chính phủ trả 5% không rủi ro, cổ phiếu phải hứa hẹn nhiều hơn mới hấp dẫn. Lãi suất tăng thì "thước đo" tăng, giá cổ phiếu phải giảm để lợi suất kỳ vọng theo kịp.</p>`},
  {id:'vn',kick:'Việt Nam',h:'VN-Index những năm gần đây',html:`${VNI}`},
  {id:'tam-ly',kick:'Cơ chế',h:'Cỗ máy bỏ phiếu và chiếc cân',html:`<div class="cards"><div><b>Ngắn hạn</b><p>Giá theo dòng tiền và tâm lý: tin tức, tin đồn, đòn bẩy margin, dòng vốn ngoại.</p></div><div><b>Dài hạn</b><p>Giá bám theo lợi nhuận và cổ tức mà công ty thật sự tạo ra.</p></div><div><b>Bong bóng</b><p>Khi giá xa giá trị lợi nhuận đỡ được, nó thường rơi lại, nhưng không ai biết chắc lúc nào.</p></div></div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Sở Giao dịch Chứng khoán TP.HCM (HOSE)','https://www.hsx.vn/'],['Ủy ban Chứng khoán Nhà nước','https://ssc.gov.vn/'],['Aswath Damodaran: dữ liệu định giá (NYU Stern)','https://pages.stern.nyu.edu/~adamodar/']])}
 ],
 faq:[['P/E thấp có nghĩa là rẻ?','Không hẳn. P/E thấp có thể vì thị trường lo lợi nhuận sẽ giảm. Cần so với tốc độ tăng lợi nhuận và với các công ty cùng ngành.'],['Bài học có khuyên mua cổ phiếu nào không?','Không. Mô hình chỉ để hiểu các lực tác động lên giá, không phải lời khuyên đầu tư.']]
},
'7.2':{
 lead:'Trái phiếu trả lãi cố định. Khi lãi suất thị trường tăng, trái phiếu cũ trả ít hơn trái phiếu mới, nên giá phải giảm cho đến khi người mua được bù đúng bằng lãi suất mới. Kỳ hạn càng dài, giá càng nhạy.',
 stats:[['~13%','Mức giảm của chỉ số trái phiếu tổng hợp Mỹ năm 2022'],['>30%','Mức giảm của nhiều quỹ trái phiếu Mỹ dài hạn năm 2022'],['0,93%','Lợi suất 10 năm Mỹ cuối 2020'],['4,57%','Lợi suất 10 năm Mỹ cuối 2024']],
 sections:[
  {id:'nguoc',kick:'Bức tranh lớn',h:'Giá và lợi suất đi ngược nhau',html:`${UST}<p>Trái phiếu 10 năm lãi 1,5% mua cuối 2021, một năm sau lợi suất thị trường lên gần 3,9%. Giá trái phiếu đó giảm khoảng 17%.</p>`},
  {id:'thoi-luong',kick:'Cơ chế',h:'Thời lượng: thước đo độ nhạy',html:`<ol class="steps"><li><b>Thời lượng</b> cho biết giá đổi bao nhiêu phần trăm khi lợi suất đổi 1 điểm.</li><li><b>Trái phiếu 2 năm</b> thời lượng khoảng 2: lợi suất tăng 1 điểm, giá giảm khoảng 2%.</li><li><b>Trái phiếu 30 năm</b> thời lượng có thể gần 20: lợi suất tăng 1 điểm, giá giảm gần 20%.</li></ol><p>Giữ đến đáo hạn thì vẫn nhận đủ gốc và lãi (nếu bên phát hành không vỡ nợ). Khoản lỗ chỉ thành thật khi phải bán trước hạn, như Silicon Valley Bank năm 2023.</p>`},
  {id:'vn',kick:'Việt Nam',h:'Trái phiếu ở Việt Nam',html:`<p>Trái phiếu chính phủ Việt Nam chủ yếu do ngân hàng, bảo hiểm nắm giữ, phát hành qua Sở Giao dịch Chứng khoán Hà Nội. Trái phiếu doanh nghiệp có lãi cao hơn vì rủi ro cao hơn, như bài 6.4 đã cho thấy.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['U.S. Treasury: Daily Treasury Par Yield Curve Rates','https://home.treasury.gov/resource-center/data-chart-center/interest-rates'],['Sở Giao dịch Chứng khoán Hà Nội: trái phiếu chính phủ','https://hnx.vn/']])}
 ],
 faq:[['Sao lại nói trái phiếu an toàn?','An toàn ở chỗ ít rủi ro vỡ nợ (với trái phiếu chính phủ) và biết trước dòng tiền. Nhưng giá thị trường vẫn dao động theo lãi suất, nhất là kỳ hạn dài.'],['Lãi suất giảm thì sao?','Ngược lại: giá trái phiếu cũ tăng. Năm 2020 nhiều người nắm trái phiếu dài hạn lãi lớn khi lãi suất về gần 0.']]
},
'7.3':{
 lead:'Vàng không trả lãi và không có lợi nhuận, nhưng cũng không thể vỡ nợ hay bị in thêm. Khi sợ hãi, tiền chạy về vàng. Nhưng khi lãi suất thực cao, giữ vàng thành ra thiệt, và vàng có thể giảm ngay cả lúc thế giới bất ổn.',
 stats:[['>1.000 tấn','Vàng các NHTW mua mỗi năm 2022–2024 (Hội đồng Vàng Thế giới)'],['>4.000 USD','Giá vàng tháng 10/2025'],['37,5 gam','Một lượng vàng; một ounce ≈ 31,1 gam'],['>50%','Tỷ trọng nhu cầu bạc cho công nghiệp']],
 sections:[
  {id:'gia',kick:'Bức tranh lớn',h:'Giá vàng mười năm',html:`${GOLD}`},
  {id:'luc',kick:'Cơ chế',h:'Ba lực kéo giá vàng',html:`<div class="cards"><div><b>Nỗi sợ</b><p>Khủng hoảng, chiến tranh, ngân hàng đổ vỡ: vàng là tài sản không phải lời hứa của ai.</p></div><div><b>Lãi suất thực</b><p>Lãi suất trừ lạm phát. Cao thì giữ vàng thiệt tiền lãi, thấp hoặc âm thì vàng hấp dẫn.</p></div><div><b>NHTW và USD</b><p>NHTW mua vàng để đa dạng dự trữ. USD yếu thường đi cùng giá vàng tính bằng USD cao hơn.</p></div></div><p><b>Bạc</b> vừa là kim loại quý vừa là nguyên liệu công nghiệp, nên biến động mạnh hơn vàng và có thể yếu hơn vàng khi lo suy thoái.</p>`},
  {id:'vn',kick:'Việt Nam',h:'Vàng ở Việt Nam',html:`<p>Người Việt giữ vàng như một cách tiết kiệm truyền thống. Giá vàng miếng SJC có lúc cao hơn giá thế giới quy đổi trên 10 triệu đồng/lượng vì nguồn cung vàng miếng bị giới hạn theo Nghị định 24/2012. Năm 2024, NHNN bán vàng miếng trực tiếp để thu hẹp khoảng chênh lệch này.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['World Gold Council: Gold Demand Trends','https://www.gold.org/goldhub/research/gold-demand-trends'],['LBMA: Precious Metal Prices','https://www.lbma.org.uk/prices-and-data/precious-metal-prices'],['The Silver Institute: World Silver Survey','https://www.silverinstitute.org/']])}
 ],
 faq:[['Vàng có chống được lạm phát?','Trong rất dài hạn, vàng giữ được sức mua. Nhưng trong từng giai đoạn vài năm, vàng có thể đi ngược lạm phát, như những năm 1980–2000 khi lãi suất thực cao.'],['Có nên mua vàng khi sợ?','Bài học không đưa ra lời khuyên đầu tư. Lưu ý rằng mua lúc mọi người cùng sợ thường là mua ở giá cao, và chênh lệch mua bán vàng miếng ở Việt Nam có thể lớn.']]
},
'7.4':{
 lead:'Đường cong lợi suất nối lợi suất trái phiếu từ ngắn đến dài hạn. Bình thường nó dốc lên vì vay dài phải trả nhiều hơn. Khi lãi ngắn hạn cao hơn dài hạn, thị trường đang nói rằng lãi suất hiện tại quá cao và sẽ phải giảm, thường vì kinh tế sẽ yếu đi.',
 stats:[['7/2022','Đường cong 10 năm − 2 năm của Mỹ bắt đầu đảo ngược'],['~−1,1 điểm','Mức đảo ngược sâu nhất, tháng 7/2023'],['~26 tháng','Thời gian đảo ngược, dài nhất trong nhiều thập kỷ'],['6–24 tháng','Độ trễ thường thấy giữa đảo ngược và suy thoái']],
 sections:[
  {id:'duong-cong',kick:'Bức tranh lớn',h:'2022–2024: đảo ngược dài nhất',html:`${SPR}`},
  {id:'vi-sao',kick:'Cơ chế',h:'Vì sao đảo ngược báo hiệu suy thoái',html:`<ol class="steps"><li><b>Fed nâng lãi suất mạnh</b> để chống lạm phát: lợi suất ngắn hạn lên theo.</li><li><b>Thị trường tin</b> lãi suất cao sẽ làm kinh tế chậm lại và Fed sẽ phải hạ: lợi suất dài hạn không lên bằng.</li><li><b>Ngân hàng</b> huy động ngắn, cho vay dài, biên lãi bị ép, siết cho vay.</li><li><b>Tín dụng chậm lại</b>, đầu tư giảm, kỳ vọng suy thoái tự củng cố.</li></ol><p>Suy thoái thường bắt đầu khi đường cong dốc lại, vì lúc đó Fed đã bắt đầu hạ lãi suất.</p>`},
  {id:'gioi-han',kick:'Cẩn thận',h:'Tín hiệu, không phải định luật',html:`<p>Lần đảo ngược 2022–2024 chưa đi kèm suy thoái như nhiều người dự báo. Một phần vì phần bù kỳ hạn thấp, một phần vì kinh tế Mỹ chịu được lãi suất cao tốt hơn dự đoán. Tín hiệu hữu ích, nhưng cần đọc cùng các chỉ số khác.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['FRED: 10-Year Treasury Minus 2-Year Treasury (T10Y2Y)','https://fred.stlouisfed.org/series/T10Y2Y'],['New York Fed: The Yield Curve as a Leading Indicator','https://www.newyorkfed.org/research/capital_markets/ycfaq']])}
 ],
 faq:[['Việt Nam có đường cong lợi suất không?','Có, với trái phiếu chính phủ các kỳ hạn từ 1 đến 30 năm. Nhưng thị trường mỏng hơn, chủ yếu ngân hàng nắm giữ, nên tín hiệu ít được dùng để dự báo như ở Mỹ.'],['Đảo ngược thì cổ phiếu có giảm ngay?','Không nhất thiết. Cổ phiếu có thể còn tăng nhiều tháng sau khi đường cong đảo ngược.']]
},
'7.5':{
 lead:'Rủi ro của một cổ phiếu gồm phần riêng của công ty và phần chung của thị trường. Chia tiền cho nhiều công ty, các rủi ro riêng bù trừ nhau. Thêm tài sản khác loại như trái phiếu, vàng giúp giảm cả cú sốc chung, nhất là khi khủng hoảng làm mọi cổ phiếu cùng giảm.',
 stats:[['1952','Harry Markowitz công bố lý thuyết danh mục'],['1990','Markowitz nhận giải Nobel kinh tế'],['10–20 mã','Phần lớn lợi ích đa dạng hóa đến ở đây'],['Tương quan','Thứ quyết định đa dạng hóa có tác dụng không']],
 sections:[
  {id:'cong-thuc',kick:'Bức tranh lớn',h:'Bao nhiêu mã là đủ',html:`${DIV}`},
  {id:'khung-hoang',kick:'Cơ chế',h:'Khi mọi thứ cùng giảm',html:`<div class="cards"><div><b>Lúc bình thường</b><p>Các cổ phiếu đi cùng chiều vừa phải. Rổ 20 mã biến động chỉ khoảng 60% so với một mã.</p></div><div><b>Lúc khủng hoảng</b><p>Ai cũng bán mọi thứ, tương quan tăng vọt. Rổ cổ phiếu vẫn giảm mạnh.</p></div><div><b>Tài sản khác loại</b><p>Trái phiếu chính phủ, vàng thường đi khác cổ phiếu, nhưng không phải lúc nào cũng vậy: năm 2022 cả cổ phiếu và trái phiếu cùng giảm.</p></div></div>`},
  {id:'tai-can-bang',kick:'Thực hành',h:'Tái cân bằng',html:`<p>Đặt tỷ trọng mục tiêu, ví dụ 60% cổ phiếu, 40% tài sản an toàn. Sau một năm, cổ phiếu tăng làm tỷ trọng lệch lên 70%: bán bớt cổ phiếu, mua thêm phần còn lại. Cách này buộc bạn bán khi giá cao, mua khi giá thấp.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Nobel Prize: Harry M. Markowitz (1990)','https://www.nobelprize.org/prizes/economic-sciences/1990/markowitz/facts/'],['Ủy ban Chứng khoán Nhà nước: kiến thức nhà đầu tư','https://ssc.gov.vn/']])}
 ],
 faq:[['Mua một quỹ chỉ số có phải đã đa dạng hóa?','Phần lớn rủi ro riêng đã được bù trừ. Nhưng vẫn còn rủi ro thị trường của nước đó, và chỉ số có thể tập trung vào vài ngành lớn.'],['Đa dạng hóa có làm giảm lợi nhuận?','Nó giảm khả năng trúng lớn từ một mã, đổi lại giảm mạnh khả năng mất lớn. Với cùng mức rủi ro, danh mục đa dạng thường cho lợi nhuận kỳ vọng tốt hơn.']]
}
});
})();
