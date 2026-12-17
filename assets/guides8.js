/* Phần phân tích cho chương 8: Playbook kinh tế của Trump. Số liệu cập nhật đến 12/2026. */
(function(){
const src=l=>`<ul class="src">${l.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul><p class="note">Số liệu cập nhật đến giữa tháng 12/2026. Chương này mô tả chính sách và cơ chế, không đánh giá đúng sai về chính trị.</p>`;
const Y=['2017','2018','2019','2020','2021','2022','2023','2024','2025','2026'];
const BANDS=[{from:'2017',to:'2020',label:'Trump 1',col:'#c8371e'},{from:'2021',to:'2024',label:'Biden',col:'#3d6fb6'},{from:'2025',to:'2026',label:'Trump 2',col:'#c8371e'}];
const F=o=>window.DTChart?DTChart.fig(o):'';
const CH8={
 tariffRev:F({title:'Thu thuế quan liên bang theo năm tài khóa (tỷ USD)',type:'bar',x:Y,bands:BANDS,unit:'tỷ USD',dec:0,h:200,
  series:[{name:'Thu thuế quan',col:'#2a8c82',data:[35,41,71,68,80,100,93,77,195,178]}],
  note:'Năm tài khóa kết thúc 30/9. 2026 là thu ròng sau khi hoàn khoảng 130 tỷ USD thuế IEEPA, ước từ mức giảm 11% CBO công bố. Nguồn: Bộ Tài chính Mỹ, CBO, American Action Forum.'}),
 deficit:F({title:'Thâm hụt ngân sách liên bang (% GDP)',type:'bar',x:Y,bands:BANDS,unit:'% GDP',dec:1,h:200,
  series:[{name:'Thâm hụt',col:'#c8371e',data:[3.4,3.8,4.6,14.7,12.3,5.4,6.3,6.3,5.8,6.2]}],
  note:'Năm tài khóa. Số làm tròn, có thể lệch vài phần mười so với các lần CBO điều chỉnh. Nguồn: CBO.'}),
 debt:F({title:'Nợ công chúng nắm giữ (% GDP)',x:Y,bands:BANDS,unit:'% GDP',dec:0,h:190,yMin:60,yMax:110,
  series:[{name:'Nợ/GDP',col:'#1e2235',data:[76,77,79,99,97,97,97,98,99,100]}],
  note:'Cuối năm tài khóa, làm tròn. Nguồn: CBO.'}),
 fed:F({title:'Lãi Fed (cận trên, cuối năm) và lạm phát CPI (so cùng kỳ)',x:Y,bands:BANDS,unit:'%',dec:2,h:210,yMin:0,yMax:8,
  series:[{name:'Lãi Fed',col:'#1e2235',data:[1.5,2.5,1.75,0.25,0.25,4.5,5.5,4.5,3.75,4.25]},{name:'Lạm phát CPI',col:'#c8371e',data:[2.1,1.9,2.3,1.4,7.0,6.5,3.4,2.9,2.7,3.7]}],
  note:'Lạm phát lấy tháng 12, riêng 2025 và 2026 lấy tháng 11. Lãi Fed 2026 sau cuộc họp 9/12. Nguồn: Fed, Cục Thống kê Lao động Mỹ.'}),
 gold:F({title:'Giá vàng (USD/ounce)',x:['2017','2018','2019','2020','2021','2022','2023','2024','10/2025'],unit:'USD',dec:0,h:200,
  bands:[{from:'2017',to:'2020',label:'Trump 1',col:'#c8371e'},{from:'2021',to:'2024',label:'Biden',col:'#3d6fb6'}],
  series:[{name:'Giá vàng',col:'#e2a72e',data:[1303,1282,1517,1888,1829,1824,2063,2625,4000]}],
  note:'Giá cuối năm, làm tròn. Điểm cuối là mốc vượt 4.000 USD lần đầu tiên vào tháng 10/2025.'}),
 trade:F({title:'Thâm hụt thương mại hàng hóa và dịch vụ của Mỹ (tỷ USD)',type:'bar',x:Y.slice(0,8),unit:'tỷ USD',dec:0,h:190,
  bands:[{from:'2017',to:'2020',label:'Trump 1',col:'#c8371e'},{from:'2021',to:'2024',label:'Biden',col:'#3d6fb6'}],
  series:[{name:'Thâm hụt thương mại',col:'#3d6fb6',data:[552,627,577,682,859,951,785,918]}],
  note:'Làm tròn theo số liệu công bố gần nhất, các năm cũ có thể đã được điều chỉnh vài tỷ USD. Nguồn: Cục Thống kê Mỹ.'})
};
Object.assign(window.GUIDE=window.GUIDE||{},{
'8.1':{
 lead:'Thuế quan là trụ cột trong playbook kinh tế của ông Trump ở cả hai nhiệm kỳ. Nhiệm kỳ 1 nhắm vào thép, nhôm và hàng Trung Quốc. Nhiệm kỳ 2 áp lên gần như mọi đối tác, bị Tòa án Tối cao chặn một phần, rồi được dựng lại bằng các luật khác. Câu hỏi xuyên suốt: tiền thuế đó rốt cuộc ai trả.',
 stats:[['2,3%','Thuế quan bình quân thực tế của Mỹ, tháng 1/2025 (Penn Wharton)'],['7,1%','Mức thực tế tháng 8/2026, sau khi thuế IEEPA bị hủy và được thay'],['6–3','Phán quyết của Tòa án Tối cao hủy thuế dựa trên IEEPA, 20/2/2026'],['~130 tỷ USD','Thuế IEEPA đã hoàn cho nhà nhập khẩu trong năm tài khóa 2026']],
 sections:[
  {id:'co-che',kick:'Cơ chế',h:'Ai nộp và ai gánh là hai chuyện khác nhau',html:`<p>Thuế quan do <b>công ty nhập khẩu Mỹ</b> nộp cho Hải quan Mỹ khi hàng qua cửa khẩu. Sau đó gánh nặng được chia ba: nhà xuất khẩu nước ngoài có thể hạ giá bán, nhà nhập khẩu có thể chịu bớt lãi, phần còn lại đi vào giá bán lẻ.</p>
<p>Các nghiên cứu về đợt thuế 2018–2019 (Amiti, Redding và Weinstein; Fajgelbaum và cộng sự) thấy giá hàng Trung Quốc chưa tính thuế gần như không giảm, nghĩa là phía Mỹ gánh gần trọn. Giá bán lẻ thì lên chậm hơn, vì nhà bán lẻ chịu một phần lúc đầu.</p>
<div class="callout teal"><b>Ý chính:</b> thuế quan vừa là nguồn thu cho Kho bạc, vừa là một loại thuế tiêu dùng. Nó cũng là công cụ đàm phán: thuế có thể được hạ đổi lấy cam kết mua hàng hoặc đầu tư.</div>`},
  {id:'nk1',kick:'Nhiệm kỳ 1',h:'2018–2020: chiến tranh thương mại với Trung Quốc',html:`<ul class="tl">
<li><b>1/2018</b>Thuế tự vệ lên máy giặt và tấm pin mặt trời.</li>
<li><b>3/2018</b>Thuế thép 25% và nhôm 10% theo Mục 232 (lý do an ninh quốc gia).</li>
<li><b>7/2018–9/2019</b>Bốn đợt thuế theo Mục 301 lên khoảng 370 tỷ USD hàng Trung Quốc, mức 7,5–25%. Trung Quốc trả đũa, nhắm vào nông sản như đậu nành.</li>
<li><b>2018–2019</b>Chính phủ chi hơn 20 tỷ USD hỗ trợ nông dân bị trả đũa.</li>
<li><b>1/2020</b>Thỏa thuận Giai đoạn 1: Trung Quốc cam kết mua thêm 200 tỷ USD hàng Mỹ trong hai năm. Theo PIIE, thực tế chỉ đạt khoảng 58%.</li>
</ul>
<p>Nghiên cứu của Fed (Flaaen và Pierce, 2019) thấy việc làm sản xuất được bảo hộ tăng chút ít nhưng bị lấn át bởi chi phí đầu vào cao hơn và thuế trả đũa. Tác động ròng lên việc làm sản xuất là âm.</p>`},
  {id:'nk2',kick:'Nhiệm kỳ 2',h:'2025–2026: lên đỉnh, bị tòa chặn, rồi dựng lại',html:`<ul class="tl">
<li><b>2/2025</b>Thuế theo luật khẩn cấp IEEPA lên Canada, Mexico, Trung Quốc, với lý do fentanyl và di cư.</li>
<li><b>2/4/2025</b>"Ngày Giải phóng": thuế nền 10% lên hầu hết đối tác cộng thuế "đối ứng" cao hơn, phần cao hơn bị hoãn 90 ngày một tuần sau. Thuế với Trung Quốc có lúc lên 145% trước khi hai bên tạm hạ vào tháng 5.</li>
<li><b>20/2/2026</b>Tòa án Tối cao (vụ Learning Resources kiện Trump, 6–3) phán IEEPA không cho Tổng thống quyền đặt thuế quan. Thuế theo Mục 232 và 301 không bị ảnh hưởng.</li>
<li><b>24/2/2026</b>Thuế tạm thời 10% toàn cầu theo Mục 122, tối đa 150 ngày.</li>
<li><b>24/7/2026</b>Mục 122 hết hạn. Thay bằng thuế Mục 301 mức 10% hoặc 12,5% lên 60 đối tác, chiếm khoảng 99% hàng nhập. Đã có vụ kiện về các mức thuế mới này.</li>
</ul>
${CH8.tariffRev}
<p>Theo Yale Budget Lab, trước phán quyết mức thuế bình quân là 16,9%, cao nhất kể từ thập niên 1940. Penn Wharton đo được mức thực tế 7,1% vào tháng 8/2026. Hai con số khác nhau vì một bên tính theo thuế suất công bố, một bên chia số thuế thật sự thu được cho giá trị hàng nhập.</p>`},
  {id:'hoan',kick:'Đọc con số',h:'Khi tòa hủy thuế, tiền chảy ngược',html:`<p>Khoảng 166 tỷ USD thuế IEEPA đã thu phải được hoàn lại, cộng lãi. Đến đầu tháng 10/2026, Hải quan đã duyệt hoàn khoảng 126 tỷ (Penn Wharton). Vì vậy thu thuế quan của năm tài khóa 2026 lại <b>thấp hơn</b> năm 2025 khoảng 11%, dù thuế suất vẫn cao hơn nhiều so với 2024.</p>
<div class="callout red">Tiền hoàn về tay nhà nhập khẩu. Người tiêu dùng đã trả giá cao hơn trong năm 2025 thì không được hoàn. Thử bấm nút tòa án trên sa bàn để thấy dòng tiền đỏ chảy ngược.</div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['CFR: Tòa án Tối cao hạn chế quyền đặt thuế của Tổng thống (2/2026)','https://www.cfr.org/articles/the-supreme-court-clipped-trumps-tariff-powers-and-opened-new-trade-battle-fronts'],['Davis Wright Tremaine: thuế tạm thời Mục 122 sau phán quyết','https://www.dwt.com/insights/2026/02/trump-temp-global-tariff-after-scotus-ieepa-ruling'],['Morgan Lewis: dựng lại chương trình thuế quan theo Mục 301 (7/2026)','https://www.morganlewis.com/pubs/2026/07/us-administration-rebuilds-global-tariff-program-under-section-301'],['ABA: thuế IEEPA bị hủy, thuế thay thế hết hạn','https://www.americanbar.org/groups/public_contract_law/resources/procurement-lawyer/2026-fall/ieepa-tariffs-struck-down-replacement-tariffs-expired/'],['Penn Wharton Budget Model: thuế quan thực tế và nguồn thu (10/2026)','https://budgetmodel.wharton.upenn.edu/p/2026-10-14-effective-tariff-rates-and-revenues-updated-october-14-2026/']])}
 ],
 faq:[['Nước ngoài có trả thuế quan không?','Không trực tiếp. Công ty nhập khẩu Mỹ nộp. Nước ngoài chỉ gánh gián tiếp nếu họ hạ giá bán. Số liệu 2018–2019 cho thấy phần này nhỏ.'],
  ['Vì sao vẫn còn thuế quan sau khi tòa hủy?','Tòa chỉ hủy thuế dựa trên IEEPA. Các luật khác như Mục 232 (an ninh quốc gia), 301 (thương mại không công bằng), 122 (cán cân thanh toán, tối đa 150 ngày) vẫn cho phép đặt thuế, với thủ tục và giới hạn riêng.'],
  ['Thuế quan ảnh hưởng Việt Nam thế nào?','Việt Nam xuất sang Mỹ nhiều nên chịu tác động trực tiếp. Mặt khác, khi hàng Trung Quốc bị đánh thuế cao hơn, một phần đơn hàng chuyển sang Việt Nam. Mỹ cũng kiểm tra kỹ hàng "đội lốt" xuất xứ để né thuế.']]
},
'8.2':{
 lead:'Mỗi nhiệm kỳ của ông Trump có một đạo luật cắt thuế lớn: TCJA năm 2017 và One Big Beautiful Bill năm 2025. Cả hai đều được lập luận là tự bù một phần nhờ tăng trưởng, và ở nhiệm kỳ 2 là nhờ thuế quan. Bài này đặt các nguồn bù lên bàn cân.',
 stats:[['35% → 21%','Thuế suất doanh nghiệp liên bang, TCJA 2017'],['~3.400 tỷ USD','Thâm hụt cộng thêm trong 10 năm do luật 2025 (ước tính CBO)'],['6,2% GDP','Thâm hụt năm tài khóa 2026, khoảng 2.000 tỷ USD'],['~100% GDP','Nợ công chúng nắm giữ cuối tài khóa 2026: 32.400 tỷ USD']],
 sections:[
  {id:'hai-luat',kick:'Hai đạo luật',h:'TCJA 2017 và luật 2025',html:`<p><b>TCJA</b> (ký 22/12/2017) hạ thuế doanh nghiệp từ 35% xuống 21% vĩnh viễn, giảm thuế thu nhập cá nhân và tăng mức khấu trừ chuẩn đến hết 2025. Ủy ban Thuế chung của Quốc hội ước tính luật làm giảm thu khoảng 1.460 tỷ USD trong 10 năm, hoặc khoảng 1.070 tỷ nếu tính cả tác động tăng trưởng.</p>
<p>Luật <b>One Big Beautiful Bill</b> (ký 4/7/2025) giữ vĩnh viễn phần lớn các mức giảm sắp hết hạn của TCJA, thêm khấu trừ cho tiền tip và làm thêm giờ đến hết 2028, nâng trần khấu trừ thuế bang và địa phương, cắt chi Medicaid và tem phiếu thực phẩm, và nâng trần nợ thêm 5.000 tỷ USD.</p>`},
  {id:'bu',kick:'Cơ chế',h:'Bốn cách bù một khoản cắt thuế',html:`<ol class="steps">
<li><b>Tăng trưởng.</b> Thuế thấp hơn khuyến khích đầu tư, tăng trưởng nhanh hơn thì thu thuế nhiều hơn. Phần lớn các ước tính độc lập cho thấy phần tự bù này chỉ là một phần nhỏ.</li>
<li><b>Nguồn thu khác.</b> Ở nhiệm kỳ 2 là thuế quan, khoảng 0,6% GDP trong năm tài khóa 2026 sau khi hoàn thuế. Nguồn này dễ mất vì tòa án hoặc vì thỏa thuận hạ thuế.</li>
<li><b>Cắt chi.</b> Khó nhất về chính trị, vì phần lớn chi tiêu là An sinh xã hội, y tế, quốc phòng và trả lãi.</li>
<li><b>Vay.</b> Phần không bù được trở thành thâm hụt và nợ, kéo theo chi trả lãi về sau.</li>
</ol>`},
  {id:'so',kick:'Chuyện có thật',h:'Thâm hụt qua hai nhiệm kỳ',html:`<ul class="tl">
<li><b>TK 2019</b>Thâm hụt khoảng 984 tỷ USD (4,6% GDP) dù kinh tế đang tốt và thất nghiệp 3,5%.</li>
<li><b>TK 2020</b>Đại dịch: luật CARES khoảng 2.200 tỷ USD, thâm hụt 3.100 tỷ, khoảng 15% GDP.</li>
<li><b>TK 2025</b>Thâm hụt 1.800 tỷ USD (5,8% GDP).</li>
<li><b>TK 2026</b>Thâm hụt 2.000 tỷ USD (6,2% GDP). Thu thuế quan giảm 11% vì hoàn thuế, chi trả lãi tăng 115 tỷ USD (11%), là khoản chi lớn thứ hai sau An sinh xã hội.</li>
</ul>
${CH8.deficit}${CH8.debt}
<div class="callout red">Trên sa bàn, nhìn vào dòng "Trả lãi". Khi lợi suất cao hơn lãi của khoản nợ cũ, mỗi năm nợ cũ đáo hạn được vay lại đắt hơn, nên chi trả lãi tăng ngay cả khi không cắt thêm đồng thuế nào.</div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['CBO: Triển vọng ngân sách và kinh tế 2026–2036','https://www.cbo.gov/publication/61882'],['American Action Forum: thâm hụt năm tài khóa 2026 đạt 2.000 tỷ USD','https://www.americanactionforum.org/insight/cbo-fy-2026-budget-deficit-totaled-2-trillion/'],['Tax Foundation: thâm hụt cao hơn, thu thuế quan thấp hơn','https://taxfoundation.org/blog/cbo-baseline-deficits-tariff-revenue/']])}
 ],
 faq:[['Cắt thuế có tự bù được không?','Một phần. Nhưng các ước tính của CBO và Ủy ban Thuế chung cho cả hai luật đều cho thấy thâm hụt vẫn tăng đáng kể sau khi đã tính tăng trưởng.'],
  ['Nợ 100% GDP là nhiều hay ít?','Mỹ từng vượt mức này sau Thế chiến 2. Điều đáng lo không phải con số mà là xu hướng: theo CBO, nợ vẫn tăng tiếp và chi trả lãi chiếm phần ngân sách ngày càng lớn.'],
  ['Vì sao Mỹ vay nhiều vẫn được?','USD là tiền tệ dự trữ chính của thế giới và trái phiếu Kho bạc là tài sản an toàn chuẩn. Cầu lớn giúp Mỹ vay rẻ hơn hầu hết các nước. Bài 8.4 nói về rủi ro khi niềm tin này lung lay.']]
},
'8.3':{
 lead:'Ông Trump muốn lãi suất thấp và nói điều đó công khai, ở cả hai nhiệm kỳ. Fed về luật là độc lập. Bài này cho thấy vì sao ép Fed hạ lãi có thể làm lãi vay mua nhà tăng chứ không giảm.',
 stats:[['3 lần','Fed hạ lãi năm 2019, sau nhiều tháng bị Tổng thống chỉ trích'],['22/5/2026','Kevin Warsh tuyên thệ làm Chủ tịch Fed, thay Jerome Powell'],['4,00–4,25%','Lãi Fed sau lần tăng ngày 9/12/2026'],['3,7%','Lạm phát CPI tháng 11/2026']],
 sections:[
  {id:'nk1',kick:'Nhiệm kỳ 1',h:'2018–2020: chỉ trích Powell, rồi đại dịch',html:`<ul class="tl">
<li><b>2/2018</b>Jerome Powell, do ông Trump đề cử, làm Chủ tịch Fed.</li>
<li><b>2018</b>Fed tăng lãi bốn lần, lên 2,25–2,50%. Tổng thống nhiều lần chỉ trích công khai.</li>
<li><b>7–10/2019</b>Fed hạ lãi ba lần xuống 1,50–1,75%, với lý do chiến tranh thương mại và kinh tế thế giới chậm lại.</li>
<li><b>3/2020</b>Đại dịch: Fed hạ lãi về 0–0,25% và mua trái phiếu quy mô lớn (xem bài 3.3).</li>
</ul>`},
  {id:'nk2',kick:'Nhiệm kỳ 2',h:'2025–2026: sức ép mạnh hơn, Chủ tịch mới, vẫn tăng lãi',html:`<ul class="tl">
<li><b>2025</b>Tổng thống chỉ trích Powell nhiều lần, đòi hạ lãi mạnh.</li>
<li><b>8/2025</b>Tổng thống tìm cách cho thống đốc Lisa Cook thôi việc. Vụ việc được đưa ra tòa. Stephen Miran vào Hội đồng Thống đốc từ tháng 9/2025.</li>
<li><b>9–12/2025</b>Fed hạ lãi ba lần, xuống 3,50–3,75%.</li>
<li><b>22/5/2026</b>Kevin Warsh tuyên thệ làm Chủ tịch.</li>
<li><b>9/12/2026</b>Fed tăng lãi 0,25 điểm lên 4,00–4,25%, biểu quyết nhất trí, và báo hiệu có thể tăng tiếp năm 2027. Tổng thống phản đối gay gắt.</li>
</ul>
${CH8.fed}
<div class="callout teal"><b>Ý chính:</b> đổi Chủ tịch không đổi được lãi suất ngay. Lãi do 12 người biểu quyết, và thị trường trái phiếu theo dõi xem họ có còn bảo vệ mục tiêu 2% hay không.</div>`},
  {id:'co-che',kick:'Cơ chế',h:'Vì sao ép Fed có thể phản tác dụng',html:`<ol class="steps">
<li><b>Fed chỉ quyết lãi ngắn hạn.</b> Lãi vay mua nhà 30 năm, vay doanh nghiệp dài hạn đi theo lợi suất trái phiếu 10 năm.</li>
<li><b>Lợi suất 10 năm gồm hai phần:</b> lãi ngắn hạn người ta dự đoán cho 10 năm tới, cộng phần bù rủi ro.</li>
<li><b>Nếu thị trường tin Fed bị chính trị chi phối,</b> họ dự đoán lạm phát cao hơn và đòi phần bù lớn hơn.</li>
<li><b>Kết quả:</b> lãi ngắn hạn giảm, nhưng lãi dài hạn có thể tăng. Người vay mua nhà không được lợi.</li>
</ol>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Fed: Warsh tuyên thệ (22/5/2026)','https://www.federalreserve.gov/newsevents/pressreleases/other20260522a.htm'],['Global Finance: Fed tăng lãi và báo hiệu tăng thêm (12/2026)','https://gfmag.com/economics-policy-regulation/fed-hikes-rates-signals-for-more/'],['Al Jazeera: lạm phát tháng 11/2026 còn 3,7%','https://www.aljazeera.com/news/2026/12/10/us-consumer-inflation-eases-slightly-in-november-but-stays-stubbornly-high']])}
 ],
 faq:[['Tổng thống có sa thải được Chủ tịch Fed không?','Luật chỉ cho phép cho thống đốc thôi việc "vì lý do chính đáng". Bất đồng về lãi suất thường không được coi là lý do chính đáng, nhưng giới hạn chính xác đang được tranh cãi tại tòa.'],
  ['Vì sao Fed tăng lãi năm 2026 dù có Chủ tịch mới?','Lạm phát vẫn quanh 3,7%, cao hơn nhiều so với mục tiêu 2%. Quyết định ngày 9/12/2026 được thông qua nhất trí.'],
  ['Thuế quan có khiến Fed phải tăng lãi?','Thuế quan đẩy giá lên một lần. Nếu kỳ vọng lạm phát vẫn được neo, Fed có thể "nhìn qua". Nếu nó làm kỳ vọng trôi lên, Fed phải phản ứng. Sa bàn này cho bạn thử cả hai.']]
},
'8.4':{
 lead:'Nhà Trắng cho rằng USD mạnh làm hàng Mỹ đắt và khiến thâm hụt thương mại lớn. Nhưng USD mạnh cũng là lý do thế giới sẵn sàng cho Mỹ vay rẻ. Bài này cho thấy hai mặt đó gắn với nhau.',
 stats:[['~10%','USD giảm trong nửa đầu 2025, mạnh nhất cho nửa đầu năm kể từ 1973'],['> 4.000 USD','Giá vàng mỗi ounce, lần đầu tiên, tháng 10/2025'],['~9.000 tỷ USD','Trái phiếu Kho bạc Mỹ do nước ngoài nắm giữ'],['918 tỷ USD','Thâm hụt thương mại hàng hóa và dịch vụ của Mỹ năm 2024']],
 sections:[
  {id:'vi-sao',kick:'Lập luận',h:'Vì sao lại muốn USD yếu',html:`<p>USD là tiền tệ dự trữ chính. Các ngân hàng trung ương và nhà đầu tư toàn cầu cần USD và trái phiếu Mỹ, nên luôn có cầu lớn với USD, đẩy giá nó lên. Theo lập luận này, USD cao làm hàng Mỹ khó bán và góp phần làm mất việc làm sản xuất.</p>
<p>Tháng 11/2024, nhà kinh tế Stephen Miran viết một bài dài về cách dùng thuế quan, đàm phán an ninh và các công cụ tài chính để làm USD yếu đi mà vẫn giữ vai trò dự trữ. Ông sau đó làm Chủ tịch Hội đồng Cố vấn Kinh tế và vào Hội đồng Thống đốc Fed từ 9/2025.</p>`},
  {id:'mat-trai',kick:'Cơ chế',h:'Hai mặt của một đồng xu',html:`<ol class="steps">
<li><b>Mỹ nhập nhiều hơn xuất</b>, nên nước ngoài thu về rất nhiều USD.</li>
<li><b>Số USD đó quay về Mỹ</b> dưới dạng mua trái phiếu, cổ phiếu, bất động sản. Đó là lý do Mỹ vay rẻ.</li>
<li><b>Muốn thâm hụt thương mại nhỏ lại</b> thì dòng vốn vào cũng phải nhỏ lại. Bớt người mua trái phiếu thì lợi suất phải cao hơn.</li>
<li><b>Đường chữ J:</b> khi USD vừa yếu đi, hàng nhập đắt lên ngay nhưng khối lượng mua bán thay đổi chậm. Thâm hụt thương mại tạm thời xấu hơn trước khi cải thiện.</li>
</ol>${CH8.trade}${CH8.gold}`},
  {id:'2025',kick:'Chuyện có thật',h:'Tháng 4/2025: khi mọi thứ của Mỹ cùng giảm',html:`<p>Sau "Ngày Giải phóng" 2/4/2025, có những ngày cổ phiếu Mỹ, trái phiếu Mỹ và USD cùng bị bán. Bình thường khi sợ hãi, tiền chạy vào trái phiếu Mỹ và USD. Lần này nhà đầu tư lo chính về chính sách Mỹ, nên tìm chỗ trú khác như vàng, franc Thụy Sĩ, euro. Tổng thống hoãn phần lớn thuế "đối ứng" một tuần sau đó.</p>
<p>Cũng năm 2025, dự luật thuế của Hạ viện có điều khoản Mục 899 cho phép đánh thuế cao hơn lên nhà đầu tư từ các nước bị coi là có thuế "phân biệt đối xử". Điều khoản bị bỏ trước khi luật được ký, sau thỏa thuận với nhóm G7.</p>
<div class="callout red">Thử trên sa bàn: bật cả "bán tháo" và "đánh phí". USD giảm và lợi suất tăng cùng lúc, đúng kiểu tháng 4/2025.</div>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Stephen Miran: A User’s Guide to Restructuring the Global Trading System (Hudson Bay Capital, 11/2024)','https://www.hudsonbaycapital.com/documents/FG/hudsonbay/research/638199_A_Users_Guide_to_Restructuring_the_Global_Trading_System.pdf'],['Bộ Tài chính Mỹ: số liệu nắm giữ trái phiếu của nước ngoài (TIC)','https://home.treasury.gov/data/treasury-international-capital-tic-system'],['Cục Thống kê Mỹ: thương mại hàng hóa và dịch vụ','https://www.census.gov/foreign-trade/statistics/historical/index.html']])}
 ],
 faq:[['USD yếu có lợi cho Việt Nam không?','Lẫn lộn. Hàng Việt Nam sang Mỹ đắt hơn tính theo USD nếu đồng Việt Nam mạnh lên theo, nhưng nợ vay bằng USD rẻ đi và áp lực tỷ giá giảm. Ngân hàng Nhà nước thường điều hành để tỷ giá không biến động mạnh.'],
  ['Vì sao vàng tăng khi USD yếu?','Vàng được định giá bằng USD, nên USD yếu thì cần nhiều USD hơn để mua một ounce. Quan trọng hơn, vàng không phụ thuộc vào chính sách của nước nào, nên được mua khi niềm tin vào tiền giấy giảm.'],
  ['USD có mất vai trò dự trữ không?','Chưa có đồng nào thay được: euro, nhân dân tệ, vàng đều có giới hạn. Nhưng tỷ trọng USD trong dự trữ thế giới đã giảm dần trong hai thập niên.']]
},
'8.5':{
 lead:'Nhiệm kỳ của ông Trump kết thúc ngày 20/1/2029. Từ điểm xuất phát tháng 12/2026, sa bàn này ghép ba lực của các bài trước, thuế quan, ngân sách và sức ép lên Fed, rồi cho bạn chạy bốn kịch bản đến hết nhiệm kỳ. Đây là công cụ để hiểu, không phải dự báo.',
 stats:[['3,7%','Lạm phát CPI tháng 11/2026'],['~4%','Tỷ lệ thất nghiệp cuối 2026'],['4,00–4,25%','Lãi Fed sau cuộc họp 9/12/2026'],['25 tháng','Từ 12/2026 đến hết nhiệm kỳ, 20/1/2029']],
 sections:[
  {id:'xuat-phat',kick:'Điểm xuất phát',h:'Nền kinh tế Mỹ tháng 12/2026',html:`<p>Lạm phát còn cao (3,7%), thị trường lao động nguội dần (thất nghiệp quanh 4%, tháng 11 mất 6.000 việc làm). Fed vừa tăng lãi và dự báo của chính Fed cho thấy có thể tăng thêm năm 2027. Thuế quan thực tế khoảng 7%, thấp hơn đỉnh 2025 nhưng vẫn gấp ba mức 2024. Thâm hụt 6,2% GDP, nợ khoảng 100% GDP.</p>${CH8.fed}${CH8.deficit}`},
  {id:'moc',kick:'Lịch',h:'Những mốc đã biết đến 1/2029',html:`<ul class="tl">
<li><b>2027</b>Tòa Thương mại Quốc tế xét các vụ kiện về thuế Mục 301 và 122. Thời hạn sớm nhất để kiện đòi hoàn một số khoản thuế IEEPA là 4/2/2027.</li>
<li><b>2027</b>Quốc hội làm ngân sách tài khóa 2028.</li>
<li><b>11/2028</b>Bầu cử tổng thống.</li>
<li><b>31/12/2028</b>Hết hạn khấu trừ thuế cho tiền tip và làm thêm giờ theo luật 2025.</li>
<li><b>20/1/2029</b>Hết nhiệm kỳ.</li>
</ul>`},
  {id:'kich-ban',kick:'Bốn kịch bản',h:'Mỗi kịch bản kiểm tra một câu hỏi',html:`<div class="cards">
<div><b>Cơ sở: giữ nguyên</b><p>Thuế quan quanh 7%, không cắt thuế thêm, Fed độc lập. Câu hỏi: lạm phát tự hạ nhanh đến đâu, và cái giá về việc làm.</p></div>
<div><b>Thuế quan leo thang</b><p>Thuế lên 17% như đỉnh 2025, đối tác trả đũa. Câu hỏi: lạm phát và thất nghiệp có cùng tăng không.</p></div>
<div><b>Kích thích trước bầu cử 2028</b><p>Cắt thuế, chi thêm 1% GDP và Fed nghe theo sức ép hạ lãi về 2,5%. Câu hỏi: lãi vay dài hạn đi đâu.</p></div>
<div><b>Hạ nhiệt</b><p>Thỏa thuận thương mại đưa thuế về 4%, kế hoạch giảm thâm hụt đáng tin. Câu hỏi: lợi suất và nợ phản ứng ra sao.</p></div>
</div>
<div class="callout teal"><b>Đọc kết quả thế nào:</b> hãy so sánh các kịch bản với nhau, đừng đọc từng con số như dự báo. Mô hình giữ cố định nhiều thứ ngoài đời sẽ thay đổi: giá dầu, AI và năng suất, kinh tế Trung Quốc, kết quả tòa án.</div>`},
  {id:'du-bao',kick:'Bên ngoài sa bàn',h:'Các tổ chức đang dự báo gì',html:`<p>CBO (2/2026) dự báo thâm hụt quanh 6% GDP mỗi năm và nợ tiếp tục tăng trong thập niên tới. Dự báo của các thành viên Fed tháng 12/2026 cho thấy lạm phát PCE về khoảng 2,4% năm 2027 và lãi suất có thể cao hơn hiện nay. Penn Wharton và Yale Budget Lab cập nhật mức thuế quan thực tế hằng tháng. Hãy kiểm tra các nguồn này khi đọc bài, vì số liệu thay đổi nhanh.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['CBO: Triển vọng ngân sách và kinh tế 2026–2036','https://www.cbo.gov/publication/61882'],['Fed: họp báo sau cuộc họp FOMC 9/12/2026','https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20261209.pdf'],['Global Finance: Fed tăng lãi và báo hiệu tăng thêm','https://gfmag.com/economics-policy-regulation/fed-hikes-rates-signals-for-more/'],['Penn Wharton Budget Model: thuế quan thực tế','https://budgetmodel.wharton.upenn.edu/p/2026-10-14-effective-tariff-rates-and-revenues-updated-october-14-2026/'],['Davis Wright Tremaine: thời hạn đòi hoàn thuế IEEPA','https://www.dwt.com/insights/2026/02/trump-temp-global-tariff-after-scotus-ieepa-ruling']])}
 ],
 faq:[['Sa bàn có dự báo được kinh tế Mỹ năm 2028?','Không. Nó dùng vài phương trình đơn giản để cho thấy các lực kéo nhau thế nào. Hãy so sánh các kịch bản với nhau thay vì tin vào từng con số.'],
  ['Vì sao kịch bản kích thích lại làm lợi suất tăng?','Vì hai lực cùng lúc: thâm hụt lớn hơn cần bán thêm trái phiếu, và Fed bị ép làm thị trường lo lạm phát. Cả hai đẩy phần bù rủi ro lên, lấn át phần lãi ngắn hạn giảm.'],
  ['Tôi nên đầu tư thế nào theo các kịch bản này?','Bài học không đưa ra lời khuyên đầu tư. Nó giúp bạn hiểu cơ chế để tự đọc tin tức. Hãy hỏi chuyên gia tài chính được cấp phép cho quyết định của riêng bạn.']]
}
});
})();
