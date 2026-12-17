import os
# Sinh các trang bài học trong bai/ từ assets/lessons/*.js
L=[
 ('3-1','Fed là ai','Bài học tương tác 3D: Fed thực sự là ai. Nhiệm vụ kép, niềm tin vào mục tiêu 2%, áp lực chính trị và liều thuốc Volcker.'),
 ('3-2','Fed tăng lãi suất','Bài học tương tác 3D: khi Fed tăng lãi suất, tiền chạy đi đâu. Gạt lãi suất, xem tiền chảy giữa Fed, ngân hàng, hộ gia đình, doanh nghiệp và các thị trường, rồi cố tình làm sụp một ngân hàng.'),
 ('3-3','QE','Bài học tương tác 3D: QE, Fed "in tiền" như thế nào. Fed mua trái phiếu bằng dự trữ mới, lợi suất giảm, giá tài sản tăng, và mặt trái lạm phát.'),
 ('3-4','QT','Bài học tương tác 3D: QT, khi Fed rút bớt tiền. Xem RRP cạn dần, dự trữ ngân hàng giảm và thị trường repo co giật.'),
 ('3-5','Rút tiền ồ ạt','Bài học tương tác 3D: khi mọi người đổ xô rút tiền, ai cứu ngân hàng. Dựng lại tuần lễ SVB sụp năm 2023 với bảo hiểm tiền gửi và Fed.'),
 ('4-1','Thuế đi đâu','Bài học tương tác 3D: thuế bạn nộp đi đâu. Gạt thuế suất và chi tiêu công, xem tiền chảy vào Kho bạc rồi ra lại nền kinh tế, cố tình tăng thuế giữa suy thoái.'),
 ('4-2','Thâm hụt ngân sách','Bài học tương tác 3D: chính phủ chi nhiều hơn thu thì lấy tiền ở đâu. Gạt thâm hụt, xem ai mua trái phiếu chính phủ, cố tình gây khủng hoảng trái phiếu kiểu Anh năm 2022.'),
 ('4-3','Trần nợ công','Bài học tương tác 3D: Mỹ có thể vỡ nợ không. Xem tài khoản Kho bạc cạn dần khi đụng trần nợ, dùng biện pháp phi thường, rồi nâng trần.'),
 ('4-4','Séc hỗ trợ 2020','Bài học tương tác 3D: tấm séc hỗ trợ năm 2020 đã đi đâu. Gạt quy mô séc, bật QE, làm nghẽn chuỗi cung ứng, rồi kéo lạm phát xuống.'),
 ('8-1','Thuế quan của Trump','Bài học tương tác 3D: thuế quan ai thực sự trả tiền. Từ chiến tranh thương mại 2018 đến phán quyết của Tòa án Tối cao năm 2026, xem tiền thuế chảy từ nhà nhập khẩu tới người tiêu dùng.'),
 ('8-2','Cắt thuế và thâm hụt','Bài học tương tác 3D: cắt thuế 2017 và 2025, ai bù phần thiếu. Gạt quy mô cắt thuế, thử thuế quan và cắt chi để bù, xem nợ và chi trả lãi.'),
 ('8-3','Trump và Fed','Bài học tương tác 3D: Tổng thống muốn lãi thấp, Fed nghe ai. Ép Fed hạ lãi và xem vì sao lãi vay mua nhà có thể tăng.'),
 ('8-4','USD yếu','Bài học tương tác 3D: vì sao Nhà Trắng muốn USD yếu hơn. Đường chữ J của thâm hụt thương mại, bán tháo tài sản Mỹ và giá vàng.'),
 ('8-5','Kịch bản đến 2029','Bài học tương tác 3D: bốn kịch bản kinh tế Mỹ đến hết nhiệm kỳ của Trump (1/2029), từ số liệu thật tháng 12/2026.'),
 ('1-1','Tiền là gì','Bài học tương tác 3D: tờ 100 nghìn trong ví thực ra là gì. Gạt tốc độ in tiền, xem lạm phát và niềm tin, rồi lấy lại niềm tin như Việt Nam năm 1989.'),
 ('1-2','Ai tạo ra tiền','Bài học tương tác 3D: ai tạo ra tiền. Ngân hàng tạo tiền gửi khi cho vay, trả nợ thì tiền biến mất, vốn và hạn mức tín dụng là giới hạn.'),
 ('1-3','Lương đi đâu','Bài học tương tác 3D: lương của tôi đi đâu sau khi tiêu. Số nhân chi tiêu, ba chỗ rò và nghịch lý tiết kiệm.'),
 ('1-4','Nợ và tài sản','Bài học tương tác 3D: vì sao nợ của người này là tài sản của người kia. Cho giá nhà giảm và xem mất mát lan qua bảng cân đối.'),
 ('2-1','GDP và túi tiền','GDP thực, danh nghĩa, mỗi người và phần chia cho lương.'),
 ('2-2','Giá bát phở','Tách giá phở thành thịt, gas, mặt bằng, lương để thấy lạm phát đến từ đâu.'),
 ('2-3','Đường cong Phillips','Thất nghiệp và lạm phát kéo co, kỳ vọng làm đường cong dịch lên.'),
 ('2-4','Chu kỳ kinh tế','Nợ tích lại lúc bùng nổ và kéo kinh tế xuống lúc suy thoái.'),
 ('2-5','USD mạnh','DXY, tỷ giá USD/VND, dự trữ ngoại hối và hàng nhập.'),
 ('5-1','Tiền tiết kiệm đi đâu','Ngân hàng nhận tiền gửi ngắn hạn, cho vay dài hạn, và điều gì xảy ra khi mọi người cùng rút.'),
 ('5-2','Vốn đệm ngân hàng','Đòn bẩy, ROE và vì sao ngân hàng cần vốn đệm theo chuẩn Basel.'),
 ('5-3','Quỹ tiền tệ','Quỹ thị trường tiền tệ, lời hứa 1 USD và cơn rút tiền năm 2008.'),
 ('5-4','Khủng hoảng 2008','Từ giá nhà Mỹ đến Lehman, thị trường liên ngân hàng đóng băng và thất nghiệp.'),
 ('6-1','Lãi lỗ quán cà phê','Báo cáo kết quả kinh doanh, chi phí cố định, điểm hòa vốn qua một quán cà phê.'),
 ('6-2','Bảng cân đối','Tài sản bằng nợ cộng vốn chủ, tỷ lệ nợ/vốn và thanh toán hiện hành.'),
 ('6-3','Có lãi vẫn phá sản','Lợi nhuận khác tiền mặt: vốn lưu động và chu kỳ chuyển đổi tiền.'),
 ('6-4','Lãi suất và doanh nghiệp','Ba công ty, ba cách vay nợ, ai khổ nhất khi lãi suất tăng.'),
 ('7-1','Giá cổ phiếu','Giá trị đến từ lợi nhuận tương lai, lãi suất và tâm lý đám đông.'),
 ('7-2','Giá trái phiếu','Lãi suất tăng thì trái phiếu giảm giá, kỳ hạn và thời lượng.'),
 ('7-3','Vàng và bạc','Nỗi sợ, lãi suất thực và NHTW kéo giá vàng thế nào.'),
 ('7-4','Đường cong lợi suất','Lợi suất 2 năm và 10 năm, đảo ngược và tín hiệu suy thoái.'),
 ('7-5','Đa dạng hóa','Rủi ro riêng, rủi ro chung và vì sao không dồn hết vào một mã.')
]
scripts='''<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js" integrity="sha384-vV17nr/rMaJqmeZkFUzXLpHdQ+ME5QHKdydaqqN+3Ga39RJlNrTatJxHwGV4ml2C" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js" integrity="sha384-I0DMsfimAPIqWT8lF+oA997gRgdUi3jhidoTq3fN0zmn35smXZukD01FLnsPRU9i" crossorigin="anonymous"></script>'''
import time
VER=time.strftime('%Y%m%d%H%M')
import glob
GS='\n'.join(f'<script src="../assets/{os.path.basename(g)}?v={VER}"></script>' for g in sorted(glob.glob('assets/guides[0-9]*.js')))
import os
for f,t,d in L:
    html=f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} · Dòng tiền vận hành thế nào</title>
<meta name="description" content="{d}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/engine.css?v={VER}">
</head>
<body>
<p style="padding:24px">Đang tải bài học…</p>
{scripts}
<script src="../assets/charts.js?v={VER}"></script>
<script src="../assets/engine.js?v={VER}"></script>
<script src="../assets/guides.js?v={VER}"></script>
{GS}
<script src="../assets/lessons/{f}.js?v={VER}"></script>
</body>
</html>
'''
    import os
    if os.path.exists(f'assets/lessons/{f}.js'): open(f'bai/{f}.html','w').write(html)
