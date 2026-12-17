{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function price(y,cpn,T){                                         // trái phiếu mệnh giá 100, trả lãi hàng năm
  if(T<=0)return 100;const n=Math.max(1,Math.ceil(T-1e-9)),f=T-(n-1);let p=0;
  for(let k=0;k<n;k++){const t=f+k;p+=(k===n-1?100+cpn:cpn)/Math.pow(1+y/100,t)}return p;
}
function core(S){
  const yT=S.y+(S.inf?3:0)+(S.risk?4:0)-(S.cbq?1.5:0);
  const P=price(S.yy,S.cpn,S.T);
  const dur=S.T>0?(price(S.yy-0.5,S.cpn,S.T)-price(S.yy+0.5,S.cpn,S.T))/P*100:0;   // % giá đổi khi lợi suất đổi 1 điểm
  return {yT,P,dur};
}
Engine.run({
 id:'7.2',
 title:'Vì sao lãi suất tăng thì trái phiếu giảm giá?',
 nodes:{
  iss:{x:-12,z:-8,h:6,name:'Bên phát hành (chính phủ, doanh nghiệp)',short:'Bên phát hành',kind:'capitol',s:[150,90]},
  bond:{x:0,z:0,h:6,name:'Trái phiếu của bạn: lãi cố định',short:'Trái phiếu',kind:'bonds',s:[480,300],gauge:[3,0],gaugeColor:0x2a8c82},
  you:{x:-12,z:9,h:5,name:'Người đang giữ trái phiếu',short:'Bạn',kind:'house',s:[150,510]},
  newb:{x:12,z:-8,h:5,name:'Trái phiếu mới phát hành',short:'Trái phiếu mới',kind:'bonds',s:[820,90]},
  buyer:{x:12,z:9,h:5,name:'Người mua lại trên thị trường',short:'Người mua',kind:'house',s:[820,510]},
  cb:{x:0,z:-13,h:5,name:'Ngân hàng trung ương, lạm phát',short:'NHTW',kind:'fed',s:[480,40]}
 },
 edges:[
  {id:'ib',a:'iss',b:'bond',m2:[300,180],m3:[-6,-4],l:'Trả lãi cố định',t:'Bên phát hành → Trái phiếu',d:'Trái phiếu hứa trả một khoản lãi cố định mỗi năm (lãi coupon) và trả lại 100 khi đáo hạn. Những con số này không đổi.'},
  {id:'by',a:'bond',b:'you',m2:[300,420],m3:[-6,4],l:'Lãi coupon',t:'Trái phiếu → Bạn',d:'Nếu giữ đến đáo hạn, bạn nhận đủ lãi và 100, bất kể giá thị trường lên xuống ra sao trong lúc đó.'},
  {id:'cn',a:'cb',b:'newb',m2:[660,40],m3:[6,-12],l:'Lãi suất thị trường',t:'NHTW → Trái phiếu mới',d:'Khi lãi suất thị trường tăng, trái phiếu mới phát hành trả lãi cao hơn.'},
  {id:'nb',a:'newb',b:'buyer',m2:[820,300],m3:[12,0],l:'Có lựa chọn tốt hơn',t:'Trái phiếu mới → Người mua',d:'Ai lại trả 100 cho trái phiếu lãi 3% khi trái phiếu mới trả 6%? Người mua chỉ chịu mua trái phiếu cũ với giá thấp hơn.'},
  {id:'bb',a:'bond',b:'buyer',m2:[660,420],m3:[6,4],l:'Bán lại với giá thị trường',t:'Trái phiếu → Người mua',d:'Giá trái phiếu cũ giảm đến khi lãi cố định cộng phần lời khi đáo hạn bằng đúng lãi suất thị trường mới.'}
 ],
 main:{k:'y',label:'Lãi suất thị trường (lợi suất)',min:0.5,max:12,step:0.25,presets:[2,4,6,9],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(S.yy,2),set:(S,v)=>{S.y=v},note:S=>'giá '+nf(core(S).P,1)},
 sliders:[{k:'cpn',label:'Lãi coupon cố định của trái phiếu (%/năm)',min:0,max:10,step:0.25,fmt:v=>pct(v,2)},{k:'T0',label:'Kỳ hạn còn lại lúc mua (năm)',min:1,max:30,step:1,fmt:v=>v+' năm'}],
 fresh:()=>({y:3,yy:3,cpn:3,T0:10,T:10,low:100,cash:0,inf:false,risk:false,cbq:false,hold:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {ib:k(S.cpn/8),by:k(S.cpn/8),cn:k(S.yy/10),nb:k(S.yy/10),bb:k(c.P/150)}},
 step(S,c){
  if(Math.abs(S.T0-S.Tset)>0.01||S.Tset==null){S.Tset=S.T0;S.T=S.T0;S.low=100;S.cash=0}
  S.yy+=(c.yT-S.yy)*0.25;
  if(S.T>0){S.T=Math.max(0,S.T-1/12);S.cash+=S.cpn/12}
  const c2=core(S);S.low=Math.min(S.low,c2.P);
  if(c2.P<70)S.t1=true;
  if(c2.P>120)S.t2=true;
  if(S.low<95&&S.T<=0.01)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'inf',label:'Lạm phát bùng lên (kiểu 2022)'},{act:'risk',label:'Lo bên phát hành vỡ nợ'}],
 fuses:[{act:'cbq',label:'NHTW mua trái phiếu, hạ lãi suất'}],
 flIntro:'Trái phiếu trả lãi cố định. Khi lãi suất thị trường tăng, trái phiếu cũ trở nên kém hấp dẫn so với trái phiếu mới, nên giá của nó phải giảm. Kỳ hạn càng dài, giá càng nhạy. Mỗi bước là một tháng, kỳ hạn còn lại ngắn dần.',
 overview:`<p>Giá trái phiếu và lợi suất luôn đi ngược chiều. Trái phiếu 10 năm lãi 3%: nếu lãi suất thị trường lên 5%, giá giảm còn khoảng 84,6. Người mua với giá đó nhận lãi 3 mỗi năm cộng thêm 15,4 khi đáo hạn, tổng cộng tương đương 5%/năm.</p>
  <p>Năm 2022, lợi suất trái phiếu Mỹ 10 năm tăng từ khoảng 1,5% lên gần 4%. Chỉ số trái phiếu tổng hợp của Mỹ giảm khoảng 13%, năm tệ nhất trong nhiều thập kỷ. Các quỹ trái phiếu dài hạn giảm hơn 30%. Silicon Valley Bank sụp đổ năm 2023 một phần vì khoản lỗ này.</p>`,
 tasks:['Làm giá trái phiếu giảm dưới 70.','Đẩy giá trái phiếu lên trên 120.','Để giá xuống dưới 95 rồi giữ đến đáo hạn: xem bạn nhận lại bao nhiêu.'],
 story(S,c){
  if(S.T<=0.01)return `<b>Đã đáo hạn.</b> Dù có lúc giá xuống ${nf(S.low,1)}, bạn nhận lại đủ 100 cộng ${nf(S.cash,1)} tiền lãi. Lỗ trên giấy chỉ thành lỗ thật nếu bán trước hạn.`;
  if(c.P<90)return `<b>Giá ${nf(c.P,1)}.</b> Lợi suất thị trường ${pct(S.yy,2)} cao hơn lãi coupon ${pct(S.cpn,2)}, nên trái phiếu phải bán rẻ. Kỳ hạn còn ${nf(S.T,1)} năm: mỗi điểm lợi suất tăng làm giá giảm khoảng ${pct(c.dur,1)}.`;
  if(c.P>110)return `<b>Giá ${nf(c.P,1)}.</b> Lãi suất thị trường thấp hơn lãi coupon, trái phiếu cũ thành hàng quý.`;
  return `<b>Giá ${nf(c.P,1)}.</b> Lợi suất ${pct(S.yy,2)}, coupon ${pct(S.cpn,2)}, còn ${nf(S.T,1)} năm.`;
 },
 labels:(S,c)=>({iss:'Coupon '+pct(S.cpn,2),bond:'Giá '+nf(c.P,1),you:'Lãi đã nhận '+nf(S.cash,1),newb:'Lợi suất mới '+pct(S.yy,2),buyer:'Còn '+nf(S.T,1)+' năm',cb:(S.inf?'Lạm phát cao':S.cbq?'Đang mua trái phiếu':'Bình thường')}),
 bad:(S,c)=>({bond:c.P<85,iss:S.risk}),
 vis:(S,c)=>({iss:{},bond:{stack:clamp(c.P/150,0.05,1),fill:clamp(c.P/150,0.02,1),fillBad:c.P<85},you:{piggy:clamp(S.cash/40,0.1,0.9)},newb:{stack:clamp(S.yy/10,0.1,1)},buyer:{},cb:{dial:S.yy/12}}),
 chartRange:[0,160],
 series:[{lab:'Giá trái phiếu',col:'#1e2235',fn:S=>core(S).P},{lab:'Lợi suất (×10)',col:'#c8371e',fn:S=>S.yy*10},{lab:'Mệnh giá 100',col:'#2a8c82',fn:()=>100}],
 tickers:(S,c)=>[['Giá',c.P,1],['Lợi suất %',S.yy,2],['Còn năm',S.T,1]],
 blocks(S,c){return {
  bond:'<p>Giá = tổng các khoản lãi và gốc tương lai, mỗi khoản chiết khấu về hôm nay bằng lợi suất thị trường.</p>'+brow('Giá',c.P/1.6,nf(c.P,1),c.P<85?'r':'t',100)+brow('Độ nhạy (thời lượng)',c.dur*4,pct(c.dur,1)+' / điểm','g',100),
  iss:brow('Coupon',S.cpn*10,pct(S.cpn,2),'t',100)+(S.risk?'<p>Lo vỡ nợ thì người mua đòi thêm 4 điểm bù rủi ro.</p>':''),
  you:brow('Tiền lãi đã nhận',S.cash*2.5,nf(S.cash,1),'t',100),
  newb:brow('Lợi suất mới',S.yy*8,pct(S.yy,2),'t',100),
  buyer:brow('Kỳ hạn còn lại',S.T*3.3,nf(S.T,1)+' năm','g',100),
  cb:brow('Lợi suất mục tiêu',c.yT*8,pct(c.yT,2),'t',100)}},
 maths(S,c){return `
  <h3>Định giá trái phiếu</h3><div class="eq">giá = Σ coupon / (1 + y)<sup>t</sup> + 100 / (1 + y)<sup>T</sup> = ${nf(c.P,2)} với y = ${pct(S.yy,2)}, T = ${nf(S.T,1)} năm</div>
  <h3>Thời lượng</h3><div class="eq">lợi suất đổi 1 điểm → giá đổi khoảng ${pct(c.dur,1)}</div>
  ${plot(y=>price(y,S.cpn,S.T),0.5,12,S.yy,x=>pct(x,0),v=>nf(v,0),'Giá trái phiếu theo lợi suất')}`}
});
}
