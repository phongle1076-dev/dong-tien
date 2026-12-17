{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const bp=y=>{let p=0;for(let t=1;t<=10;t++)p+=3.5/Math.pow(1+y/100,t);return p+100/Math.pow(1+y/100,10)};
function core(S){
  const shockOn=S.shock&&!S.uturn;
  const iss=S.def+(shockOn?3:0);
  const cap=5+(S.fedBuy?5:0);
  const excess=Math.max(0,iss-cap);
  const yT=3.5+0.35*excess+(shockOn?1.2:0)+S.spiral-(S.fedBuy?0.6:0);
  return {shockOn,iss,cap,excess,yT,price:bp(S.y),cost:S.debt*S.ay/100};
}
Engine.run({
 id:'4.2',
  view:{zoom:1.13,tgt:[1.5,0,0]},
 title:'Chính phủ chi nhiều hơn thu thì lấy tiền ở đâu?',
 nodes:{
  tre:{x:0,z:-11,h:6.4,name:'Kho bạc',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0x3d6fb6,s:[480,70]},
  fed:{x:13,z:-11,h:6,name:'Ngân hàng trung ương',short:'NH trung ương',kind:'fed',s:[820,70]},
  bank:{x:-13,z:-11,h:5.2,name:'Ngân hàng',kind:'bank',s:[140,70]},
  bond:{x:0,z:0,h:3.4,name:'Thị trường trái phiếu',short:'Trái phiếu',kind:'bonds',s:[480,280]},
  hh:{x:-13,z:3,h:5,name:'Hộ gia đình, quỹ',kind:'house',s:[140,330]},
  fx:{x:13,z:3,h:5.2,name:'Nhà đầu tư nước ngoài',short:'Nước ngoài',kind:'globe',s:[820,330]},
  pen:{x:0,z:12,h:7,name:'Quỹ hưu trí',kind:'office',s:[480,510]}
 },
 edges:[
  {id:'hb',a:'hh',b:'bond',m2:[300,330],m3:[-6.5,3.5],l:'Mua trái phiếu',t:'Hộ gia đình, quỹ → Trái phiếu',d:'Người dân và quỹ đầu tư mua trái phiếu chính phủ vì an toàn và có lãi.'},
  {id:'kb',a:'bank',b:'bond',m2:[300,150],m3:[-7,-4],l:'Ngân hàng mua',t:'Ngân hàng → Trái phiếu',d:'Ngân hàng giữ trái phiếu chính phủ làm tài sản an toàn, dễ bán.'},
  {id:'xb',a:'fx',b:'bond',m2:[660,330],m3:[6.5,3.5],l:'Vốn ngoại',t:'Nước ngoài → Trái phiếu',d:'Nhà đầu tư nước ngoài mua khi tin vào đồng tiền và ngân sách. Mất niềm tin thì họ rút trước tiên.'},
  {id:'fb',a:'fed',b:'bond',m2:[660,150],m3:[7,-4],l:'Mua khẩn cấp',red:1,t:'Ngân hàng trung ương → Trái phiếu: mua khẩn cấp',d:'Ngân hàng trung ương tạo tiền mới để mua, đỡ giá trái phiếu. Nhanh, nhưng dùng lâu dễ gây lạm phát.'},
  {id:'bT',a:'bond',b:'tre',m2:[440,175],m3:[-1.5,-5.5],l:'Tiền bán trái phiếu',t:'Trái phiếu → Kho bạc: tiền vay được',d:'Kho bạc bán trái phiếu mới, nhận tiền mặt để bù phần chi vượt thu.'},
  {id:'Th',a:'tre',b:'hh',m2:[250,210],m3:[-6,-2],l:'Chi tiêu thâm hụt',t:'Kho bạc → Hộ gia đình: chi tiêu vượt thu',d:'Tiền vay được quay lại nền kinh tế qua lương, trợ cấp, hợp đồng.'},
  {id:'Ti',a:'tre',b:'fx',m2:[700,200],m3:[8,-7],l:'Trả lãi',t:'Kho bạc → Người giữ trái phiếu: trả lãi',d:'Nợ càng lớn, lợi suất càng cao thì phần ngân sách phải trả lãi càng phình.'},
  {id:'ps',a:'pen',b:'bond',m2:[420,400],m3:[-2.5,6],l:'Bán tháo',red:1,t:'Quỹ hưu trí → Trái phiếu: bán tháo',d:'Quỹ dùng đòn bẩy bị gọi ký quỹ khi giá giảm, phải bán trái phiếu, làm giá giảm tiếp: vòng xoáy.'}
 ],
 main:{k:'def',label:'Thâm hụt ngân sách (% GDP)',min:0,max:12,step:0.5,presets:[0,3,6,10],fmt:v=>v+'%',
  show:S=>pct(S.def,1),set:(S,v)=>{S.def=v},note:S=>S.def<2?'gần cân bằng':S.def<5?'vừa phải':S.def<8?'cao':'rất cao'},
 fresh:()=>({def:6,fedBuy:false,uturn:false,shock:false,ldi:false,y:3.85,ay:3,debt:100,spiral:0,peak:0,m8:0}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1),i=c.iss/12,flee=c.shockOn?0.35:1;return {hb:k(0.35*i*3),kb:k(0.2*i*3),xb:k(0.3*i*3*flee),fb:S.fedBuy?0.9:0,bT:k(i*1.3),Th:k(i*1.2),Ti:k(c.cost/5),ps:S.spiral>0.15?k(S.spiral/2):0}},
 step(S){
  const c=core(S);
  if(S.ldi&&c.shockOn&&!S.fedBuy)S.spiral=Math.min(4,S.spiral+0.4);else S.spiral*=0.5;
  S.y+=(core(S).yT-S.y)/2;S.ay+=(S.y-S.ay)/36;
  S.debt+=(c.iss-0.04*S.debt)/12;
  S.peak=Math.max(S.peak,S.y);
  S.m8=S.fedBuy&&S.def>=8?S.m8+1:0;
 },
 check(S,c){if(S.def>=10&&S.y>5)S.tasks[0]=1;if(S.m8>=3)S.tasks[1]=1;if(S.peak>7&&(S.fedBuy||S.uturn)&&S.y<S.peak-1.5)S.tasks[2]=1},
 breaks:[{act:'shock',label:'Cắt thuế lớn không nguồn bù (Anh 2022)'},{act:'ldi',label:'Quỹ hưu trí vay đòn bẩy trên trái phiếu'}],
 fuses:[{act:'fedBuy',label:'Ngân hàng trung ương mua khẩn cấp'},{act:'uturn',label:'Chính phủ rút lại kế hoạch'}],
 flIntro:'Chi vượt thu thì Kho bạc bán trái phiếu. Ai mua? Người dân, quỹ, ngân hàng, nhà đầu tư nước ngoài, và lúc nguy cấp là ngân hàng trung ương. Lượng trái phiếu bán ra càng vượt sức mua, lợi suất càng phải lên để hút người mua.',
 overview:`<p>Chính phủ không "in tiền" để chi tiêu. Phần thiếu được vay bằng cách <b>bán trái phiếu</b>: người mua đưa tiền hôm nay, đổi lấy lãi và gốc về sau.</p>
  <p>Khi thâm hụt nhỏ, có nhiều người sẵn sàng mua. Khi thâm hụt quá lớn hoặc kế hoạch ngân sách mất uy tín, người mua đòi lãi cao hơn, giá trái phiếu cũ rơi. Tháng 9/2022 ở Anh, một gói cắt thuế không có nguồn bù làm lợi suất trái phiếu vọt lên chỉ trong vài ngày; các quỹ hưu trí dùng đòn bẩy phải bán tháo, Ngân hàng Anh phải mua khẩn cấp, và chính phủ rút lại kế hoạch.</p>`,
 tasks:['Kéo thâm hụt lên từ 10% trở lên. Xem lợi suất tăng và chồng trái phiếu xẹp xuống.','Bật "Ngân hàng trung ương mua khẩn cấp" khi thâm hụt từ 8% trở lên, giữ 3 tháng. Lợi suất hạ, nhưng nợ vẫn tăng.','Bật cả hai nút làm hỏng để tạo vòng xoáy bán tháo (lợi suất trên 7%), rồi dập nó bằng một cầu chì.'],
 story(S,c){
  if(S.spiral>0.5&&!S.fedBuy&&!S.uturn)return `<b>Vòng xoáy bán tháo.</b> Lợi suất ${pct(S.y)}: giá trái phiếu giảm, quỹ hưu trí bị gọi ký quỹ, phải bán thêm, giá giảm tiếp. Bật một cầu chì.`;
  if(c.shockOn&&!S.fedBuy)return `<b>Thị trường mất niềm tin.</b> Kế hoạch cắt thuế không nguồn bù làm nhà đầu tư nước ngoài rút. Lợi suất lên ${pct(S.y)}.`;
  if(S.fedBuy)return `<b>Ngân hàng trung ương đang đỡ.</b> Có thêm người mua lớn, lợi suất ${pct(S.y)}. Nhưng nợ vẫn tăng: ${nf(S.debt,0)}% GDP, và tiền mới tạo ra có thể đẩy lạm phát.`;
  if(S.def>=8)return `<b>Thâm hụt vượt sức mua.</b> Kho bạc bán ${nf(c.iss,1)}% GDP trái phiếu mỗi năm, người mua chỉ hấp thụ êm khoảng ${nf(c.cap,0)}%. Lợi suất leo lên ${pct(S.y)}.`;
  return `<b>Vay êm.</b> Thâm hụt ${pct(S.def,1)} GDP, người mua sẵn có. Lợi suất ${pct(S.y)}, chi trả lãi ${pct(c.cost,1)} GDP mỗi năm.`;
 },
 labels:(S,c)=>({tre:'Nợ '+nf(S.debt,0)+'% GDP',fed:S.fedBuy?'Đang mua':'Đứng ngoài',bank:'Đang mua',bond:'Lợi suất '+pct(S.y),hh:'Đang mua',fx:c.shockOn?'Đang rút':'Đang mua',pen:S.spiral>0.15?'Bị gọi ký quỹ':'Ổn định'}),
 bad:(S,c)=>({bond:S.y>6.5,pen:S.spiral>0.15,fx:c.shockOn}),
 vis:(S,c)=>({tre:{fill:S.debt/160,fillBad:S.debt>120,chest:0.5},fed:{dial:S.fedBuy?0.9:0.3},bond:{stack:(c.price-55)/50},bank:{pile:0.7},hh:{piggy:0.5}}),
 chartRange:[0,12],
 series:[{lab:'Lợi suất 10N',col:'#c8371e',fn:S=>S.y},{lab:'Thâm hụt',col:'#1e2235',fn:(S,c)=>c.iss},{lab:'Trả lãi %GDP',col:'#2a8c82',fn:(S,c)=>c.cost}],
 tickers:(S,c)=>[['Lợi suất',S.y,2],['Giá TP',c.price],['Nợ/GDP',S.debt],['Trả lãi',c.cost,1]],
 blocks(S,c){return {
  tre:brow('Thâm hụt',c.iss,pct(c.iss,1),'r',14)+brow('Nợ / GDP',S.debt,pct(S.debt,0),S.debt>120?'r':'k',160)+brow('Lãi bình quân',S.ay,pct(S.ay),'k',8)+brow('Trả lãi / GDP',c.cost,pct(c.cost,1),'r',8)+'<p class="note">Lãi bình quân đổi chậm vì nợ cũ còn hưởng lãi cũ đến khi đáo hạn.</p>',
  bond:brow('Lợi suất 10 năm',S.y,pct(S.y),'r',12)+brow('Giá (coupon 3,5%)',c.price,nf(c.price),'g',120)+brow('Bán ra / năm',c.iss,pct(c.iss,1),'k',14)+brow('Mua êm được',c.cap,pct(c.cap,0),'t',14),
  fed:brow('Đang mua',S.fedBuy?5:0,S.fedBuy?'5% GDP':'0','r',14),
  fx:brow('Sẵn lòng mua',c.shockOn?35:100,c.shockOn?'giảm mạnh':'bình thường',c.shockOn?'r':'t',100),
  pen:brow('Áp lực bán',S.spiral,nf(S.spiral,1),'r',4)+'<p class="note">Quỹ hưu trí dùng đòn bẩy phải nộp thêm tiền khi giá trái phiếu giảm; không có tiền thì phải bán trái phiếu.</p>'}},
 maths(S,c){return `
  <h3>Nợ thay đổi thế nào</h3><div class="eq">Δ nợ/GDP ≈ thâm hụt − tăng trưởng danh nghĩa × nợ/GDP = ${nf(c.iss,1)} − 4% × ${nf(S.debt,0)} = <b>${nf(c.iss-0.04*S.debt,1)} điểm/năm</b></div>
  <p>Thâm hụt nhỏ hơn ${nf(0.04*S.debt,1)}% GDP thì tỷ lệ nợ tự giảm dần dù vẫn vay thêm, vì nền kinh tế lớn nhanh hơn nợ.</p>
  <h3>Chi phí lãi</h3><div class="eq">trả lãi = nợ × lãi bình quân = ${nf(S.debt,0)}% × ${pct(S.ay)} = <b>${pct(c.cost,2)} GDP</b></div>
  <h3>Lợi suất cần để hút người mua</h3><div class="eq">lợi suất ≈ 3,5% + 0,35 × (lượng bán − sức mua) = 3,5% + 0,35 × ${nf(c.excess,1)} = <b>${pct(3.5+0.35*c.excess)}</b></div>
  <h3>Giá trái phiếu cũ</h3><div class="eq">P = Σ 3,5/(1+${nf(S.y,2)}%)ᵗ + 100/(1+${nf(S.y,2)}%)¹⁰ = <b>${nf(c.price,2)}</b></div>
  ${plot(bp,2,10,S.y,x=>pct(x,0),v=>nf(v,0),'Giá trái phiếu theo lợi suất')}`}
});
}
