{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const POP=330;// triệu người
const PAY={3:1,12:0.5,14:1.15};// tháng phát séc (tháng 4/2020, 1/2021, 3/2021) theo tỷ lệ của mức séc
const lock=m=>m>=2&&m<6;
function core(S){
  const L=lock(S.m),chainOn=S.chain&&S.m>=6&&S.m<34&&!S.fix;
  const draw=L?0:S.es*0.07;
  const D=100*(L?0.85:1)+draw/40+(S.qe?3:0)-S.r*1.4;
  const cap=100-(L?12:0)-(chainOn?7:0);
  return {L,chainOn,draw,D,cap,gap:D-cap};
}
Engine.run({
 id:'4.4',
  view:{zoom:1.13,tgt:[1.5,0,0]},
 title:'Tấm séc hỗ trợ năm 2020 đã đi đâu?',
 nodes:{
  tre:{x:0,z:-11,h:6.4,name:'Kho bạc',kind:'treasury',s:[480,70]},
  fed:{x:13,z:-11,h:6,name:'Fed',kind:'fed',s:[830,70]},
  hh:{x:-13,z:1,h:5,name:'Hộ gia đình',kind:'house',s:[130,280]},
  bank:{x:0,z:-1,h:5.2,name:'Ngân hàng',kind:'bank',s:[480,280]},
  firm:{x:13,z:1,h:6,name:'Doanh nghiệp',kind:'factory',s:[830,280]},
  port:{x:-8,z:12,h:5.8,name:'Cảng, chuỗi cung ứng',short:'Chuỗi cung ứng',kind:'port',s:[300,510]},
  stk:{x:9,z:12,h:4.6,name:'Cổ phiếu',kind:'stocks',s:[700,510]}
 },
 edges:[
  {id:'Th',a:'tre',b:'hh',m2:[200,130],m3:[-9,-8],l:'Séc hỗ trợ',t:'Kho bạc → Hộ gia đình: séc hỗ trợ',d:'Ba đợt séc 2020–2021 tổng cộng khoảng 800 tỷ USD, gửi thẳng vào tài khoản người dân.'},
  {id:'qe',a:'fed',b:'bank',m2:[650,170],m3:[7,-6],l:'QE: tiền mới',t:'Fed → Ngân hàng: QE',d:'Fed mua trái phiếu chính phủ và trái phiếu nhà, trả bằng dự trữ mới tạo ra. Lãi suất dài hạn bị ép xuống.'},
  {id:'hb',a:'hh',b:'bank',m2:[305,250],m3:[-6.5,-1],l:'Tiết kiệm phình',t:'Hộ gia đình → Ngân hàng: tiết kiệm',d:'Đang phong tỏa, có tiền mà không có chỗ tiêu: tiền gửi ngân hàng phình to.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,380],m3:[0,6],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Mở cửa trở lại, khoản tiết kiệm dư được tiêu dần: xe, đồ gia dụng, du lịch.'},
  {id:'fh',a:'firm',b:'hh',m2:[480,180],m3:[0,-6],l:'Lương',t:'Doanh nghiệp → Hộ gia đình: lương',d:'Phong tỏa làm hàng triệu người mất việc; mở cửa thì doanh nghiệp tuyển lại.'},
  {id:'fp',a:'firm',b:'port',m2:[600,470],m3:[6,10],l:'Mua hàng',t:'Doanh nghiệp → Chuỗi cung ứng: đặt hàng',d:'Nhu cầu tăng vọt, nhưng cảng, tàu, nhà máy chip không tăng kịp. Hàng ít, tiền nhiều: giá lên.'},
  {id:'hs',a:'hh',b:'stk',m2:[420,470],m3:[-2,9],l:'Mua cổ phiếu',t:'Hộ gia đình → Cổ phiếu',d:'Một phần tiền séc và tiết kiệm dư đổ vào chứng khoán.'}
 ],
 main:{k:'chk',label:'Mức séc mỗi đợt (USD/người)',min:0,max:3000,step:100,presets:[0,600,1200,2400],fmt:v=>nf(v,0),
  show:S=>nf(S.chk,0)+' USD',set:(S,v)=>{S.chk=v},note:S=>`× ${POP} triệu người`},
 monthLabel:S=>`${S.m%12+1}/${2020+Math.floor(S.m/12)}`,
 fresh:()=>({chk:1200,qe:false,chain:false,hike:false,fix:false,r:0.1,es:0,pi:2,u:3.6,stk:100,paid:0,lastPay:0,peak:2}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {Th:S.lastPay>0?k(0.3+S.lastPay/800):0,qe:S.qe?0.8:0,hb:k(c.L?0.9:0.15+S.es/4000),hf:k(c.D/120),fh:k((14-S.u)/12),fp:k(0.2+(c.D-85)/30),hs:k(0.1+S.es/3000+(S.qe?0.2:0))}},
 step(S){
  const c=core(S);
  const pay=(PAY[S.m]||0)*S.chk*POP/1000;S.lastPay=pay;S.paid+=pay;
  S.es=Math.max(0,S.es+pay+(c.L?150:0)-c.draw);
  S.r=S.hike?Math.min(4.5,S.r+0.5):Math.max(0.1,S.r-0.5);
  const piT=2+0.7*Math.max(0,c.gap)-0.15*Math.max(0,-c.gap);
  S.pi+=(piT-S.pi)/4;S.peak=Math.max(S.peak,S.pi);
  const uT=c.L?14:3.6+Math.max(0,-c.gap)*0.35;S.u+=(uT-S.u)/(c.L?1.5:4);
  const stT=(S.m===2?72:100)+S.es/60+(S.qe?15:0)-S.r*4;S.stk+=(stT-S.stk)/3;
 },
 check(S){if(S.es>600)S.tasks[0]=1;if(S.pi>7)S.tasks[1]=1;if(S.hike&&S.peak>6&&S.pi<4)S.tasks[2]=1},
 breaks:[{act:'qe',label:'Fed mua trái phiếu ồ ạt (QE)'},{act:'chain',label:'Nghẽn chuỗi cung ứng'}],
 fuses:[{act:'hike',label:'Fed tăng lãi suất'},{act:'fix',label:'Thông cảng, mở lại nhà máy'}],
 flIntro:'Thời gian bắt đầu từ tháng 1/2020. Tháng 3 phong tỏa, tháng 4 phát đợt séc đầu, rồi tháng 1 và 3/2021. Theo dõi tiền séc: vào tài khoản, nằm im khi phong tỏa, rồi đổ ra khi mở cửa.',
 overview:`<p>Năm 2020 và 2021, Kho bạc Mỹ gửi ba đợt séc (1.200, 600 và 1.400 USD mỗi người lớn), tổng khoảng 800 tỷ USD. Đang phong tỏa nên người dân không tiêu được: tiết kiệm dư phình lên hơn 2 nghìn tỷ USD, phần lớn nằm trong ngân hàng.</p>
  <p>Khi mở cửa, số tiền đó đổ vào mua hàng, đúng lúc cảng và nhà máy còn tắc. Cộng thêm Fed giữ lãi suất gần 0 và mua trái phiếu ồ ạt, lạm phát lên tới 9,1% vào tháng 6/2022. Fed phải tăng lãi suất nhanh nhất trong 40 năm (bài 3.2).</p>`,
 tasks:['Phát séc từ 1.200 USD trở lên. Xem heo đất của hộ gia đình phình trong phong tỏa (tiết kiệm dư trên 600 tỷ).','Bật QE và nghẽn chuỗi cung ứng. Đẩy lạm phát lên trên 7%.','Bật "Fed tăng lãi suất" và kéo lạm phát về dưới 4%.'],
 story(S,c){
  const t=`tháng ${S.m%12+1}/${2020+Math.floor(S.m/12)}`;
  if(c.L)return `<b>Phong tỏa (${t}).</b> Thất nghiệp ${pct(S.u,1)}, cửa hàng đóng. Tiền séc và tiền không tiêu được dồn vào ngân hàng: tiết kiệm dư ${nf(S.es,0)} tỷ.`;
  if(S.pi>6)return `<b>Lạm phát ${pct(S.pi,1)} (${t}).</b> Cầu vượt khả năng cung ${nf(c.gap,1)} điểm. ${c.chainOn?'Cảng còn tắc. ':''}${S.hike?'Fed đang tăng lãi suất, cầu sẽ hạ dần.':'Thử bật một cầu chì.'}`;
  if(S.m<2)return `<b>Trước đại dịch (${t}).</b> Lạm phát 2%, thất nghiệp 3,6%. Vài tháng nữa sẽ phong tỏa.`;
  return `<b>Mở cửa (${t}).</b> Người dân tiêu dần tiết kiệm dư (còn ${nf(S.es,0)} tỷ). Cầu ${nf(c.D,0)} so với khả năng cung ${nf(c.cap,0)}. Lạm phát ${pct(S.pi,1)}.`;
 },
 labels:(S,c)=>({tre:'Đã phát '+nf(S.paid,0)+' tỷ',fed:'Lãi '+pct(S.r,1)+(S.qe?' · QE':''),hh:'Tiết kiệm dư '+nf(S.es,0)+' tỷ',bank:'Tiền gửi phình',firm:'Thất nghiệp '+pct(S.u,1),port:'Năng lực '+nf(c.cap,0),stk:'Chỉ số '+nf(S.stk,0)}),
 bad:(S,c)=>({port:c.chainOn||c.L,firm:S.u>8,hh:S.pi>6}),
 vis:(S,c)=>({tre:{chest:0.4+S.lastPay/500},fed:{dial:S.r/8},hh:{piggy:S.es/1800},bank:{pile:0.4+S.es/3000+(S.qe?0.3:0)},firm:{smoke:c.L?0.15:(c.D-80)/25},port:{cont:(c.cap-80)/20},stk:{bars:S.stk/100}}),
 chartRange:[0,15],
 series:[{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi},{lab:'Thất nghiệp',col:'#2a8c82',fn:S=>S.u},{lab:'Lãi suất',col:'#1e2235',fn:S=>S.r}],
 tickers:(S,c)=>[['Lạm phát',S.pi,1],['Thất nghiệp',S.u,1],['Tiết kiệm dư',S.es],['Cổ phiếu',S.stk]],
 blocks(S,c){return {
  tre:brow('Đã phát séc',S.paid,nf(S.paid,0)+' tỷ','g',2000)+'<p class="note">Một đợt séc = mức séc × 330 triệu người.</p>',
  hh:brow('Tiết kiệm dư',S.es,nf(S.es,0)+' tỷ','g',2500)+brow('Đang tiêu ra',c.draw,nf(c.draw,0)+' tỷ/th','t',200),
  firm:brow('Cầu',c.D,nf(c.D,0),'t',120)+brow('Khả năng cung',c.cap,nf(c.cap,0),'k',120)+brow('Thất nghiệp',S.u,pct(S.u,1),'r',15),
  port:brow('Năng lực',c.cap,nf(c.cap,0),c.chainOn?'r':'k',110),
  fed:brow('Lãi suất',S.r,pct(S.r,1),'k',6)+brow('QE',S.qe?1:0,S.qe?'đang mua':'không','r',1),
  stk:brow('Chỉ số',S.stk,nf(S.stk,0),'t',160)}},
 maths(S,c){return `
  <h3>Một đợt séc lớn cỡ nào</h3><div class="eq">${nf(S.chk,0)} USD × 330 triệu người = <b>${nf(S.chk*POP/1000,0)} tỷ USD</b></div>
  <h3>Lạm phát do cầu vượt cung</h3><div class="eq">lạm phát ≈ 2% + 0,7 × (cầu − khả năng cung) = 2% + 0,7 × ${nf(Math.max(0,c.gap),1)} = <b>${pct(2+0.7*Math.max(0,c.gap),1)}</b></div>
  ${plot(g=>2+0.7*Math.max(0,g),-5,12,c.gap,x=>nf(x,0),v=>pct(v,0),'Lạm phát theo khoảng cách cầu và cung')}
  <h3>Phương trình trao đổi</h3><div class="eq">M × V = P × Q</div>
  <p>M là lượng tiền, V là tốc độ tiền quay vòng, P là mức giá, Q là lượng hàng. Phong tỏa: M tăng mạnh nhưng V giảm (tiền nằm im), nên giá chưa lên. Mở cửa: V tăng lại trong khi Q bị nghẽn, nên P phải tăng.</p>`}
});
}
