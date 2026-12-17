{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const lr=S.dr+S.sp;                                         // lãi cho vay
  const real=S.dr-S.inf;                                      // lãi thực tiền gửi
  const dT=clamp(100+6*(real-1.5),40,160);                          // tiền gửi mục tiêu
  const lT=clamp(110-6*(lr-8),30,170);                        // nhu cầu vay
  const out=S.run?(S.ins?1.5:12*S.trust):0;                   // tiền gửi rút ra mỗi tháng (%)
  const A=Math.max(1,S.L+S.B+Math.max(0,S.liq));const nim=(S.L*lr+S.B*Math.max(0.5,S.dr-0.8)-S.D*S.dr-S.cbl*(S.dr+1))/A;
  return {lr,real,dT,lT,out,nim};
}
Engine.run({
 id:'5.1',
 title:'Ngân hàng làm gì với tiền tiết kiệm của tôi?',
 nodes:{
  saver:{x:-13,z:-3,h:5,name:'Người gửi tiết kiệm',short:'Người gửi',kind:'house',s:[140,300]},
  bank:{x:0,z:0,h:6.4,name:'Ngân hàng thương mại',short:'Ngân hàng',kind:'bank',s:[480,300],gauge:[3.2,0],gaugeColor:0x2a8c82},
  firm:{x:12,z:-9,h:6,name:'Doanh nghiệp vay vốn',short:'Doanh nghiệp',kind:'factory',s:[810,90]},
  home:{x:13,z:6,h:5,name:'Người vay mua nhà',short:'Vay mua nhà',kind:'house',s:[820,480]},
  gov:{x:0,z:-12,h:5,name:'Trái phiếu chính phủ',short:'Trái phiếu',kind:'bonds',s:[480,70]},
  cb:{x:-2,z:12,h:5.4,name:'Ngân hàng Nhà nước',short:'NHNN',kind:'fed',s:[420,540]}
 },
 edges:[
  {id:'sb',a:'saver',b:'bank',m2:[310,300],m3:[-6,0],l:'Gửi tiền, nhận lãi',t:'Người gửi → Ngân hàng',d:'Tiền gửi là khoản ngân hàng nợ bạn. Bạn có thể rút bất cứ lúc nào (không kỳ hạn) hoặc khi đáo hạn.'},
  {id:'bf',a:'bank',b:'firm',m2:[650,190],m3:[6,-5],l:'Cho vay lãi cao hơn',t:'Ngân hàng → Doanh nghiệp',d:'Ngân hàng cho vay với lãi cao hơn lãi tiền gửi. Phần chênh lệch là thu nhập chính của ngân hàng.'},
  {id:'bh',a:'bank',b:'home',m2:[660,400],m3:[7,4],l:'Cho vay 20 năm',t:'Ngân hàng → Người vay mua nhà',d:'Tiền gửi thường kỳ hạn ngắn, khoản vay mua nhà kéo dài 15–25 năm. Đây là "chuyển đổi kỳ hạn", vừa là giá trị vừa là rủi ro của ngân hàng.'},
  {id:'bg',a:'bank',b:'gov',m2:[480,190],m3:[0,-6],l:'Mua trái phiếu',t:'Ngân hàng → Trái phiếu chính phủ',d:'Một phần tiền được giữ ở tài sản an toàn, dễ bán, để có tiền khi người gửi rút.'},
  {id:'cb',a:'cb',b:'bank',m2:[450,420],m3:[-1,6],l:'Cho vay khẩn cấp',t:'NHNN → Ngân hàng',d:'Khi ngân hàng thiếu tiền mặt tạm thời, NHNN là người cho vay cuối cùng.'}
 ],
 main:{k:'dr',label:'Lãi suất tiền gửi 12 tháng',min:1,max:12,step:0.25,presets:[3,5,7,9],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(S.dr,2),set:(S,v)=>{S.dr=v},note:S=>S.dr-S.inf<0?'thua lạm phát':'thắng lạm phát'},
 sliders:[{k:'sp',label:'Chênh lệch lãi cho vay so với tiền gửi (điểm %)',min:1,max:6,step:0.25,fmt:v=>nf(v,2)},{k:'lq',label:'Tỷ lệ giữ tài sản thanh khoản (%)',min:5,max:40,step:1,fmt:v=>v+'%'},{k:'inf',label:'Lạm phát',min:0,max:10,step:0.5,fmt:v=>pct(v,1)}],
 fresh:()=>({dr:5,sp:3,lq:15,inf:3.5,D:100,E:10,cbl:0,L:75,B:20,liq:15,npl:2,trust:1,runM:0,prof:0,run:false,bad:false,lolr:false,ins:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {sb:k(S.run?0.95:0.3+S.D/300),bf:k(S.L/150),bh:k(S.L/170),bg:k(S.B/40),cb:k(S.lolr&&S.liq<5?0.9:0.05)}},
 step(S,c){
  const nplT=S.bad?9:2;S.npl+=(nplT-S.npl)*0.1;
  if(S.run){S.D*=1-c.out/100;S.runM++;S.trust=clamp(S.trust+(S.liq<3?0.08:-0.03),0.2,1.6)}else{S.D+=(c.dT-S.D)*0.05;S.trust+=(1-S.trust)*0.2}
  const loss=S.L*S.npl/100/12*0.6;S.L-=loss;
  S.E+=c.nim*(S.L+S.B+S.liq)/100/12-loss*0.2;
  const fund=S.D+S.E+S.cbl,liqT=fund*S.lq/100;
  if(!S.run){const Lt=Math.min(c.lT,fund-liqT);S.L+=(Lt-S.L)*0.08;const Bt=Math.max(0,fund-S.L-liqT);S.B+=(Bt-S.B)*0.1}
  else S.L*=0.995;
  S.liq=fund-S.L-S.B;
  if(S.liq<0&&S.B>0){const x=Math.min(S.B,-S.liq);S.B-=x;S.liq+=x}
  if(S.lolr&&S.liq<5){S.cbl+=5;S.liq+=5}
  if(!S.run&&S.cbl>0&&S.liq>liqT){const x=Math.min(S.cbl,S.liq-liqT,3);S.cbl-=x;S.liq-=x}
  if(c.nim>4)S.t1=true;
  if(S.run&&S.liq<0)S.t2=true;
  if(S.run&&S.runM>=6&&S.liq>0&&(S.lolr||S.ins))S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{run:S=>{S.run=!S.run;S.runM=0;S.play=true}},
 breaks:[{act:'run',label:'Tin đồn: người gửi ồ ạt rút tiền'},{act:'bad',label:'Nợ xấu tăng vọt'}],
 fuses:[{act:'lolr',label:'NHNN cho vay khẩn cấp'},{act:'ins',label:'Bảo hiểm tiền gửi: người gửi yên tâm'}],
 flIntro:'Ngân hàng không cất tiền của bạn trong két. Nó cho người khác vay dài hạn, mua trái phiếu, và chỉ giữ một phần nhỏ tiền mặt. Mô hình này chạy tốt cho đến khi quá nhiều người cùng muốn rút. Mỗi bước là một tháng.',
 overview:`<p>Ngân hàng nhận tiền gửi ngắn hạn và cho vay dài hạn. Thu nhập chính là <b>chênh lệch lãi suất</b>: cho vay 9%, trả tiền gửi 5%, phần 4% trừ chi phí và nợ xấu thành lợi nhuận.</p>
  <p>Rủi ro là <b>thanh khoản</b>: khoản vay mua nhà không đòi về ngay được. Nếu nhiều người cùng rút, ngân hàng dù có lãi vẫn có thể cạn tiền mặt. Tháng 3/2023, Silicon Valley Bank ở Mỹ bị rút 42 tỷ USD trong một ngày và sụp đổ.</p>
  <p>Ở Việt Nam, Bảo hiểm tiền gửi chi trả tối đa 125 triệu đồng cho mỗi người tại mỗi ngân hàng nếu ngân hàng mất khả năng chi trả.</p>`,
 tasks:['Đưa biên lãi ròng của ngân hàng lên trên 4%.','Bật tin đồn rút tiền và để ngân hàng cạn tiền mặt.','Trong lúc bị rút tiền, giữ ngân hàng còn tiền mặt suốt 6 tháng nhờ một cầu chì.'],
 story(S,c){
  if(S.run&&S.liq<0)return `<b>Cạn tiền mặt.</b> Người gửi vẫn xếp hàng nhưng ngân hàng chỉ còn khoản cho vay dài hạn không đòi về ngay được. Đây là lúc cần NHNN.`;
  if(S.run)return `<b>Đang bị rút tiền.</b> Mỗi tháng khoảng ${pct(c.out,1)} tiền gửi chảy ra. Tiền mặt còn ${nf(S.liq,1)}, ngân hàng đang bán trái phiếu để chi trả.`;
  if(S.npl>5)return `<b>Nợ xấu ${pct(S.npl,1)}.</b> Phần lãi chênh lệch bị ăn mòn: biên lãi ròng còn ${pct(c.nim,2)}.`;
  return `<b>Bình thường.</b> Gửi ${pct(S.dr,2)} (thực ${pct(c.real,1)}), cho vay ${pct(c.lr,2)}. Biên lãi ròng ${pct(c.nim,2)}. 100 đồng tiền gửi: cho vay ${nf(S.L/S.D*100,0)}, trái phiếu ${nf(S.B/S.D*100,0)}, tiền mặt ${nf(S.liq/S.D*100,0)}.`;
 },
 labels:(S,c)=>({saver:'Tiền gửi '+nf(S.D,0),bank:'Tiền mặt '+nf(S.liq,1),firm:'Vay '+pct(c.lr,2),home:'Dư nợ '+nf(S.L,0),gov:'Trái phiếu '+nf(S.B,0),cb:S.lolr?'Sẵn sàng cho vay':'Đứng ngoài'}),
 bad:(S,c)=>({bank:S.liq<3,saver:S.run,home:S.npl>5}),
 vis:(S,c)=>({saver:{piggy:clamp(S.D/160,0.1,0.9)},bank:{fill:clamp(S.liq/30,0.02,1),fillBad:S.liq<3,pile:clamp(S.liq/30,0.05,1),vault:S.liq<0},firm:{smoke:clamp(S.L/150,0.05,1)},home:{piggy:clamp(S.L/170,0.1,0.9)},gov:{stack:clamp(S.B/40,0.05,1)},cb:{dial:S.lolr?0.8:0.3}}),
 chartRange:[0,160],
 series:[{lab:'Tiền gửi',col:'#1e2235',fn:S=>S.D},{lab:'Cho vay',col:'#2a8c82',fn:S=>S.L},{lab:'Trái phiếu',col:'#e2a72e',fn:S=>S.B},{lab:'Tiền mặt',col:'#c8371e',fn:S=>S.liq}],
 tickers:(S,c)=>[['Tiền gửi',S.D,0],['Cho vay',S.L,0],['Tiền mặt',S.liq,1],['Biên lãi %',c.nim,2]],
 blocks(S,c){return {
  saver:'<p>Lãi thực = lãi gửi − lạm phát. Lãi thực âm thì người ta bớt gửi, chuyển sang vàng, đất, chứng khoán.</p>'+brow('Lãi thực',50+c.real*8,pct(c.real,1),c.real<0?'r':'t',100),
  bank:brow('Tiền mặt',S.liq*3,nf(S.liq,1),S.liq<3?'r':'t',100)+brow('Biên lãi ròng',c.nim*15,pct(c.nim,2),'g',100)+brow('Nợ xấu',S.npl*8,pct(S.npl,1),'r',100),
  firm:brow('Lãi cho vay',c.lr*7,pct(c.lr,2),'t',100),
  home:brow('Dư nợ',S.L/1.7,nf(S.L,0),'t',100),
  gov:brow('Trái phiếu',S.B*2.5,nf(S.B,0),'g',100),
  cb:brow('Hỗ trợ',S.lolr?80:5,S.lolr?'bật':'tắt','t',100)}},
 maths(S,c){return `
  <h3>Biên lãi ròng (NIM)</h3><div class="eq">NIM = (lãi thu từ cho vay và trái phiếu − lãi trả tiền gửi) / tổng tài sản sinh lãi = ${pct(c.nim,2)}</div>
  <h3>Bảng cân đối rút gọn</h3><div class="eq">Tài sản: cho vay ${nf(S.L,0)} + trái phiếu ${nf(S.B,0)} + tiền mặt ${nf(S.liq,1)} = Nợ: tiền gửi ${nf(S.D,0)}${S.cbl>0?' + vay NHNN '+nf(S.cbl,0):''} + vốn chủ ${nf(S.E,1)}</div>
  <h3>Vì sao rút tiền lây lan</h3><p>Mỗi tháng bị rút ${pct(c.out,1)}. Khi tiền mặt gần cạn, người gửi càng sợ và rút nhanh hơn (hệ số sợ hãi ${nf(S.trust,2)}). Có bảo hiểm tiền gửi, phần lớn người gửi yên tâm ở lại, tốc độ rút chỉ còn khoảng 1,5% mỗi tháng.</p>
  ${plot(d=>clamp(100+6*(d-S.inf),40,160),1,12,S.dr,x=>pct(x,0),v=>nf(v,0),'Tiền gửi theo lãi suất')}`}
});
}
