/* Phần phân tích cho chương 6: Đọc báo cáo tài chính. */
(function(){
const F=o=>window.DTChart?DTChart.fig(o):'';
const src=l=>`<ul class="src">${l.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`;
const PL=F({title:'Từ doanh thu đến lợi nhuận ròng: quán cà phê 157 triệu/tháng (minh họa)',type:'bar',x:['Doanh thu','Giá vốn','Lương','Mặt bằng','Điện nước','Khấu hao','Thuế','Lợi nhuận ròng'],unit:'triệu',dec:1,h:210,
 series:[{name:'Triệu đồng',col:'#1e2235',data:[157.5,54,24,40,12.6,5,4.4,17.5]}],
 note:'Số liệu từ mô hình bài 6.1 ở giá 35 nghìn/ly, 150 ly/ngày. Biên lợi nhuận ròng khoảng 11%.'});
const LEV=F({title:'Vay thêm làm nợ/vốn tăng nhanh thế nào (minh họa)',type:'bar',x:['Vay 30 tỷ','Vay 100 tỷ','Vay 200 tỷ','Vay 300 tỷ'],unit:'lần',dec:2,h:190,
 series:[{name:'Nợ vay / vốn chủ',col:'#c8371e',data:[0.3,1.0,2.0,3.0]}],
 note:'Giả định vốn chủ 100 tỷ không đổi. Thực tế lợi nhuận hay lỗ sẽ làm vốn chủ thay đổi.'});
const CASH=F({title:'Tăng 10%/tháng: lợi nhuận cộng dồn và tiền mặt đi ngược nhau (mô hình bài 6.3)',type:'line',x:['Tháng 0','Tháng 2','Tháng 4','Tháng 6','Tháng 8','Tháng 10'],unit:'tỷ',dec:1,h:200,
 series:[{name:'Lợi nhuận cộng dồn',col:'#2a8c82',data:[0,4.6,10.2,16.9,24.8,34.1]},{name:'Tiền mặt',col:'#c8371e',data:[10,4.5,-2.1,-10.2,-20.1,-32.4]}],
 note:'Khách trả sau 60 ngày, hàng nằm kho 45 ngày, trả nhà cung cấp sau 30 ngày, biên lợi nhuận 10%, hạn mức vay 30 tỷ. Tháng 10 tiền âm vượt hạn mức: phá sản.'});
const COV=F({title:'Hệ số khả năng trả lãi theo lãi suất (mô hình bài 6.4)',type:'line',x:['5%','7%','10%','13%'],unit:'lần',dec:2,h:200,
 series:[{name:'A: ít nợ, lãi cố định',col:'#2a8c82',data:[15,13.6,11.4,9.3]},{name:'B: vay nhiều, thả nổi',col:'#e2a72e',data:[2.1,1.5,0.96,0.63]},{name:'C: bất động sản',col:'#c8371e',data:[1.99,1.28,0.59,0.15]}],
 note:'Dưới 1,5 là vùng báo động thường dùng. Dưới 1, lợi nhuận hoạt động không đủ trả lãi.'});
Object.assign(window.GUIDE=window.GUIDE||{},{
'6.1':{
 lead:'Báo cáo kết quả kinh doanh đọc từ trên xuống: doanh thu, trừ giá vốn ra lợi nhuận gộp, trừ chi phí vận hành ra lợi nhuận hoạt động, trừ lãi vay và thuế ra lợi nhuận ròng. Quán cà phê hay tập đoàn niêm yết đều cùng một khuôn.',
 stats:[['20%','Thuế suất thu nhập doanh nghiệp phổ thông ở Việt Nam'],['3','Báo cáo chính: kết quả kinh doanh, cân đối kế toán, lưu chuyển tiền tệ'],['Quý','Kỳ báo cáo bắt buộc với công ty niêm yết'],['90 ngày','Hạn chót công bố báo cáo tài chính năm đã kiểm toán của công ty niêm yết']],
 sections:[
  {id:'tang',kick:'Bức tranh lớn',h:'Các tầng của lợi nhuận',html:`${PL}<ol class="steps"><li><b>Lợi nhuận gộp</b> = doanh thu − giá vốn. Cho biết sản phẩm có lãi tự thân không.</li><li><b>Lợi nhuận hoạt động (EBIT)</b> = lợi nhuận gộp − chi phí bán hàng, quản lý. Cho biết cả bộ máy có lãi không.</li><li><b>Lợi nhuận ròng</b> = EBIT − lãi vay − thuế. Phần thuộc về cổ đông.</li></ol>`},
  {id:'co-dinh',kick:'Cơ chế',h:'Chi phí cố định và đòn bẩy hoạt động',html:`<div class="cards"><div><b>Chi phí biến đổi</b><p>Cà phê, sữa, ly: tăng theo số ly bán.</p></div><div><b>Chi phí cố định</b><p>Mặt bằng, khấu hao máy: trả đủ dù bán ít hay nhiều.</p></div><div><b>Điểm hòa vốn</b><p>Số ly mỗi ngày để lãi gộp vừa đủ trả chi phí cố định. Qua điểm này, mỗi ly thêm gần như là lãi.</p></div></div>`},
  {id:'doc',kick:'Mẹo đọc',h:'Đọc báo cáo kết quả kinh doanh',html:`<p>So các tỷ lệ qua nhiều kỳ thay vì nhìn con số tuyệt đối: biên gộp có đang co lại không, chi phí bán hàng có tăng nhanh hơn doanh thu không. Và luôn đọc phần thuyết minh: lợi nhuận tăng vọt có khi đến từ bán tài sản một lần, không phải từ kinh doanh.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Bộ Tài chính: chuẩn mực kế toán Việt Nam','https://mof.gov.vn/'],['IFRS Foundation: IAS 1 Presentation of Financial Statements','https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/']])}
 ],
 faq:[['EBITDA là gì?','Lợi nhuận trước lãi vay, thuế và khấu hao. Hay dùng để so các công ty có cơ cấu nợ và tài sản khác nhau, nhưng bỏ qua chi phí thay thế máy móc, nên dễ làm công ty trông khỏe hơn thực tế.'],['Doanh thu tăng có phải là tốt?','Chưa chắc. Nếu tăng nhờ giảm giá mạnh hoặc bán chịu dài ngày, lợi nhuận và tiền mặt có thể còn xấu đi.']]
},
'6.2':{
 lead:'Bảng cân đối kế toán chụp lại một thời điểm: bên trái là những gì công ty sở hữu, bên phải là tiền để mua chúng đến từ đâu, của chủ nợ hay của cổ đông. Hai bên luôn bằng nhau.',
 stats:[['Tài sản = Nợ + Vốn chủ','Phương trình kế toán'],['< 1','Hệ số thanh toán hiện hành đáng lo'],['> 2','Nợ vay/vốn chủ được xem là cao với phần lớn ngành'],['Âm','Vốn chủ âm: nợ lớn hơn tài sản']],
 sections:[
  {id:'hai-ben',kick:'Bức tranh lớn',h:'Hai bên của bảng cân đối',html:`<div class="cards"><div><b>Tài sản ngắn hạn</b><p>Tiền, phải thu khách hàng, hàng tồn kho: thành tiền trong vòng một năm.</p></div><div><b>Tài sản dài hạn</b><p>Nhà xưởng, máy móc, đất, đầu tư dài hạn.</p></div><div><b>Nợ phải trả</b><p>Vay ngân hàng, trái phiếu, phải trả nhà cung cấp, người mua trả trước.</p></div><div><b>Vốn chủ sở hữu</b><p>Vốn góp cộng lợi nhuận giữ lại. Là phần còn lại sau khi trừ hết nợ.</p></div></div>${LEV}`},
  {id:'ty-le',kick:'Cơ chế',h:'Ba tỷ lệ cần nhìn',html:`<ol class="steps"><li><b>Nợ vay / vốn chủ:</b> công ty dựa vào tiền vay nhiều cỡ nào.</li><li><b>Thanh toán hiện hành:</b> tài sản ngắn hạn chia nợ ngắn hạn. Dưới 1 nghĩa là nếu nợ ngắn hạn đến hạn cùng lúc, công ty không đủ tài sản dễ chuyển thành tiền.</li><li><b>Chất lượng tài sản:</b> hàng tồn kho có bán được giá ghi sổ không, khoản phải thu có thu được không. Ghi giảm tài sản ăn thẳng vào vốn chủ.</li></ol>`},
  {id:'vn',kick:'Việt Nam',h:'Người mua trả trước trong bất động sản',html:`<p>Doanh nghiệp bất động sản Việt Nam thường có khoản "người mua trả tiền trước" rất lớn bên nợ phải trả: tiền đặt cọc mua căn hộ chưa bàn giao. Đây là nợ, vì nếu không giao nhà phải trả lại. Khi thị trường tốt, nó là nguồn vốn rẻ. Khi thị trường đóng băng, nó biến mất.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Bộ Tài chính: chuẩn mực kế toán Việt Nam','https://mof.gov.vn/'],['Ủy ban Chứng khoán Nhà nước','https://ssc.gov.vn/']])}
 ],
 faq:[['Nợ nhiều có phải là xấu?','Không hẳn. Ngân hàng, điện lực, hạ tầng thường nợ cao vì dòng tiền ổn định. Điều đáng lo là nợ cao trong ngành có doanh thu thất thường, hoặc nợ ngắn hạn tài trợ cho tài sản dài hạn.'],['Giá trị sổ sách và giá thị trường khác nhau thế nào?','Vốn chủ trên sổ sách tính theo giá gốc trừ khấu hao. Giá thị trường của cổ phiếu phản ánh kỳ vọng về lợi nhuận tương lai, có thể cao hay thấp hơn nhiều.']]
},
'6.3':{
 lead:'Lợi nhuận được ghi khi bán hàng, còn tiền về khi khách trả. Công ty tăng trưởng nhanh phải nhập hàng trước và bán chịu cho khách, nên tiền mặt bị hút vào vốn lưu động. Có lãi mà cạn tiền là cách phổ biến để một doanh nghiệp đang ăn nên làm ra bị sụp.',
 stats:[['3 phần','Lưu chuyển tiền: kinh doanh, đầu tư, tài chính'],['Âm','Chu kỳ tiền mặt của nhiều nhà bán lẻ lớn'],['60–90 ngày','Thời hạn bán chịu phổ biến cho khách doanh nghiệp'],['"Cash is king"','Câu cửa miệng của dân tài chính']],
 sections:[
  {id:'nguoc',kick:'Bức tranh lớn',h:'Khi lợi nhuận và tiền đi ngược nhau',html:`${CASH}<p>Công ty trên có lãi mỗi tháng, nhưng mỗi tháng doanh số tăng thì phải thu và tồn kho tăng nhiều hơn phần lãi. Hạn mức vay cạn thì phá sản.</p>`},
  {id:'chu-ky',kick:'Cơ chế',h:'Chu kỳ chuyển đổi tiền mặt',html:`<ol class="steps"><li><b>Ngày tồn kho:</b> từ lúc trả tiền mua hàng đến lúc bán.</li><li><b>Ngày thu tiền:</b> từ lúc bán đến lúc khách trả.</li><li><b>Ngày trả nhà cung cấp:</b> trừ đi, vì đó là tiền người khác ứng cho bạn.</li></ol><p>Chu kỳ = tồn kho + thu tiền − trả. Rút ngắn chu kỳ bằng cách thu tiền sớm (bán khoản phải thu, giảm giá cho khách trả ngay), bớt tồn kho, hoặc đàm phán trả chậm hơn.</p>`},
  {id:'doc',kick:'Mẹo đọc',h:'Đọc báo cáo lưu chuyển tiền tệ',html:`<p>So <b>lưu chuyển tiền thuần từ hoạt động kinh doanh</b> với lợi nhuận ròng qua nhiều năm. Nếu lợi nhuận luôn dương mà dòng tiền kinh doanh thường xuyên âm, công ty đang tài trợ tăng trưởng bằng nợ, hoặc lợi nhuận được ghi nhận quá sớm.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['IFRS Foundation: IAS 7 Statement of Cash Flows','https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/'],['Ủy ban Chứng khoán Nhà nước','https://ssc.gov.vn/']])}
 ],
 faq:[['Bao thanh toán (factoring) là gì?','Bán khoản phải thu cho ngân hàng hoặc công ty tài chính để lấy tiền ngay, chịu mất một phần phí. Đổi lợi nhuận lấy tiền mặt.'],['Sao không cứ tăng trưởng chậm lại?','Đó là một cách. Nhiều doanh nghiệp chọn tăng chậm hơn hoặc gọi thêm vốn chủ để không phụ thuộc vào hạn mức vay ngắn hạn.']]
},
'6.4':{
 lead:'Lãi suất tăng không làm khổ mọi công ty như nhau. Khổ nhất là công ty nợ nhiều, lãi thả nổi hoặc nợ sắp đáo hạn, và có doanh thu cũng phụ thuộc vào lãi suất. Bất động sản thường hội đủ cả ba.',
 stats:[['EBIT / lãi vay','Hệ số khả năng trả lãi'],['1,5','Mức báo động thường dùng'],['5/3/2023','Nghị định 08/2023 cho phép gia hạn trái phiếu doanh nghiệp tối đa 2 năm'],['2022','Năm lãi suất tăng và thị trường trái phiếu doanh nghiệp Việt Nam đóng băng']],
 sections:[
  {id:'ba',kick:'Bức tranh lớn',h:'Ba công ty, ba số phận',html:`${COV}`},
  {id:'vi-sao',kick:'Cơ chế',h:'Ba kênh lãi suất đánh vào công ty',html:`<div class="cards"><div><b>Chi phí lãi</b><p>Nợ thả nổi đổi lãi ngay. Nợ cố định chỉ đổi khi đáo hạn.</p></div><div><b>Đảo nợ</b><p>Nợ đáo hạn phải vay mới với lãi cao hơn, hoặc không vay được.</p></div><div><b>Doanh thu</b><p>Khách mua nhà, mua xe bằng tiền vay sẽ hoãn mua khi lãi suất cao.</p></div></div>`},
  {id:'vn',kick:'Việt Nam',h:'Trái phiếu doanh nghiệp 2022–2023',html:`<p>Sau các vụ việc lớn năm 2022, niềm tin vào trái phiếu doanh nghiệp sụt mạnh, phát hành mới gần như dừng lại đúng lúc lượng lớn trái phiếu bất động sản sắp đáo hạn. Cùng lúc, lãi suất cho vay tăng và người mua nhà rút lui. Nghị định 08/2023 cho phép doanh nghiệp đàm phán với trái chủ gia hạn tối đa 2 năm, và trả bằng tài sản khác nếu trái chủ đồng ý.</p>`},
  {id:'nguon',kick:'Nguồn',h:'Nguồn tham khảo',html:src([['Cổng thông tin chuyên trang trái phiếu doanh nghiệp (HNX)','https://cbonds.hnx.vn/'],['Chính phủ: Nghị định 08/2023/NĐ-CP','https://chinhphu.vn/']])}
 ],
 faq:[['Công ty nhiều tiền mặt có lợi khi lãi suất tăng?','Có. Tiền gửi của họ sinh lãi nhiều hơn, và họ có thể mua lại tài sản từ những công ty đang kẹt nợ.'],['Làm sao biết công ty vay lãi cố định hay thả nổi?','Xem thuyết minh báo cáo tài chính, phần vay và nợ thuê tài chính, trái phiếu phát hành. Ở đó thường ghi lãi suất, kỳ hạn và cách điều chỉnh.']]
}
});
})();
