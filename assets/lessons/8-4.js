{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const dep=Math.max(0,100-S.d)/100;                     // mức USD đã giảm (0..)
  const flee=(S.sell?S.flx:0)+(S.fee?0.8:0)-(S.anchor?0.6:0);
  const demand=clamp(100-25*Math.max(0,flee)-30*dep*(S.anchor?0.3:1),30,110); // cầu của nước ngoài với trái phiếu Mỹ
  const yT=4.3+0.03*(S.fsh/30)*(100-demand)+(S.fee?0.3:0)+(S.anchor?-0.15:0);
  const goldT=100*(1+1.6*dep+0.2*Math.max(0,flee)+(S.anchor?0:0.08));
  const piFx=0.08*Math.max(0,100-S.d);                    // phần lạm phát thêm do hàng nhập đắt lên (điểm %)
  return {dep,flee,demand,yT,goldT,piFx};
}
const MON=['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
Engine.run({
 id:'8.4',
 title:'Vì sao Nhà Trắng muốn USD yếu hơn?',
 monthLabel:S=>`Tháng ${S.m}`,
 nodes:{
  wh:{x:-13,z:-10,h:7.6,name:'Nhà Trắng',kind:'capitol',s:[140,70]},
  fx:{x:0,z:-10,h:5.2,name:'Thị trường ngoại hối',short:'Ngoại hối',kind:'globe',s:[480,70]},
  gold:{x:13,z:-10,h:3.6,name:'Vàng',kind:'gold',s:[820,70]},
  firm:{x:-12,z:9,h:6,name:'Nhà xuất khẩu Mỹ',short:'Xuất khẩu Mỹ',kind:'factory',s:[150,510]},
  bond:{x:0,z:1,h:3.4,name:'Trái phiếu Kho bạc',short:'Trái phiếu',kind:'bonds',s:[480,290]},
  inv:{x:12,z:9,h:7,name:'Nhà đầu tư nước ngoài',short:'Vốn ngoại',kind:'office',s:[810,510]}
 },
 edges:[
  {id:'wx',a:'wh',b:'fx',m2:[310,40],m3:[-6.5,-13],l:'Muốn USD yếu',t:'Nhà Trắng → Ngoại hối: tín hiệu USD yếu',d:'Nhà Trắng cho rằng USD quá mạnh làm hàng Mỹ đắt và thâm hụt thương mại lớn. Muốn USD yếu thì cần thuế quan, ép đối tác, hoặc lãi thấp.'},
  {id:'xf',a:'fx',b:'firm',m2:[300,280],m3:[-6,-3],l:'Hàng Mỹ rẻ hơn',t:'Ngoại hối → Xuất khẩu Mỹ: sức cạnh tranh',d:'USD yếu thì hàng Mỹ rẻ hơn với người nước ngoài. Đơn hàng tăng dần, mất khoảng một năm.'},
  {id:'fi',a:'firm',b:'inv',m2:[480,560],m3:[0,13],l:'Bán ra nước ngoài',t:'Xuất khẩu Mỹ → Nước ngoài: hàng hóa',d:'Xuất khẩu tăng, nhập khẩu giảm thì thâm hụt thương mại thu hẹp.'},
  {id:'ib',a:'inv',b:'bond',m2:[660,420],m3:[6.5,6],l:'Mua trái phiếu Mỹ',t:'Nước ngoài → Trái phiếu: mua nợ Mỹ',d:'Nước ngoài giữ khoảng 9.000 tỷ USD trái phiếu Kho bạc. Đô la họ kiếm được từ bán hàng cho Mỹ quay về đây. Thâm hụt thương mại và dòng vốn này là hai mặt của một đồng xu.'},
  {id:'bx',a:'bond',b:'fx',m2:[480,185],m3:[0,-4.5],l:'Cầu đô la',t:'Trái phiếu → Ngoại hối: cầu USD',d:'Muốn mua tài sản Mỹ thì phải mua USD. Dòng vốn vào đỡ giá USD.'},
  {id:'ig',a:'inv',b:'gold',m2:[830,290],m3:[13,0],l:'Chạy sang vàng',red:1,t:'Nước ngoài → Vàng: tìm chỗ trú ẩn khác',d:'Khi lo về USD hay ngân sách Mỹ, các ngân hàng trung ương và nhà đầu tư mua vàng thay trái phiếu.'},
  {id:'is',a:'inv',b:'fx',m2:[660,200],m3:[7,-3],l:'Bán tài sản Mỹ',red:1,t:'Nước ngoài → Ngoại hối: bán USD',d:'Tháng 4/2025 có lúc cổ phiếu, trái phiếu và USD Mỹ cùng giảm: điều hiếm thấy, được gọi là "bán nước Mỹ".'}
 ],
 main:{k:'tg',label:'USD mục tiêu (chỉ số, 100 = đầu 2025)',min:70,max:110,step:1,presets:[80,90,100,105],fmt:v=>nf(v,0),
  show:S=>nf(S.d,1),set:(S,v)=>{S.tg=v},note:S=>S.tg<85?'giảm rất sâu':S.tg<95?'yếu đi':S.tg<=102?'giữ nguyên':'mạnh lên'},
 fresh:()=>({lagM:10,fsh:30,flx:1,tg:100,d:100,y:4.3,gold:100,tb:3.1,tbPeak:3.1,tbLow:3.1,pi:0,sell:false,fee:false,anchor:false,jSeen:false,both:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {wx:k((100-S.tg)/25+0.1),xf:k(0.3+c.dep*2.5),fi:k(0.4+c.dep*1.5),ib:k(c.demand/120),bx:k(c.demand/130),ig:c.flee>0||c.dep>0.1?k(0.3+c.dep*2+c.flee/3):0,is:S.sell?0.9:0}},
 step(S,c){
  const tgt=S.tg-(S.sell?8*S.flx:0)-(S.fee?4:0);
  const dPrev=S.d;S.d+=(tgt-S.d)/4;
  c=core(S);
  S.y+=(c.yT-S.y)/3;
  S.gold+=(c.goldT-S.gold)/5;
  // đường chữ J: giá nhập đắt lên ngay, khối lượng phản ứng chậm
  S.lag=(S.lag||0)+((100-S.d)-(S.lag||0))/S.lagM;
  S.tb=3.1+0.03*Math.max(0,(100-S.d)-S.lag)*1.4-0.045*S.lag;
  S.tbPeak=Math.max(S.tbPeak,S.tb);S.tbLow=Math.min(S.tbLow,S.tb);
  S.pi+=(c.piFx-S.pi)/6;
  if(S.tbPeak>3.2&&S.tb<3.0)S.jSeen=true;
  if(S.d<95&&S.y>4.8&&S.sell)S.both=true;
 },
 check(S){if(S.jSeen)S.tasks[0]=1;if(S.both)S.tasks[1]=1;if(S.gold>=140)S.tasks[2]=1},
 sliders:[{k:'lagM',label:'Độ trễ để xuất nhập khẩu phản ứng',min:3,max:24,step:1,fmt:v=>v+' tháng'},{k:'fsh',label:'Tỷ trọng nợ Mỹ do nước ngoài giữ',min:15,max:45,step:1,fmt:v=>v+'%'},{k:'flx',label:'Mức hoảng loạn khi bán tháo',min:0.2,max:2,step:0.1,fmt:v=>nf(v,1)+'×'}],
 breaks:[{act:'sell',label:'Bán tháo tài sản Mỹ (như 4/2025)'},{act:'fee',label:'Đánh phí lên lãi trái phiếu người nước ngoài giữ'}],
 fuses:[{act:'anchor',label:'Fed độc lập và ngân sách đáng tin'}],
 flIntro:'Đô la người nước ngoài kiếm được khi bán hàng cho Mỹ phần lớn quay lại mua tài sản Mỹ, nhất là trái phiếu Kho bạc. Đẩy USD yếu đi giúp xuất khẩu, nhưng cũng là bảo chủ nợ của mình rằng tài sản họ đang giữ sẽ mất giá. Mỗi bước là một tháng.',
 overview:`<p>Trong cả hai nhiệm kỳ, ông Trump nhiều lần nói USD quá mạnh làm hại nhà sản xuất Mỹ. Tháng 11/2024, Stephen Miran (sau làm Chủ tịch Hội đồng Cố vấn Kinh tế, rồi thống đốc Fed từ 9/2025) viết một bài phân tích dài về cách dùng thuế quan và đàm phán để làm USD yếu đi mà vẫn giữ vai trò tiền tệ dự trữ.</p>
  <p>Nửa đầu 2025, chỉ số USD giảm khoảng 10%, mạnh nhất cho nửa đầu năm kể từ 1973. Giá vàng lần đầu vượt 4.000 USD/ounce vào tháng 10/2025. Kéo thanh trượt để đặt mức USD mục tiêu và xem ai được, ai mất.</p>`,
 tasks:['Hạ USD xuống 85 và chờ: thâm hụt thương mại xấu đi trước (trên 3,2% GDP) rồi mới cải thiện (dưới 3,0%). Đó là đường chữ J.','Bật bán tháo tài sản Mỹ: USD dưới 95 và lợi suất 10 năm trên 4,8% cùng lúc.','Đẩy giá vàng tăng từ 40% trở lên.'],
 story(S,c){
  if(S.sell&&S.y>4.6&&S.d<98)return `<b>Bán nước Mỹ.</b> USD ${nf(S.d,1)} và lợi suất ${pct(S.y,2)} cùng đi ngược chiều bình thường: thường USD yếu thì lãi giảm. Đây là dấu hiệu nhà đầu tư lo về chính sách Mỹ chứ không chỉ về tăng trưởng.`;
  if(c.dep>0.05&&S.tb>3.1)return `<b>Đáy chữ J.</b> USD đã yếu đi ${nf(c.dep*100,0)}%, hàng nhập đắt lên ngay nhưng khối lượng chưa kịp đổi. Thâm hụt thương mại tạm thời xấu hơn: ${pct(S.tb,2)} GDP.`;
  if(c.dep>0.05&&S.tb<3.0)return `<b>Xuất khẩu hồi phục.</b> Thâm hụt thương mại thu hẹp còn ${pct(S.tb,2)} GDP. Cái giá: hàng nhập đắt, lạm phát thêm ${pct(S.pi,2)}, vàng ${nf(S.gold,0)}.`;
  if(S.d>102)return `<b>USD mạnh.</b> Hàng nhập rẻ, người tiêu dùng Mỹ lợi, nhà xuất khẩu Mỹ khó bán. Nước ngoài mua tài sản Mỹ nhiều.`;
  return `<b>USD ${nf(S.d,1)}.</b> Lợi suất 10 năm ${pct(S.y,2)}, thâm hụt thương mại ${pct(S.tb,2)} GDP, vàng ${nf(S.gold,0)} (100 = đầu 2025 trong mô hình).`;
 },
 labels:(S,c)=>({wh:'Mục tiêu '+nf(S.tg,0),fx:'USD '+nf(S.d,1),gold:'Vàng '+nf(S.gold,0),firm:'Thâm hụt TM '+pct(S.tb,1),bond:'Lợi suất '+pct(S.y,2),inv:'Cầu '+nf(c.demand,0)}),
 bad:(S,c)=>({bond:S.y>4.8,inv:c.demand<80,fx:S.d<85}),
 vis:(S,c)=>({fx:{pile:S.d/100},gold:{pile:clamp(S.gold/150,0.3,1.6)},bond:{pile:clamp(c.demand/100,0.3,1.2)},firm:{smoke:clamp(0.4+c.dep*2,0.2,1)}}),
 chartRange:[0,160],
 series:[{lab:'USD',col:'#1e2235',fn:S=>S.d},{lab:'Vàng',col:'#e2a72e',fn:S=>S.gold},{lab:'Lợi suất ×20',col:'#3d6fb6',fn:S=>S.y*20},{lab:'Thâm hụt TM ×30',col:'#c8371e',fn:S=>S.tb*30}],
 tickers:(S,c)=>[['USD',S.d,1],['Vàng',S.gold,0],['Lợi suất',S.y,2],['TM % GDP',S.tb,2]],
 blocks(S,c){return {
  wh:'<p>Bộ Tài chính Mỹ chính thức vẫn nói ủng hộ "USD mạnh". Nhưng thuế quan, sức ép lên Fed và các phát biểu muốn USD yếu đều kéo theo hướng ngược lại.</p>',
  fx:brow('Chỉ số USD',S.d,nf(S.d,1),'k',120)+brow('Đã giảm',c.dep*100,nf(c.dep*100,1)+'%','r',40),
  gold:brow('Giá vàng (mô hình)',S.gold/2,nf(S.gold,0),'g',100)+'<p class="note">Vàng không trả lãi, nên hấp dẫn khi người ta mất niềm tin vào tiền giấy và nợ chính phủ. Các ngân hàng trung ương mua vàng mạnh từ 2022.</p>',
  firm:brow('Thâm hụt thương mại',S.tb*20,pct(S.tb,2)+' GDP','r',100)+brow('Lạm phát thêm',S.pi*30,pct(S.pi,2),'r',100)+'<p class="note">Năm 2024 Mỹ thâm hụt thương mại hàng hóa và dịch vụ khoảng 918 tỷ USD, cỡ 3,1% GDP.</p>',
  bond:brow('Lợi suất 10 năm',S.y*15,pct(S.y,2),'k',100),
  inv:brow('Cầu với trái phiếu Mỹ',c.demand,nf(c.demand,0),c.demand<80?'r':'t',110)+'<p class="note">Năm 2025, Hạ viện từng đưa vào dự luật thuế một điều khoản (Mục 899) cho phép đánh thuế cao hơn lên nhà đầu tư nước ngoài. Nó bị bỏ trước khi luật được ký.</p>'}},
 maths(S,c){return `
  <h3>Hai mặt của một đồng xu</h3><p>Theo cán cân thanh toán: thâm hụt tài khoản vãng lai ≈ dòng vốn ròng chảy vào. Mỹ mua hàng nhiều hơn bán thì nước ngoài phải cầm đô la, và họ đưa đô la đó vào tài sản Mỹ.</p>
  <div class="eq">Thâm hụt thương mại ${pct(S.tb,2)} GDP ≈ vốn ròng vào ${pct(S.tb,2)} GDP</div>
  <p>Muốn thâm hụt nhỏ lại thì dòng vốn vào cũng phải nhỏ lại. Đó là lý do USD yếu và lợi suất cao có thể đi cùng nhau.</p>
  <h3>Đường chữ J</h3><div class="eq">Thâm hụt ≈ 3,1 + giá nhập đắt lên ngay − khối lượng điều chỉnh chậm (mất khoảng 10 tháng)</div>
  ${plot(x=>3.1-0.045*x,0,30,100-S.d,v=>nf(v,0)+'%',v=>pct(v,1),'Thâm hụt dài hạn theo mức USD giảm')}`}
});
}
