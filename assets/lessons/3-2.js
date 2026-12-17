{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const Y0=1.5+0.55*0.5;
const bondPrice=y=>{let p=0;for(let t=1;t<=10;t++)p+=2/Math.pow(1+y/100,t);return p+100/Math.pow(1+y/100,10)};
const mortgage=rate=>{const i=rate/100/12;return 400000*i/(1-Math.pow(1+i,-360))};
Engine.run({
 id:'3.2',
 title:'Khi Fed tăng lãi suất, tiền chạy đi đâu?',
 nodes:{
  fed:{x:0,z:-11,h:6,name:'Fed',kind:'fed',s:[480,70]},
  fx:{x:14,z:-11,h:5.2,name:'Nước ngoài',kind:'globe',s:[830,70]},
  bank:{x:0,z:-1,h:5.2,name:'Ngân hàng',kind:'bank',s:[480,270]},
  hh:{x:-13,z:1,h:5,name:'Hộ gia đình',kind:'house',s:[130,270]},
  firm:{x:13,z:1,h:6,name:'Doanh nghiệp',kind:'factory',s:[830,270]},
  bond:{x:-10,z:11,h:2.6,name:'Trái phiếu',kind:'bonds',s:[180,500]},
  stk:{x:0,z:11,h:4.6,name:'Cổ phiếu',kind:'stocks',s:[480,500]},
  gold:{x:10,z:11,h:2.8,name:'Vàng',kind:'gold',s:[780,500]}
 },
 edges:[
  {id:'fb',a:'fed',b:'bank',m2:[430,170],m3:[-2.2,-6],l:'Lãi dự trữ',t:'Fed → Ngân hàng: lãi trên dự trữ',d:'Fed trả lãi cho tiền ngân hàng gửi tại Fed. Đây là "sàn": ngân hàng không cho ai vay rẻ hơn mức đó.'},
  {id:'em',a:'fed',b:'bank',m2:[530,170],m3:[2.2,-6],l:'Cứu khẩn cấp',red:1,t:'Fed → Ngân hàng: cho vay khẩn cấp',d:'Fed cho vay để ngân hàng trả người gửi mà không phải bán tháo trái phiếu lỗ.'},
  {id:'bh',a:'bank',b:'hh',m2:[305,235],m3:[-6.5,-1.6],l:'Cho vay',t:'Ngân hàng → Hộ gia đình: cho vay',d:'Lãi vay nhà, vay xe tăng theo, ít người vay hơn. Tiền mới tạo ra qua cho vay chậm lại.'},
  {id:'hb',a:'hh',b:'bank',m2:[305,305],m3:[-6.5,2.6],l:'Tiết kiệm',t:'Hộ gia đình → Ngân hàng: gửi tiết kiệm',d:'Lãi tiết kiệm hấp dẫn hơn, nhiều người để dành thay vì tiêu.'},
  {id:'run',a:'bank',b:'hh',m2:[305,180],m3:[-6.5,-4.8],l:'Rút tiền ồ ạt',red:1,t:'Ngân hàng → Hộ gia đình: rút tiền ồ ạt',d:'Người gửi sợ ngân hàng mất khả năng trả, ai cũng muốn rút trước.'},
  {id:'bf',a:'bank',b:'firm',m2:[655,250],m3:[6.5,-0.4],l:'Vay kinh doanh',t:'Ngân hàng → Doanh nghiệp: vay kinh doanh',d:'Vốn đắt lên, doanh nghiệp hoãn mở rộng và tuyển dụng.'},
  {id:'xb',a:'fx',b:'bank',m2:[690,150],m3:[9,-8],l:'Vốn ngoại',t:'Nước ngoài → USD',d:'Lãi ở Mỹ cao hơn nơi khác, vốn ngoại đổ về, USD mạnh lên.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,10],m3:[0,-14.5],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Ít vay hơn, để dành nhiều hơn, nên tiêu ít đi. Đây là cách giá cả hạ nhiệt.'},
  {id:'fh',a:'firm',b:'hh',m2:[480,470],m3:[0,13],l:'Lương',t:'Doanh nghiệp → Hộ gia đình: lương',d:'Doanh thu chậm lại thì tuyển ít đi, thất nghiệp nhích lên sau vài tháng.'},
  {id:'hbo',a:'hh',b:'bond',m2:[110,410],m3:[-13,8],l:'Mua trái phiếu',t:'Hộ gia đình → Trái phiếu, quỹ tiền tệ',d:'Tiền mới tìm đến chỗ trả lãi cao mà không rủi ro.'},
  {id:'hs',a:'hh',b:'stk',m2:[260,450],m3:[-5,7],l:'Mua cổ phiếu',t:'Hộ gia đình → Cổ phiếu',d:'Gửi tiết kiệm đã được lãi cao thì cổ phiếu kém hấp dẫn, lợi nhuận tương lai bị chiết khấu mạnh hơn.'},
  {id:'hg',a:'hh',b:'gold',m2:[420,640],m3:[-2,19],l:'Mua vàng',t:'Hộ gia đình → Vàng',d:'Vàng không trả lãi. Lãi suất thực càng cao, giữ vàng càng thiệt.'}
 ],
 main:{k:'tr',label:'Lãi suất điều hành của Fed',min:0,max:8,step:0.25,presets:[0.25,2.5,5,8],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(S.r),set:(S,v)=>{S.tr=S.r=v},note:S=>S.r!==S.tr?'đang tăng tới '+pct(S.tr):S.r<1?'tiền rẻ':S.r<3?'nới lỏng vừa':S.r<5?'thắt chặt':'thắt chặt mạnh'},
 fresh:()=>({r:0.5,tr:0.5,pi:6,u:3.7,longB:false,fFed:false,fIns:false,dep:92,fedLoan:0,run:false,dead:false,ranOnce:false,saved:false,m4:null}),
 calc(S){
  const r=S.r,y10=1.5+0.55*r,real=r-S.pi,loan=100*Math.exp(-0.16*(r-0.5)),spend=100*(0.62+0.38*loan/100);
  const B=S.longB?{res:10,loan:35,bond:55,dur:9}:{res:10,loan:50,bond:40,dur:4};
  const loss=B.bond*B.dur*Math.max(0,y10-1.6)/100;
  return {r,y10,real,loan,spend,dep:Math.max(0.05,0.65*r-0.2),mort:y10+1.7,bp:bondPrice(y10),
   stock:100*(Y0+5)/(y10+5)*(1-0.015*Math.max(0,r-3)),gold:100*Math.exp(-0.07*(real+5.5)),usd:100+2.5*(r-0.5),B,loss,cap:8-loss};
 },
 flows(S,c){const d=S.dead;return {fb:d?0:c.r/8,bh:d?0:0.85*c.loan/100,hb:d?0:0.2+c.r/10,bf:d?0:0.85*c.loan/100,hf:0.85*c.spend/100,
  fh:Math.max(.15,0.85*(1-(S.u-3.5)/5)),hbo:Math.min(1,0.08+c.r/7),hs:Math.max(.05,0.9-c.r/8),hg:clamp(0.35-(c.real+1)*0.08,.05,1),
  xb:d?0:Math.min(1,0.05+c.r/8),run:S.run&&!d?1:0,em:S.run&&S.fFed&&!d?0.9:0}},
 step(S,c){
  if(S.r<S.tr)S.r=Math.min(S.tr,S.r+0.375);
  S.pi+=(Math.max(-1,6.5-0.9*S.r)-S.pi)/10;S.u+=(3.5+0.3*S.r-S.u)/12;
  if(!S.dead){if(c.cap<0&&!S.fIns)S.run=true;if(S.fIns&&S.run){S.run=false;S.saved=true}
   if(S.run){S.ranOnce=true;S.dep=Math.max(0,S.dep-9);if(S.fFed){S.fedLoan+=9;S.saved=true;if(S.dep<60)S.run=false}else if(S.dep<55){S.dead=true;S.run=false}}
   else if(S.dep<92){S.dep=Math.min(92,S.dep+2);S.fedLoan=Math.max(0,S.fedLoan-1.5)}}
  S.m4=S.r>=4?(S.m4==null?S.m:S.m4):null;
 },
 check(S){if(S.r>=5)S.tasks[0]=1;if(S.m4!=null&&S.m-S.m4>=12)S.tasks[1]=1;if(S.ranOnce&&S.saved&&!S.dead)S.tasks[2]=1},
 actions:{shock:S=>{if(S.r<5)S.tr=5;S.play=true}},
 breaks:[{act:'longB',label:'Ngân hàng dồn tiền vào trái phiếu dài hạn'},{act:'shock',label:'Tăng sốc lên 5% trong 1 năm'}],
 fuses:[{act:'fFed',label:'Fed cho vay khẩn cấp'},{act:'fIns',label:'Bảo lãnh toàn bộ tiền gửi'}],
 flIntro:'Fed chỉ gạt một công tắc: <b>giá của tiền</b>. Tiền tự chảy đến nơi trả lãi tốt hơn. Đồng xu vàng trên ống là tiền đang chạy; càng nhiều xu, dòng càng mạnh.',
 overview:`<p>Fed không lấy tiền của ai. Fed đổi lãi suất qua đêm giữa các ngân hàng, và mức giá đó lan ra mọi khoản vay, mọi khoản gửi.</p>
  <p>Lãi suất tăng thì vay ít đi, gửi nhiều hơn, chi tiêu chậm lại, lạm phát hạ dần sau nhiều tháng. Trái phiếu cũ mất giá, cổ phiếu bị định giá thấp hơn, vàng kém hấp dẫn, USD mạnh lên. Mặt trái: ngân hàng ôm nhiều trái phiếu dài hạn mua lúc lãi thấp sẽ âm thầm lỗ.</p>`,
 tasks:['Kéo lãi suất lên từ 5% trở lên. Xem cột cổ phiếu thấp xuống, thỏi vàng vơi đi.','Giữ lãi suất từ 4% trở lên trong 12 tháng. Lạm phát hạ chậm trên biểu đồ: đó là độ trễ của chính sách.','Ở tab Dòng tiền: dồn ngân hàng vào trái phiếu dài hạn, tăng sốc, rồi cứu nó bằng một cầu chì. Giống SVB tháng 3/2023.'],
 story(S,c){
  if(S.dead)return '<b>Ngân hàng đã sụp.</b> Người gửi rút hết trước khi ai kịp cứu, khoản lỗ trái phiếu nuốt sạch vốn. Bấm "Đặt lại" rồi thử lại với một cầu chì.';
  if(S.run&&S.fFed)return `<b>Fed đang chống lưng.</b> Người gửi vẫn rút, nhưng Fed cho ngân hàng vay ${nf(S.fedLoan,0)} để trả, nên không phải bán tháo trái phiếu.`;
  if(S.run)return `<b>Người gửi đang rút tiền ồ ạt.</b> Tiền gửi còn ${nf(S.dep,0)}/92. Trái phiếu lỗ ${nf(c.loss)} đã vượt vốn 8. Bật một cầu chì trước khi ngân hàng cạn tiền.`;
  if(c.cap<0)return `<b>Ngân hàng âm vốn nhưng chưa ai biết.</b> Lỗ trái phiếu ${nf(c.loss)} lớn hơn vốn 8. Tiền gửi được bảo lãnh nên người gửi vẫn bình tĩnh.`;
  if(S.r<1.5)return `<b>Tiền rẻ.</b> Vay nhà chỉ ${pct(c.mort,1)}, tiền chảy mạnh vào cho vay, chi tiêu và cổ phiếu. Lạm phát ${pct(S.pi,1)} vẫn cao: thử kéo lãi suất lên.`;
  if(S.r<4)return `<b>Đang thắt dần.</b> Dòng cho vay mỏng đi, tiền bắt đầu chuyển sang tiết kiệm và trái phiếu. Lạm phát ${pct(S.pi,1)}.`;
  return `<b>Tiền đắt.</b> Lãi vay nhà ${pct(c.mort,1)}, trả góp tháng ${nf(mortgage(c.mort),0)} USD. Tiền đổ về tiết kiệm và trái phiếu mới, cổ phiếu và vàng hạ, USD lên ${nf(c.usd,0)}. Lạm phát hạ dần: ${pct(S.pi,1)}.`;
 },
 labels:(S,c)=>({fed:pct(S.r),fx:'USD '+nf(c.usd,0),bank:S.dead?'ĐÃ SỤP':S.run?'Đang bị rút tiền':'Vốn '+nf(c.cap),hh:'Vay nhà '+pct(c.mort,1),firm:'Vay mới '+nf(c.loan,0),bond:'Giá '+nf(c.bp,0),stk:'Chỉ số '+nf(c.stock,0),gold:'Giá '+nf(c.gold,0)}),
 bad:(S,c)=>({bank:S.run||S.dead||c.cap<0}),
 vis:(S,c)=>({fed:{dial:S.r/8},bank:{bad:S.run,dead:S.dead,pile:S.dep/92},hh:{piggy:c.dep/5},firm:{smoke:c.spend/100},bond:{stack:(c.bp-60)/45},stk:{bars:c.stock/100},gold:{gold:c.gold/100*0.64}}),
 chartRange:[0,8],
 series:[{lab:'Lãi suất',col:'#1e2235',fn:S=>S.r},{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi},{lab:'Thất nghiệp',col:'#2a8c82',fn:S=>S.u}],
 tickers:(S,c)=>[['Cổ phiếu',c.stock],['Trái phiếu',c.bp],['Vàng',c.gold],['USD',c.usd]],
 blocks(S,c){const B=c.B,lb=Math.min(c.loss,B.bond);return {
  fed:brow('Lãi điều hành',c.r,pct(c.r),'k',8)+brow('Lãi suất thực',c.real+6,pct(c.real),c.real<0?'r':'t',14)+'<p class="note">Lãi suất thực = lãi suất − lạm phát. Âm nghĩa là tiền gửi đang mất sức mua.</p>',
  bank:'<div class="sub">Tài sản</div>'+brow('Dự trữ',B.res,nf(B.res,0),'',100)+brow('Cho vay',B.loan,nf(B.loan,0),'',100)+brow('Trái phiếu',B.bond-lb,nf(B.bond-lb),'g',100)+brow('Lỗ trái phiếu',lb,nf(lb),'r',100)
   +'<div class="sub">Nguồn vốn</div>'+brow('Tiền gửi',S.dep,nf(S.dep),'',100)+(S.fedLoan>0?brow('Vay Fed',S.fedLoan,nf(S.fedLoan),'r',100):'')+brow('Vốn',Math.max(0,c.cap),nf(c.cap),c.cap<0?'r':'k',100)+`<p class="note">Trái phiếu kỳ hạn ${B.dur} năm, ghi theo giá thị trường. Vốn 8 là tấm đệm chống lỗ.</p>`,
  hh:brow('Lãi tiết kiệm',c.dep,pct(c.dep),'t',8)+brow('Lãi vay nhà',c.mort,pct(c.mort,1),'r',10)+'<div class="sub">Trả góp tháng, vay 400.000 USD trong 30 năm</div>'+brow('Tháng 0',mortgage(Y0+1.7),nf(mortgage(Y0+1.7),0),'',4000)+brow('Bây giờ',mortgage(c.mort),nf(mortgage(c.mort),0),'r',4000),
  firm:brow('Vay mới',c.loan,nf(c.loan,0),'t',110)+brow('Khách chi tiêu',c.spend,nf(c.spend,0),'t',110)+brow('Thất nghiệp',S.u,pct(S.u,1),'r',8)+'<p class="note">Gốc 100 = tháng 0. Khói nhà máy dày hay mỏng theo chi tiêu.</p>',
  fx:brow('Chỉ số USD',c.usd-80,nf(c.usd,0),'k',40),
  bond:brow('Lợi suất 10 năm',c.y10,pct(c.y10),'t',7)+brow('Giá',c.bp,nf(c.bp),'g',110),
  stk:brow('Chỉ số',c.stock,nf(c.stock,0),'t',110)+brow('P/E hợp lý',100/(c.y10+5),nf(100/(c.y10+5)),'k',20),
  gold:brow('Giá (gốc 100)',c.gold,nf(c.gold,0),'g',140)}},
 maths(S,c){const y=c.y10;return `
  <h3>Giá trái phiếu và lợi suất</h3><p>Trái phiếu cũ trả cố định 2 mỗi năm. Khi trái phiếu mới trả nhiều hơn, cái cũ chỉ bán được nếu hạ giá:</p>
  <div class="eq">P = Σ 2/(1+${nf(y,2)}%)ᵗ + 100/(1+${nf(y,2)}%)¹⁰ = <b>${nf(c.bp,2)}</b></div>${plot(bondPrice,0.5,7,y,x=>pct(x,0),v=>nf(v,0),'Giá trái phiếu theo lợi suất')}
  <h3>Trả góp nhà mỗi tháng</h3><div class="eq">M = L·i/(1−(1+i)⁻ⁿ) = 400.000·${nf(c.mort/12,3)}%/(1−(1+${nf(c.mort/12,3)}%)⁻³⁶⁰) = <b>${nf(mortgage(c.mort),0)} USD</b></div>
  ${plot(mortgage,2,9,c.mort,x=>pct(x,0),v=>nf(v,0),'Trả góp tháng theo lãi vay nhà')}
  <h3>Lãi suất thực</h3><div class="eq">${pct(c.r)} − lạm phát ${pct(S.pi,1)} = <b>${pct(c.real)}</b></div>
  <h3>Lỗ trái phiếu của ngân hàng</h3><div class="eq">lỗ ≈ giá trị × kỳ hạn × Δ lợi suất = ${c.B.bond} × ${c.B.dur} × ${nf(Math.max(0,c.y10-1.6),2)}% = <b>${nf(c.loss)}</b></div>
  <p>Vốn là 8. Lỗ vượt 8 thì về lý thuyết ngân hàng đã âm vốn, dù chưa bán trái phiếu nào.</p>
  <h3>Định giá cổ phiếu đơn giản</h3><div class="eq">P/E ≈ 1/(lợi suất 10 năm + phần bù rủi ro 5%) = 1/${pct(c.y10+5)} = <b>${nf(100/(c.y10+5))}</b></div>
  ${plot(x=>100/(x+5),0.5,7,y,x=>pct(x,0),v=>nf(v,1),'P/E theo lợi suất')}`}
});
}
