{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const T0=2.3,IMP=3300; // thuế quan thực tế 1/2025 (%), nhập khẩu Mỹ khoảng 3.300 tỷ USD/năm
const imp=(t,el=1.6)=>100*Math.pow(1+t*0.85/100,-el);
function core(S){
  const t=S.t,vol=imp(t,S.el),rev=t/100*IMP*vol/100*0.9;
  const fx=clamp(S.fxs/100+(S.deal?0.1:0),0,0.9);               // phần nhà xuất khẩu nước ngoài tự gánh
  const plT=0.1*Math.max(0,t-T0)*(1-fx);    // mức giá tiêu dùng tăng thêm (%) khi đã truyền hết
  const job=100+0.25*(t-T0)*0.4-0.3*(t-T0)*0.45-(S.retal?0.45*(t-T0)*S.rs/100:0);
  return {vol,rev,fx,plT,hh:S.pl*1350,job:clamp(job,70,115),farm:S.retal?clamp(100-3.2*(t-T0)*S.rs/100,20,100):100};
}
Engine.run({
 id:'8.1',
 title:'Thuế quan: ai thực sự trả tiền?',
 nodes:{
  fx:{x:-13,z:-10,h:5.2,name:'Nhà xuất khẩu nước ngoài',short:'Nước ngoài',kind:'globe',s:[140,70]},
  port:{x:0,z:-10,h:4.6,name:'Nhà nhập khẩu Mỹ',short:'Nhà nhập khẩu',kind:'port',s:[480,70]},
  tre:{x:13,z:-10,h:6.4,name:'Kho bạc (Hải quan thu)',short:'Kho bạc',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0x3d6fb6,s:[820,70]},
  hh:{x:-12,z:9,h:5,name:'Người tiêu dùng Mỹ',short:'Người tiêu dùng',kind:'house',s:[150,500]},
  firm:{x:0,z:2,h:6,name:'Nhà sản xuất Mỹ',short:'Sản xuất Mỹ',kind:'factory',s:[480,300]},
  court:{x:12,z:9,h:7.6,name:'Tòa án Tối cao',short:'Tòa án',kind:'capitol',s:[820,500]}
 },
 edges:[
  {id:'fp',a:'fx',b:'port',m2:[310,40],m3:[-6.5,-13],l:'Hàng nhập',t:'Nước ngoài → Nhà nhập khẩu: hàng hóa',d:'Hàng vào Mỹ qua công ty nhập khẩu. Thuế càng cao, lượng hàng nhập càng giảm.'},
  {id:'pt',a:'port',b:'tre',m2:[650,40],m3:[6.5,-13],l:'Nộp thuế quan',t:'Nhà nhập khẩu → Kho bạc: tiền thuế quan',d:'Thuế quan do công ty nhập khẩu Mỹ nộp cho Hải quan Mỹ khi hàng qua cửa khẩu, không phải nước ngoài nộp.'},
  {id:'ph',a:'port',b:'hh',m2:[300,250],m3:[-7,-3],l:'Đẩy giá bán',t:'Nhà nhập khẩu → Người tiêu dùng: tăng giá',d:'Nhà nhập khẩu gánh một phần lúc đầu rồi dần chuyển vào giá bán lẻ.'},
  {id:'pf',a:'port',b:'firm',m2:[480,185],m3:[0,-4],l:'Linh kiện đắt hơn',t:'Nhà nhập khẩu → Sản xuất Mỹ: đầu vào đắt hơn',d:'Khoảng một nửa hàng Mỹ nhập là nguyên liệu và linh kiện. Thuế lên thép, nhôm làm nhà máy Mỹ dùng thép cũng chịu giá cao.'},
  {id:'hf',a:'hh',b:'firm',m2:[300,420],m3:[-6,6],l:'Mua hàng nội',t:'Người tiêu dùng → Sản xuất Mỹ: chuyển sang hàng nội',d:'Hàng ngoại đắt lên thì một phần nhu cầu chuyển sang hàng làm ở Mỹ. Đây là phần bảo hộ mà thuế quan nhắm tới.'},
  {id:'rt',a:'fx',b:'firm',m2:[300,150],m3:[-7,-5],l:'Trả đũa',red:1,t:'Nước ngoài → Sản xuất Mỹ: thuế trả đũa',d:'Đối tác đánh thuế lại lên hàng Mỹ, thường nhắm nông sản như đậu nành. Năm 2018 Trung Quốc gần như ngừng mua đậu nành Mỹ.'},
  {id:'ft',a:'tre',b:'firm',m2:[650,190],m3:[7,-4],l:'Trợ cấp nông dân',t:'Kho bạc → Nông dân, nhà máy: hỗ trợ',d:'Năm 2018–2019 chính phủ chi hơn 20 tỷ USD hỗ trợ nông dân bị trả đũa, lấy từ ngân sách chung.'},
  {id:'ct',a:'tre',b:'port',m2:[650,120],m3:[6.5,-6.5],l:'Hoàn thuế',red:1,t:'Kho bạc → Nhà nhập khẩu: hoàn thuế',d:'Khi tòa án tuyên một loại thuế quan là trái luật, tiền đã thu phải hoàn lại cho nhà nhập khẩu, cộng lãi.'}
 ],
 main:{k:'t',label:'Thuế quan bình quân thực tế',min:0,max:40,step:0.5,presets:[2.3,3,7,17,30],fmt:v=>pct(v,v%1?1:0),
  show:S=>pct(S.t,1),set:(S,v)=>{S.t=v},note:S=>S.t<3?'mức trước 2025':S.t<8?'cao nhất từ thập niên 1940':S.t<20?'rất cao':'chiến tranh thương mại toàn diện'},
 fresh:()=>({fxs:15,spd:7,el:1.6,rs:50,t:2.3,pl:0,pass:0,retal:false,deal:false,aid:false,scotus:false,refund:0,revCum:0,hi:0,jobLow:false,refSeen:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {fp:k(c.vol/110),pt:k(c.rev/900),ph:k(S.pass*S.t/25),pf:k(S.t/25*0.8),hf:k(0.2+S.t/40),rt:S.retal?k(0.3+S.t/40):0,ft:S.aid&&S.retal?0.7:0,ct:S.refund>0?0.9:0}},
 step(S,c){
  S.pl+=(c.plT-S.pl)/S.spd;                 // giá bán lẻ điều chỉnh dần trong khoảng nửa năm
  S.pass=c.plT>0.01?clamp(S.pl/c.plT,0,1):0;
  if(S.refund>0){S.refund=Math.max(0,S.refund-25)}else S.revCum+=c.rev/12;
  if(S.t>=17&&S.pass>0.6)S.hi++;
  if(S.retal&&S.t>=10&&c.job<100)S.jobLow=true;
  if(S.refund>0)S.refSeen=true;
 },
 check(S){if(S.hi>=3)S.tasks[0]=1;if(S.jobLow)S.tasks[1]=1;if(S.refSeen)S.tasks[2]=1},
 actions:{
  scotus:S=>{if(S.scotus)return;S.scotus=true;S.refund=Math.round(S.revCum*0.55);S.revCum=0;S.t=Math.max(T0,+(S.t*0.45).toFixed(1));S.play=true},
  retal:S=>{S.retal=!S.retal;S.play=true}
 },
 sliders:[{k:'fxs',label:'Phần nước ngoài tự gánh (hạ giá bán)',min:0,max:60,step:5,fmt:v=>v+'%'},{k:'spd',label:'Thời gian đẩy thuế vào giá bán lẻ',min:1,max:18,step:1,fmt:v=>v+' tháng'},{k:'el',label:'Độ nhạy của lượng hàng nhập với giá',min:0.5,max:3,step:0.1,fmt:v=>nf(v,1)},{k:'rs',label:'Mức trả đũa của đối tác',min:0,max:100,step:10,fmt:v=>v+'%'}],
 breaks:[{act:'retal',label:'Đối tác đánh thuế trả đũa'},{act:'scotus',label:'Tòa án hủy thuế dựa trên IEEPA (2/2026)'}],
 fuses:[{act:'deal',label:'Thỏa thuận: nước ngoài giảm giá bán'},{act:'aid',label:'Ngân sách trợ cấp nông dân'}],
 flIntro:'Thuế quan là thuế đánh lên hàng nhập, do <b>công ty nhập khẩu Mỹ</b> nộp cho Hải quan. Câu hỏi thật là ai gánh nó sau cùng: nhà xuất khẩu nước ngoài (giảm giá bán), nhà nhập khẩu (bớt lãi), hay người tiêu dùng (trả giá cao hơn). Bồn cạnh Kho bạc là tiền thuế quan thu về.',
 overview:`<p>Ông Trump gọi thuế quan là công cụ ưa thích: vừa thu tiền cho ngân sách, vừa ép đối tác đàm phán, vừa kéo nhà máy về Mỹ. Nhiệm kỳ 1 (2018–2019) nhắm chủ yếu vào thép, nhôm và hàng Trung Quốc. Nhiệm kỳ 2 (từ 2025) áp thuế lên gần như mọi đối tác, đẩy mức thuế thực tế từ 2,3% đầu năm 2025 lên mức cao nhất từ thập niên 1940.</p>
  <p>Kéo thanh trượt để đổi mức thuế. Xem ba thứ: tiền vào Kho bạc, giá hàng tới tay người dân, và việc làm ở nhà máy Mỹ khi đối tác trả đũa.</p>`,
 tasks:['Đẩy thuế quan lên từ 17% (mức ước tính đỉnh năm 2025) và chờ đến khi hơn 60% đã chuyển vào giá bán lẻ.','Bật trả đũa với thuế quan từ 10% trở lên. Xem việc làm sản xuất Mỹ tụt dưới mức ban đầu dù được bảo hộ.','Để tòa án hủy thuế. Xem tiền hoàn thuế chảy ngược từ Kho bạc về nhà nhập khẩu.'],
 story(S,c){
  if(S.refund>0)return `<b>Tiền chảy ngược.</b> Tòa án tuyên thuế IEEPA trái luật, Kho bạc phải hoàn khoảng ${nf(S.refund,0)} tỷ USD còn lại cho nhà nhập khẩu. Người tiêu dùng đã trả giá cao thì không được hoàn.`;
  if(S.retal&&c.job<100)return `<b>Bảo hộ mà mất việc.</b> Ngành được che chắn có thêm đơn hàng, nhưng linh kiện đắt hơn và hàng xuất khẩu bị đánh thuế lại. Chỉ số việc làm sản xuất ${nf(c.job,1)}, nông sản xuất khẩu ${nf(c.farm,0)}.`;
  if(S.t>=10&&S.pass<0.5)return `<b>Nhà nhập khẩu đang gánh.</b> Mới ${nf(S.pass*100,0)}% thuế đi vào giá bán. Họ không gánh mãi: sau vài tháng giá kệ hàng sẽ theo lên.`;
  if(S.t>T0+0.5)return `<b>Thuế ${pct(S.t,1)}.</b> Kho bạc thu khoảng ${nf(c.rev,0)} tỷ USD/năm. Giá tiêu dùng cao hơn ${pct(S.pl,2)}, tương đương khoảng ${nf(c.hh,0)} USD mỗi hộ mỗi năm. Nước ngoài chỉ gánh khoảng ${nf(c.fx*100,0)}%.`;
  return `<b>Mức trước 2025.</b> Thuế quan bình quân thực tế khoảng ${pct(S.t,1)}, Kho bạc thu khoảng ${nf(c.rev,0)} tỷ USD/năm. Thử kéo lên mức của năm 2025.`;
 },
 labels:(S,c)=>({fx:'Gánh '+nf(c.fx*100,0)+'%',port:'Hàng nhập '+nf(c.vol,0),tre:nf(c.rev,0)+' tỷ/năm',hh:'+'+nf(c.hh,0)+' USD/hộ',firm:'Việc làm '+nf(c.job,0),court:S.scotus?'Đã phán quyết':'Chờ xét'}),
 bad:(S,c)=>({hh:S.pl>1,firm:c.job<98,tre:S.refund>0}),
 vis:(S,c)=>({tre:{fill:clamp(c.rev/700,0,1),fillBad:S.refund>0},port:{pile:c.vol/120},firm:{smoke:c.job/110},hh:{piggy:clamp(0.6-S.pl/4,0.1,0.6)}}),
 chartRange:[0,40],
 series:[{lab:'Thuế quan %',col:'#1e2235',fn:S=>S.t},{lab:'Giá tăng thêm ×10',col:'#c8371e',fn:S=>S.pl*10},{lab:'Thu thuế (×10 tỷ/năm)',col:'#2a8c82',fn:(S)=>core(S).rev/10*0.4},{lab:'Đã vào giá %÷3',col:'#e2a72e',fn:S=>S.pass*100/3}],
 tickers:(S,c)=>[['Thuế quan',S.t,1],['Giá tăng',S.pl,2],['USD/hộ',c.hh,0],['Việc làm SX',c.job,0]],
 blocks(S,c){return {
  fx:'<p>Nhà xuất khẩu nước ngoài chỉ gánh khi họ hạ giá bán để giữ khách. Nghiên cứu về đợt thuế 2018–2019 (Amiti, Redding, Weinstein; Fajgelbaum và cộng sự) thấy giá nhập khẩu chưa thuế gần như không giảm: phía Mỹ gánh gần hết.</p>'+brow('Phần nước ngoài gánh',c.fx*100,nf(c.fx*100,0)+'%','g',100),
  port:brow('Lượng hàng nhập',c.vol,nf(c.vol,0),'t',110)+brow('Đã chuyển vào giá',S.pass*100,nf(S.pass*100,0)+'%','r',100)+'<p class="note">Người nộp thuế quan là công ty nhập khẩu Mỹ, không phải chính phủ nước ngoài.</p>',
  tre:brow('Thu thuế quan',c.rev,nf(c.rev,0)+' tỷ/năm','g',900)+brow('Còn phải hoàn',S.refund,nf(S.refund,0)+' tỷ','r',300)+'<p class="note">Tài khóa 2026, thu thuế quan giảm 11% so với 2025 vì phải hoàn khoảng 130 tỷ USD thuế IEEPA (theo CBO, American Action Forum tổng hợp).</p>',
  hh:brow('Giá tiêu dùng tăng thêm',S.pl*20,pct(S.pl,2),'r',60)+brow('Chi phí mỗi hộ',c.hh,nf(c.hh,0)+' USD','r',4000)+'<p class="note">Quy đổi theo cách của Yale Budget Lab: 1% giá tăng ≈ 1.350 USD mỗi hộ mỗi năm.</p>',
  firm:brow('Việc làm sản xuất',c.job,nf(c.job,1),c.job<100?'r':'t',115)+brow('Nông sản xuất khẩu',c.farm,nf(c.farm,0),c.farm<90?'r':'t',100),
  court:'<p>Ngày 20/2/2026, Tòa án Tối cao (6–3) phán rằng luật khẩn cấp IEEPA không cho Tổng thống quyền đặt thuế quan. Thuế dựa trên các luật khác (Mục 232 về an ninh, Mục 301 về thương mại không công bằng) vẫn giữ.</p>'}},
 maths(S,c){return `
  <h3>Ai gánh bao nhiêu</h3><p>Mỗi 1 USD thuế chia làm hai phần: nước ngoài hạ giá (tỷ lệ f) và phía Mỹ trả thêm (1 − f).</p>
  <div class="eq">Giá tiêu dùng tăng ≈ 0,1 × (thuế − ${T0}) × (1 − f) = 0,1 × ${nf(S.t-T0,1)} × ${nf(1-c.fx,2)} = <b>${pct(c.plT,2)}</b> khi đã truyền hết</div>
  <p>Hệ số 0,1 vì hàng nhập chiếm khoảng một phần mười chi tiêu cuối cùng (tính cả linh kiện trong hàng làm tại Mỹ).</p>
  <h3>Thu thuế không tăng thẳng theo thuế suất</h3>
  <div class="eq">Thu = thuế × nhập khẩu × (lượng còn lại) = ${nf(S.t/100,3)} × ${IMP} × ${nf(c.vol/100,2)} × 0,9 ≈ <b>${nf(c.rev,0)} tỷ USD/năm</b></div>
  ${plot(t=>t/100*IMP*imp(t,S.el)/100*0.9,0,60,S.t,x=>pct(x,0),v=>nf(v,0),'Thu thuế quan theo thuế suất')}
  <p>Thuế càng cao thì hàng nhập càng ít, nên đường thu cong xuống. Thuế cấm vận thu về 0.</p>`}
});
}
