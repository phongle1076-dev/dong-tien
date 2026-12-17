{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const W={beef:0.35,noodle:0.10,veg:0.05,gas:0.08,rent:0.15,wage:0.20,other:0.07};
function core(S){
  const tgt={beef:S.beef+(S.pig?40:0)-(S.stock?15:0),gas:S.gas+(S.oil?60:0),rent:S.rent,wage:S.wg+(S.spiral?S.wadd:0),noodle:0,veg:0,other:0};
  const cost=Object.keys(W).reduce((a,k)=>a+W[k]*(1+S.x[k]/100),0);
  const mk=1+0.25*(S.dem-100)/100-(S.rate?0.06:0);
  return {tgt,cost,mk,price:40*cost*mk};
}
Engine.run({
 id:'2.2',
 title:'Vì sao bát phở năm nay đắt hơn?',
 nodes:{
  farm:{x:-13,z:-9,h:6,name:'Lò mổ, chợ thịt',short:'Thịt bò',kind:'factory',s:[140,80]},
  fuel:{x:0,z:-11,h:4.6,name:'Xăng dầu, gas, điện',short:'Năng lượng',kind:'port',s:[480,60]},
  land:{x:13,z:-9,h:7,name:'Chủ mặt bằng',short:'Mặt bằng',kind:'office',s:[820,80]},
  pho:{x:0,z:1,h:5.2,name:'Quán phở',kind:'bank',s:[480,300]},
  staff:{x:-12,z:10,h:5,name:'Nhân viên quán',short:'Nhân viên',kind:'school',s:[150,520]},
  you:{x:12,z:10,h:5,name:'Thực khách',kind:'house',s:[810,520]}
 },
 edges:[
  {id:'fp',a:'farm',b:'pho',m2:[300,200],m3:[-7,-4],l:'Thịt, xương',t:'Chi phí: thịt bò',d:'Khoảng một phần ba giá bát phở là thịt. Dịch tả lợn châu Phi 2019 làm giá thịt lợn tăng vọt, người dân chuyển sang thịt bò, giá bò cũng lên theo.'},
  {id:'gp',a:'fuel',b:'pho',m2:[480,180],m3:[0,-5],l:'Gas, điện',t:'Chi phí: năng lượng',d:'Năm 2022 giá xăng dầu thế giới tăng mạnh sau xung đột Nga – Ukraine, kéo theo chi phí vận chuyển, gas nấu.'},
  {id:'lp',a:'land',b:'pho',m2:[660,200],m3:[7,-4],l:'Tiền thuê',t:'Chi phí: mặt bằng',d:'Tiền thuê mặt bằng ở phố đông thường tăng theo giá đất.'},
  {id:'ps',a:'pho',b:'staff',m2:[300,420],m3:[-6,6],l:'Trả lương',t:'Chi phí: lương',d:'Khi giá cả tăng, nhân viên đòi tăng lương. Nếu chủ quán lại tăng giá để trả lương, đó là vòng xoáy lương – giá.'},
  {id:'yp',a:'you',b:'pho',m2:[660,420],m3:[6,6],l:'Ăn phở',t:'Thực khách → Quán: nhu cầu',d:'Khách đông thì chủ quán dễ tăng giá. Khách vắng thì phải giữ giá.'}
 ],
 main:{k:'beef',label:'Giá thịt bò thay đổi',min:-20,max:80,step:5,presets:[0,20,40,60],fmt:v=>(v>0?'+':'')+v+'%',
  show:S=>(S.x.beef>=0?'+':'')+nf(S.x.beef,0)+'%',set:(S,v)=>{S.beef=v},note:(S,c)=>'bát phở '+nf(c.price,0)+'k'},
 sliders:[{k:'gas',label:'Giá gas, điện thay đổi (%)',min:-20,max:80,step:5,fmt:v=>(v>0?'+':'')+v+'%'},{k:'rent',label:'Tiền thuê mặt bằng thay đổi (%)',min:-20,max:60,step:5,fmt:v=>(v>0?'+':'')+v+'%'},{k:'wg',label:'Lương nhân viên tăng (%)',min:0,max:40,step:1,fmt:v=>'+'+v+'%'},{k:'dem',label:'Lượng khách (100 = bình thường)',min:60,max:140,step:5,fmt:v=>nf(v,0)}],
 fresh:()=>({beef:0,gas:0,rent:0,wg:3,dem:100,x:{beef:0,noodle:0,veg:0,gas:0,rent:0,wage:0,other:0},p:40,hist12:[],yoy:0,wadd:0,okm:0,pig:false,oil:false,spiral:false,stock:false,rate:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {fp:k(0.3+S.x.beef/80),gp:k(0.2+S.x.gas/80),lp:k(0.25+S.x.rent/60),ps:k(0.3+S.x.wage/40),yp:k(S.dem/140)}},
 step(S,c){
  for(const k in c.tgt)S.x[k]+=(c.tgt[k]-S.x[k])*(k==='rent'?0.05:k==='wage'?0.08:0.2);
  const c2=core(S);S.p+=(c2.price-S.p)*0.35;
  S.hist12.push(S.p);if(S.hist12.length>13)S.hist12.shift();
  S.yoy=S.hist12.length>12?(S.p/S.hist12[0]-1)*100:(S.p/40-1)*100;
  if(S.spiral)S.wadd+=Math.max(0,S.yoy-2)*0.08;else S.wadd*=0.9;
  if(S.p>55)S.t1=true;
  if(S.spiral&&S.x.wage>20)S.t2=true;
  S.okm=(S.beef>=35&&S.p<44)?S.okm+1:0;if(S.okm>=12)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'pig',label:'Dịch bệnh: thịt lợn đắt, khách chuyển sang bò'},{act:'oil',label:'Giá dầu thế giới tăng vọt (kiểu 2022)'},{act:'spiral',label:'Lương đuổi theo giá'}],
 fuses:[{act:'stock',label:'Bình ổn: nhập thêm, xả hàng dự trữ'},{act:'rate',label:'Lãi suất tăng, khách bớt chi tiêu'}],
 flIntro:'Giá bát phở là tổng các chi phí cộng phần lãi của chủ quán. Mỗi chi phí có câu chuyện riêng. Mũi tên chảy vào quán phở càng dày, chi phí đó càng tăng mạnh. Mỗi bước là một tháng.',
 overview:`<p>Lạm phát là giá cả nói chung tăng lên. Nhưng mỗi món hàng tăng vì lý do riêng. Bát phở gói gọn gần đủ: <b>nguyên liệu</b> (thịt bò, bánh phở, rau), <b>năng lượng</b> (gas, điện), <b>mặt bằng</b>, <b>lương</b> và <b>nhu cầu</b> của khách.</p>
  <p>Các nhà kinh tế chia thành hai loại: <b>lạm phát do chi phí đẩy</b> (đầu vào đắt lên) và <b>lạm phát do cầu kéo</b> (khách đông, ai cũng sẵn sàng trả). Loại nguy hiểm nhất là khi lương và giá đuổi nhau: tăng giá → đòi tăng lương → lại tăng giá.</p>`,
 tasks:['Đẩy giá bát phở vượt 55 nghìn đồng.','Bật "lương đuổi theo giá" và để lương nhân viên tăng hơn 20%.','Cho giá thịt bò ngoài chợ tăng từ 35% trở lên mà vẫn giữ bát phở dưới 44 nghìn suốt 12 tháng.'],
 story(S,c){
  if(S.spiral&&S.yoy>8)return `<b>Vòng xoáy lương – giá.</b> Giá phở tăng ${pct(S.yoy,1)} trong năm, nhân viên đòi tăng lương ${pct(S.x.wage,0)}, chủ quán lại tăng giá.`;
  if(S.x.beef>25)return `<b>Thịt bò đắt.</b> Thịt bò tăng ${pct(S.x.beef,0)}, chiếm 35% chi phí, nên riêng thịt đã đẩy giá phở lên khoảng ${pct(S.x.beef*0.35,0)}.`;
  if(S.dem>115)return `<b>Khách đông, dễ tăng giá.</b> Chủ quán thêm lãi. Đây là lạm phát do cầu kéo.`;
  return `<b>Bát phở ${nf(S.p,1)} nghìn đồng.</b> So với 12 tháng trước: ${pct(S.yoy,1)}.`;
 },
 labels:(S,c)=>({farm:'Bò '+(S.x.beef>=0?'+':'')+nf(S.x.beef,0)+'%',fuel:'Gas '+(S.x.gas>=0?'+':'')+nf(S.x.gas,0)+'%',land:'Thuê '+(S.x.rent>=0?'+':'')+nf(S.x.rent,0)+'%',pho:'Bát phở '+nf(S.p,1)+'k',staff:'Lương +'+nf(S.x.wage,0)+'%',you:'Khách '+nf(S.dem,0)}),
 bad:(S,c)=>({pho:S.yoy>8,farm:S.x.beef>30,fuel:S.x.gas>30}),
 vis:(S,c)=>({pho:{pile:clamp(S.p/60,0.3,1.4)},farm:{smoke:clamp(0.3+S.x.beef/80,0.1,1)},fuel:{cont:clamp(0.3+S.x.gas/80,0.1,1)},you:{piggy:clamp(0.7-S.yoy/30,0.1,0.7)},staff:{}}),
 chartRange:[0,80],
 series:[{lab:'Giá phở (nghìn)',col:'#1e2235',fn:S=>S.p},{lab:'Tăng so với năm trước %',col:'#c8371e',fn:S=>S.yoy},{lab:'Thịt bò %',col:'#e2a72e',fn:S=>S.x.beef},{lab:'Lương %',col:'#2a8c82',fn:S=>S.x.wage}],
 tickers:(S,c)=>[['Bát phở',S.p,1],['So năm trước',S.yoy,1],['Thịt bò',S.x.beef,0],['Lương',S.x.wage,0]],
 blocks(S,c){const lab={beef:'Thịt bò',noodle:'Bánh phở',veg:'Rau, gia vị',gas:'Gas, điện',rent:'Mặt bằng',wage:'Lương',other:'Khác'};
  return {pho:'<p><b>Cơ cấu chi phí một bát phở</b> (đóng góp vào giá hiện tại)</p>'+Object.keys(W).map(k=>brow(lab[k],W[k]*(1+S.x[k]/100)*200,nf(40*W[k]*(1+S.x[k]/100)*c.mk,1)+'k','t',100)).join('')+brow('Hệ số lãi theo khách',c.mk*50,nf(c.mk,2),'g',100),
  farm:brow('Thịt bò',S.x.beef+20,(S.x.beef>=0?'+':'')+nf(S.x.beef,0)+'%','r',100),
  fuel:brow('Gas, điện',S.x.gas+20,(S.x.gas>=0?'+':'')+nf(S.x.gas,0)+'%','r',100),
  land:brow('Mặt bằng',S.x.rent+20,(S.x.rent>=0?'+':'')+nf(S.x.rent,0)+'%','r',100),
  staff:brow('Lương',S.x.wage*2,'+'+nf(S.x.wage,0)+'%','g',100),
  you:'<p>Hàng ăn và dịch vụ ăn uống chiếm khoảng một phần ba rổ hàng tính chỉ số giá tiêu dùng (CPI) ở Việt Nam, nên giá thực phẩm tác động mạnh tới lạm phát chung.</p>'}},
 maths(S,c){return `
  <h3>Giá = chi phí × hệ số lãi</h3><div class="eq">Giá = 40k × Σ(tỷ trọng × (1 + thay đổi)) × hệ số = 40 × ${nf(c.cost,3)} × ${nf(c.mk,3)} = <b>${nf(c.price,1)}k</b></div>
  <h3>Đóng góp của thịt bò</h3><div class="eq">35% × ${pct(S.x.beef,0)} = <b>${pct(0.35*S.x.beef,1)}</b> vào giá phở</div>
  ${plot(b=>40*(c.cost+W.beef*(b-S.x.beef)/100)*c.mk,-20,80,S.x.beef,x=>(x>0?'+':'')+nf(x,0)+'%',v=>nf(v,0)+'k','Giá phở theo giá thịt bò')}`}
});
}
