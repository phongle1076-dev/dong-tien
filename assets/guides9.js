/* Biểu đồ số liệu thật bổ sung cho phần phân tích chương 3 và 4. Nạp sau guides.js và guides3.js. */
(function(){
const F=o=>window.DTChart?DTChart.fig(o):'';
const G=window.GUIDE=window.GUIDE||{};
const add=(id,sec)=>{const g=G[id];if(!g||!g.sections)return;if(g.sections.some(s=>s.id===sec.id))return;g.sections.splice(1,0,sec)};
const Y70=['1970','1971','1972','1973','1974','1975','1976','1977','1978','1979','1980','1981','1982','1983','1984','1985'];
add('3.1',{id:'bieu-do',kick:'Số liệu',h:'Lãi suất Fed và lạm phát, 1970–1985',html:F({title:'Mỹ: lãi suất quỹ liên bang và lạm phát, trung bình năm (%)',type:'line',x:Y70,unit:'%',dec:1,h:230,
 series:[{name:'Lãi suất Fed',col:'#1e2235',data:[7.2,4.7,4.4,8.7,10.5,5.8,5.1,5.5,7.9,11.2,13.4,16.4,12.3,9.1,10.2,8.1]},{name:'Lạm phát CPI',col:'#c8371e',data:[5.7,4.4,3.2,6.2,11.0,9.1,5.8,6.5,7.6,11.3,13.5,10.3,6.2,3.2,4.3,3.6]}],
 bands:[{from:'1970',to:'1978',label:'Arthur Burns, G. William Miller',col:'#8b8577'},{from:'1979',to:'1985',label:'Paul Volcker',col:'#2a8c82'}],
 note:'Nguồn: Fed (lãi suất quỹ liên bang hiệu dụng), BLS (CPI), trung bình năm, làm tròn. Thời Burns, lãi suất thường thấp hơn lạm phát (lãi thực âm). Volcker đẩy lãi suất lên trên 16% năm 1981 mới kéo được lạm phát xuống.'})});
add('3.2',{id:'bieu-do',kick:'Số liệu',h:'11 lần tăng lãi suất, 2022–2023',html:F({title:'Trần biên độ lãi suất quỹ liên bang sau mỗi cuộc họp (%)',type:'line',x:['3/22','5/22','6/22','7/22','9/22','11/22','12/22','2/23','3/23','5/23','7/23'],unit:'%',dec:2,h:210,
 series:[{name:'Lãi suất Fed (trần)',col:'#1e2235',data:[0.5,1.0,1.75,2.5,3.25,4.0,4.5,4.75,5.0,5.25,5.5]}],
 note:'Nguồn: Fed. Bốn lần liền tăng 0,75 điểm từ tháng 6 đến tháng 11/2022. Lãi suất giữ ở 5,25–5,5% đến tháng 9/2024.'})});
const Y07=['2007','2008','2009','2010','2011','2012','2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
add('3.3',{id:'bieu-do',kick:'Số liệu',h:'Bảng cân đối của Fed phình ra qua các đợt QE',html:F({title:'Tổng tài sản của Fed cuối năm (nghìn tỷ USD)',type:'bar',x:Y07,unit:'nghìn tỷ',dec:2,h:220,
 series:[{name:'Tổng tài sản',col:'#2a8c82',data:[0.89,2.24,2.24,2.42,2.93,2.91,4.03,4.50,4.49,4.45,4.45,4.08,4.17,7.36,8.76,8.55,7.71,6.85]}],
 bands:[{from:'2008',to:'2014',label:'QE1–QE3',col:'#2a8c82'},{from:'2020',to:'2021',label:'QE đại dịch',col:'#c8371e'}],
 note:'Nguồn: Fed, báo cáo H.4.1, xấp xỉ, làm tròn. Đỉnh khoảng 8,9 nghìn tỷ USD vào giữa năm 2022.'})});
add('3.4',{id:'bieu-do',kick:'Số liệu',h:'QT 2022–2024: tài sản Fed giảm, tiền rút khỏi đâu',html:F({title:'Tài sản của Fed, dự trữ ngân hàng và repo ngược qua đêm, cuối năm (nghìn tỷ USD)',type:'line',x:['2021','2022','2023','2024'],unit:'nghìn tỷ',dec:2,h:220,
 series:[{name:'Tổng tài sản Fed',col:'#1e2235',data:[8.76,8.55,7.71,6.85]},{name:'Dự trữ của ngân hàng',col:'#2a8c82',data:[4.2,3.1,3.5,3.3]},{name:'Repo ngược qua đêm (ON RRP)',col:'#e2a72e',data:[1.9,2.55,1.0,0.47]}],
 note:'Nguồn: Fed (H.4.1) và Fed New York, xấp xỉ, làm tròn. Phần lớn tiền rút ra trong QT đến từ repo ngược qua đêm, nên dự trữ của ngân hàng giảm ít hơn nhiều so với tài sản Fed.'})});
add('3.5',{id:'bieu-do',kick:'Số liệu',h:'Quy mô các ngân hàng sụp đổ năm 2023',html:F({title:'Tổng tài sản lúc sụp đổ (tỷ USD)',type:'bar',x:['IndyMac (2008)','Washington Mutual (2008)','Signature (3/2023)','Silicon Valley Bank (3/2023)','First Republic (5/2023)'],unit:'tỷ USD',dec:0,h:210,
 series:[{name:'Tài sản',col:'#c8371e',data:[32,307,110,209,229]}],
 note:'Nguồn: FDIC, xấp xỉ. Ba ngân hàng năm 2023 cộng lại còn lớn hơn toàn bộ 25 ngân hàng sụp năm 2008 tính theo tài sản danh nghĩa.'})});
add('4.1',{id:'bieu-do',kick:'Số liệu',h:'Chính phủ Mỹ thu tiền từ đâu',html:F({title:'Thu ngân sách liên bang Mỹ năm tài khóa 2024 theo nguồn (%)',type:'bar',x:['Thuế thu nhập cá nhân','Thuế an sinh xã hội (trên lương)','Thuế thu nhập doanh nghiệp','Thuế hải quan, tiêu thụ, khác'],unit:'%',dec:0,h:200,
 series:[{name:'Tỷ trọng',col:'#1e2235',data:[49,35,11,5]}],
 note:'Nguồn: Bộ Tài chính Mỹ, Văn phòng Ngân sách Quốc hội (CBO), làm tròn. Tổng thu khoảng 4.900 tỷ USD.'})});
const Y07b=['2007','2008','2009','2010','2011','2012','2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
add('4.2',{id:'bieu-do',kick:'Số liệu',h:'Thâm hụt ngân sách Mỹ so với GDP',html:F({title:'Thâm hụt ngân sách liên bang Mỹ (% GDP, năm tài khóa)',type:'bar',x:Y07b,unit:'% GDP',dec:1,h:220,
 series:[{name:'Thâm hụt',col:'#c8371e',data:[1.1,3.1,9.8,8.6,8.3,6.7,4.0,2.8,2.4,3.1,3.4,3.8,4.6,14.7,12.1,5.3,6.2,6.4]}],
 note:'Nguồn: CBO, Bộ Tài chính Mỹ, xấp xỉ. Thâm hụt vọt lên trong hai cuộc khủng hoảng 2009 và 2020, nhưng sau đó không quay về mức trước khủng hoảng.'})});
add('4.3',{id:'bieu-do',kick:'Số liệu',h:'Nợ công Mỹ do công chúng nắm giữ',html:F({title:'Nợ liên bang do công chúng nắm giữ (% GDP)',type:'line',x:['2007','2009','2012','2015','2019','2020','2022','2024'],unit:'% GDP',dec:0,h:200,
 series:[{name:'Nợ / GDP',col:'#1e2235',data:[35,52,70,72,79,99,96,98]}],
 note:'Nguồn: CBO, xấp xỉ, làm tròn. Không tính phần nợ các quỹ của chính phủ tự nắm (như quỹ An sinh Xã hội).'})});
add('4.4',{id:'bieu-do',kick:'Số liệu',h:'Ba đợt séc và lạm phát',html:F({title:'Séc hỗ trợ trực tiếp mỗi người lớn (USD)',type:'bar',x:['3/2020 (CARES)','12/2020','3/2021 (ARP)'],unit:'USD',dec:0,h:180,
 series:[{name:'Mỗi người lớn',col:'#2a8c82',data:[1200,600,1400]}],
 note:'Nguồn: IRS, Bộ Tài chính Mỹ. Ba đợt tổng cộng khoảng 800 tỷ USD.'})+F({title:'Lạm phát CPI Mỹ, trung bình năm (%)',type:'bar',x:['2019','2020','2021','2022','2023','2024'],unit:'%',dec:1,h:180,
 series:[{name:'CPI',col:'#c8371e',data:[1.8,1.2,4.7,8.0,4.1,2.9]}],
 note:'Nguồn: BLS. Lạm phát lên đỉnh 9,1% so với cùng kỳ vào tháng 6/2022, sau khi tiền hỗ trợ, nút thắt chuỗi cung ứng và giá năng lượng cùng dồn lại.'})});
const after=(id,afterId,sec)=>{const g=G[id];if(!g||!g.sections||g.sections.some(s=>s.id===sec.id))return;const i=g.sections.findIndex(s=>s.id===afterId);g.sections.splice(i<0?1:i+1,0,sec)};
after('8.1','co-che',{id:'ai-chiu',kick:'Số liệu',h:'Thuế quan 2018–2019: ai đã trả',html:F({title:'Phần thuế quan phản ánh vào giá bên mua Mỹ trả, theo các nghiên cứu (%)',type:'bar',x:['Amiti, Redding, Weinstein (2019)','Fajgelbaum và cộng sự (2020)','Cavallo và cộng sự (2021)'],unit:'%',dec:0,h:200,
 series:[{name:'Bên mua Mỹ chịu',col:'#c8371e',data:[100,100,95]},{name:'Nhà xuất khẩu nước ngoài chịu',col:'#2a8c82',data:[0,0,5]}],
 note:'Ước tính tại biên giới cho đợt thuế 2018–2019, làm tròn. Bên mua Mỹ là nhà nhập khẩu; họ có thể chuyển tiếp một phần sang người tiêu dùng hoặc tự gánh bằng biên lợi nhuận. Các nghiên cứu về đợt thuế 2025 còn đang được cập nhật.'})});
after('8.2','bu',{id:'thac',kick:'Số liệu',h:'Ngân sách Mỹ năm tài khóa 2024',html:F({title:'Thu, chi và thâm hụt liên bang Mỹ, năm tài khóa 2024 (nghìn tỷ USD)',type:'bar',x:['Tổng thu','Tổng chi','trong đó: lãi vay ròng','Thâm hụt'],unit:'nghìn tỷ',dec:2,h:200,
 series:[{name:'Nghìn tỷ USD',col:'#1e2235',data:[4.92,6.75,0.88,1.83]}],
 note:'Nguồn: Bộ Tài chính Mỹ, CBO, làm tròn. Lãi vay ròng năm 2024 lần đầu vượt chi quốc phòng. Mỗi khoản cắt thuế không có nguồn bù làm cột thâm hụt cao thêm.'})});
after('8.3','co-che',{id:'duong-cong',kick:'Số liệu',h:'Đường cong lợi suất Mỹ qua ba thời điểm',html:F({title:'Lợi suất trái phiếu chính phủ Mỹ theo kỳ hạn (%)',type:'line',x:['3 tháng','2 năm','5 năm','10 năm','30 năm'],unit:'%',dec:2,h:220,
 series:[{name:'31/12/2021',col:'#2a8c82',data:[0.05,0.73,1.26,1.52,1.90]},{name:'29/12/2023',col:'#c8371e',data:[5.40,4.23,3.84,3.88,4.03]},{name:'31/12/2024',col:'#1e2235',data:[4.37,4.24,4.38,4.57,4.78]}],
 note:'Nguồn: Bộ Tài chính Mỹ, làm tròn. Cuối 2023 đường cong đảo ngược (ngắn hạn cao hơn dài hạn). Cuối 2024, Fed đã hạ lãi suất nhưng lợi suất dài hạn lại tăng: thị trường đòi thêm bù rủi ro cho thâm hụt và lạm phát.'})});
})();
