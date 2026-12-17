{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const sh=S.sh+(S.supply?5:0);
  const ad=S.anchor?S.ad*0.3:S.ad;
  const uT=clamp(4.5-0.5*S.gap+0.25*sh,1.5,14);
  const piT=clamp(S.pe+0.6*S.gap+sh,-3,30);
  return {sh,ad,uT,piT};
}
Engine.run({
 id:'2.3',
 title:'Thất nghiệp và lạm phát có kéo co nhau?',
 nodes:{
  cb:{x:0,z:-11,h:5.6,name:'Ngân hàng trung ương',short:'NHTW',kind:'fed',s:[480,70]},
  firm:{x:-12,z:-2,h:6,name:'Doanh nghiệp tuyển người',short:'Doanh nghiệp',kind:'factory',s:[150,290]},
  job:{x:0,z:1,h:5,name:'Thị trường lao động',short:'Việc làm',kind:'school',s:[480,300],gauge:[2.6,0],gaugeColor:0x2a8c82},
  price:{x:12,z:-2,h:5,name:'Giá cả',kind:'port',s:[810,290]},
  mind:{x:-6,z:12,h:5.4,name:'Kỳ vọng lạm phát',short:'Kỳ vọng',kind:'office',s:[300,530]},
  home:{x:6,z:12,h:5,name:'Hộ gia đình',kind:'house',s:[660,530]}
 },
 edges:[
  {id:'cf',a:'cb',b:'firm',m2:[300,150],m3:[-7,-7],l:'Lãi suất, tín dụng',t:'NHTW → Doanh nghiệp: cầu',d:'NHTW hạ lãi suất thì cầu tăng, doanh nghiệp bán được nhiều, cần tuyển thêm. Nâng lãi suất thì ngược lại.'},
  {id:'fj',a:'firm',b:'job',m2:[310,300],m3:[-6,0],l:'Tuyển người',t:'Doanh nghiệp → Việc làm',d:'Cầu nóng thì gần như ai muốn làm cũng có việc, thất nghiệp xuống thấp.'},
  {id:'jp',a:'job',b:'price',m2:[650,300],m3:[6,0],l:'Lương lên, giá lên',t:'Việc làm → Giá cả',d:'Khi khó tuyển, doanh nghiệp phải trả lương cao hơn và chuyển phần chi phí đó vào giá bán.'},
  {id:'pm',a:'price',b:'mind',m2:[560,430],m3:[2,6],l:'Người ta nhớ giá',t:'Giá cả → Kỳ vọng',d:'Giá tăng lâu ngày thì mọi người bắt đầu tin năm sau giá còn tăng tiếp, và đòi lương theo niềm tin đó.'},
  {id:'mp',a:'mind',b:'price',m2:[420,470],m3:[-2,9],l:'Đòi lương theo kỳ vọng',t:'Kỳ vọng → Giá cả',d:'Kỳ vọng cao kéo toàn bộ đường cong Phillips lên: cùng mức thất nghiệp nhưng lạm phát cao hơn.'},
  {id:'ph',a:'price',b:'home',m2:[760,430],m3:[9,6],l:'Sức mua',t:'Giá cả → Hộ gia đình',d:'Lạm phát cao làm thu nhập thực của hộ gia đình mỏng đi.'}
 ],
 main:{k:'gap',label:'Độ nóng của cầu (âm = nguội, dương = nóng)',min:-5,max:5,step:0.5,presets:[-3,0,2,4],fmt:v=>(v>0?'+':'')+nf(v,1),
  show:S=>(S.gap>0?'+':'')+nf(S.gap,1),set:(S,v)=>{S.gap=v},note:S=>S.gap<-1?'cầu yếu':S.gap>1?'cầu nóng':'cân bằng'},
 sliders:[{k:'ad',label:'Tốc độ kỳ vọng đuổi theo giá (mỗi tháng)',min:0,max:0.3,step:0.01,fmt:v=>pct(v*100,0)},{k:'sh',label:'Cú sốc cung: giá dầu, mất mùa (điểm %)',min:0,max:6,step:0.5,fmt:v=>'+'+nf(v,1)}],
 fresh:()=>({gap:0,ad:0.08,sh:0,u:4.5,pi:2,pe:2,hist:[],supply:false,anchor:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {cf:k(0.4+S.gap/8),fj:k(0.4+S.gap/8),jp:k(0.2+S.pi/12),pm:k(c.ad*4),mp:k(S.pe/10),ph:k(0.2+S.pi/12)}},
 step(S,c){
  S.u+=(c.uT-S.u)*0.15;S.pi+=(c.piT-S.pi)*0.25;
  S.pe+=c.ad*(S.pi-S.pe);if(S.anchor)S.pe+=0.15*(2-S.pe);
  if(S.u<3&&S.pi>5)S.t1=true;
  if(S.u>6&&S.pi>6)S.t2=true;
  if(S.pe>4)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'supply',label:'Cú sốc cung lớn (kiểu giá dầu 1973, 2022)'}],
 fuses:[{act:'anchor',label:'NHTW giữ uy tín: kỳ vọng neo ở 2%'}],
 flIntro:'Năm 1958 nhà kinh tế A.W. Phillips thấy ở Anh: năm nào thất nghiệp thấp thì lương tăng nhanh. Kéo cầu nóng lên, thất nghiệp giảm nhưng giá tăng. Nhưng nếu mọi người bắt đầu tin giá sẽ còn tăng, cả đường cong dịch lên. Mỗi bước là một tháng.',
 overview:`<p><b>Đường cong Phillips</b> nói rằng trong ngắn hạn có sự đánh đổi: muốn ít người thất nghiệp hơn thì phải chịu giá tăng nhanh hơn.</p>
  <p>Thập niên 1970 ở Mỹ phá vỡ quy luật đó: giá dầu tăng vọt làm cả thất nghiệp và lạm phát cùng cao, gọi là <b>lạm phát đình trệ</b>. Bài học là kỳ vọng của người dân quan trọng: khi họ tin lạm phát sẽ cao, đường cong dịch lên.</p>
  <p>Năm 2022 Mỹ có thất nghiệp 3,6% mà lạm phát 8%. Năm 2023–2024 lạm phát giảm về khoảng 3% mà thất nghiệp chỉ nhích lên 4%, một phần vì kỳ vọng vẫn neo quanh 2%.</p>`,
 tasks:['Đẩy thất nghiệp xuống dưới 3% và lạm phát lên trên 5%.','Tạo lạm phát đình trệ: thất nghiệp trên 6% và lạm phát trên 6% cùng lúc.','Để kỳ vọng lạm phát vượt 4%: đường cong đã dịch lên.'],
 story(S,c){
  if(S.u>6&&S.pi>6)return `<b>Lạm phát đình trệ.</b> Thất nghiệp ${pct(S.u,1)}, lạm phát ${pct(S.pi,1)}. NHTW kẹt: hạ lãi suất để cứu việc làm thì giá càng lên, nâng lãi suất thì càng mất việc.`;
  if(S.pe>4)return `<b>Kỳ vọng đã trôi.</b> Mọi người tin giá năm sau tăng ${pct(S.pe,1)}. Dù cầu bình thường, lạm phát vẫn bám quanh mức đó. Bật "neo kỳ vọng" để kéo về.`;
  if(S.gap>1)return `<b>Cầu nóng.</b> Thất nghiệp ${pct(S.u,1)}, khó tuyển người, lương và giá tăng ${pct(S.pi,1)}.`;
  if(S.gap<-1)return `<b>Cầu nguội.</b> Thất nghiệp ${pct(S.u,1)}, giá chỉ tăng ${pct(S.pi,1)}.`;
  return `<b>Gần cân bằng.</b> Thất nghiệp ${pct(S.u,1)}, lạm phát ${pct(S.pi,1)}, kỳ vọng ${pct(S.pe,1)}.`;
 },
 labels:(S,c)=>({cb:S.anchor?'Đang neo kỳ vọng':'Độ nóng '+nf(S.gap,1),firm:S.gap>0?'Tuyển thêm':'Cắt giảm',job:'Thất nghiệp '+pct(S.u,1),price:'Lạm phát '+pct(S.pi,1),mind:'Kỳ vọng '+pct(S.pe,1),home:'Thu nhập thực '+pct(3-S.pi*0.4,1)}),
 bad:(S,c)=>({job:S.u>6,price:S.pi>6,mind:S.pe>4}),
 vis:(S,c)=>({cb:{dial:clamp(0.5-S.gap/10,0,1)},firm:{smoke:clamp(0.4+S.gap/8,0.05,1)},job:{fill:clamp(1-S.u/12,0.05,1),fillBad:S.u>6},price:{cont:clamp(S.pi/10,0.05,1)},home:{piggy:clamp(0.6-S.pi/20,0.1,0.9)},mind:{}}),
 chartRange:[0,12],
 series:[{lab:'Thất nghiệp',col:'#2a8c82',fn:S=>S.u},{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi},{lab:'Kỳ vọng lạm phát',col:'#e2a72e',fn:S=>S.pe}],
 tickers:(S,c)=>[['Thất nghiệp %',S.u,1],['Lạm phát %',S.pi,1],['Kỳ vọng %',S.pe,1]],
 blocks(S,c){return {
  cb:'<p>NHTW điều chỉnh độ nóng của cầu bằng lãi suất. Thanh trượt chính chính là việc đó.</p>'+brow('Độ nóng của cầu',50+S.gap*10,nf(S.gap,1),S.gap>2?'r':'t',100),
  job:brow('Thất nghiệp',S.u*7,pct(S.u,1),S.u>6?'r':'t',100)+brow('Mức tự nhiên',4.5*7,'4,5%','g',100),
  price:brow('Lạm phát',S.pi*7,pct(S.pi,1),S.pi>6?'r':'t',100)+brow('Sốc cung',c.sh*10,'+'+nf(c.sh,1),'r',100),
  mind:'<p>Kỳ vọng là con số khó thấy nhất nhưng quyết định nhiều nhất: nó là "điểm xuất phát" của mọi cuộc đàm phán lương và giá.</p>'+brow('Kỳ vọng',S.pe*7,pct(S.pe,1),S.pe>4?'r':'t',100),
  firm:brow('Tuyển dụng',50+S.gap*10,S.gap>0?'tăng':'giảm','t',100),
  home:brow('Lạm phát ăn mòn',S.pi*7,pct(S.pi,1),'r',100)}},
 maths(S,c){return `
  <h3>Đường cong Phillips có kỳ vọng</h3><div class="eq">lạm phát = kỳ vọng + 0,6 × độ nóng + sốc cung = ${nf(S.pe,1)} + 0,6 × ${nf(S.gap,1)} + ${nf(c.sh,1)} → ${pct(c.piT,1)}</div>
  <h3>Thất nghiệp (định luật Okun, rút gọn)</h3><div class="eq">thất nghiệp = 4,5 − 0,5 × độ nóng + 0,25 × sốc cung = ${pct(c.uT,1)}</div>
  <h3>Kỳ vọng đuổi theo</h3><div class="eq">kỳ vọng mới = kỳ vọng + ${nf(c.ad,2)} × (lạm phát − kỳ vọng)${S.anchor?' + 0,15 × (2 − kỳ vọng)':''}</div>
  ${plot(u=>S.pe+0.6*((4.5+0.25*c.sh-u)/0.5)+c.sh,1.5,10,S.u,x=>pct(x,0),v=>pct(v,1),'Lạm phát theo thất nghiệp với kỳ vọng hiện tại')}`}
});
}
