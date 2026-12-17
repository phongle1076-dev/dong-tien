{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const y=S.tb+S.rk/100*S.prem;                                  // lợi suất quỹ %/năm
  const gap=S.depr-y;                                            // lãi gửi ngân hàng hơn quỹ
  const fear=clamp((1-S.nav)*400+(S.panic?1:0),0,3);             // nỗi sợ khi NAV dưới 1
  const red=S.gate&&S.nav<1?0.5:Math.max(0,fear*(S.guar?0.1:1)*6+gap*0.8+0.5);
  return {y,gap,fear,red};
}
Engine.run({
 id:'5.3',
 title:'Quỹ tiền tệ có an toàn như gửi ngân hàng?',
 nodes:{
  inv:{x:-13,z:0,h:5,name:'Nhà đầu tư gửi vào quỹ',short:'Nhà đầu tư',kind:'house',s:[140,300]},
  fund:{x:0,z:0,h:6.2,name:'Quỹ thị trường tiền tệ',short:'Quỹ',kind:'bank',s:[480,300],gauge:[3,0],gaugeColor:0x2a8c82},
  tb:{x:11,z:-10,h:5,name:'Tín phiếu kho bạc',short:'Tín phiếu',kind:'bonds',s:[800,90]},
  cp:{x:12,z:9,h:6,name:'Thương phiếu doanh nghiệp',short:'Thương phiếu',kind:'factory',s:[810,510]},
  bank:{x:-6,z:-12,h:5.4,name:'Tiền gửi ngân hàng (có bảo hiểm)',short:'Ngân hàng',kind:'treasury',s:[300,70]},
  gov:{x:-3,z:12,h:5,name:'Bộ Tài chính, NHTW',short:'Nhà nước',kind:'capitol',s:[400,540]}
 },
 edges:[
  {id:'if',a:'inv',b:'fund',m2:[310,300],m3:[-6,0],l:'Mua chứng chỉ quỹ',t:'Nhà đầu tư → Quỹ',d:'Quỹ hứa giữ giá mỗi chứng chỉ quanh 1 USD và trả lãi cao hơn tiền gửi một chút. Nhưng đây là khoản đầu tư, không có bảo hiểm tiền gửi.'},
  {id:'ft',a:'fund',b:'tb',m2:[650,190],m3:[6,-5],l:'Mua tín phiếu',t:'Quỹ → Tín phiếu kho bạc',d:'Tín phiếu kho bạc kỳ hạn vài tuần đến một năm, gần như không có rủi ro vỡ nợ.'},
  {id:'fc',a:'fund',b:'cp',m2:[650,410],m3:[6,5],l:'Cho doanh nghiệp vay ngắn hạn',t:'Quỹ → Thương phiếu',d:'Thương phiếu trả lãi cao hơn tín phiếu, nhưng nếu doanh nghiệp phá sản thì mất tiền.'},
  {id:'ib',a:'inv',b:'bank',m2:[220,180],m3:[-10,-6],l:'Rút về ngân hàng',t:'Nhà đầu tư → Ngân hàng',d:'Khi sợ, người ta rút khỏi quỹ để về chỗ có bảo hiểm.'},
  {id:'gf',a:'gov',b:'fund',m2:[440,420],m3:[-1,6],l:'Bảo lãnh tạm thời',t:'Nhà nước → Quỹ',d:'Ngày 19/9/2008 Bộ Tài chính Mỹ bảo lãnh tạm thời các quỹ tiền tệ để chặn cơn rút tiền.'}
 ],
 main:{k:'rk',label:'Tỷ trọng thương phiếu rủi ro trong quỹ',min:0,max:60,step:5,presets:[0,20,40,60],fmt:v=>v+'%',
  show:S=>S.rk+'%',set:(S,v)=>{S.rk=v},note:S=>{const y=core(S).y;return 'lợi suất '+pct(y,2)}},
 sliders:[{k:'tb',label:'Lãi suất tín phiếu kho bạc',min:0,max:6,step:0.25,fmt:v=>pct(v,2)},{k:'prem',label:'Thương phiếu trả cao hơn (điểm %)',min:0.2,max:3,step:0.1,fmt:v=>nf(v,1)},{k:'depr',label:'Lãi tiền gửi ngân hàng',min:0,max:6,step:0.25,fmt:v=>pct(v,2)}],
 fresh:()=>({rk:20,tb:4,prem:1,depr:3.5,nav:1,aum:100,loss:0,low:100,dm:0,def:false,panic:false,gate:false,guar:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {if:k(S.aum/150),ft:k((100-S.rk)/100),fc:k(S.rk/60),ib:k(c.red/8),gf:k(S.guar?0.9:0.03)}},
 step(S,c){
  if(S.def)S.dm++;
  // vỡ nợ: một phần thương phiếu mất 60% giá trị, trong vài tháng
  const hit=S.def&&S.dm<=3?S.rk/100*0.06*0.6/3:0;
  S.nav=S.nav*(1-hit)+c.y/100/12*0.0;                             // lãi trả ra hàng tháng, NAV giữ 1
  if(S.guar&&S.nav<1)S.nav+=(1-S.nav)*0.3;
  if(!S.def&&S.nav<1)S.nav+=(1-S.nav)*0.05;
  const inflow=c.gap<0?-c.gap*0.6:0;
  S.aum=clamp(S.aum*(1-c.red/100)+inflow,5,250);
  // rút nhanh buộc bán tháo thương phiếu, lỗ thêm
  if(c.red>6&&S.rk>0)S.nav-=0.0008*S.rk/20;
  if(S.def)S.low=Math.min(S.low,S.aum);
  if(c.y>5)S.t1=true;
  if(S.nav<0.995)S.t2=true;
  if(S.def&&S.dm>=12&&S.guar&&S.low>70)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{def:S=>{S.def=!S.def;S.dm=0;S.low=S.aum;S.play=true}},
 breaks:[{act:'def',label:'Một doanh nghiệp lớn vỡ nợ (kiểu Lehman)'},{act:'panic',label:'Tin đồn, mạng xã hội lan nhanh'}],
 fuses:[{act:'guar',label:'Nhà nước bảo lãnh tạm thời'},{act:'gate',label:'Quỹ thu phí rút, tạm dừng rút'}],
 flIntro:'Quỹ thị trường tiền tệ trông giống tài khoản tiết kiệm: giá mỗi chứng chỉ quanh 1 USD, rút gần như bất cứ lúc nào, lãi cao hơn một chút. Nhưng không có bảo hiểm. Nếu quỹ lỗ, dù chỉ vài xu, mọi người có thể cùng chạy ra. Mỗi bước là một tháng.',
 overview:`<p>Ở Mỹ, quỹ thị trường tiền tệ quản lý khoảng 7.000 tỷ USD (2025). Chúng mua tín phiếu kho bạc, thương phiếu doanh nghiệp, hợp đồng mua lại, tất cả đều kỳ hạn ngắn.</p>
  <p>Ngày 16/9/2008, một ngày sau khi Lehman Brothers phá sản, quỹ Reserve Primary Fund báo giá chứng chỉ 0,97 USD vì đang giữ thương phiếu Lehman. Đó là lần "phá giá 1 USD" gây chấn động. Trong vài ngày, nhà đầu tư rút hàng trăm tỷ USD khỏi các quỹ tương tự. Bộ Tài chính Mỹ phải bảo lãnh tạm thời toàn ngành.</p>
  <p>Ở Việt Nam, quỹ mở trái phiếu và quỹ tiền tệ cũng là sản phẩm đầu tư, không được bảo hiểm tiền gửi.</p>`,
 tasks:['Kéo lợi suất của quỹ lên trên 5%/năm.','Làm quỹ "phá giá 1 USD": giá chứng chỉ xuống dưới 0,995.','Khi có vỡ nợ, bật bảo lãnh và giữ quy mô quỹ trên 70 suốt 12 tháng.'],
 story(S,c){
  if(S.nav<0.995)return `<b>Phá giá 1 USD.</b> Mỗi chứng chỉ còn ${nf(S.nav,3)} USD. Người ta chợt nhận ra đây không phải tiền gửi, và rút ${pct(c.red,1)} mỗi tháng.`;
  if(S.def&&S.guar)return `<b>Có bảo lãnh.</b> Nhà nước cam kết bù phần lỗ, nỗi sợ giảm. Quy mô quỹ ${nf(S.aum,0)}, thấp nhất ${nf(S.low,0)}.`;
  if(S.gate&&S.nav<1)return `<b>Tạm dừng rút.</b> Quỹ chặn được dòng tiền ra, nhưng nhà đầu tư bị kẹt tiền, và quỹ khác có thể bị rút sớm hơn vì người ta sợ bị chặn.`;
  if(S.rk>30)return `<b>Đánh đổi lợi suất lấy rủi ro.</b> ${S.rk}% quỹ là thương phiếu, lợi suất ${pct(c.y,2)}. Một vụ vỡ nợ sẽ làm quỹ lỗ.`;
  return `<b>Quỹ ổn định.</b> Lợi suất ${pct(c.y,2)}, tiền gửi ngân hàng ${pct(S.depr,2)}. Quy mô ${nf(S.aum,0)}.`;
 },
 labels:(S,c)=>({inv:'Quy mô '+nf(S.aum,0),fund:'Giá '+nf(S.nav,3)+' USD',tb:'Lãi '+pct(S.tb,2),cp:S.rk+'% quỹ',bank:'Gửi '+pct(S.depr,2),gov:S.guar?'Đang bảo lãnh':'Đứng ngoài'}),
 bad:(S,c)=>({fund:S.nav<0.995,cp:S.def,inv:c.red>6}),
 vis:(S,c)=>({inv:{piggy:clamp(S.aum/160,0.1,0.9)},fund:{fill:clamp(S.aum/150,0.03,1),fillBad:S.nav<0.995,pile:clamp(S.aum/150,0.05,1),vault:S.nav<0.99},tb:{stack:clamp((100-S.rk)/100,0.1,1)},cp:{smoke:S.def?0.05:clamp(S.rk/60,0.1,1)},bank:{chest:clamp(0.3+c.red/10,0.1,1)},gov:{}}),
 chartRange:[0,160],
 series:[{lab:'Quy mô quỹ',col:'#1e2235',fn:S=>S.aum},{lab:'Giá chứng chỉ (×100)',col:'#c8371e',fn:S=>S.nav*100}],
 tickers:(S,c)=>[['Quy mô',S.aum,0],['Giá chứng chỉ',S.nav,3],['Lợi suất %',c.y,2]],
 blocks(S,c){return {
  inv:brow('Rút mỗi tháng',c.red*8,pct(c.red,1),c.red>6?'r':'t',100),
  fund:'<p>Từ 2016, Mỹ buộc quỹ tiền tệ dành cho tổ chức đầu tư vào thương phiếu phải thả nổi giá chứng chỉ. Từ 2023–2024 quy định mới bỏ cơ chế tạm dừng rút vì nó lại làm người ta rút sớm hơn.</p>'+brow('Giá chứng chỉ',(S.nav-0.95)*2000,nf(S.nav,3),S.nav<0.995?'r':'t',100),
  tb:brow('Lãi tín phiếu',S.tb*12,pct(S.tb,2),'t',100),
  cp:brow('Tỷ trọng',S.rk*1.5,S.rk+'%','g',100)+brow('Lãi thêm',S.prem*30,'+'+nf(S.prem,1),'g',100),
  bank:brow('Lãi tiền gửi',S.depr*12,pct(S.depr,2),'t',100),
  gov:brow('Bảo lãnh',S.guar?90:5,S.guar?'bật':'tắt','t',100)}},
 maths(S,c){return `
  <h3>Lợi suất của quỹ</h3><div class="eq">lợi suất = lãi tín phiếu + tỷ trọng thương phiếu × phần trả thêm = ${pct(S.tb,2)} + ${S.rk}% × ${nf(S.prem,1)} = ${pct(c.y,2)}</div>
  <h3>Lỗ khi một tổ chức phát hành vỡ nợ</h3><div class="eq">giả định 6% phần thương phiếu là của tổ chức vỡ nợ, mất 60% giá trị: lỗ = ${S.rk}% × 6% × 60% = ${pct(S.rk*0.036,2)} giá trị quỹ</div>
  <p>Lỗ nhỏ như vậy vẫn đủ phá giá 1 USD, và nỗi sợ làm phần còn lại tệ hơn: rút nhanh buộc quỹ bán tháo, lỗ thêm.</p>
  ${plot(r=>S.tb+r/100*S.prem,0,60,S.rk,x=>x+'%',v=>pct(v,2),'Lợi suất theo tỷ trọng thương phiếu')}`}
});
}
