{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const dem=clamp(1-(S.r-6)*0.05-(S.slump?0.25:0),0.2,1.3);       // cầu chung
  const demRE=clamp(1-(S.r-6)*0.12-(S.slump?0.4:0),0.05,1.5);     // cầu nhà đất nhạy lãi suất hơn
  // A: ít nợ, lãi cố định 7%. B: nợ nhiều, lãi thả nổi. C: bất động sản nợ trái phiếu, lãi thả nổi + 2
  const ebA=20*dem,intA=20*0.07;
  const ebB=30*dem,rB=S.hedge?7.5:S.r+2.5,intB=S.dB*rB/100;
  const ebC=40*demRE,rC=S.r+4,intC=250*rC/100;
  const cov=(e,i)=>i>0?e/i:99;
  return {dem,demRE,ebA,intA,ebB,rB,intB,ebC,rC,intC,covA:cov(ebA,intA),covB:cov(ebB,intB),covC:cov(ebC,intC)};
}
Engine.run({
 id:'6.4',
 title:'Lãi suất tăng thì công ty nào khổ nhất?',
 nodes:{
  cb:{x:0,z:-12,h:5.6,name:'Lãi suất trong nền kinh tế',short:'Lãi suất',kind:'fed',s:[480,70]},
  a:{x:-12,z:0,h:5.6,name:'A: hàng tiêu dùng, ít nợ',short:'Công ty A',kind:'factory',s:[150,300],gauge:[2.8,0],gaugeColor:0x2a8c82},
  b:{x:0,z:1,h:6,name:'B: sản xuất, vay nhiều, lãi thả nổi',short:'Công ty B',kind:'factory',s:[480,320],gauge:[2.8,0],gaugeColor:0x2a8c82},
  c:{x:12,z:0,h:7,name:'C: bất động sản, nợ trái phiếu',short:'Công ty C',kind:'office',s:[810,300],gauge:[3,0],gaugeColor:0x2a8c82},
  bond:{x:7,z:12,h:5,name:'Người mua trái phiếu',short:'Trái chủ',kind:'bonds',s:[680,540]},
  buyer:{x:-7,z:12,h:5,name:'Người mua hàng, mua nhà',short:'Người mua',kind:'house',s:[280,540]}
 },
 edges:[
  {id:'ca',a:'cb',b:'a',m2:[300,160],m3:[-7,-7],l:'Lãi cố định',t:'Lãi suất → A',d:'A vay ít và đã chốt lãi cố định dài hạn. Lãi suất thị trường tăng gần như không đụng đến chi phí lãi của A.'},
  {id:'cb2',a:'cb',b:'b',m2:[480,190],m3:[0,-6],l:'Lãi thả nổi',t:'Lãi suất → B',d:'Khoản vay thả nổi điều chỉnh mỗi 3–6 tháng. Lãi suất tăng 4 điểm thì chi phí lãi của B tăng ngay.'},
  {id:'cc',a:'cb',b:'c',m2:[660,160],m3:[7,-7],l:'Lãi cao + khó đảo nợ',t:'Lãi suất → C',d:'Doanh nghiệp bất động sản vay nhiều, trả lãi cao, và khi trái phiếu đáo hạn phải phát hành trái phiếu mới để trả.'},
  {id:'bu',a:'buyer',b:'c',m2:[560,470],m3:[2,7],l:'Mua nhà bằng tiền vay',t:'Người mua → C',d:'Người mua nhà cũng vay. Lãi vay mua nhà tăng thì họ hoãn mua, doanh thu của C giảm cùng lúc chi phí lãi tăng: hai lưỡi dao.'},
  {id:'cbd',a:'c',b:'bond',m2:[760,440],m3:[10,6],l:'Trả lãi, đáo hạn',t:'C → Trái chủ',d:'Năm 2022–2023, nhiều doanh nghiệp bất động sản Việt Nam chậm trả lãi, gốc trái phiếu.'}
 ],
 main:{k:'r',label:'Lãi suất cho vay cơ bản',min:3,max:15,step:0.25,presets:[5,7,10,13],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(S.r,2),set:(S,v)=>{S.r=v},note:S=>S.r<6?'thấp':S.r<10?'trung bình':'cao'},
 sliders:[{k:'dB',label:'Nợ vay của B (tỷ đồng)',min:50,max:400,step:10,fmt:v=>v+' tỷ'}],
 fresh:()=>({r:6,dB:200,cashC:60,cashB:30,dueM:0,bkC:false,slump:false,wall:false,hedge:false,ext:false,okm:0,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {ca:k(0.15),cb2:k(c.intB/40),cc:k(c.intC/40),bu:k(c.demRE*0.6),cbd:k(c.intC/40)}},
 step(S,c){
  if(S.bkC)return;
  S.cashB+=(c.ebB-c.intB)/12-0.5;
  S.cashC+=(c.ebC-c.intC)/12-0.8;
  if(S.wall){S.dueM++;if(S.dueM===3&&!S.ext){S.cashC-=S.r>8?60:20}}    // trái phiếu đáo hạn, khó phát hành mới khi lãi cao
  if(S.cashC<0)S.bkC=true;
  if(c.covB<1.5)S.t1=true;
  if(S.bkC)S.t2=true;
  if(S.r>=10&&c.covB>2)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{wall:S=>{S.wall=!S.wall;S.dueM=0;S.play=true}},
 breaks:[{act:'slump',label:'Thị trường nhà đất đóng băng'},{act:'wall',label:'Núi trái phiếu đáo hạn'}],
 fuses:[{act:'hedge',label:'B chốt lãi cố định (hoán đổi lãi suất)'},{act:'ext',label:'Cho phép gia hạn trái phiếu (kiểu Nghị định 08/2023)'}],
 flIntro:'Ba công ty, ba cách vay nợ. Kéo lãi suất lên và xem hệ số khả năng trả lãi (lợi nhuận trước lãi vay chia chi phí lãi) của từng công ty. Dưới 1,5 là báo động, dưới 1 là lợi nhuận không đủ trả lãi. Mỗi bước là một tháng.',
 overview:`<p>Lãi suất tăng làm khổ nhất những công ty có ba đặc điểm: <b>nợ nhiều</b>, <b>lãi thả nổi hoặc nợ sắp đáo hạn</b>, và <b>doanh thu cũng nhạy với lãi suất</b>. Bất động sản thường hội đủ cả ba.</p>
  <p>Năm 2022, lãi suất ở Việt Nam tăng, thị trường trái phiếu doanh nghiệp gần như ngừng phát hành mới sau các vụ việc lớn. Nhiều doanh nghiệp bất động sản không thể đảo nợ trái phiếu đáo hạn. Tháng 3/2023, Chính phủ ban hành Nghị định 08/2023 cho phép đàm phán gia hạn trái phiếu tối đa 2 năm.</p>`,
 tasks:['Đẩy hệ số khả năng trả lãi của B xuống dưới 1,5.','Để công ty bất động sản C cạn tiền.','Ở lãi suất từ 10% trở lên, giữ hệ số trả lãi của B trên 2.'],
 story(S,c){
  if(S.bkC)return `<b>C mất khả năng thanh toán.</b> Doanh thu bán nhà còn ${pct(c.demRE*100,0)} mức bình thường trong khi lãi vay ${pct(c.rC,1)}. Trái chủ phải chờ đàm phán.`;
  if(S.r>=10)return `<b>Lãi suất ${pct(S.r,1)}.</b> A vẫn trả lãi dễ (hệ số ${nf(c.covA,1)}), B ${nf(c.covB,2)}, C ${nf(c.covC,2)}. Cùng một mức lãi suất, ba số phận khác nhau.`;
  return `<b>Hệ số trả lãi:</b> A ${nf(c.covA,1)}, B ${nf(c.covB,2)}, C ${nf(c.covC,2)}. Tiền mặt của C ${nf(S.cashC,0)} tỷ.`;
 },
 labels:(S,c)=>({cb:'Lãi suất '+pct(S.r,2),a:'Trả lãi ×'+nf(c.covA,1),b:'Trả lãi ×'+nf(c.covB,2),c:S.bkC?'Cạn tiền':'Trả lãi ×'+nf(c.covC,2),bond:S.wall?'Đáo hạn':'Nhận lãi',buyer:'Cầu nhà '+pct(c.demRE*100,0)}),
 bad:(S,c)=>({b:c.covB<1.5,c:S.bkC||c.covC<1.5,bond:S.bkC,buyer:c.demRE<0.5}),
 vis:(S,c)=>({cb:{dial:S.r/15},a:{smoke:clamp(c.dem,0.05,1),fill:clamp(c.covA/10,0.05,1)},b:{smoke:clamp(c.dem,0.05,1),fill:clamp(c.covB/4,0.02,1),fillBad:c.covB<1.5},c:{fill:clamp(c.covC/4,0.02,1),fillBad:c.covC<1.5||S.bkC},bond:{stack:S.bkC?0.2:0.7},buyer:{piggy:clamp(c.demRE*0.6,0.1,0.9)}}),
 chartRange:[0,8],
 series:[{lab:'A trả lãi ×',col:'#2a8c82',fn:S=>Math.min(8,core(S).covA)},{lab:'B trả lãi ×',col:'#e2a72e',fn:S=>Math.min(8,core(S).covB)},{lab:'C trả lãi ×',col:'#c8371e',fn:S=>Math.min(8,core(S).covC)}],
 tickers:(S,c)=>[['A',c.covA,1],['B',c.covB,2],['C',c.covC,2]],
 blocks(S,c){return {
  cb:brow('Lãi suất',S.r*6.5,pct(S.r,2),'t',100),
  a:brow('Lợi nhuận trước lãi',c.ebA*2,nf(c.ebA,1)+' tỷ','t',100)+brow('Chi phí lãi',c.intA*2,nf(c.intA,1)+' tỷ','r',100),
  b:brow('Lợi nhuận trước lãi',c.ebB*2,nf(c.ebB,1)+' tỷ','t',100)+brow('Chi phí lãi',c.intB*2,nf(c.intB,1)+' tỷ','r',100)+brow('Tiền mặt',S.cashB,nf(S.cashB,0)+' tỷ',S.cashB<0?'r':'g',100),
  c:brow('Lợi nhuận trước lãi',c.ebC*1.5,nf(c.ebC,1)+' tỷ','t',100)+brow('Chi phí lãi',c.intC*1.5,nf(c.intC,1)+' tỷ','r',100)+brow('Tiền mặt',S.cashC,nf(S.cashC,0)+' tỷ',S.cashC<20?'r':'g',100),
  bond:'<p>Trái phiếu đáo hạn phải trả gốc. Nếu không phát hành được trái phiếu mới, doanh nghiệp phải dùng tiền mặt hoặc bán tài sản.</p>',
  buyer:brow('Cầu nhà đất',c.demRE*70,pct(c.demRE*100,0),c.demRE<0.5?'r':'t',100)}},
 maths(S,c){return `
  <h3>Hệ số khả năng trả lãi</h3><div class="eq">= lợi nhuận trước lãi và thuế (EBIT) / chi phí lãi vay</div>
  <div class="eq">A: ${nf(c.ebA,1)} / ${nf(c.intA,1)} = ${nf(c.covA,1)} · B: ${nf(c.ebB,1)} / (${S.dB} × ${pct(c.rB,1)}) = ${nf(c.covB,2)} · C: ${nf(c.ebC,1)} / (250 × ${pct(c.rC,1)}) = ${nf(c.covC,2)}</div>
  ${plot(r=>{const T={...S,r};return Math.min(8,core(T).covC)},3,15,S.r,x=>pct(x,0),v=>nf(v,1),'Hệ số trả lãi của C theo lãi suất')}`}
});
}
